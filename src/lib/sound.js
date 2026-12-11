// Original sound effects synthesised with the Web Audio API: no audio files, no licensing.
// The AudioContext is only created after the first user click (browsers block autoplay).

let ctx = null;
let enabled = localStorage.getItem('dvq-sound') !== 'off';

export const isSoundOn = () => enabled;
export function setSoundOn(on) {
  enabled = on;
  localStorage.setItem('dvq-sound', on ? 'on' : 'off');
}

function audio() {
  if (!ctx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  }
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}

function tone(freq, start, dur, { type = 'sine', gain = 0.18, slideTo } = {}) {
  const ac = audio();
  if (!ac) return;
  const t = ac.currentTime + start;
  const osc = ac.createOscillator();
  const g = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.02);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  osc.connect(g).connect(ac.destination);
  osc.start(t);
  osc.stop(t + dur + 0.05);
}

const SOUNDS = {
  intro() {
    // rising fanfare
    [261.6, 329.6, 392, 523.3].forEach((f, i) => tone(f, i * 0.16, 0.5, { type: 'triangle', gain: 0.16 }));
    tone(130.8, 0, 1.4, { type: 'sawtooth', gain: 0.05 });
    tone(784, 0.7, 0.9, { type: 'triangle', gain: 0.12 });
  },
  question() {
    // soft "whoosh" + chime
    tone(220, 0, 0.35, { type: 'sine', gain: 0.08, slideTo: 660 });
    tone(880, 0.25, 0.4, { type: 'sine', gain: 0.07 });
  },
  lock() {
    // suspense heartbeat
    tone(110, 0, 0.18, { type: 'sine', gain: 0.25 });
    tone(98, 0.28, 0.22, { type: 'sine', gain: 0.22 });
    tone(110, 0.75, 0.18, { type: 'sine', gain: 0.25 });
  },
  correct() {
    [523.3, 659.3, 784, 1046.5].forEach((f, i) => tone(f, i * 0.09, 0.45, { type: 'triangle', gain: 0.15 }));
  },
  wrong() {
    tone(311, 0, 0.45, { type: 'sawtooth', gain: 0.1, slideTo: 233 });
    tone(233, 0.4, 0.5, { type: 'sawtooth', gain: 0.1, slideTo: 155 });
    tone(155, 0.85, 0.9, { type: 'sawtooth', gain: 0.1, slideTo: 98 });
  },
  victory() {
    const seq = [523.3, 659.3, 784, 659.3, 784, 1046.5, 1318.5];
    seq.forEach((f, i) => tone(f, i * 0.14, 0.5, { type: 'triangle', gain: 0.15 }));
    [523.3, 659.3, 784].forEach((f) => tone(f, 1.0, 1.6, { type: 'sine', gain: 0.08 }));
  },
  click() {
    tone(660, 0, 0.08, { type: 'square', gain: 0.04 });
  },
};

export function play(name) {
  if (!enabled) return;
  try {
    SOUNDS[name]?.();
  } catch {
    /* audio is optional */
  }
}
