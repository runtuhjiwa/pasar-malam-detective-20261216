// Scenes 3-4: Stasiun Pagi (morning station) and Taman Bunga (flower garden).
import { rr, circ, ell, rect, tri, line, grad, text, rng, star, flower, tree, cloud, person, cat } from './draw-helpers.js';

export const stasiunPagi = {
  id: 'stasiun', name: 'Stasiun Pagi', sub: 'The 7 o’clock train is boarding', time: 135,
  diffs: [
    { x: 648, y: 118, r: 56, label: 'the station clock shows a new time' },
    { x: 300, y: 300, r: 62, label: 'a train window went dark' },
    { x: 120, y: 170, r: 54, label: 'the sign lost a letter' },
    { x: 512, y: 452, r: 58, label: 'the suitcase changed colour' },
    { x: 700, y: 392, r: 56, label: 'the signal light changed' },
    { x: 196, y: 512, r: 56, label: 'the cat moved to the bench' },
  ],
  draw(c, v) {
    rect(c, 0, 0, 800, 600, grad(c, 0, 420, [[0, '#8fd0ff'], [0.7, '#cdeffd'], [1, '#fff3d6']]));
    circ(c, 92, 76, 34, '#ffd98a'); circ(c, 92, 76, 46, 'rgba(255,215,130,.35)');
    cloud(c, 300, 70, 0.9); cloud(c, 560, 52, 0.7);
    // distant hills + houses
    ell(c, 120, 330, 260, 90, '#9fd8a8'); ell(c, 700, 336, 300, 100, '#8fce9e');
    for (const [x, col] of [[60, '#ffb3a0'], [150, '#ffe3a3'], [640, '#ffc8dd']]) {
      rect(c, x, 262, 64, 52, '#fff7ea'); tri(c, x - 6, 262, x + 70, 262, x + 32, 226, col);
      rect(c, x + 24, 282, 16, 32, '#8a5a3b');
    }
    // station building right
    rect(c, 560, 190, 240, 210, '#ffe8c9');
    tri(c, 544, 192, 816, 192, 680, 118, '#c6503a');
    rect(c, 588, 250, 64, 84, '#8a5a3b'); rect(c, 596, 258, 48, 40, '#bfe9ff');
    rect(c, 700, 262, 70, 138, '#a9713f'); circ(c, 758, 334, 5, '#ffd23f');
    // clock (diff 1: hands move)
    circ(c, 648, 118, 40, '#ffffff'); circ(c, 648, 118, 40, null);
    c.beginPath(); c.arc(648, 118, 40, 0, Math.PI * 2); c.strokeStyle = '#4a3220'; c.lineWidth = 6; c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      line(c, 648 + Math.cos(a) * 31, 118 + Math.sin(a) * 31, 648 + Math.cos(a) * 36, 118 + Math.sin(a) * 36, '#4a3220', 3);
    }
    const ha = v ? -Math.PI / 2 + 9 * Math.PI / 6 : -Math.PI / 2 + 7 * Math.PI / 6;
    line(c, 648, 118, 648 + Math.cos(ha) * 20, 118 + Math.sin(ha) * 20, '#26221f', 6);
    line(c, 648, 118, 648, 88, '#26221f', 4);
    circ(c, 648, 118, 5, '#e63950');
    // sign (diff 3: letter missing)
    rr(c, 36, 140, 196, 58, 10); c.fillStyle = '#274b8f'; c.fill();
    rr(c, 36, 140, 196, 58, 10); c.strokeStyle = '#ffffff'; c.lineWidth = 4; c.stroke();
    text(c, v ? 'STASI N' : 'STASIUN', 134, 170, 34, '#ffffff');
    line(c, 60, 198, 60, 330, '#5b6b82', 8); line(c, 208, 198, 208, 330, '#5b6b82', 8);
    // train
    rr(c, 56, 238, 452, 128, 22); c.fillStyle = '#e6503a'; c.fill();
    rect(c, 56, 322, 452, 18, '#ffd23f');
    rr(c, 56, 238, 452, 34, 16); c.fillStyle = '#c73e2a'; c.fill();
    for (let i = 0; i < 5; i++) {
      const x = 84 + i * 84;
      const dark = v && i === 2; // diff 2
      rr(c, x, 286, 58, 46, 9); c.fillStyle = dark ? '#3a3f52' : '#cdeffd'; c.fill();
      if (!dark) { circ(c, x + 20, 308, 11, '#f2c79b'); circ(c, x + 40, 312, 9, '#c98a5e'); }
    }
    rr(c, 452, 282, 44, 84, 8); c.fillStyle = '#a93222'; c.fill();
    circ(c, 474, 300, 9, '#cdeffd');
    for (const x of [120, 230, 360, 462]) { circ(c, x, 378, 24, '#333a4d'); circ(c, x, 378, 10, '#8b98b5'); }
    text(c, 'KAI-7', 150, 256, 20, '#ffffff', 'left');
    // rails + platform
    rect(c, 0, 398, 800, 26, '#9aa3b2');
    for (let x = 8; x < 800; x += 42) rect(c, x, 402, 26, 8, '#6e5844');
    rect(c, 0, 424, 800, 176, grad(c, 424, 600, [[0, '#e8dcc8'], [1, '#d9c8a8']]));
    rect(c, 0, 424, 800, 14, '#ffd23f');
    for (let x = 0; x < 800; x += 64) rect(c, x, 424, 32, 14, '#333a4d');
    // bench + cat (diff 6: cat sits on bench in v1, on ground in v0)
    rr(c, 118, 478, 168, 16, 6); c.fillStyle = '#8a5a3b'; c.fill();
    rr(c, 118, 448, 168, 13, 6); c.fillStyle = '#a9713f'; c.fill();
    rect(c, 132, 494, 12, 44, '#5b6b82'); rect(c, 260, 494, 12, 44, '#5b6b82');
    if (v) cat(c, 176, 480, 0.85); else cat(c, 196, 552, 0.95);
    // people + suitcase (diff 4: suitcase colour)
    person(c, 420, 552, 1.05, '#3ec6b8');
    person(c, 472, 556, 0.95, '#c65dff', '#c98a5e', '#17110d');
    rr(c, 484, 500, 56, 44, 8); c.fillStyle = v ? '#5d8bff' : '#e63950'; c.fill();
    rect(c, 484, 516, 56, 8, 'rgba(255,255,255,.6)');
    c.beginPath(); c.arc(512, 500, 16, Math.PI, Math.PI * 2); c.strokeStyle = '#4a3220'; c.lineWidth = 5; c.stroke();
    person(c, 606, 548, 1.0, '#ffd23f', '#8a5a3b', '#241a12');
    // signal (diff 5: green -> red)
    line(c, 700, 470, 700, 356, '#4a5568', 9);
    rr(c, 678, 300, 44, 96, 12); c.fillStyle = '#262b38'; c.fill();
    circ(c, 700, 326, 14, v ? '#ff4d4d' : '#5a2430');
    circ(c, 700, 368, 14, v ? '#1f4d33' : '#3ddc74');
    if (!v) circ(c, 700, 368, 22, 'rgba(61,220,116,.3)'); else circ(c, 700, 326, 22, 'rgba(255,77,77,.3)');
    // lamp + flowers
    line(c, 330, 540, 330, 440, '#4a5568', 7); circ(c, 330, 430, 15, '#ffe9a8');
    const r = rng(11);
    for (let i = 0; i < 14; i++) flower(c, 30 + r() * 740, 566 + r() * 26, 6, ['#ff8fab', '#ffd23f', '#c65dff'][i % 3], '#fff3e0');
    tree(c, 770, 470, 0.8);
  },
};

export const tamanBunga = {
  id: 'taman', name: 'Taman Bunga', sub: 'A garden party for the butterflies', time: 135,
  diffs: [
    { x: 150, y: 210, r: 62, label: 'an apple vanished from the tree' },
    { x: 452, y: 300, r: 60, label: 'the fountain water changed colour' },
    { x: 664, y: 168, r: 54, label: 'a butterfly changed colour' },
    { x: 286, y: 470, r: 58, label: 'the picnic blanket pattern changed' },
    { x: 632, y: 486, r: 62, label: 'the watering can moved' },
    { x: 88, y: 500, r: 54, label: 'a mushroom appeared' },
  ],
  draw(c, v) {
    rect(c, 0, 0, 800, 600, grad(c, 0, 360, [[0, '#7ecbff'], [1, '#dff6ff']]));
    circ(c, 716, 74, 36, '#ffd98a'); circ(c, 716, 74, 50, 'rgba(255,215,130,.35)');
    cloud(c, 190, 70, 0.95); cloud(c, 470, 52, 0.75); cloud(c, 640, 120, 0.6);
    ell(c, 90, 360, 320, 110, '#8fce9e'); ell(c, 720, 366, 320, 116, '#7cc78d');
    rect(c, 0, 368, 800, 232, grad(c, 368, 600, [[0, '#69c46a'], [1, '#3f9e4d']]));
    const r = rng(23);
    for (let i = 0; i < 90; i++) { const gx = r() * 800, gy = 410 + r() * 180; line(c, gx, gy, gx + 3, gy - 11, 'rgba(30,110,50,.4)', 2.5); }
    // apple tree left (diff 1: one apple gone)
    tree(c, 150, 420, 1.7, '#2e9e5b');
    const apples = [[104, 238], [150, 206], [198, 240], [126, 282], [178, 284], [150, 258]];
    apples.forEach(([x, y], i) => {
      if (v && i === 1) return;
      circ(c, x, y, 13, '#e63950'); line(c, x, y - 12, x + 4, y - 20, '#5b3a22', 3);
      ell(c, x + 9, y - 16, 7, 4, '#3f9e4d', -0.6);
      circ(c, x - 4, y - 4, 4, 'rgba(255,255,255,.55)');
    });
    tree(c, 700, 430, 1.25, '#35a866');
    tree(c, 596, 396, 0.8, '#2e9e5b');
    // fountain centre (diff 2: water colour)
    const water = v ? '#c65dff' : '#4db8ff';
    ell(c, 452, 428, 118, 30, '#b9c6d6');
    ell(c, 452, 420, 104, 24, water);
    rect(c, 440, 330, 24, 84, '#9fb2c8');
    ell(c, 452, 336, 52, 14, '#b9c6d6'); ell(c, 452, 332, 42, 10, water);
    circ(c, 452, 306, 14, '#9fb2c8');
    for (let i = -2; i <= 2; i++) {
      c.beginPath(); c.moveTo(452, 300);
      c.quadraticCurveTo(452 + i * 34, 268, 452 + i * 46, 330);
      c.strokeStyle = water; c.lineWidth = 5; c.lineCap = 'round'; c.stroke();
    }
    for (let i = 0; i < 8; i++) circ(c, 398 + i * 16, 414 + (i % 2) * 8, 4, 'rgba(255,255,255,.8)');
    // butterflies (diff 3: one recolours)
    const flies = [[664, 168, '#ff8fab'], [330, 150, '#5d8bff'], [540, 210, '#ffb340']];
    flies.forEach(([x, y, col], i) => {
      const cc = v && i === 0 ? '#3ec6b8' : col;
      ell(c, x - 16, y - 8, 17, 11, cc, -0.6); ell(c, x + 16, y - 8, 17, 11, cc, 0.6);
      ell(c, x - 13, y + 10, 13, 9, cc, 0.6); ell(c, x + 13, y + 10, 13, 9, cc, -0.6);
      ell(c, x, y, 5, 16, '#333a4d');
      line(c, x, y - 14, x - 10, y - 26, '#333a4d', 2.5);
      line(c, x, y - 14, x + 10, y - 26, '#333a4d', 2.5);
    });
    // picnic blanket (diff 4: checks -> stripes)
    c.save(); c.translate(286, 500); c.transform(1, 0, -0.18, 0.62, 0, 0);
    rr(c, -104, -58, 208, 116, 10); c.fillStyle = '#ffffff'; c.fill();
    c.clip();
    if (v) { for (let i = 0; i < 6; i++) rect(c, -104 + i * 36, -58, 18, 116, '#5d8bff'); }
    else {
      for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++)
        if ((i + j) % 2 === 0) rect(c, -104 + i * 36, -58 + j * 30, 36, 30, '#e63950');
    }
    c.restore();
    rr(c, 226, 462, 52, 36, 7); c.fillStyle = '#a9713f'; c.fill();
    c.beginPath(); c.arc(252, 462, 24, Math.PI, Math.PI * 2); c.strokeStyle = '#7c4f27'; c.lineWidth = 5; c.stroke();
    circ(c, 320, 486, 17, '#ffffff'); circ(c, 320, 486, 11, '#ffb340');
    circ(c, 356, 512, 15, '#ffffff'); circ(c, 356, 512, 9, '#e63950');
    person(c, 392, 540, 0.92, '#ff8fab', '#f2c79b', '#4a2c17');
    // bench + watering can (diff 5: can moves left/right of bench)
    rr(c, 612, 452, 150, 15, 6); c.fillStyle = '#8a5a3b'; c.fill();
    rr(c, 612, 422, 150, 12, 6); c.fillStyle = '#a9713f'; c.fill();
    rect(c, 626, 467, 12, 40, '#5b6b82'); rect(c, 736, 467, 12, 40, '#5b6b82');
    const canX = v ? 596 : 668;
    rr(c, canX - 26, 478, 52, 38, 9); c.fillStyle = '#3ec6b8'; c.fill();
    tri(c, canX + 24, 486, canX + 58, 462, canX + 30, 506, '#2ea89b');
    circ(c, canX + 58, 460, 8, '#2ea89b');
    c.beginPath(); c.arc(canX - 4, 478, 18, Math.PI, Math.PI * 2); c.strokeStyle = '#2ea89b'; c.lineWidth = 6; c.stroke();
    // mushroom (diff 6: appears in v1)
    if (v) {
      rect(c, 78, 498, 20, 30, '#fff3e0');
      c.beginPath(); c.arc(88, 500, 34, Math.PI, Math.PI * 2); c.fillStyle = '#e63950'; c.fill();
      circ(c, 70, 484, 6, '#ffffff'); circ(c, 96, 474, 7, '#ffffff'); circ(c, 108, 490, 5, '#ffffff');
    } else {
      flower(c, 88, 512, 13, '#ff8fab', '#ffd23f');
      line(c, 88, 524, 88, 546, '#2e7d46', 4);
    }
    // flower beds
    for (let i = 0; i < 26; i++) {
      const x = 24 + r() * 752, y = 540 + r() * 48;
      if (x > 170 && x < 410 && y < 570) continue;
      flower(c, x, y, 7, ['#ff8fab', '#ffd23f', '#c65dff', '#ffffff'][i % 4], '#ff8a3d');
    }
    star(c, 250, 120, 10, 'rgba(255,210,63,.9)');
  },
};
