// End-to-end check of the full game flow in a real browser (Microsoft Edge via playwright-core).
// Usage: npm run build && npx vite preview --port 4173   (in another terminal), then: node scripts/e2e.mjs
import { chromium } from 'playwright-core';
import { readFileSync, mkdirSync } from 'node:fs';
import { playableQuestions } from '../src/lib/quiz.js';

const APP_URL = process.env.APP_URL || 'http://localhost:4173/';
const OUT = process.env.SHOTS || 'e2e-shots';
mkdirSync(OUT, { recursive: true });
const data = JSON.parse(readFileSync(new URL('../src/data/questions.json', import.meta.url), 'utf8'));
const qs = (id) => playableQuestions(data.sets.find((s) => s.setId === id));

const browser = await chromium.launch({ channel: 'msedge', headless: true });
const results = [];
const check = (name, ok, extra = '') => {
  results.push({ name, ok });
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${extra ? '  — ' + extra : ''}`);
};

async function newPage(viewport) {
  const page = await browser.newPage({ viewport });
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.on('console', (m) => m.type() === 'error' && page.errors.push(m.text()));
  await page.goto(APP_URL);
  await page.getByRole('button', { name: /START QUIZ/ }).waitFor();
  return page;
}

const optionBtn = (page, i) => page.getByRole('button', { name: new RegExp(`^विकल्प ${'ABC'[i]}:`) });
async function startSet(page, setId) {
  await page.locator('.set-chip', { hasText: data.sets.find((s) => s.setId === setId).topic }).click();
  await page.getByRole('button', { name: /START QUIZ/ }).click();
  await page.getByText(/^प्रश्न\s*1\s*\//).first().waitFor({ timeout: 5000 }).catch(() => {});
}
const questionNumber = (page) => page.locator('header .font-extrabold.text-lg').innerText();

// ---------- Desktop flow ----------
const page = await newPage({ width: 1366, height: 820 });
await page.screenshot({ path: `${OUT}/1-home-desktop.png` });

const set16 = qs('16');
await startSet(page, '16');
await page.waitForTimeout(900);
check('Start quiz shows question 1', (await questionNumber(page)).includes('1'));
check('Hindi question text rendered', (await page.locator('p[lang="hi"]').innerText()).includes('परम'));
await page.screenshot({ path: `${OUT}/2-question.png` });

// correct answer to Q1
await optionBtn(page, set16[0].correctAnswer - 1).click();
await page.waitForTimeout(500);
await page.screenshot({ path: `${OUT}/3-locked.png` });
await page.getByText('CORRECT ANSWER').waitFor({ timeout: 4000 });
await page.screenshot({ path: `${OUT}/4-correct.png` });
check('Correct answer shows green highlight', (await page.locator('.option--correct').count()) === 1);
await page.waitForTimeout(2300);
check('Next question loads after a correct answer', (await questionNumber(page)).replace(/\s/g, '').startsWith('प्रश्न2'));

// wrong answer to Q2, with a rapid second click on another option
const wrong = [0, 1, 2].find((i) => i !== set16[1].correctAnswer - 1);
const other = [0, 1, 2].find((i) => i !== wrong);
await optionBtn(page, wrong).click();
await optionBtn(page, other).click({ force: true }).catch(() => {});
await page.waitForTimeout(300);
check('Second click is ignored (answer locked)', (await page.locator('.option--locked').count()) === 1 &&
  (await optionBtn(page, wrong).getAttribute('class')).includes('option--locked'));
await page.getByText('GAME OVER').first().waitFor({ timeout: 4000 });
await page.waitForTimeout(400);
await page.screenshot({ path: `${OUT}/5-wrong.png` });
check('Wrong answer: red on chosen, green on correct',
  (await page.locator('.option--wrong').count()) === 1 && (await page.locator('.option--correct').count()) === 1);
await page.getByRole('button', { name: /PLAY AGAIN/ }).waitFor({ timeout: 6000 });
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/6-game-over.png` });
const body = await page.locator('body').innerText();
check('Game over screen shows stats (1 correct, 1 wrong)', /GAME OVER!/.test(body) && /1 \/ 54/.test(body), body.match(/\d+ \/ \d+/)?.[0]);

// play again → fresh game
await page.getByRole('button', { name: /PLAY AGAIN/ }).click();
await page.waitForTimeout(900);
check('Play Again starts a fresh game at question 1', (await questionNumber(page)).replace(/\s/g, '').startsWith('प्रश्न1'));

// refresh mid-game → back to home
await optionBtn(page, set16[0].correctAnswer - 1).click();
await page.reload();
await page.getByRole('button', { name: /START QUIZ/ }).waitFor();
check('Refresh during a quiz returns to the home screen', true);

// sound toggle persists
const toggle = page.getByRole('button', { name: /ध्वनि (बंद|चालू) करें/ }).first();
const before = await toggle.getAttribute('aria-pressed');
await toggle.click();
await page.reload();
await page.getByRole('button', { name: /START QUIZ/ }).waitFor();
const after = await page.getByRole('button', { name: /ध्वनि (बंद|चालू) करें/ }).first().getAttribute('aria-pressed');
check('Sound toggle switches and is remembered', before !== after);

// full winning run on the shortest set
const setB = qs('B');
await startSet(page, 'B');
await page.waitForTimeout(900);
for (let i = 0; i < setB.length; i++) {
  const n = (await questionNumber(page)).replace(/\s/g, '');
  if (!n.startsWith(`प्रश्न${i + 1}/`)) { check(`Win run reached question ${i + 1}`, false, n); break; }
  await optionBtn(page, setB[i].correctAnswer - 1).click();
  await page.waitForTimeout(1400 + 1700 + 450);
}
await page.getByText('CONGRATULATIONS!').waitFor({ timeout: 5000 }).catch(() => {});
await page.waitForTimeout(700);
await page.screenshot({ path: `${OUT}/7-congratulations.png` });
const winText = await page.locator('body').innerText();
check('All correct → Congratulations screen with full score', winText.includes('CONGRATULATIONS!') && winText.includes(`${setB.length} / ${setB.length}`));
check('No console errors (desktop)', page.errors.length === 0, page.errors.join(' | '));
await page.close();

// ---------- Mobile layout ----------
for (const vp of [{ width: 360, height: 740, name: 'mobile' }, { width: 820, height: 1180, name: 'tablet' }]) {
  const m = await newPage(vp);
  await m.screenshot({ path: `${OUT}/8-home-${vp.name}.png`, fullPage: true });
  const overflowHome = await m.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  await startSet(m, '17');
  await m.waitForTimeout(900);
  await m.screenshot({ path: `${OUT}/9-question-${vp.name}.png`, fullPage: true });
  const overflowQuiz = await m.evaluate(() => document.documentElement.scrollWidth > innerWidth);
  check(`${vp.name}: no horizontal overflow`, !overflowHome && !overflowQuiz);
  const sizes = await m.evaluate(() => [...document.querySelectorAll('.option')].map((b) => b.getBoundingClientRect().height));
  check(`${vp.name}: answer buttons are large tap targets`, sizes.length === 3 && sizes.every((h) => h >= 56), sizes.join(','));
  check(`No console errors (${vp.name})`, m.errors.length === 0, m.errors.join(' | '));
  await m.close();
}

await browser.close();

const failed = results.filter((r) => !r.ok).length;
console.log(`\n${results.length - failed}/${results.length} checks passed. Screenshots in ${OUT}/`);
process.exit(failed ? 1 : 0);
