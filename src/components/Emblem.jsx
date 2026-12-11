import { motion } from 'framer-motion';

// Original show emblem: a golden wheel with the platform name. Not based on any TV-show logo.
export default function Emblem({ size = 220 }) {
  const spokes = Array.from({ length: 24 }, (_, i) => i * 15);
  return (
    <div className="relative" style={{ width: size, height: size }}>
      <motion.svg
        viewBox="0 0 200 200"
        className="absolute inset-0"
        animate={{ rotate: 360 }}
        transition={{ duration: 60, ease: 'linear', repeat: Infinity }}
      >
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fff3c4" />
            <stop offset=".5" stopColor="#f5c542" />
            <stop offset="1" stopColor="#9c6f12" />
          </linearGradient>
        </defs>
        <circle cx="100" cy="100" r="94" fill="none" stroke="url(#g)" strokeWidth="5" />
        <circle cx="100" cy="100" r="84" fill="none" stroke="url(#g)" strokeWidth="1.5" strokeDasharray="2 5" />
        {spokes.map((a) => (
          <line key={a} x1="100" y1="22" x2="100" y2="34" stroke="url(#g)" strokeWidth="3"
            strokeLinecap="round" transform={`rotate(${a} 100 100)`} />
        ))}
      </motion.svg>
      <div
        className="absolute rounded-full flex flex-col items-center justify-center text-center"
        style={{
          inset: size * 0.2,
          background: 'radial-gradient(circle at 50% 35%, #3a23a8, #140a52 70%)',
          boxShadow: '0 0 40px rgba(245,197,66,.35), inset 0 0 20px rgba(0,0,0,.6)',
          border: '2px solid rgba(245,197,66,.7)',
        }}
      >
        <span className="gold-text font-extrabold leading-tight" style={{ fontSize: size * 0.15 }}>धर्म</span>
        <span className="gold-text font-semibold leading-tight" style={{ fontSize: size * 0.1 }}>विज्ञान</span>
      </div>
    </div>
  );
}
