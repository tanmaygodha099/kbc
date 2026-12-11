import { useEffect, useRef } from 'react';

// Lightweight canvas confetti for the celebration screen.
export default function Confetti({ duration = 6000 }) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const canvas = ref.current;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const resize = () => {
      canvas.width = innerWidth * dpr;
      canvas.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    addEventListener('resize', resize);

    const colors = ['#f5c542', '#ffe08a', '#ffffff', '#a78bfa', '#38bdf8', '#f472b6', '#4ade80'];
    const make = (burst) => ({
      x: burst ? innerWidth / 2 : Math.random() * innerWidth,
      y: burst ? innerHeight * 0.45 : -20,
      vx: burst ? (Math.random() - 0.5) * 16 : (Math.random() - 0.5) * 2,
      vy: burst ? -Math.random() * 14 - 4 : Math.random() * 2 + 2,
      w: Math.random() * 8 + 5,
      h: Math.random() * 5 + 3,
      r: Math.random() * Math.PI,
      vr: (Math.random() - 0.5) * 0.3,
      c: colors[(Math.random() * colors.length) | 0],
    });
    let parts = Array.from({ length: 160 }, () => make(true));
    const start = performance.now();
    let raf;
    const tick = (now) => {
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      if (now - start < duration && parts.length < 420) parts.push(make(false), make(false));
      parts = parts.filter((p) => p.y < innerHeight + 30);
      for (const p of parts) {
        p.vy += 0.18;
        p.vx *= 0.99;
        p.x += p.vx;
        p.y += Math.min(p.vy, 7);
        p.r += p.vr;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.r);
        ctx.fillStyle = p.c;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.abs(Math.cos(p.r * 2)) + 1);
        ctx.restore();
      }
      if (parts.length) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('resize', resize);
    };
  }, [duration]);

  return <canvas ref={ref} className="fixed inset-0 z-50 pointer-events-none" aria-hidden="true" />;
}
