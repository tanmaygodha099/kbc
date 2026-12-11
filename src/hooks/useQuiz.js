import { useCallback, useEffect, useRef, useState } from 'react';
import { PHASE, createGame, selectAnswer, revealAnswer, advance, currentQuestion } from '../lib/quiz.js';
import { play } from '../lib/sound.js';

// How long each stage of an answer lasts (ms).
export const TIMING = { lock: 1400, correct: 1700, wrong: 2800 };

/**
 * Runs one game. The pure reducer functions in lib/quiz.js decide what is allowed;
 * this hook only adds the timed transitions and sounds.
 */
export function useQuiz(set, { shuffled, onFinish }) {
  const [game, setGame] = useState(() => createGame(set, { shuffled }));
  const timer = useRef(null);
  const finished = useRef(false);

  useEffect(() => () => clearTimeout(timer.current), []);

  // Question appears
  useEffect(() => {
    if (game.phase === PHASE.ASKING) play('question');
  }, [game.index, game.phase]);

  // Timed transitions after a choice
  useEffect(() => {
    clearTimeout(timer.current);
    if (game.phase === PHASE.LOCKED) {
      play('lock');
      timer.current = setTimeout(() => setGame(revealAnswer), TIMING.lock);
    } else if (game.phase === PHASE.CORRECT) {
      play('correct');
      timer.current = setTimeout(() => setGame(advance), TIMING.correct);
    } else if (game.phase === PHASE.WRONG) {
      play('wrong');
      timer.current = setTimeout(() => setGame(advance), TIMING.wrong);
    } else if ((game.phase === PHASE.WON || game.phase === PHASE.LOST) && !finished.current) {
      finished.current = true;
      onFinish(game);
    }
  }, [game, onFinish]);

  // selectAnswer ignores every click after the first, so double clicks cannot change the answer.
  const choose = useCallback((i) => setGame((g) => selectAnswer(g, i)), []);

  return { game, question: currentQuestion(game), choose };
}
