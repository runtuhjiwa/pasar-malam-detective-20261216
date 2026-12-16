// Small canvas drawing helpers shared by every scene painter.
// All scenes are drawn in an 800x600 logical space.

export function rr(c, x, y, w, h, r) {
  c.beginPath();
  c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r);
  c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r);
  c.arcTo(x, y, x + w, y, r);
  c.closePath();
}
export function circ(c, x, y, r, fill) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function ell(c, x, y, rx, ry, fill, rot = 0) {
  c.beginPath(); c.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
}
export function rect(c, x, y, w, h, fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
export function tri(c, x1, y1, x2, y2, x3, y3, fill) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.lineTo(x3, y3); c.closePath();
  c.fillStyle = fill; c.fill();
}
export function line(c, x1, y1, x2, y2, stroke, w = 3) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = w; c.lineCap = 'round'; c.stroke();
}
export function grad(c, y0, y1, stops) {
  const g = c.createLinearGradient(0, y0, 0, y1);
  for (const [o, col] of stops) g.addColorStop(o, col);
  return g;
}
export function text(c, s, x, y, size, fill, align = 'center', weight = 800) {
  c.fillStyle = fill;
  c.font = `${weight} ${size}px "Trebuchet MS", Verdana, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle';
  c.fillText(s, x, y);
}
// Deterministic pseudo-random from a seed, so both panels match exactly.
export function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}
export function star(c, x, y, r, fill) {
  c.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + i * Math.PI / 5;
    const rad = i % 2 ? r * 0.45 : r;
    const px = x + Math.cos(a) * rad, py = y + Math.sin(a) * rad;
    i ? c.lineTo(px, py) : c.moveTo(px, py);
  }
  c.closePath(); c.fillStyle = fill; c.fill();
}
export function heart(c, x, y, s, fill) {
  c.beginPath();
  c.moveTo(x, y + s * 0.9);
  c.bezierCurveTo(x - s * 1.4, y, x - s * 0.7, y - s * 1.1, x, y - s * 0.35);
  c.bezierCurveTo(x + s * 0.7, y - s * 1.1, x + s * 1.4, y, x, y + s * 0.9);
  c.fillStyle = fill; c.fill();
}
export function flower(c, x, y, r, petal, center) {
  for (let i = 0; i < 5; i++) {
    const a = i * Math.PI * 2 / 5 - Math.PI / 2;
    circ(c, x + Math.cos(a) * r, y + Math.sin(a) * r, r * 0.72, petal);
  }
  circ(c, x, y, r * 0.55, center);
}
export function tree(c, x, y, s, leaf = '#2e9e5b', trunk = '#7a4a2b') {
  rect(c, x - 7 * s, y - 70 * s, 14 * s, 70 * s, trunk);
  circ(c, x, y - 105 * s, 46 * s, leaf);
  circ(c, x - 36 * s, y - 78 * s, 32 * s, leaf);
  circ(c, x + 36 * s, y - 78 * s, 32 * s, leaf);
  circ(c, x - 14 * s, y - 118 * s, 16 * s, 'rgba(255,255,255,.18)');
}
export function cloud(c, x, y, s, fill = 'rgba(255,255,255,.92)') {
  ell(c, x, y, 46 * s, 20 * s, fill);
  ell(c, x - 30 * s, y + 6 * s, 30 * s, 15 * s, fill);
  ell(c, x + 32 * s, y + 6 * s, 32 * s, 16 * s, fill);
  ell(c, x + 2 * s, y - 12 * s, 30 * s, 18 * s, fill);
}
export function person(c, x, y, s, shirt, skin = '#f2c79b', hair = '#33241c') {
  // y = feet
  line(c, x - 8 * s, y, x - 6 * s, y - 34 * s, '#3b4a6b', 9 * s);
  line(c, x + 8 * s, y, x + 6 * s, y - 34 * s, '#3b4a6b', 9 * s);
  rr(c, x - 15 * s, y - 72 * s, 30 * s, 42 * s, 10 * s); c.fillStyle = shirt; c.fill();
  line(c, x - 15 * s, y - 64 * s, x - 26 * s, y - 38 * s, shirt, 9 * s);
  line(c, x + 15 * s, y - 64 * s, x + 26 * s, y - 38 * s, shirt, 9 * s);
  circ(c, x, y - 88 * s, 17 * s, skin);
  c.beginPath(); c.arc(x, y - 92 * s, 17 * s, Math.PI, Math.PI * 2); c.fillStyle = hair; c.fill();
  circ(c, x - 6 * s, y - 87 * s, 2.2 * s, '#26221f');
  circ(c, x + 6 * s, y - 87 * s, 2.2 * s, '#26221f');
  c.beginPath(); c.arc(x, y - 81 * s, 6 * s, 0.15 * Math.PI, 0.85 * Math.PI);
  c.strokeStyle = '#26221f'; c.lineWidth = 2 * s; c.stroke();
}
export function cat(c, x, y, s, fur = '#f39c3d') {
  ell(c, x, y - 14 * s, 26 * s, 16 * s, fur);                 // body
  circ(c, x + 24 * s, y - 30 * s, 15 * s, fur);               // head
  tri(c, x + 12 * s, y - 40 * s, x + 16 * s, y - 54 * s, x + 22 * s, y - 42 * s, fur);
  tri(c, x + 28 * s, y - 42 * s, x + 36 * s, y - 54 * s, x + 38 * s, y - 38 * s, fur);
  c.beginPath(); c.arc(x - 26 * s, y - 22 * s, 16 * s, Math.PI * 0.9, Math.PI * 1.9);
  c.strokeStyle = fur; c.lineWidth = 7 * s; c.lineCap = 'round'; c.stroke();
  circ(c, x + 19 * s, y - 31 * s, 2.4 * s, '#26221f');
  circ(c, x + 30 * s, y - 31 * s, 2.4 * s, '#26221f');
  line(c, x - 6 * s, y - 28 * s, x - 6 * s, y - 8 * s, 'rgba(0,0,0,.18)', 4 * s);
  line(c, x + 6 * s, y - 28 * s, x + 6 * s, y - 8 * s, 'rgba(0,0,0,.18)', 4 * s);
}
