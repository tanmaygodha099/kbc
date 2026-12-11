import { useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, XCircle } from 'lucide-react';
import Header from '../components/Header.jsx';
import QuestionCard from '../components/QuestionCard.jsx';
import AnswerOption from '../components/AnswerOption.jsx';
import { useQuiz } from '../hooks/useQuiz.js';
import { PHASE } from '../lib/quiz.js';

function optionState(phase, i, selected, correctIdx) {
  if (phase === PHASE.ASKING) return 'idle';
  if (phase === PHASE.LOCKED) return i === selected ? 'locked' : 'dim';
  // revealed
  if (i === correctIdx) return 'correct';
  if (i === selected) return 'wrong';
  return 'dim';
}

export default function Quiz({ set, shuffled, onFinish, onExit }) {
  const finish = useCallback((game) => onFinish(game), [onFinish]);
  const { game, question, choose } = useQuiz(set, { shuffled, onFinish: finish });
  const { phase, selected, index } = game;
  const correctIdx = question.correctAnswer - 1;
  const asking = phase === PHASE.ASKING;
  const showCorrect = phase === PHASE.CORRECT || (phase === PHASE.WON);
  const showWrong = phase === PHASE.WRONG || phase === PHASE.LOST;

  const exit = () => {
    if (window.confirm('क्विज़ छोड़कर मुख्य पृष्ठ पर जाएँ? यह खेल समाप्त हो जाएगा।')) onExit();
  };

  return (
    <div className="min-h-full flex flex-col max-w-5xl mx-auto px-3 sm:px-6 py-3 sm:py-5 gap-4">
      <Header set={set} number={index + 1} total={game.questions.length} score={game.score} onExit={exit} />

      <div className="flex-1 flex flex-col justify-center gap-5 sm:gap-7 py-2">
        <AnimatePresence mode="wait">
          <QuestionCard key={`q-${index}`} number={index + 1} text={question.question} />
        </AnimatePresence>

        <div className="relative min-h-10 flex items-center justify-center" aria-live="assertive">
          <AnimatePresence mode="wait">
            {phase === PHASE.LOCKED && (
              <motion.div key="lock" className="text-gold-100/90 font-semibold tracking-wide"
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                उत्तर लॉक किया गया… <span className="text-white/60 text-sm">(Answer locked)</span>
              </motion.div>
            )}
            {showCorrect && (
              <motion.div key="ok"
                className="flex items-center gap-2 rounded-full px-5 py-2 font-extrabold text-lg sm:text-xl bg-green-600/90 shadow-[0_0_30px_rgba(74,222,128,.6)]"
                initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}>
                <CheckCircle2 /> सही जवाब! · CORRECT ANSWER
              </motion.div>
            )}
            {showWrong && (
              <motion.div key="bad"
                className="flex items-center gap-2 rounded-full px-5 py-2 font-extrabold text-lg sm:text-xl bg-red-600/90 shadow-[0_0_30px_rgba(248,113,113,.6)]"
                initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ opacity: 0 }}>
                <XCircle /> गलत जवाब! · GAME OVER
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div key={`opts-${index}`} className="grid gap-3 sm:gap-4 md:grid-cols-2">
          {question.options.map((opt, i) => (
            <div key={i} className={i === 2 ? 'md:col-span-2 md:w-1/2 md:mx-auto md:px-2' : ''}>
              <AnswerOption
                index={i}
                text={opt}
                state={optionState(phase, i, selected, correctIdx)}
                disabled={!asking}
                onChoose={choose}
                delay={0.25 + i * 0.12}
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
