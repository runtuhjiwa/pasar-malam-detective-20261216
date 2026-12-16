// Tiny WebAudio synth: no audio files, everything is generated.
let ctx = null;
let muted = false;

function ac() {
  if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
  if (ctx.state === 'suspended') ctx.resume();
  return ctx;
}
export function setMuted(m) { muted = m; }
export function isMuted() { return muted; }

function tone(freq, dur, type = 'sine', vol = 0.16, when = 0, slideTo = null) {
  if (muted) return;
  const a = ac(), t = a.currentTime + when;
  const o = a.createOscillator(), g = a.createGain();
  o.type = type; o.frequency.setValueAtTime(freq, t);
  if (slideTo) o.frequency.exponentialRampToValueAtTime(slideTo, t + dur);
  g.gain.setValueAtTime(0, t);
  g.gain.linearRampToValueAtTime(vol, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(a.destination);
  o.start(t); o.stop(t + dur + 0.05);
}

export const sfx = {
  found(streak = 1) { // rising chime, higher with streak
    const base = 660 + Math.min(streak, 6) * 60;
    tone(base, 0.16, 'sine', 0.18);
    tone(base * 1.335, 0.2, 'sine', 0.16, 0.07);
    tone(base * 2, 0.28, 'triangle', 0.12, 0.14);
  },
  wrong() { tone(180, 0.22, 'square', 0.07, 0, 120); },
  hint() { tone(980, 0.14, 'triangle', 0.12); tone(1318, 0.2, 'triangle', 0.1, 0.09); },
  tick() { tone(1200, 0.05, 'square', 0.045); },
  click() { tone(520, 0.07, 'triangle', 0.1); },
  levelClear() { [523, 659, 784, 1046].forEach((f, i) => tone(f, 0.26, 'triangle', 0.15, i * 0.1)); },
  gameOver() { [392, 330, 262].forEach((f, i) => tone(f, 0.32, 'triangle', 0.14, i * 0.16)); },
  win() { [523, 659, 784, 1046, 784, 1046, 1318].forEach((f, i) => tone(f, 0.3, 'triangle', 0.15, i * 0.12)); },
};
