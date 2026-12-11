# धर्म विज्ञान क्विज़ — Dharma Vigyan Quiz

A quiz-show style MCQ game in Hindi. Its questions come from the
*कुन्थु-कनक धर्म-विज्ञान प्रतियोगिता* question bank (`Book 8 Dec 2026.pdf`).
One wrong answer ends the game.

## Run it

You need Node.js 20 or newer (already installed on this PC).

**Easiest (Windows):** double-click `start.bat`. It installs packages the first time,
starts the app, and opens it in your browser.

**From a terminal:**

```bash
npm install        # first time only
npm run dev        # open the URL it prints, usually http://localhost:5173
```

**Build for hosting:** `npm run build` creates `dist/`. Upload the contents of `dist/`
to any static host (Netlify, GitHub Pages, a school web server). The app has no
backend and needs no database.

## Checks

| Command | What it checks |
|---|---|
| `npm run validate` | Every question has 3 options and a valid answer (1/2/3). Lists entries flagged for review. |
| `npm test` | The above, plus game-logic tests (wrong answer = game over, no double answers, win condition, every set can be won). |
| `npm run e2e` | Full browser test in Microsoft Edge: start, correct, wrong, game over, play again, refresh, sound toggle, full winning run, and no overflow on mobile or tablet. Run `npm run build` and `npm run preview -- --port 4173` first. |

## Folder structure

```text
kbc/
├── index.html
├── start.bat                  ← double-click launcher (Windows)
├── VERIFICATION.md            ← questions to check against the printed book
├── src/
│   ├── data/questions.json    ← the question bank (edit here to add questions)
│   ├── lib/quiz.js            ← pure game rules (select → lock → reveal → next/game over)
│   ├── lib/sound.js           ← original sound effects made in the browser (no audio files)
│   ├── hooks/useQuiz.js       ← timing between stages + sounds
│   ├── components/            ← Stage, Emblem, Header, ProgressBar, QuestionCard,
│   │                            AnswerOption, ResultScreen, Confetti, SoundToggle
│   ├── pages/                 ← Home.jsx, Quiz.jsx, Result.jsx
│   ├── App.jsx                ← switches between the three screens
│   └── main.jsx, index.css
├── scripts/validate-questions.mjs, scripts/e2e.mjs
└── tests/quiz.test.mjs
```

## Adding or fixing questions

Open `src/data/questions.json`. Each question looks like this:

```json
{ "id": 1, "question": "…", "options": ["विकल्प 1", "विकल्प 2", "विकल्प 3"], "correctAnswer": 3 }
```

- `correctAnswer` is the number from the book's **सही जवाब** column (1, 2 or 3).
- Write a blank as `___`. It is shown as a gold line.
- `"review": "…"` marks a question to check against the printed book. It is still played.
- `"skip": true` keeps a question out of the game.
- A new set is a new object in `"sets"` with `setId`, `title`, `topic` and `questions`.

Run `npm run validate` after editing.

## Gameplay rules (as implemented)

- Questions appear one at a time in book order. A **Shuffle** switch on the home page mixes the order.
- A click locks the answer at once. Further clicks are ignored, and you cannot change your answer, skip, or go back.
- The locked answer turns orange. After 1.4 s it is revealed: **green** means correct (+1 point), and the next question loads about 1.7 s later.
- **Red** means wrong. The correct option turns green, "GAME OVER" appears, and the result screen follows.
- Score = number of correct answers.
- Game state is never saved, so refreshing the page always returns to the home screen.
- Sound is off until the first click (browser autoplay rules). The sound on/off choice is remembered.

## Note on branding

The game copies KBC's gameplay format only: a question panel, lozenge-shaped answer
buttons, a lock-in moment, and sudden-death rules. All visuals, the emblem and the
sounds are original. It uses no KBC logos, music or other assets.
