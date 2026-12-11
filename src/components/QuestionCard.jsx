import { motion } from 'framer-motion';

// Large question panel. Blanks written as ___ in the data are shown as a gold gap.
export default function QuestionCard({ number, text }) {
  const parts = text.split('___');
  return (
    <motion.div
      className="rail"
      initial={{ opacity: 0, scaleX: 0.6 }}
      animate={{ opacity: 1, scaleX: 1 }}
      exit={{ opacity: 0, scaleX: 0.6 }}
      transition={{ duration: 0.45, ease: 'easeOut' }}
    >
      <div className="lozenge mx-auto w-full" style={{ filter: 'drop-shadow(0 0 22px rgba(110,80,255,.45))' }}>
        <div className="lozenge__inner flex items-center justify-center min-h-[7.5rem] sm:min-h-[9rem] px-10 sm:px-16 py-5">
          <p className="text-center font-semibold text-xl sm:text-2xl lg:text-[1.75rem] leading-relaxed" lang="hi">
            <span className="sr-only">प्रश्न {number}: </span>
            {parts.map((p, i) => (
              <span key={i}>
                {p}
                {i < parts.length - 1 && (
                  <span className="inline-block align-middle mx-1 w-16 sm:w-20 border-b-2 border-gold-400" aria-label="रिक्त स्थान" />
                )}
              </span>
            ))}
          </p>
        </div>
      </div>
    </motion.div>
  );
}
