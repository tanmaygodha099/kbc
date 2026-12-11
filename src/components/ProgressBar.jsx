import { motion } from 'framer-motion';

export default function ProgressBar({ value, total }) {
  const pct = total ? Math.min(100, (value / total) * 100) : 0;
  return (
    <div
      className="h-2.5 w-full rounded-full overflow-hidden"
      style={{ background: 'rgba(255,255,255,.08)', border: '1px solid rgba(245,197,66,.3)' }}
      role="progressbar"
      aria-valuemin={0}
      aria-valuemax={total}
      aria-valuenow={value}
    >
      <motion.div
        className="h-full rounded-full"
        style={{ background: 'linear-gradient(90deg, #c8961e, #ffd966, #fff1b8)', boxShadow: '0 0 12px #f5c542' }}
        initial={false}
        animate={{ width: `${pct}%` }}
        transition={{ type: 'spring', stiffness: 80, damping: 18 }}
      />
    </div>
  );
}
