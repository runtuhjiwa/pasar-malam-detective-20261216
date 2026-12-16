// Scenes 5-6: Dapur Nenek (grandma's kitchen) and Ruang Kelas (classroom).
import { rr, circ, ell, rect, tri, line, grad, text, rng, star, heart, flower, tree, person, cat } from './draw-helpers.js';

export const dapurNenek = {
  id: 'dapur', name: 'Dapur Nenek', sub: 'Something smells different in here', time: 120,
  diffs: [
    { x: 150, y: 150, r: 62, label: 'the window curtains changed colour' },
    { x: 452, y: 236, r: 58, label: 'a hanging pan vanished' },
    { x: 664, y: 150, r: 56, label: 'the wall clock lost its hands' },
    { x: 300, y: 420, r: 60, label: 'the soup pot lid appeared' },
    { x: 590, y: 470, r: 60, label: 'the cat changed colour' },
    { x: 120, y: 500, r: 56, label: 'a jar on the shelf emptied' },
  ],
  draw(c, v) {
    rect(c, 0, 0, 800, 600, grad(c, 0, 600, [[0, '#ffe9c9'], [1, '#ffd9a8']]));
    // wallpaper dots
    const r = rng(31);
    for (let i = 0; i < 80; i++) circ(c, r() * 800, r() * 430, 3, 'rgba(214,140,80,.25)');
    rect(c, 0, 452, 800, 148, '#c98a5e');
    for (let x = 0; x < 800; x += 90) line(c, x, 452, x - 40, 600, 'rgba(120,70,40,.35)', 4);
    rect(c, 0, 452, 800, 10, '#a9713f');
    // window with curtains (diff 1: curtain colour)
    rr(c, 62, 62, 196, 196, 12); c.fillStyle = '#8a5a3b'; c.fill();
    rr(c, 76, 76, 168, 168, 8); c.fillStyle = grad(c, 76, 244, [[0, '#aee3ff'], [1, '#e6f8ff']]); c.fill();
    circ(c, 206, 112, 20, '#ffd98a');
    ell(c, 126, 232, 52, 26, '#8fce9e'); ell(c, 204, 238, 44, 22, '#7cc78d');
    tree(c, 112, 232, 0.55);
    line(c, 160, 76, 160, 244, '#8a5a3b', 8); line(c, 76, 160, 244, 160, '#8a5a3b', 8);
    const curtain = v ? '#5d8bff' : '#e63950';
    for (const sx of [62, 214]) {
      c.beginPath(); c.moveTo(sx, 56);
      c.quadraticCurveTo(sx + 22, 150, sx + 6, 238);
      c.lineTo(sx + 44, 238); c.quadraticCurveTo(sx + 34, 150, sx + 44, 56);
      c.closePath(); c.fillStyle = curtain; c.fill();
      for (let i = 0; i < 4; i++) circ(c, sx + 14 + (i % 2) * 16, 96 + i * 38, 5, 'rgba(255,255,255,.7)');
    }
    rect(c, 52, 48, 216, 12, '#6e4525');
    flower(c, 160, 272, 11, '#ff8fab', '#ffd23f');
    rr(c, 146, 282, 28, 26, 4); c.fillStyle = '#c6503a'; c.fill();
    // hanging pans rail (diff 2: middle pan gone)
    line(c, 330, 108, 580, 108, '#6e4525', 7);
    const pans = [[368, '#e6503a'], [452, '#5d8bff'], [536, '#3ec6b8']];
    pans.forEach(([x, col], i) => {
      if (v && i === 1) return;
      line(c, x, 108, x, 140, '#4a5568', 5);
      circ(c, x, 182, 42, col); circ(c, x, 182, 32, 'rgba(255,255,255,.28)');
      circ(c, x, 182, 12, 'rgba(0,0,0,.15)');
    });
    // wall clock (diff 3: hands gone)
    circ(c, 664, 150, 52, '#ffffff');
    c.beginPath(); c.arc(664, 150, 52, 0, Math.PI * 2); c.strokeStyle = '#c6503a'; c.lineWidth = 9; c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      circ(c, 664 + Math.cos(a) * 40, 150 + Math.sin(a) * 40, 3.4, '#4a3220');
    }
    if (!v) {
      line(c, 664, 150, 664 + 22, 150 - 14, '#26221f', 7);
      line(c, 664, 150, 664 - 8, 150 - 34, '#26221f', 5);
    }
    circ(c, 664, 150, 6, '#e63950');
    text(c, 'DAPUR', 664, 232, 22, '#a93222');
    // stove + pot (diff 4: lid appears)
    rr(c, 216, 400, 190, 96, 10); c.fillStyle = '#4a5568'; c.fill();
    rr(c, 236, 428, 150, 52, 8); c.fillStyle = '#2b3242'; c.fill();
    rr(c, 248, 438, 126, 32, 6); c.fillStyle = '#ff9e57'; c.fill();
    for (let i = 0; i < 4; i++) circ(c, 248 + i * 42, 412, 9, '#262b38');
    rr(c, 258, 338, 106, 64, 12); c.fillStyle = '#b9c6d6'; c.fill();
    ell(c, 311, 340, 53, 13, v ? '#8b98b5' : '#ffb340');
    if (v) { circ(c, 311, 322, 10, '#4a5568'); }
    else {
      for (let i = 0; i < 3; i++) {
        c.beginPath(); c.moveTo(282 + i * 28, 322);
        c.quadraticCurveTo(272 + i * 28, 300, 284 + i * 28, 282);
        c.strokeStyle = 'rgba(255,255,255,.85)'; c.lineWidth = 6; c.lineCap = 'round'; c.stroke();
      }
      circ(c, 292, 338, 8, '#e6503a'); circ(c, 326, 336, 8, '#7ed957');
    }
    line(c, 252, 366, 232, 356, '#8b98b5', 9); line(c, 370, 366, 390, 356, '#8b98b5', 9);
    // grandma
    person(c, 470, 540, 1.12, '#c65dff', '#f2c79b', '#e8e8e8');
    circ(c, 470, 540 - 112, 13, '#e8e8e8');
    rr(c, 448, 452, 44, 52, 8); c.fillStyle = '#fff7ea'; c.fill();
    heart(c, 470, 478, 9, '#ff8fab');
    // table right + cat (diff 5: cat colour)
    rr(c, 548, 430, 206, 20, 8); c.fillStyle = '#8a5a3b'; c.fill();
    rect(c, 566, 450, 14, 76, '#6e4525'); rect(c, 722, 450, 14, 76, '#6e4525');
    circ(c, 606, 414, 24, '#ffffff'); circ(c, 606, 414, 16, '#ffb340');
    circ(c, 676, 418, 19, '#ffffff'); circ(c, 676, 418, 12, '#e6503a');
    rr(c, 706, 386, 30, 42, 6); c.fillStyle = '#5d8bff'; c.fill();
    cat(c, 596, 552, 1.05, v ? '#8b98b5' : '#f39c3d');
    // shelf with jars (diff 6: first jar empties)
    rr(c, 44, 392, 150, 14, 5); c.fillStyle = '#8a5a3b'; c.fill();
    const jars = [[78, '#e6503a'], [122, '#ffb340'], [164, '#7ed957']];
    jars.forEach(([x, col], i) => {
      rr(c, x - 17, 340, 34, 52, 8); c.fillStyle = 'rgba(210,235,255,.85)'; c.fill();
      if (!(v && i === 0)) { rr(c, x - 13, 356, 26, 32, 6); c.fillStyle = col; c.fill(); }
      rect(c, x - 18, 332, 36, 11, '#c6503a');
    });
    text(c, 'BUMBU', 119, 420, 17, '#7c4f27');
    // rug + broom
    ell(c, 400, 566, 210, 30, 'rgba(230,57,80,.35)');
    ell(c, 400, 566, 150, 20, 'rgba(255,210,63,.4)');
    line(c, 772, 330, 748, 500, '#a9713f', 7);
    tri(c, 748, 500, 724, 552, 772, 552, '#e8c46b');
  },
};

export const ruangKelas = {
  id: 'kelas', name: 'Ruang Kelas', sub: 'Who moved things in class 4B?', time: 120,
  diffs: [
    { x: 486, y: 196, r: 58, label: 'the board drawing changed' },
    { x: 168, y: 100, r: 52, label: 'the alphabet poster lost a letter' },
    { x: 680, y: 300, r: 58, label: 'the globe turned to a new continent' },
    { x: 210, y: 452, r: 60, label: 'a book on the desk changed colour' },
    { x: 540, y: 470, r: 58, label: 'the backpack moved to another chair' },
    { x: 726, y: 118, r: 52, label: 'the clock shows a new time' },
  ],
  draw(c, v) {
    rect(c, 0, 0, 800, 600, grad(c, 0, 600, [[0, '#dff2e4'], [1, '#bfe6cc']]));
    rect(c, 0, 452, 800, 148, '#d9b98a');
    for (let x = 0; x < 800; x += 100) line(c, x, 452, x - 30, 600, 'rgba(150,110,70,.4)', 4);
    // alphabet poster (diff 2: letter C gone)
    rr(c, 36, 56, 168, 190, 10); c.fillStyle = '#fff7ea'; c.fill();
    rr(c, 36, 56, 168, 190, 10); c.strokeStyle = '#e8a13d'; c.lineWidth = 5; c.stroke();
    const letters = 'ABCDEFGHIJKL';
    const lcols = ['#e63950', '#5d8bff', '#3ec6b8', '#ffb340'];
    for (let i = 0; i < 12; i++) {
      if (v && i === 2) continue;
      text(c, letters[i], 72 + (i % 3) * 48, 96 + Math.floor(i / 3) * 44, 32, lcols[i % 4]);
    }
    // blackboard (diff 1: sun drawing -> star)
    rr(c, 238, 66, 330, 204, 10); c.fillStyle = '#8a5a3b'; c.fill();
    rr(c, 252, 80, 302, 176, 6); c.fillStyle = '#2e5d4b'; c.fill();
    text(c, 'KELAS 4B', 403, 116, 34, '#ffffff');
    line(c, 292, 142, 514, 142, 'rgba(255,255,255,.6)', 3);
    text(c, '2 + 3 = 5', 336, 182, 30, '#ffe9a8', 'left');
    text(c, '7 - 4 = 3', 336, 224, 30, '#ffffff', 'left');
    if (v) star(c, 486, 196, 34, '#ffd23f');
    else {
      circ(c, 486, 196, 24, '#ffd23f');
      for (let i = 0; i < 8; i++) {
        const a = i * Math.PI / 4;
        line(c, 486 + Math.cos(a) * 30, 196 + Math.sin(a) * 30, 486 + Math.cos(a) * 42, 196 + Math.sin(a) * 42, '#ffd23f', 5);
      }
      circ(c, 478, 192, 3, '#8a5a00'); circ(c, 494, 192, 3, '#8a5a00');
    }
    rect(c, 252, 256, 302, 10, '#6e4525');
    rect(c, 470, 246, 34, 10, '#ffffff'); rect(c, 516, 246, 22, 14, '#e6503a');
    // clock (diff 6: time changes)
    circ(c, 726, 118, 44, '#ffffff');
    c.beginPath(); c.arc(726, 118, 44, 0, Math.PI * 2); c.strokeStyle = '#274b8f'; c.lineWidth = 8; c.stroke();
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      circ(c, 726 + Math.cos(a) * 34, 118 + Math.sin(a) * 34, 3, '#333a4d');
    }
    const ha = -Math.PI / 2 + (v ? 10 : 8) * Math.PI / 6;
    line(c, 726, 118, 726 + Math.cos(ha) * 20, 118 + Math.sin(ha) * 20, '#26221f', 6);
    line(c, 726, 118, 726, 88, '#26221f', 4);
    circ(c, 726, 118, 5, '#e63950');
    // window right
    rr(c, 606, 196, 158, 150, 10); c.fillStyle = '#8a5a3b'; c.fill();
    rr(c, 618, 208, 134, 126, 6); c.fillStyle = grad(c, 208, 334, [[0, '#aee3ff'], [1, '#e6f8ff']]); c.fill();
    circ(c, 716, 238, 17, '#ffd98a');
    ell(c, 664, 326, 76, 26, '#8fce9e');
    line(c, 685, 208, 685, 334, '#8a5a3b', 7);
    // teacher desk + globe (diff 3: continent shape/colour)
    rr(c, 596, 392, 176, 22, 7); c.fillStyle = '#8a5a3b'; c.fill();
    rect(c, 612, 414, 16, 84, '#6e4525'); rect(c, 740, 414, 16, 84, '#6e4525');
    circ(c, 680, 300, 46, '#5db9ff');
    if (v) {
      ell(c, 664, 284, 24, 17, '#ffb340', 0.5); ell(c, 700, 322, 19, 13, '#ffb340', -0.4);
      ell(c, 690, 272, 12, 9, '#ff8a3d');
    } else {
      ell(c, 660, 290, 25, 18, '#3f9e4d', 0.5); ell(c, 702, 320, 18, 13, '#3f9e4d', -0.4);
      ell(c, 694, 274, 12, 9, '#69c46a');
    }
    c.beginPath(); c.arc(680, 300, 52, Math.PI * 0.15, Math.PI * 0.85);
    c.strokeStyle = '#8b98b5'; c.lineWidth = 5; c.stroke();
    line(c, 680, 352, 680, 380, '#8b98b5', 7);
    ell(c, 680, 386, 34, 8, '#6e4525');
    rr(c, 606, 356, 46, 34, 5); c.fillStyle = '#e63950'; c.fill();
    rect(c, 606, 356, 46, 9, '#ffffff');
    person(c, 540, 520, 1.02, '#274b8f', '#c98a5e', '#17110d');
    // student desks row
    const desk = (x, y, s) => {
      rr(c, x, y, 150 * s, 18 * s, 6); c.fillStyle = '#c98a5e'; c.fill();
      rect(c, x + 10 * s, y + 18 * s, 13 * s, 62 * s, '#8a5a3b');
      rect(c, x + 127 * s, y + 18 * s, 13 * s, 62 * s, '#8a5a3b');
      rr(c, x + 38 * s, y + 34 * s, 74 * s, 13 * s, 5); c.fillStyle = '#a9713f'; c.fill();
    };
    desk(70, 430, 1); desk(300, 446, 1);
    // book on left desk (diff 4: colour)
    rr(c, 118, 402, 62, 30, 5); c.fillStyle = v ? '#3ec6b8' : '#e63950'; c.fill();
    rect(c, 118, 402, 12, 30, 'rgba(255,255,255,.65)');
    line(c, 142, 414, 168, 414, '#ffffff', 4); line(c, 142, 423, 162, 423, '#ffffff', 4);
    circ(c, 210, 416, 13, '#e63950'); line(c, 210, 404, 214, 396, '#5b3a22', 3);
    ell(c, 219, 398, 7, 4, '#3f9e4d', -0.6);
    rr(c, 338, 418, 54, 28, 5); c.fillStyle = '#5d8bff'; c.fill();
    rect(c, 338, 418, 10, 28, 'rgba(255,255,255,.65)');
    line(c, 404, 442, 436, 424, '#ffb340', 7);
    person(c, 150, 556, 0.88, '#ffd23f');
    person(c, 382, 566, 0.88, '#ff8fab', '#8a5a3b', '#241a12');
    // backpack (diff 5: moves from left chair to right chair)
    const bx = v ? 540 - 62 : 236;
    const by = v ? 470 : 470;
    rr(c, bx - 30, by - 34, 60, 68, 16); c.fillStyle = '#c65dff'; c.fill();
    rr(c, bx - 19, by + 2, 38, 28, 10); c.fillStyle = '#a83fd6'; c.fill();
    c.beginPath(); c.arc(bx, by - 34, 17, Math.PI, Math.PI * 2); c.strokeStyle = '#7c2aa8'; c.lineWidth = 6; c.stroke();
    star(c, bx, by - 12, 11, '#ffd23f');
    // bunting + plant
    for (let i = 0; i < 9; i++) tri(c, 230 + i * 40, 34, 266 + i * 40, 34, 248 + i * 40, 62, ['#e63950', '#ffd23f', '#3ec6b8', '#5d8bff'][i % 4]);
    flower(c, 84, 330, 12, '#ff8fab', '#ffd23f');
    rr(c, 68, 342, 32, 30, 5); c.fillStyle = '#c6503a'; c.fill();
    rr(c, 44, 372, 80, 12, 5); c.fillStyle = '#8a5a3b'; c.fill();
    heart(c, 150, 330, 10, '#ff8fab');
  },
};
