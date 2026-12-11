// Pure quiz logic: no React, no timers. Tested by tests/quiz.test.mjs.

export const PHASE = {
  ASKING: 'asking', // waiting for the player to choose
  LOCKED: 'locked', // answer locked in, suspense before reveal
  CORRECT: 'correct', // revealed: right answer
  WRONG: 'wrong', // revealed: wrong answer (game will end)
  WON: 'won', // all questions answered correctly
  LOST: 'lost', // game over after a wrong answer
};

/** Questions of a set that are fit to play (entries marked `skip` are left out). */
export function playableQuestions(set) {
  return set.questions.filter(
    (q) =>
      !q.skip &&
      Array.isArray(q.options) &&
      q.options.length === 3 &&
      [1, 2, 3].includes(q.correctAnswer),
  );
}

export function shuffle(list, random = Math.random) {
  const a = [...list];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function createGame(set, { shuffled = false, random = Math.random } = {}) {
  const base = playableQuestions(set);
  return {
    setId: set.setId,
    questions: shuffled ? shuffle(base, random) : base,
    index: 0,
    score: 0,
    selected: null, // 0-based option index the player chose
    phase: PHASE.ASKING,
  };
}

export const currentQuestion = (game) => game.questions[game.index];

/** Player picks an option (0-based). Ignored unless we are waiting for an answer. */
export function selectAnswer(game, optionIndex) {
  if (game.phase !== PHASE.ASKING) return game;
  if (![0, 1, 2].includes(optionIndex)) return game;
  return { ...game, selected: optionIndex, phase: PHASE.LOCKED };
}

/** Reveal the locked answer. correctAnswer in the data is 1-based. */
export function revealAnswer(game) {
  if (game.phase !== PHASE.LOCKED) return game;
  const right = game.selected === currentQuestion(game).correctAnswer - 1;
  return right
    ? { ...game, phase: PHASE.CORRECT, score: game.score + 1 }
    : { ...game, phase: PHASE.WRONG };
}

/** After a reveal: go to the next question, or finish the game. */
export function advance(game) {
  if (game.phase === PHASE.WRONG) return { ...game, phase: PHASE.LOST };
  if (game.phase !== PHASE.CORRECT) return game;
  if (game.index + 1 >= game.questions.length) return { ...game, phase: PHASE.WON };
  return { ...game, index: game.index + 1, selected: null, phase: PHASE.ASKING };
}

export function summary(game) {
  const attempted =
    game.phase === PHASE.ASKING ? game.index : game.index + 1;
  return {
    total: game.questions.length,
    attempted,
    correct: game.score,
    incorrect: game.phase === PHASE.LOST || game.phase === PHASE.WRONG ? 1 : 0,
    score: game.score,
    won: game.phase === PHASE.WON,
  };
}
