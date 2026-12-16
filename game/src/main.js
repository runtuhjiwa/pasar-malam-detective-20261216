// Pasar Malam Detective — game flow: levels, timer, lives, hints, scoring.
import { pasarMalam, pantaiSenja } from './scenes-fair.js';
import { stasiunPagi, tamanBunga } from './scenes-town.js';
import { dapurNenek, ruangKelas } from './scenes-home.js';
import { sfx, setMuted, isMuted } from './audio.js';

const LEVELS = [pasarMalam, pantaiSenja, stasiunPagi, tamanBunga, dapurNenek, ruangKelas];
const $ = (id) => document.getElementById(id);
const cvA = $('cvA'), cvB = $('cvB');
const ctxA = cvA.getContext('2d'), ctxB = cvB.getContext('2d');

const G = {
  level: 0, found: new Set(), score: 0, lives: 3, streak: 0,
  timeLeft: 0, timeTotal: 0, playing: false, hintIdx: -1, hintUntil: 0,
  particles: [], ripples: [], lastFindAt: 0, startedAt: 0, totalFound: 0,
  best: Number(localStorage.getItem('pmd-best') || 0),
};
const scene = () => LEVELS[G.level];
const left = () => scene().diffs.length - G.found.size;

function fmtTime(s) {
  s = Math.max(0, Math.ceil(s));
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

function renderHUD() {
  $('levelVal').textContent = `${G.level + 1} / ${LEVELS.length}`;
  $('leftVal').textContent = left();
  $('scoreVal').textContent = G.score.toLocaleString();
  $('streakVal').textContent = `×${1 + Math.min(G.streak, 5)}`;
  $('livesVal').textContent = '❤️'.repeat(Math.max(0, G.lives)) + '🖤'.repeat(Math.max(0, 3 - G.lives));
  $('timeVal').textContent = fmtTime(G.timeLeft);
  document.querySelector('.stat.timer').classList.toggle('low', G.playing && G.timeLeft <= 20);
  $('timerFill').style.width = `${G.timeTotal ? (G.timeLeft / G.timeTotal) * 100 : 100}%`;
  $('sceneSub').textContent = `${scene().name} — ${scene().sub}`;
  $('foundDots').innerHTML = scene().diffs
    .map((_, i) => `<span class="dot ${G.found.has(i) ? 'on' : ''}">✓</span>`).join('');
  $('levelDots').innerHTML = LEVELS
    .map((s, i) => `<span class="ldot ${i === G.level ? 'cur' : i < G.level ? 'done' : ''}">${i + 1}. ${s.name}</span>`).join('');
  $('hintBtn').disabled = !G.playing || left() === 0;
}

let toastTimer = 0;
function toast(msg) {
  const t = $('toast'); t.textContent = msg; t.classList.add('show');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('show'), 1900);
}
function say(msg) { $('msg').textContent = msg; }

function drawPanel(c, v, now) {
  scene().draw(c, v);
  // found markers: gold ring + check badge on BOTH panels
  for (const i of G.found) {
    const d = scene().diffs[i];
    c.beginPath(); c.arc(d.x, d.y, d.r * 0.72, 0, Math.PI * 2);
    c.strokeStyle = '#ffd23f'; c.lineWidth = 6; c.stroke();
    c.beginPath(); c.arc(d.x, d.y, d.r * 0.72, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 2; c.setLineDash([10, 8]); c.stroke(); c.setLineDash([]);
    c.beginPath(); c.arc(d.x + d.r * 0.55, d.y - d.r * 0.55, 17, 0, Math.PI * 2);
    c.fillStyle = '#3ec6b8'; c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 3; c.stroke();
    c.fillStyle = '#07332e'; c.font = '900 20px "Trebuchet MS", sans-serif';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('✓', d.x + d.r * 0.55, d.y - d.r * 0.55 + 1);
  }
  // hint pulse
  if (G.hintIdx >= 0 && now < G.hintUntil && !G.found.has(G.hintIdx)) {
    const d = scene().diffs[G.hintIdx];
    const p = 0.5 + 0.5 * Math.sin(now / 160);
    c.beginPath(); c.arc(d.x, d.y, d.r * (0.9 + p * 0.45), 0, Math.PI * 2);
    c.strokeStyle = `rgba(255,93,115,${0.95 - p * 0.4})`; c.lineWidth = 7; c.stroke();
    c.font = '34px sans-serif'; c.textAlign = 'center';
    c.fillText('💡', d.x, d.y - d.r - 16 - p * 8);
  }
  // wrong-click ripples
  G.ripples = G.ripples.filter((r) => now - r.at < 550);
  for (const r of G.ripples) {
    if (r.panel !== v) continue;
    const t = (now - r.at) / 550;
    c.beginPath(); c.arc(r.x, r.y, 12 + t * 46, 0, Math.PI * 2);
    c.strokeStyle = `rgba(255,60,80,${1 - t})`; c.lineWidth = 6; c.stroke();
    c.strokeStyle = `rgba(255,60,80,${1 - t})`; c.lineWidth = 7; c.lineCap = 'round';
    const s = 15;
    c.beginPath();
    c.moveTo(r.x - s, r.y - s); c.lineTo(r.x + s, r.y + s);
    c.moveTo(r.x + s, r.y - s); c.lineTo(r.x - s, r.y + s); c.stroke();
  }
  // confetti particles on finds
  for (const p of G.particles) {
    if (p.panel !== v) continue;
    c.save(); c.translate(p.x, p.y); c.rotate(p.rot);
    c.fillStyle = p.col; c.globalAlpha = Math.max(0, p.life);
    c.fillRect(-5, -3, 10, 6); c.restore();
  }
  c.globalAlpha = 1;
}

let lastTickSecond = -1;
function loop(now) {
  if (G.playing) {
    G.timeLeft -= 1 / 60;
    const sec = Math.ceil(G.timeLeft);
    if (sec !== lastTickSecond) {
      lastTickSecond = sec;
      if (sec <= 10 && sec > 0) sfx.tick();
      renderHUD();
    }
    if (G.timeLeft <= 0) { G.timeLeft = 0; gameOver('⏰ Time up!'); }
  }
  for (const p of G.particles) {
    p.x += p.vx; p.y += p.vy; p.vy += 0.22; p.rot += p.vr; p.life -= 0.016;
  }
  G.particles = G.particles.filter((p) => p.life > 0);
  drawPanel(ctxA, 0, now);
  drawPanel(ctxB, 1, now);
  requestAnimationFrame(loop);
}

function burst(x, y) {
  const cols = ['#ffd23f', '#ff5d73', '#3ec6b8', '#5d8bff', '#c65dff'];
  for (const panel of [0, 1]) {
    for (let i = 0; i < 26; i++) {
      const a = Math.random() * Math.PI * 2, sp = 2 + Math.random() * 5;
      G.particles.push({
        panel, x, y, vx: Math.cos(a) * sp, vy: Math.sin(a) * sp - 3,
        rot: Math.random() * 6, vr: (Math.random() - 0.5) * 0.4,
        col: cols[i % cols.length], life: 1,
      });
    }
  }
}

function startLevel(idx, keepScore = true) {
  G.level = idx;
  G.found = new Set(); G.lives = 3; G.streak = 0;
  G.timeTotal = scene().time; G.timeLeft = scene().time;
  G.hintIdx = -1; G.particles = []; G.ripples = [];
  G.playing = true; G.lastFindAt = performance.now();
  if (!keepScore) { G.score = 0; G.totalFound = 0; }
  $('overlay').classList.remove('show');
  say(`Level ${idx + 1}: ${scene().name} — find ${scene().diffs.length} differences!`);
  renderHUD();
}

function showOverlay(emoji, title, html, btn) {
  $('ovEmoji').textContent = emoji;
  $('ovTitle').textContent = title;
  $('ovText').innerHTML = html;
  $('ovBtn').innerHTML = btn;
  $('ovLevels').innerHTML = LEVELS
    .map((s, i) => `<span class="ldot ${i < G.level ? 'done' : i === G.level ? 'cur' : ''}">${i + 1}. ${s.name}</span>`).join('');
  $('overlay').classList.add('show');
}

let overlayAction = () => startLevel(0, false);
function levelClear() {
  G.playing = false;
  const bonus = Math.round(G.timeLeft) * 10;
  G.score += bonus;
  sfx.levelClear(); renderHUD();
  const last = G.level === LEVELS.length - 1;
  if (last) {
    sfx.win();
    const isBest = G.score > G.best;
    if (isBest) { G.best = G.score; localStorage.setItem('pmd-best', String(G.best)); }
    showOverlay('🏆', 'Master Detective!',
      `You found all <b>36 differences</b> across six scenes!<br>
       Final score <b>${G.score.toLocaleString()}</b> (time bonus +${bonus})${isBest ? ' — <b>new best!</b> 🎉' : `<br>Best score: ${G.best.toLocaleString()}`}`,
      '↺&nbsp; Play again');
    overlayAction = () => startLevel(0, false);
  } else {
    showOverlay('🎉', `${scene().name} cleared!`,
      `All ${scene().diffs.length} differences found with ${fmtTime(G.timeLeft)} to spare.<br>
       Time bonus <b>+${bonus}</b> · Score <b>${G.score.toLocaleString()}</b><br>
       Next: <b>${LEVELS[G.level + 1].name}</b> — ${LEVELS[G.level + 1].sub.toLowerCase()}.`,
      `▶&nbsp; Level ${G.level + 2}: ${LEVELS[G.level + 1].name}`);
    overlayAction = () => startLevel(G.level + 1);
  }
}

function gameOver(reason) {
  G.playing = false;
  sfx.gameOver(); renderHUD();
  showOverlay('🕵️', reason,
    `${left()} difference${left() === 1 ? '' : 's'} stayed hidden in <b>${scene().name}</b>.<br>
     Score so far <b>${G.score.toLocaleString()}</b> · Best <b>${Math.max(G.best, G.score).toLocaleString()}</b><br>
     Tip: scan row by row — sky, middle, ground — on both panels.`,
    `↺&nbsp; Retry ${scene().name}`);
  overlayAction = () => startLevel(G.level);
}

function onClick(panel) {
  return (ev) => {
    if (!G.playing) return;
    const rect = ev.currentTarget.getBoundingClientRect();
    const x = (ev.clientX - rect.left) / rect.width * 800;
    const y = (ev.clientY - rect.top) / rect.height * 600;
    const diffs = scene().diffs;
    let hit = -1, bestD = 1e9;
    diffs.forEach((d, i) => {
      if (G.found.has(i)) return;
      const dist = Math.hypot(x - d.x, y - d.y);
      if (dist <= d.r && dist < bestD) { bestD = dist; hit = i; }
    });
    if (hit >= 0) {
      G.found.add(hit); G.totalFound++;
      const fast = performance.now() - G.lastFindAt < 9000;
      G.streak = fast ? G.streak + 1 : 0;
      G.lastFindAt = performance.now();
      const pts = 100 * (1 + Math.min(G.streak, 5));
      G.score += pts;
      if (G.hintIdx === hit) G.hintIdx = -1;
      sfx.found(G.streak);
      burst(diffs[hit].x, diffs[hit].y);
      toast(`✓ Found: ${diffs[hit].label}  +${pts}`);
      say(left() ? `${left()} to go — keep scanning!` : 'That was the last one!');
      renderHUD();
      if (left() === 0) setTimeout(levelClear, 650);
    } else {
      G.lives--; G.streak = 0; G.timeLeft = Math.max(0, G.timeLeft - 5);
      G.ripples.push({ panel, x, y, at: performance.now() });
      sfx.wrong();
      toast('✗ Not a difference — −1 life, −5s');
      renderHUD();
      if (G.lives <= 0) setTimeout(() => gameOver('💔 Out of lives!'), 450);
    }
  };
}
cvA.addEventListener('click', onClick(0));
cvB.addEventListener('click', onClick(1));

function useHint() {
  if (!G.playing || left() === 0) return;
  const remaining = scene().diffs.map((_, i) => i).filter((i) => !G.found.has(i));
  G.hintIdx = remaining[Math.floor(Math.random() * remaining.length)];
  G.hintUntil = performance.now() + 2600;
  G.score = Math.max(0, G.score - 150);
  sfx.hint(); say('💡 Look where the pink ring pulses… (−150 pts)');
  renderHUD();
}
$('hintBtn').addEventListener('click', useHint);
$('restartBtn').addEventListener('click', () => { sfx.click(); startLevel(G.level); });
$('soundBtn').addEventListener('click', () => {
  setMuted(!isMuted());
  $('soundBtn').textContent = isMuted() ? '🔇' : '🔊';
  if (!isMuted()) sfx.click();
});
$('ovBtn').addEventListener('click', () => { sfx.click(); overlayAction(); });
window.addEventListener('keydown', (e) => {
  const k = e.key.toLowerCase();
  if (k === 'h') useHint();
  else if (k === 'r' && G.playing) startLevel(G.level);
  else if (k === 'm') $('soundBtn').click();
  else if (k === ' ' && $('overlay').classList.contains('show')) { e.preventDefault(); overlayAction(); }
});

// Demo hook for screenshots: ?demo=level,foundCount,hint
const demo = new URLSearchParams(location.search).get('demo');
if (demo) {
  const [lv, fc, hint] = demo.split(',').map(Number);
  G.score = 1450; G.level = Math.min(lv || 0, LEVELS.length - 1);
  startLevel(G.level);
  for (let i = 0; i < Math.min(fc || 0, scene().diffs.length - 1); i++) G.found.add(i);
  G.streak = 2; G.timeLeft = scene().time * 0.62;
  if (hint) { G.hintIdx = fc || 0; G.hintUntil = performance.now() + 60000; }
  renderHUD();
} else {
  G.timeTotal = scene().time; G.timeLeft = scene().time;
  renderHUD();
}
requestAnimationFrame(loop);
