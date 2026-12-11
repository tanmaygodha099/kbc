import { Home, Trophy } from 'lucide-react';
import ProgressBar from './ProgressBar.jsx';
import SoundToggle from './SoundToggle.jsx';

export default function Header({ set, number, total, score, onExit }) {
  return (
    <header className="glass rounded-2xl px-4 py-3 sm:px-6 sm:py-4">
      <div className="flex items-center justify-between gap-3">
        <button onClick={onExit} className="btn-ghost !px-3 !py-2 text-sm" aria-label="मुख्य पृष्ठ पर जाएँ">
          <Home size={18} />
          <span className="hidden sm:inline">मुख्य पृष्ठ</span>
        </button>

        <div className="text-center min-w-0">
          <div className="text-xs sm:text-sm text-gold-300/80 truncate">{set.title} · {set.topic}</div>
          <div className="font-extrabold text-lg sm:text-2xl tracking-wide">
            प्रश्न <span className="gold-text">{number}</span>
            <span className="text-white/60"> / {total}</span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <div
            className="flex items-center gap-1.5 rounded-full px-3 py-1.5 font-bold"
            style={{ background: 'rgba(245,197,66,.15)', border: '1px solid rgba(245,197,66,.5)' }}
            aria-label={`अंक ${score}`}
          >
            <Trophy size={16} className="text-gold-400" />
            <span className="text-gold-100">{score}</span>
          </div>
          <SoundToggle />
        </div>
      </div>
      <div className="mt-3">
        <ProgressBar value={number - 1} total={total} />
      </div>
    </header>
  );
}
