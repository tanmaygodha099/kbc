import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import {
  PHASE, createGame, selectAnswer, revealAnswer, advance, summary, playableQuestions, currentQuestion,
} from '../src/lib/quiz.js';

const data = JSON.parse(readFileSync(new URL('../src/data/questions.json', import.meta.url), 'utf8'));

const set = {
  setId: 't',
  questions: [
    { id: 1, question: 'q1', options: ['a', 'b', 'c'], correctAnswer: 2 },
    { id: 2, question: 'q2', options: ['a', 'b', 'c'], correctAnswer: 3, skip: true },
    { id: 3, question: 'q3', options: ['a', 'b', 'c'], correctAnswer: 1 },
  ],
};

const play = (g, i) => revealAnswer(selectAnswer(g, i));

test('skipped questions are not played', () => {
  assert.deepEqual(playableQuestions(set).map((q) => q.id), [1, 3]);
});

test('correct answer scores and advances', () => {
  let g = play(createGame(set), 1);
  assert.equal(g.phase, PHASE.CORRECT);
  assert.equal(g.score, 1);
  g = advance(g);
  assert.equal(g.phase, PHASE.ASKING);
  assert.equal(currentQuestion(g).id, 3);
});

test('wrong answer ends the game immediately', () => {
  let g = play(createGame(set), 0);
  assert.equal(g.phase, PHASE.WRONG);
  g = advance(g);
  assert.equal(g.phase, PHASE.LOST);
  // nothing can move the game on after a loss
  assert.equal(selectAnswer(g, 1), g);
  assert.equal(advance(g), g);
  assert.deepEqual(summary(g), { total: 2, attempted: 1, correct: 0, incorrect: 1, score: 0, won: false });
});

test('answer is locked once chosen (no double clicks, no changing)', () => {
  const g = selectAnswer(createGame(set), 0);
  assert.equal(selectAnswer(g, 1), g);
  assert.equal(advance(g), g); // cannot skip ahead before the reveal
});

test('answering everything correctly wins', () => {
  let g = advance(play(createGame(set), 1));
  g = advance(play(g, 0));
  assert.equal(g.phase, PHASE.WON);
  assert.deepEqual(summary(g), { total: 2, attempted: 2, correct: 2, incorrect: 0, score: 2, won: true });
});

test('shuffle keeps every question exactly once', () => {
  const real = data.sets.find((s) => s.setId === '26');
  const g = createGame(real, { shuffled: true });
  assert.equal(new Set(g.questions.map((q) => q.id)).size, playableQuestions(real).length);
});

test('every real set can be won by always picking the stored answer', () => {
  for (const s of data.sets) {
    let g = createGame(s);
    while (g.phase !== PHASE.WON) {
      g = advance(play(g, currentQuestion(g).correctAnswer - 1));
      assert.notEqual(g.phase, PHASE.LOST);
    }
    assert.equal(g.score, playableQuestions(s).length);
  }
});
