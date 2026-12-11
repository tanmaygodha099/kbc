// Checks the question bank's structure and prints entries flagged for manual review.
// Run: npm run validate
import { readFileSync } from 'node:fs';

const data = JSON.parse(
  readFileSync(new URL('../src/data/questions.json', import.meta.url), 'utf8'),
);

const errors = [];
const flagged = [];
let total = 0;
let playable = 0;

const seenSets = new Set();
for (const set of data.sets) {
  if (seenSets.has(set.setId)) errors.push(`duplicate setId ${set.setId}`);
  seenSets.add(set.setId);
  const ids = new Set();
  for (const q of set.questions) {
    total++;
    const where = `set ${set.setId} Q${q.id}`;
    if (ids.has(q.id)) errors.push(`${where}: duplicate id`);
    ids.add(q.id);
    if (typeof q.question !== 'string' || !q.question.trim()) errors.push(`${where}: empty question`);
    if (!Array.isArray(q.options) || q.options.length !== 3) errors.push(`${where}: needs exactly 3 options`);
    else if (q.options.some((o) => typeof o !== 'string' || !o.trim())) errors.push(`${where}: empty option`);
    if (![1, 2, 3].includes(q.correctAnswer)) errors.push(`${where}: correctAnswer must be 1, 2 or 3`);
    if (!q.skip && new Set(q.options).size !== 3) errors.push(`${where}: playable question has duplicate options`);
    if (!q.skip) playable++;
    if (q.review) flagged.push(`${where}${q.skip ? ' [NOT PLAYED]' : ''}: ${q.review}`);
  }
}

console.log(`Sets: ${data.sets.length}  Questions: ${total}  Playable: ${playable}  Flagged: ${flagged.length}`);
for (const f of flagged) console.log('  - ' + f);
if (errors.length) {
  console.error('\nERRORS:\n' + errors.map((e) => '  ' + e).join('\n'));
  process.exit(1);
}
console.log('OK: every question has 3 options and a valid answer index.');
