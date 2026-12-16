// Scenes 1-2: Pasar Malam (night fair) and Pantai Senja (sunset beach).
// draw(c, v): v=0 is the original panel, v=1 applies every difference.
import { rr, circ, ell, rect, tri, line, grad, text, rng, star, heart, flower, cloud, person } from './draw-helpers.js';

function lanternString(c, y, sag, colors, skip = -1) {
  c.beginPath(); c.moveTo(-10, y);
  c.quadraticCurveTo(400, y + sag * 2, 810, y);
  c.strokeStyle = 'rgba(20,16,40,.8)'; c.lineWidth = 3; c.stroke();
  for (let i = 0; i < 9; i++) {
    if (i === skip) continue;
    const t = (i + 0.5) / 9;
    const x = -10 + 820 * t;
    const yy = y + sag * 2 * 2 * t * (1 - t) + 16;
    circ(c, x, yy, 17, 'rgba(255,210,90,.28)');
    ell(c, x, yy, 11, 14, colors[i % colors.length]);
    line(c, x, yy - 20, x, yy - 13, '#241a3a', 3);
    line(c, x - 7, yy - 10, x - 7, yy + 10, 'rgba(0,0,0,.18)', 2);
    line(c, x + 7, yy - 10, x + 7, yy + 10, 'rgba(0,0,0,.18)', 2);
  }
}

export const pasarMalam = {
  id: 'pasar', name: 'Pasar Malam', sub: 'Night fair under the ferris wheel', time: 150,
  diffs: [
    { x: 672, y: 84, r: 52, label: 'the moon changed shape' },
    { x: 343, y: 288, r: 58, label: 'a ferris-wheel cabin changed colour' },
    { x: 455, y: 118, r: 46, label: 'a lantern went missing' },
    { x: 96, y: 452, r: 56, label: 'the balloon bunch lost a balloon' },
    { x: 612, y: 430, r: 58, label: 'the prize duck changed colour' },
    { x: 368, y: 512, r: 56, label: 'the cat appeared by the cart' },
  ],
  draw(c, v) {
    rect(c, 0, 0, 800, 600, grad(c, 0, 600, [[0, '#171238'], [0.55, '#2c1e5e'], [1, '#4a2566']]));
    const r = rng(42);
    for (let i = 0; i < 90; i++) star(c, r() * 800, r() * 300, 2 + r() * 3, `rgba(255,240,200,${0.35 + r() * 0.6})`);
    // moon (diff 1: full -> crescent)
    circ(c, 672, 84, 40, 'rgba(255,230,160,.25)');
    circ(c, 672, 84, 30, '#ffe9a8');
    if (v) circ(c, 688, 74, 26, '#1d1547');
    else { circ(c, 662, 76, 6, '#f2d488'); circ(c, 684, 96, 4.5, '#f2d488'); }
    // ferris wheel
    const wx = 196, wy = 252;
    line(c, wx, wy, wx - 78, 470, '#8f7fd6', 10); line(c, wx, wy, wx + 78, 470, '#8f7fd6', 10);
    c.beginPath(); c.arc(wx, wy, 150, 0, Math.PI * 2);
    c.strokeStyle = '#b7a8ff'; c.lineWidth = 7; c.stroke();
    c.beginPath(); c.arc(wx, wy, 112, 0, Math.PI * 2);
    c.strokeStyle = 'rgba(183,168,255,.55)'; c.lineWidth = 4; c.stroke();
    const cabinCols = ['#ff5d73', '#ffb340', '#3ec6b8', '#5d8bff', '#c65dff', '#7ed957', '#ff8fab', '#ffd23f'];
    for (let i = 0; i < 8; i++) {
      const a = i * Math.PI / 4 + 0.2;
      const x = wx + Math.cos(a) * 150, y = wy + Math.sin(a) * 150;
      line(c, wx, wy, x, y, 'rgba(183,168,255,.7)', 4);
      let col = cabinCols[i];
      if (v && i === 0) col = '#3ec6b8'; // diff 2: top-right cabin recolour (near 196,250 area edge)
      rr(c, x - 21, y - 4, 42, 34, 9); c.fillStyle = col; c.fill();
      rr(c, x - 14, y + 2, 28, 15, 5); c.fillStyle = 'rgba(255,255,255,.75)'; c.fill();
      circ(c, x, y - 8, 5, '#ffe9a8');
    }
    circ(c, wx, wy, 20, '#ffd23f'); circ(c, wx, wy, 11, '#ff8a3d');
    // ground
    rect(c, 0, 468, 800, 132, grad(c, 468, 600, [[0, '#3a2060'], [1, '#241243']]));
    ell(c, 400, 600, 520, 60, 'rgba(255,190,90,.10)');
    // lantern strings (diff 3: one lantern missing on the top string)
    lanternString(c, 58, 34, ['#ff5d73', '#ffb340', '#3ec6b8', '#ffd23f'], v ? 5 : -1);
    lanternString(c, 128, 26, ['#5d8bff', '#ff8fab', '#7ed957', '#ffb340']);
    // food stall centre
    rr(c, 330, 356, 190, 118, 8); c.fillStyle = '#7c3f21'; c.fill();
    rr(c, 342, 392, 166, 52, 6); c.fillStyle = '#ffe3b3'; c.fill();
    for (let i = 0; i < 6; i++) tri(c, 322 + i * 34, 356, 356 + i * 34, 356, 339 + i * 34, 312, i % 2 ? '#fff3e0' : '#e63950');
    rr(c, 378, 282, 94, 34, 9); c.fillStyle = '#e63950'; c.fill(); text(c, 'SATE', 425, 300, 24, '#fff3e0');
    for (let i = 0; i < 5; i++) { // skewers
      const x = 366 + i * 30;
      line(c, x, 436, x + 8, 398, '#a9713f', 3);
      circ(c, x + 6, 406, 7, '#b85c2e'); circ(c, x + 4, 418, 7, '#d97b3f'); circ(c, x + 2, 430, 7, '#b85c2e');
    }
    person(c, 300, 540, 0.95, '#3ec6b8');
    person(c, 548, 548, 0.9, '#ff5d73', '#c98a5e', '#17110d');
    // balloon seller left (diff 4: one balloon gone)
    person(c, 96, 552, 1.0, '#ffd23f');
    const balloons = [[62, 398, '#ff5d73'], [96, 378, '#5d8bff'], [130, 398, '#7ed957'], [80, 432, '#c65dff'], [114, 434, '#ffb340']];
    balloons.forEach(([x, y, col], i) => {
      if (v && i === 1) return;
      line(c, 104, 492, x, y + 26, 'rgba(255,255,255,.65)', 2);
      ell(c, x, y, 24, 29, col);
      ell(c, x - 8, y - 10, 7, 10, 'rgba(255,255,255,.5)');
    });
    // prize game stall right with duck (diff 5: duck colour)
    rr(c, 596, 372, 176, 102, 8); c.fillStyle = '#274b8f'; c.fill();
    for (let i = 0; i < 5; i++) tri(c, 590 + i * 38, 372, 628 + i * 38, 372, 609 + i * 38, 330, i % 2 ? '#ffd23f' : '#3ec6b8');
    rr(c, 632, 300, 104, 32, 9); c.fillStyle = '#274b8f'; c.fill(); text(c, 'HADIAH', 684, 317, 21, '#ffffff');
    rr(c, 612, 396, 144, 44, 8); c.fillStyle = '#bfe9ff'; c.fill();
    const duck = v ? '#ff8fab' : '#ffd23f';
    ell(c, 656, 424, 24, 15, duck); circ(c, 676, 408, 12, duck);
    tri(c, 686, 408, 700, 412, 686, 416, '#ff8a3d');
    circ(c, 679, 405, 2.6, '#26221f');
    ell(c, 716, 428, 17, 11, '#ffffff'); circ(c, 730, 416, 9, '#ffffff');
    tri(c, 738, 416, 749, 419, 738, 422, '#ff8a3d');
    for (let i = 0; i < 4; i++) circ(c, 624 + i * 36, 456, 9, ['#ff5d73', '#7ed957', '#ffb340', '#c65dff'][i]);
    // cart + cat (diff 6: cat appears in v1)
    rr(c, 352, 492, 92, 40, 7); c.fillStyle = '#a9713f'; c.fill();
    circ(c, 372, 540, 13, '#4a3220'); circ(c, 424, 540, 13, '#4a3220');
    circ(c, 398, 482, 17, '#ffb340'); circ(c, 376, 488, 13, '#ff5d73'); circ(c, 420, 488, 13, '#3ec6b8');
    if (v) {
      ell(c, 368, 520, 22, 13, '#2b2b3a'); circ(c, 388, 506, 12, '#2b2b3a');
      tri(c, 379, 498, 382, 486, 388, 496, '#2b2b3a'); tri(c, 390, 496, 397, 486, 399, 498, '#2b2b3a');
      circ(c, 384, 505, 2.4, '#ffd23f'); circ(c, 393, 505, 2.4, '#ffd23f');
    }
    // bunting bottom corners
    for (let i = 0; i < 7; i++) tri(c, 8 + i * 30, 560, 36 + i * 30, 560, 22 + i * 30, 588, ['#ff5d73', '#ffd23f', '#3ec6b8'][i % 3]);
  },
};

export const pantaiSenja = {
  id: 'pantai', name: 'Pantai Senja', sub: 'Sunset beach with a little boat', time: 150,
  diffs: [
    { x: 618, y: 150, r: 58, label: 'the sun sank lower' },
    { x: 238, y: 330, r: 62, label: 'the boat sail changed colour' },
    { x: 470, y: 252, r: 50, label: 'a seagull vanished' },
    { x: 128, y: 452, r: 60, label: 'the umbrella stripes changed' },
    { x: 664, y: 478, r: 58, label: 'the crab lost a claw' },
    { x: 380, y: 520, r: 56, label: 'a starfish appeared' },
  ],
  draw(c, v) {
    rect(c, 0, 0, 800, 600, grad(c, 0, 380, [[0, '#3a4a8f'], [0.45, '#c65d8f'], [0.8, '#ff9e57'], [1, '#ffc46b']]));
    const r = rng(7);
    for (let i = 0; i < 40; i++) star(c, r() * 800, r() * 150, 2 + r() * 2.5, `rgba(255,240,210,${0.25 + r() * 0.5})`);
    cloud(c, 150, 92, 1.0, 'rgba(255,205,190,.85)');
    cloud(c, 430, 64, 0.8, 'rgba(255,220,205,.8)');
    // sun (diff 1: lower in v1)
    const sunY = v ? 196 : 150;
    circ(c, 618, sunY, 66, 'rgba(255,190,90,.35)');
    circ(c, 618, sunY, 46, '#ffd98a');
    circ(c, 618, sunY, 38, '#ffe9b0');
    // sea
    rect(c, 0, 330, 800, 150, grad(c, 330, 480, [[0, '#e8876b'], [0.25, '#7a6bb5'], [1, '#3d5a99']]));
    for (let i = 0; i < 26; i++) {
      const y = 344 + r() * 120, x = r() * 760, w = 24 + r() * 60;
      line(c, x, y, x + w, y, `rgba(255,220,170,${0.25 + r() * 0.4})`, 3);
    }
    ell(c, 618, 420, 60, 90, 'rgba(255,200,110,.28)');
    // boat (diff 2: sail colour)
    const bx = 238, by = 356;
    line(c, bx, by - 118, bx, by, '#5b3a22', 6);
    tri(c, bx + 6, by - 114, bx + 6, by - 12, bx + 74, by - 12, v ? '#3ec6b8' : '#fff3e0');
    tri(c, bx - 6, by - 100, bx - 6, by - 12, bx - 56, by - 12, '#ff8fab');
    tri(c, bx, by - 118, bx + 34, by - 108, bx, by - 98, '#e63950');
    c.beginPath(); c.moveTo(bx - 84, by); c.lineTo(bx + 92, by); c.lineTo(bx + 62, by + 34); c.lineTo(bx - 54, by + 34); c.closePath();
    c.fillStyle = '#8a4b2a'; c.fill();
    rect(c, bx - 84, by - 6, 176, 10, '#6e3a1f');
    person(c, bx + 26, by + 2, 0.62, '#ffd23f');
    ell(c, bx, by + 44, 96, 9, 'rgba(255,255,255,.35)');
    // seagulls (diff 3: middle gull gone)
    const gulls = [[420, 210], [470, 252], [524, 204], [366, 262]];
    gulls.forEach(([x, y], i) => {
      if (v && i === 1) return;
      c.beginPath(); c.arc(x - 13, y, 13, Math.PI * 1.15, Math.PI * 1.85);
      c.strokeStyle = '#fff7ea'; c.lineWidth = 4; c.stroke();
      c.beginPath(); c.arc(x + 13, y, 13, Math.PI * 1.15, Math.PI * 1.85); c.stroke();
    });
    // sand
    c.beginPath(); c.moveTo(0, 470);
    c.quadraticCurveTo(400, 438, 800, 478); c.lineTo(800, 600); c.lineTo(0, 600); c.closePath();
    c.fillStyle = grad(c, 450, 600, [[0, '#f7d9a0'], [1, '#eebd7d']]); c.fill();
    for (let i = 0; i < 60; i++) circ(c, r() * 800, 478 + r() * 112, 2, 'rgba(180,130,70,.5)');
    // umbrella (diff 4: stripe colours swap)
    line(c, 128, 540, 112, 408, '#8a6a45', 7);
    const cols = v ? ['#3ec6b8', '#ffffff'] : ['#e63950', '#ffffff'];
    for (let i = 0; i < 6; i++) {
      c.beginPath(); c.moveTo(112, 408);
      c.arc(112, 430, 96, Math.PI + i * Math.PI / 6, Math.PI + (i + 1) * Math.PI / 6);
      c.closePath(); c.fillStyle = cols[i % 2]; c.fill();
    }
    circ(c, 112, 404, 7, '#ffd23f');
    rr(c, 52, 528, 130, 34, 8); c.fillStyle = '#5d8bff'; c.fill();
    for (let i = 0; i < 4; i++) rect(c, 52 + i * 34, 528, 16, 34, 'rgba(255,255,255,.55)');
    person(c, 214, 556, 0.9, '#ff8a3d', '#8a5a3b', '#17110d');
    // palm right
    c.beginPath(); c.moveTo(748, 560); c.quadraticCurveTo(730, 440, 758, 356);
    c.strokeStyle = '#7a4a2b'; c.lineWidth = 16; c.lineCap = 'round'; c.stroke();
    for (let i = 0; i < 6; i++) {
      const a = -0.3 - i * 0.5;
      c.beginPath(); c.moveTo(758, 356);
      c.quadraticCurveTo(758 + Math.cos(a) * 70, 356 + Math.sin(a) * 60 - 26, 758 + Math.cos(a) * 118, 356 + Math.sin(a) * 92 + 22);
      c.strokeStyle = '#2e9e5b'; c.lineWidth = 9; c.stroke();
    }
    circ(c, 744, 366, 11, '#8a5a2b'); circ(c, 764, 370, 11, '#8a5a2b');
    // crab (diff 5: one claw missing)
    const cx = 664, cy = 492;
    ell(c, cx, cy, 34, 22, '#e6503a');
    circ(c, cx - 12, cy - 24, 6, '#ffffff'); circ(c, cx + 12, cy - 24, 6, '#ffffff');
    circ(c, cx - 12, cy - 24, 3, '#26221f'); circ(c, cx + 12, cy - 24, 3, '#26221f');
    circ(c, cx - 52, cy - 18, 16, '#e6503a'); circ(c, cx - 62, cy - 30, 10, '#f7d9a0');
    if (!v) { circ(c, cx + 52, cy - 18, 16, '#e6503a'); circ(c, cx + 62, cy - 30, 10, '#f7d9a0'); }
    for (let i = 0; i < 3; i++) {
      line(c, cx - 28, cy + 12 + i * 4, cx - 52, cy + 26 + i * 6, '#c73e2a', 5);
      line(c, cx + 28, cy + 12 + i * 4, cx + 52, cy + 26 + i * 6, '#c73e2a', 5);
    }
    c.beginPath(); c.arc(cx, cy + 2, 12, 0.15 * Math.PI, 0.85 * Math.PI);
    c.strokeStyle = '#7c2317'; c.lineWidth = 3; c.stroke();
    // shells, bucket, starfish (diff 6: starfish appears)
    ell(c, 300, 548, 18, 12, '#ffb3c8'); ell(c, 470, 562, 15, 10, '#cdb4ff'); ell(c, 560, 530, 13, 9, '#a8e6ff');
    rr(c, 500, 492, 44, 40, 5); c.fillStyle = '#e63950'; c.fill();
    c.beginPath(); c.arc(522, 492, 22, Math.PI, Math.PI * 2); c.strokeStyle = '#ffd23f'; c.lineWidth = 5; c.stroke();
    if (v) star(c, 380, 520, 26, '#ff8a3d');
    flower(c, 716, 562, 9, '#ff8fab', '#ffd23f');
    heart(c, 92, 330, 12, 'rgba(255,120,150,.8)');
  },
};
