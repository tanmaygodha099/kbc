import { motion } from 'framer-motion';

const LETTERS = ['A', 'B', 'C'];

/** state: 'idle' | 'locked' | 'correct' | 'wrong' | 'dim' */
export default function AnswerOption({ index, text, state, disabled, onChoose, delay = 0 }) {
  const cls = state === 'idle' ? '' : `option--${state}`;
  return (
    <motion.button
      type="button"
      className={`option ${cls} w-full`}
      disabled={disabled}
      onClick={() => onChoose(index)}
      initial={{ opacity: 0, y: 18 }}
      animate={
        state === 'wrong'
          ? { opacity: 1, y: 0, x: [0, -10, 10, -8, 8, -4, 0] }
          : { opacity: 1, y: 0, x: 0, scale: state === 'correct' ? [1, 1.04, 1] : 1 }
      }
      transition={{ delay: state === 'idle' ? delay : 0, duration: state === 'wrong' ? 0.55 : 0.35 }}
      aria-label={`विकल्प ${LETTERS[index]}: ${text}`}
    >
      <div className="lozenge">
        <div className="lozenge__inner flex items-center gap-3 min-h-[3.75rem] sm:min-h-[4.25rem] pl-8 pr-7 sm:pl-10 py-2.5 text-left">
          <span className="opt-letter font-extrabold text-gold-400 text-lg sm:text-xl shrink-0">
            {LETTERS[index]}:
          </span>
          <span className="opt-text font-semibold text-lg sm:text-xl leading-snug" lang="hi">{text}</span>
        </div>
      </div>
    </motion.button>
  );
}
