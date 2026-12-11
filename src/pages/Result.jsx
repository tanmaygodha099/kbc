import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Home as HomeIcon, Crown, Frown } from 'lucide-react';
import ResultScreen from '../components/ResultScreen.jsx';
import Confetti from '../components/Confetti.jsx';
import { play } from '../lib/sound.js';

export default function Result({ result, set, onPlayAgain, onHome }) {
  const { stats, lastQuestion, selected } = result;
  const won = stats.won;

  useEffect(() => {
    if (won) play('victory');
  }, [won]);

  return (
    <div className="min-h-full flex items-center justify-center px-4 py-8">
      {won && <Confetti />}
      <motion.div
        className="glass rounded-3xl w-full max-w-xl p-6 sm:p-9 text-center"
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 120, damping: 16 }}
      >
        <motion.div
          className="mx-auto mb-3 flex h-20 w-20 items-center justify-center rounded-full"
          style={{
            background: won ? 'radial-gradient(circle, #ffe08a, #c8961e)' : 'radial-gradient(circle, #f87171, #7f1d1d)',
            boxShadow: won ? '0 0 50px rgba(245,197,66,.6)' : '0 0 40px rgba(248,113,113,.45)',
          }}
          animate={won ? { rotate: [0, -8, 8, -4, 0], scale: [1, 1.1, 1] } : { y: [0, -4, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, repeatDelay: 1 }}
        >
          {won ? <Crown size={42} className="text-[#3b2300]" /> : <Frown size={42} className="text-white" />}
        </motion.div>

        {won ? (
          <>
            <h1 className="font-display gold-text text-4xl sm:text-5xl">बधाई हो!</h1>
            <div className="text-2xl sm:text-3xl font-extrabold tracking-wider mt-1">CONGRATULATIONS!</div>
            <p className="mt-2 text-white/85">आपने {set.title} के सभी प्रश्नों के सही उत्तर दिए।<br />You have successfully completed the quiz!</p>
          </>
        ) : (
          <>
            <h1 className="text-4xl sm:text-5xl font-extrabold tracking-wider text-red-400 drop-shadow-[0_0_18px_rgba(248,113,113,.6)]">GAME OVER!</h1>
            <p className="mt-2 text-white/85">अगली बार के लिए शुभकामनाएँ। · Better luck next time.</p>
          </>
        )}

        {!won && lastQuestion && (
          <div className="mt-5 text-left rounded-xl p-4" style={{ background: 'rgba(10,5,45,.6)', border: '1px solid rgba(255,255,255,.12)' }}>
            <div className="text-sm text-white/60 mb-1">प्रश्न {stats.attempted}</div>
            <div className="font-semibold" lang="hi">{lastQuestion.question.replaceAll('___', '_____')}</div>
            <div className="mt-2 text-sm">
              <div className="text-red-300">आपका उत्तर: {lastQuestion.options[selected]}</div>
              <div className="text-green-300">सही उत्तर: {lastQuestion.options[lastQuestion.correctAnswer - 1]}</div>
            </div>
          </div>
        )}

        <h2 className="mt-6 mb-3 text-gold-100 font-bold">आपका प्रदर्शन · Your Performance</h2>
        <ResultScreen stats={stats} />

        <div className="mt-7 flex flex-col sm:flex-row gap-3 justify-center">
          <button className="btn-gold" onClick={onPlayAgain} autoFocus>
            <RotateCcw size={20} /> PLAY AGAIN
          </button>
          <button className="btn-ghost" onClick={onHome}>
            <HomeIcon size={20} /> BACK TO HOMEPAGE
          </button>
        </div>
      </motion.div>
    </div>
  );
}
