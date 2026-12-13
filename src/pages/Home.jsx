import { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Shuffle, CheckCircle2, XCircle, ListOrdered, Ban } from 'lucide-react';
import Emblem from '../components/Emblem.jsx';
import SoundToggle from '../components/SoundToggle.jsx';
import { playableQuestions } from '../lib/quiz.js';

const RULES = [
  { icon: ListOrdered, text: 'एक-एक करके प्रश्न आएँगे, हर प्रश्न के 3 विकल्प।' },
  { icon: CheckCircle2, text: 'सही उत्तर = 1 अंक और अगला प्रश्न।' },
  { icon: XCircle, text: 'एक भी गलत उत्तर = तुरंत GAME OVER।' },
  { icon: Ban, text: 'उत्तर बदलना, प्रश्न छोड़ना या पीछे जाना मना है।' },
];

export default function Home({ sets, initialSetId, initialShuffled, onStart }) {
  const [setId, setSetId] = useState(initialSetId ?? sets[0].setId);
  const [shuffled, setShuffled] = useState(initialShuffled ?? false);
  const main = sets.filter((s) => !s.partial && !s.group);
  const chapters = sets.filter((s) => s.group === 'chapter');
  const extra = sets.filter((s) => s.partial && !s.group);

  const chip = (s) => {
    const n = playableQuestions(s).length;
    return (
      <button key={s.setId} className="set-chip" aria-pressed={setId === s.setId} onClick={() => setSetId(s.setId)}>
        <div className="flex flex-wrap items-baseline justify-between gap-x-2">
          <span className="font-extrabold text-gold-300 whitespace-nowrap">{s.label ?? (s.partial ? s.title.replace('अतिरिक्त ', '') : s.setId)}</span>
          <span className="text-xs text-white/60 whitespace-nowrap">{n} प्रश्न</span>
        </div>
        <div className="text-xs sm:text-[13px] text-white/80 leading-snug mt-0.5">{s.topic}</div>
      </button>
    );
  };

  return (
    <div className="min-h-full flex flex-col">
      <div className="flex justify-end p-3 sm:p-5">
        <SoundToggle />
      </div>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 pb-10 grid lg:grid-cols-[1fr_1.15fr] gap-8 lg:gap-12 items-center">
        <motion.section
          className="flex flex-col items-center text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Emblem size={typeof window !== 'undefined' && window.innerWidth < 640 ? 150 : 210} />
          <h1 className="mt-5 font-display gold-text text-4xl sm:text-6xl leading-tight">धर्म विज्ञान क्विज़</h1>
          <div className="mt-1 text-lg sm:text-2xl font-semibold tracking-[0.2em] text-white/90 uppercase">Dharma Vigyan Quiz</div>
          <div className="mt-2 text-gold-100/80 text-base sm:text-lg">Test Your Knowledge · अपना ज्ञान परखें</div>

          <ul className="mt-6 space-y-2.5 text-left w-full max-w-md">
            {RULES.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-start gap-3 text-white/90">
                <Icon size={20} className="text-gold-400 shrink-0 mt-0.5" />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </motion.section>

        <motion.section
          className="glass rounded-3xl p-5 sm:p-7"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <h2 className="text-xl font-bold text-gold-100 mb-3">प्रश्न-सेट चुनें</h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">{main.map(chip)}</div>

          {chapters.length > 0 && (
            <>
              <h3 className="mt-5 text-sm font-semibold text-gold-100/90">पुस्तक के अन्य अध्याय</h3>
              <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2.5">{chapters.map(chip)}</div>
            </>
          )}

          {extra.length > 0 && (
            <>
              <h3 className="mt-5 text-sm font-semibold text-gold-100/90">अतिरिक्त भाग (पुस्तक के अधूरे पृष्ठ)</h3>
              <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-2.5">{extra.map(chip)}</div>
            </>
          )}

          <label className="mt-5 flex items-center gap-3 cursor-pointer select-none w-fit">
            <input
              type="checkbox"
              className="peer sr-only"
              checked={shuffled}
              onChange={(e) => setShuffled(e.target.checked)}
            />
            <span className="relative h-6 w-11 rounded-full bg-white/15 border border-gold-400/50 transition peer-checked:bg-gold-600 peer-focus-visible:ring-2 peer-focus-visible:ring-gold-300 after:absolute after:top-0.5 after:left-0.5 after:h-[18px] after:w-[18px] after:rounded-full after:bg-white after:transition peer-checked:after:translate-x-5" />
            <Shuffle size={18} className="text-gold-400" />
            <span className="text-white/90">प्रश्नों का क्रम बदलें (Shuffle)</span>
          </label>

          <div className="mt-7 flex justify-center">
            <button className="btn-gold text-xl" onClick={() => onStart(setId, shuffled)}>
              <Play size={22} fill="currentColor" /> START QUIZ
            </button>
          </div>
        </motion.section>
      </main>

      <footer className="text-center text-xs text-white/40 pb-4 px-4">
        प्रश्न: उपाध्याय मुनिश्री १०८ कामकुमारनन्दी जी महाराज द्वारा तैयार “कुन्थु-कनक धर्म-विज्ञान प्रतियोगिता”
      </footer>
    </div>
  );
}
