/* The figures of the chemistry folder, redrawn as SVG.
   Every labelable structure is a <g class="part" data-part="id">, every label a numbered marker. */

const OUT = '#3b3346';
const FONT = 'font-family="Figtree, Nunito, sans-serif"';
const part = (id, inner) => `<g class="part" data-part="${id}">${inner}</g>`;
const txt = (x, y, s, size = 20, col = OUT, extra = '') => `<text x="${x}" y="${y}" ${FONT} font-weight="800" font-size="${size}" fill="${col}" text-anchor="middle" ${extra}>${s}</text>`;

/* arrow from (x1,y1) to (x2,y2) with a filled head */
function arrow(x1, y1, x2, y2, col, w = 6) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const hx = x2 - ux * 22, hy = y2 - uy * 22, nx = -uy, ny = ux;
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>` +
    `<path d="M${x2.toFixed(1)} ${y2.toFixed(1)} L${(hx + nx * 13).toFixed(1)} ${(hy + ny * 13).toFixed(1)} L${(hx - nx * 13).toFixed(1)} ${(hy - ny * 13).toFixed(1)} Z" fill="${col}"/>`;
}

/* ------------------------------------------------------------------ */
/* 0. Stoff-Stammbaum (Materie → Gemische / Reinstoffe)               */
/* ------------------------------------------------------------------ */
const SB = { materie: [450, 60], gemisch: [235, 190], reinstoff: [665, 190], heterogen: [125, 340], homogen: [345, 340], verbindung: [555, 340], element: [775, 340] };
function stoffbaumArt() {
  let s = `<rect x="0" y="0" width="900" height="470" rx="24" fill="#f4fbf5"/>`;
  const line = (a, b) => `<line x1="${SB[a][0]}" y1="${SB[a][1] + 30}" x2="${SB[b][0]}" y2="${SB[b][1] - 30}" stroke="${OUT}" stroke-width="4"/>`;
  s += line('materie', 'gemisch') + line('materie', 'reinstoff') + line('gemisch', 'heterogen') + line('gemisch', 'homogen') + line('reinstoff', 'verbindung') + line('reinstoff', 'element');
  const box = (k, fill, w, label, sub) => `<rect x="${SB[k][0] - w / 2}" y="${SB[k][1] - 30}" width="${w}" height="60" rx="14" fill="${fill}" stroke="${OUT}" stroke-width="3"/>` + (label ? txt(SB[k][0], SB[k][1] + (sub ? -2 : 8), label, 22) + (sub ? txt(SB[k][0], SB[k][1] + 21, sub, 15, '#495057') : '') : txt(SB[k][0], SB[k][1] + 6, sub, 17, '#495057'));
  s += box('materie', '#fff', 200, 'Materie', 'besteht aus Stoffen');
  s += part('gemisch', box('gemisch', '#ffec99', 190, '', 'mehrere Stoffe'));
  s += part('reinstoff', box('reinstoff', '#b2f2bb', 190, '', 'eine Stoffart'));
  s += part('heterogen', box('heterogen', '#ffe8cc', 190, '', 'Teile erkennbar'));
  s += part('homogen', box('homogen', '#ffe8cc', 190, '', 'Teile nicht erkennbar'));
  s += part('verbindung', box('verbindung', '#d3f9d8', 190, '', 'chemisch zerlegbar'));
  s += part('element', box('element', '#d3f9d8', 190, '', 'nicht zerlegbar'));
  /* small examples under the leaves */
  const ex = (k, a) => txt(SB[k][0], SB[k][1] + 62, a, 15, '#868e96');
  s += ex('heterogen', 'Sand in Wasser, Müsli') + ex('homogen', 'Salzwasser, Luft') + ex('verbindung', 'Wasser, Kochsalz') + ex('element', 'Sauerstoff, Eisen');
  return s;
}

/* ------------------------------------------------------------------ */
/* 1. Aggregatzustände and their changes (worksheet "Schneemann")     */
/* ------------------------------------------------------------------ */
const ST = { s: [190, 470], l: [710, 470], g: [450, 150] };
const R_ST = 78;
/* two parallel arrows between two states; returns geometry for both */
function pairGeo(a, b, off = 17, gap = 96) {
  const [ax, ay] = ST[a], [bx, by] = ST[b];
  const dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
  const s = [ax + ux * gap, ay + uy * gap], e = [bx - ux * gap, by - uy * gap];
  const mid = [(ax + bx) / 2, (ay + by) / 2];
  return { ux, uy, nx, ny, s, e, mid, off };
}
const ZU = (() => {
  /* forward arrow a→b on the +n side, backward b→a on the -n side */
  const out = {};
  const mk = (id, a, b, side, mkDist) => {
    const g = pairGeo(a, b);
    const o = side * g.off;
    const x1 = g.s[0] + g.nx * o, y1 = g.s[1] + g.ny * o, x2 = g.e[0] + g.nx * o, y2 = g.e[1] + g.ny * o;
    out[id] = { a, b, line: [x1, y1, x2, y2], at: [g.mid[0] + g.nx * o, g.mid[1] + g.ny * o], mk: [g.mid[0] + g.nx * side * mkDist, g.mid[1] + g.ny * side * mkDist] };
  };
  /* s→l on top (n points up for s→l because ux=1,uy=0 → n=(0,1) points DOWN; so use side -1 for top) */
  mk('schmelzen', 's', 'l', -1, 70);
  mk('erstarren', 'l', 's', -1, 70);
  /* s→g / g→s: outer side is left-up */
  mk('sublimieren', 's', 'g', 1, 72);
  mk('resublimieren', 'g', 's', 1, 72);
  /* l→g / g→l */
  mk('verdampfen', 'l', 'g', -1, 72);
  mk('kondensieren', 'g', 'l', -1, 72);
  return out;
})();
const ZU_COL = { schmelzen: '#e8590c', erstarren: '#1971c2', verdampfen: '#e8590c', kondensieren: '#1971c2', sublimieren: '#e8590c', resublimieren: '#1971c2' };

function zustaendeArt() {
  let s = `<rect x="0" y="0" width="900" height="620" rx="26" fill="#eef6ff"/>`;
  /* sun and a small snowman, like the worksheet */
  s += `<g opacity=".9"><circle cx="70" cy="70" r="30" fill="#ffd43b"/>${[0, 45, 90, 135, 180, 225, 270, 315].map((a) => { const r = a * Math.PI / 180; return `<line x1="${70 + Math.cos(r) * 38}" y1="${70 + Math.sin(r) * 38}" x2="${70 + Math.cos(r) * 52}" y2="${70 + Math.sin(r) * 52}" stroke="#fab005" stroke-width="5" stroke-linecap="round"/>`; }).join('')}</g>`;
  s += `<g><circle cx="830" cy="560" r="30" fill="#fff" stroke="${OUT}" stroke-width="3"/><circle cx="830" cy="512" r="21" fill="#fff" stroke="${OUT}" stroke-width="3"/><rect x="814" y="478" width="32" height="18" fill="${OUT}"/><rect x="806" y="494" width="48" height="5" fill="${OUT}"/><path d="M830 513 l16 4 -16 3z" fill="#f76707"/><circle cx="823" cy="507" r="2.5" fill="${OUT}"/><circle cx="837" cy="507" r="2.5" fill="${OUT}"/></g>`;
  /* the three states */
  const state = (k, fill, a, b, c) => `<circle cx="${ST[k][0]}" cy="${ST[k][1]}" r="${R_ST}" fill="${fill}" stroke="${OUT}" stroke-width="4"/>` + txt(ST[k][0], ST[k][1] - 4, a, 26) + txt(ST[k][0], ST[k][1] + 28, b, 22, '#495057') + (c || '');
  s += state('s', '#d0ebff', 'fest', '(s)');
  s += state('l', '#74c0fc', 'flüssig', '(l)');
  s += state('g', '#ffffff', 'gasförmig', '(g)');
  /* arrows (parts) */
  for (const [id, z] of Object.entries(ZU)) {
    const [x1, y1, x2, y2] = z.line;
    s += part(id, `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width="26"/>` + arrow(x1, y1, x2, y2, ZU_COL[id]));
  }
  s += txt(450, 604, 'orange = Energie wird zugeführt (wärmer) · blau = Energie wird abgegeben (kälter)', 17, '#495057');
  return s;
}

/* ------------------------------------------------------------------ */
/* 2. Teilchenmodell: fest, flüssig, gasförmig                         */
/* ------------------------------------------------------------------ */
function teilchenArt() {
  const box = (x, inner) => `<rect x="${x}" y="70" width="260" height="260" rx="18" fill="#f8f9fa" stroke="${OUT}" stroke-width="4"/>${inner}`;
  const dot = (x, y, c = '#4dabf7') => `<circle cx="${x}" cy="${y}" r="14" fill="${c}" stroke="${OUT}" stroke-width="2.5"/>`;
  let fest = '';
  for (let r = 0; r < 4; r++) for (let c = 0; c < 6; c++) fest += dot(52 + c * 34, 200 + r * 32);
  /* small vibration marks */
  fest += `<path d="M44 186 q-8 -6 0 -12 M222 186 q8 -6 0 -12" stroke="${OUT}" stroke-width="2" fill="none"/>`;
  const L = [[352, 312], [383, 309], [414, 314], [446, 311], [478, 313], [512, 310], [544, 313], [368, 283], [400, 281], [432, 284], [463, 280], [494, 285], [527, 282], [352, 255], [386, 252], [418, 257], [452, 254], [508, 255], [540, 258], [478, 249]];
  let fl = L.map(([x, y]) => dot(x, y)).join('');
  const G = [[660, 120], [800, 110], [730, 190], [640, 260], [840, 230], [760, 300], [690, 320]];
  const mv = [[-30, -10], [20, -25], [28, 18], [-26, 22], [24, 26], [-28, -18], [30, -8]];
  let ga = G.map(([x, y], i) => `<line x1="${x}" y1="${y}" x2="${x + mv[i][0] * 1.6}" y2="${y + mv[i][1] * 1.6}" stroke="#868e96" stroke-width="3" stroke-dasharray="4 5" stroke-linecap="round"/>` + dot(x, y)).join('');
  return `<rect x="0" y="0" width="900" height="360" rx="24" fill="#fff"/>` +
    part('fest', box(30, fest)) + part('fluessig', box(320, `<path d="M330 236 h240" stroke="#74c0fc" stroke-width="3"/>` + fl)) + part('gas', box(610, ga));
}

/* ------------------------------------------------------------------ */
/* 3. Kern-Hülle-Modell with protons, neutrons, electrons            */
/* ------------------------------------------------------------------ */
function atomArt() {
  const cx = 350, cy = 270;
  let s = `<rect x="0" y="0" width="700" height="540" rx="24" fill="#fff"/>`;
  s += part('huelle', `<circle cx="${cx}" cy="${cy}" r="215" fill="#e7f5ff" stroke="#74c0fc" stroke-width="4" stroke-dasharray="10 8"/>`);
  const nuc = [[0, 0, 'p'], [26, 0, 'n'], [-26, 0, 'n'], [13, -22, 'p'], [-13, -22, 'n'], [13, 22, 'n'], [-13, 22, 'p'], [39, -22, 'p'], [-39, 22, 'p'], [0, -44, 'n'], [0, 44, 'p'], [39, 22, 'n']];
  s += part('kern', `<circle cx="${cx}" cy="${cy}" r="70" fill="#fff4e6" stroke="#f08c00" stroke-width="3" stroke-dasharray="6 6"/>`);
  let pr = '', ne = '';
  for (const [x, y, k] of nuc) {
    if (k === 'p') pr += `<circle cx="${cx + x}" cy="${cy + y}" r="14" fill="#fa5252" stroke="${OUT}" stroke-width="2"/>` + txt(cx + x, cy + y + 7, '+', 20, '#fff');
    else ne += `<circle cx="${cx + x}" cy="${cy + y}" r="14" fill="#ced4da" stroke="${OUT}" stroke-width="2"/>`;
  }
  s += part('neutron', ne) + part('proton', pr);
  const el = [[140, -60], [-150, -120], [60, 170], [-120, 140], [170, 100], [-30, -180]];
  s += part('elektron', el.map(([x, y]) => `<circle cx="${cx + x}" cy="${cy + y}" r="11" fill="#1c7ed6" stroke="${OUT}" stroke-width="2"/>` + txt(cx + x, cy + y + 6, '−', 18, '#fff')).join(''));
  s += txt(350, 528, 'nicht maßstabsgetreu: Der Kern ist viel, viel kleiner', 18, '#868e96');
  return s;
}

/* ------------------------------------------------------------------ */
/* 4. The atom models side by side                                    */
/* ------------------------------------------------------------------ */
function modelleArt() {
  const px = [15, 265, 515, 765], cy = 175;
  const panel = (x) => `<rect x="${x}" y="20" width="225" height="300" rx="20" fill="#f8f9fa" stroke="#dee2e6" stroke-width="3"/>`;
  let s = `<defs><radialGradient id="dalG" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#e9ecef"/><stop offset="1" stop-color="#5c7cfa"/></radialGradient></defs>`;
  s += `<rect x="0" y="0" width="1000" height="340" rx="24" fill="#fff"/>`;
  /* Dalton: solid ball */
  s += part('dalton', panel(px[0]) + `<circle cx="${px[0] + 112}" cy="${cy}" r="78" fill="url(#dalG)" stroke="${OUT}" stroke-width="3"/>`);
  /* Thomson: positive "dough" with electrons like raisins */
  const raisins = [[-40, -30], [20, -50], [45, 10], [-10, 20], [-50, 35], [25, 50], [0, -10]];
  s += part('thomson', panel(px[1]) + `<circle cx="${px[1] + 112}" cy="${cy}" r="82" fill="#ffc9c9" stroke="${OUT}" stroke-width="3"/>` +
    [[-20, -55], [50, -25], [-55, 0], [15, 30], [-25, 60], [58, 40]].map(([x, y]) => txt(px[1] + 112 + x, cy + y + 7, '+', 22, '#c92a2a')).join('') +
    raisins.map(([x, y]) => `<circle cx="${px[1] + 112 + x}" cy="${cy + y}" r="9" fill="#1c7ed6"/>`).join(''));
  /* Rutherford: tiny nucleus, electrons somewhere in a large empty shell */
  const e2 = [[-60, -40], [55, -55], [70, 35], [-35, 65], [10, -80], [-80, 20]];
  s += part('rutherford', panel(px[2]) + `<circle cx="${px[2] + 112}" cy="${cy}" r="90" fill="none" stroke="#adb5bd" stroke-width="2" stroke-dasharray="6 7"/>` +
    `<circle cx="${px[2] + 112}" cy="${cy}" r="8" fill="#fa5252"/>` + e2.map(([x, y]) => `<circle cx="${px[2] + 112 + x}" cy="${cy + y}" r="7" fill="#1c7ed6"/>`).join(''));
  /* Bohr: nucleus with circular shells */
  const b = px[3] + 112;
  const on = (r, a) => `<circle cx="${(b + r * Math.cos(a)).toFixed(1)}" cy="${(cy + r * Math.sin(a)).toFixed(1)}" r="7" fill="#1c7ed6"/>`;
  s += part('bohr', panel(px[3]) + `<circle cx="${b}" cy="${cy}" r="45" fill="none" stroke="${OUT}" stroke-width="2.5"/><circle cx="${b}" cy="${cy}" r="85" fill="none" stroke="${OUT}" stroke-width="2.5"/>` +
    `<circle cx="${b}" cy="${cy}" r="14" fill="#fa5252"/>` + [0, Math.PI].map((a) => on(45, a)).join('') + [0, 1, 2, 3, 4, 5].map((k) => on(85, k * Math.PI / 3 + 0.4)).join(''));
  return s;
}

/* ------------------------------------------------------------------ */
/* 5. Bohr: sodium atom, shells 2 – 8 – 1                              */
/* ------------------------------------------------------------------ */
function bohrArt() {
  const cx = 300, cy = 290, R = [85, 150, 215];
  const e = (r, a) => `<circle cx="${(cx + r * Math.cos(a)).toFixed(1)}" cy="${(cy + r * Math.sin(a)).toFixed(1)}" r="12" fill="#1c7ed6" stroke="${OUT}" stroke-width="2"/>`;
  let s = `<rect x="0" y="0" width="700" height="580" rx="24" fill="#fff"/>`;
  s += part('kschale', `<circle cx="${cx}" cy="${cy}" r="${R[0]}" fill="none" stroke="#495057" stroke-width="4"/>` + [Math.PI * 0.25, Math.PI * 1.25].map((a) => e(R[0], a)).join(''));
  s += part('lschale', `<circle cx="${cx}" cy="${cy}" r="${R[1]}" fill="none" stroke="#495057" stroke-width="4"/>` + [0, 1, 2, 3, 4, 5, 6, 7].map((k) => e(R[1], k * Math.PI / 4 + 0.2)).join(''));
  s += part('mschale', `<circle cx="${cx}" cy="${cy}" r="${R[2]}" fill="none" stroke="#495057" stroke-width="4"/>`);
  s += part('aussenelektron', e(R[2], -0.55).replace('#1c7ed6', '#f08c00'));
  s += part('kern', `<circle cx="${cx}" cy="${cy}" r="42" fill="#fa5252" stroke="${OUT}" stroke-width="3"/>` + txt(cx, cy - 4, '11 p⁺', 18, '#fff') + txt(cx, cy + 18, '12 n', 18, '#fff'));
  s += txt(300, 560, 'Natrium (Na): 11 Elektronen → 2 – 8 – 1', 22, OUT);
  return s;
}

/* ------------------------------------------------------------------ */
/* 6. Orbital shapes s, p, d                                           */
/* ------------------------------------------------------------------ */
function orbitaleArt() {
  const axes = (x, y) => `<g stroke="#adb5bd" stroke-width="2"><line x1="${x - 115}" y1="${y}" x2="${x + 115}" y2="${y}"/><line x1="${x}" y1="${y - 115}" x2="${x}" y2="${y + 115}"/><line x1="${x - 70}" y1="${y + 70}" x2="${x + 70}" y2="${y - 70}"/></g>`;
  const lobe = (x, y, rx, ry, rot, col) => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" transform="rotate(${rot} ${x} ${y})" fill="${col}" fill-opacity=".85" stroke="${OUT}" stroke-width="2.5"/>`;
  let s = `<defs><radialGradient id="sG" cx=".35" cy=".35" r=".75"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#9775fa"/></radialGradient></defs>`;
  s += `<rect x="0" y="0" width="900" height="340" rx="24" fill="#fff"/>`;
  s += part('s', axes(150, 175) + `<circle cx="150" cy="175" r="75" fill="url(#sG)" stroke="${OUT}" stroke-width="2.5"/>`);
  s += part('p', axes(450, 175) + lobe(395, 175, 55, 32, 0, '#4dabf7') + lobe(505, 175, 55, 32, 0, '#74c0fc'));
  s += part('d', axes(750, 175) + [45, 135, 225, 315].map((a) => { const r = a * Math.PI / 180; return lobe(750 + 55 * Math.cos(r), 175 + 55 * Math.sin(r), 48, 24, a, '#ff8787'); }).join(''));
  return s;
}

/* ------------------------------------------------------------------ */
/* 7. Energy levels ("Stockwerke"): 1s … 4p                           */
/* ------------------------------------------------------------------ */
const LEVELS = [
  { id: 'o1s', n: 1, x: 120, y: 560 }, { id: 'o2s', n: 1, x: 120, y: 470 }, { id: 'o2p', n: 3, x: 250, y: 430 },
  { id: 'o3s', n: 1, x: 120, y: 350 }, { id: 'o3p', n: 3, x: 250, y: 310 }, { id: 'o4s', n: 1, x: 120, y: 240 },
  { id: 'o3d', n: 5, x: 420, y: 205 }, { id: 'o4p', n: 3, x: 250, y: 160 },
];
function stockwerkeArt() {
  let s = `<rect x="0" y="0" width="700" height="620" rx="24" fill="#fff"/>`;
  s += arrow(50, 590, 50, 40, '#495057', 4) + `<text x="34" y="320" ${FONT} font-weight="800" font-size="22" fill="#495057" transform="rotate(-90 34 320)" text-anchor="middle">Energie</text>`;
  for (const L of LEVELS) {
    let g = '';
    for (let k = 0; k < L.n; k++) g += `<rect x="${L.x + k * 44}" y="${L.y - 34}" width="40" height="34" rx="5" fill="${L.n === 1 ? '#d0bfff' : L.n === 3 ? '#a5d8ff' : '#ffc9c9'}" stroke="${OUT}" stroke-width="2.5"/>`;
    s += part(L.id, g);
  }
  return s;
}

/* ------------------------------------------------------------------ */
/* 8. Nuclide notation  ¹⁹₉F                                          */
/* ------------------------------------------------------------------ */
function nuklidArt() {
  return `<rect x="0" y="0" width="700" height="320" rx="24" fill="#fff"/>` +
    part('massenzahl', `<text x="330" y="125" font-family="Georgia, serif" font-size="78" font-weight="700" fill="#1c7ed6" text-anchor="end">19</text>`) +
    part('ordnungszahl', `<text x="330" y="262" font-family="Georgia, serif" font-size="78" font-weight="700" fill="#e8590c" text-anchor="end">9</text>`) +
    part('symbol', `<text x="345" y="235" font-family="Georgia, serif" font-size="190" font-weight="700" fill="${OUT}">F</text>`);
}

/* ------------------------------------------------------------------ */
/* 9. The periodic table with its groups                              */
/* ------------------------------------------------------------------ */
const X0 = 110, Y0 = 70, CW = 48;
/* [symbol, Z] per period, in column order 1..18 (null = empty cell) */
const ROWS = [
  [['H', 1], ...Array(16).fill(null), ['He', 2]],
  [['Li', 3], ['Be', 4], ...Array(10).fill(null), ['B', 5], ['C', 6], ['N', 7], ['O', 8], ['F', 9], ['Ne', 10]],
  [['Na', 11], ['Mg', 12], ...Array(10).fill(null), ['Al', 13], ['Si', 14], ['P', 15], ['S', 16], ['Cl', 17], ['Ar', 18]],
  'K Ca Sc Ti V Cr Mn Fe Co Ni Cu Zn Ga Ge As Se Br Kr'.split(' ').map((e, i) => [e, 19 + i]),
  'Rb Sr Y Zr Nb Mo Tc Ru Rh Pd Ag Cd In Sn Sb Te I Xe'.split(' ').map((e, i) => [e, 37 + i]),
  [['Cs', 55], ['Ba', 56], ['*', 0], ...'Hf Ta W Re Os Ir Pt Au Hg Tl Pb Bi Po At Rn'.split(' ').map((e, i) => [e, 72 + i])],
  [['Fr', 87], ['Ra', 88], ['**', 0], ...'Rf Db Sg Bh Hs Mt Ds Rg Cn Nh Fl Mc Lv Ts Og'.split(' ').map((e, i) => [e, 104 + i])],
];
const FROWS = [
  'La Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu'.split(' ').map((e, i) => [e, 57 + i]),
  'Ac Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr'.split(' ').map((e, i) => [e, 89 + i]),
];
function groupOf(col, per) {
  if (col === 1 && per === 1) return 'wasserstoff';
  if (col === 1) return 'alkalimetalle';
  if (col === 2) return 'erdalkalimetalle';
  if (col >= 3 && col <= 12) return 'nebengruppen';
  if (col === 17) return 'halogene';
  if (col === 18) return 'edelgase';
  return 'haupt';
}
const GCOL = { wasserstoff: '#ffffff', alkalimetalle: '#ffc9c9', erdalkalimetalle: '#ffe8cc', nebengruppen: '#dbe4ff', halogene: '#d3f9d8', edelgase: '#e5dbff', haupt: '#f1f3f5', lanthanoide: '#fcc2d7' };
function cell(x, y, sym, z, col) {
  return `<rect x="${x + 1}" y="${y + 1}" width="${CW - 2}" height="${CW - 2}" rx="5" fill="${col}" stroke="#868e96" stroke-width="1.2"/>` +
    (z ? `<text x="${x + 5}" y="${y + 13}" ${FONT} font-size="10" font-weight="700" fill="#495057">${z}</text>` : '') +
    `<text x="${x + CW / 2}" y="${y + 36}" ${FONT} font-size="${sym.length > 2 ? 13 : 18}" font-weight="800" fill="${OUT}" text-anchor="middle">${sym}</text>`;
}
function pseArt() {
  const groups = {};
  const add = (g, s) => { groups[g] = (groups[g] || '') + s; };
  ROWS.forEach((row, pi) => row.forEach((c, ci) => {
    if (!c) return;
    const x = X0 + ci * CW, y = Y0 + pi * CW;
    const g = c[1] === 0 ? 'lanthanoide' : groupOf(ci + 1, pi + 1);
    add(g, cell(x, y, c[0], c[1], GCOL[g]));
  }));
  FROWS.forEach((row, ri) => row.forEach((c, ci) => add('lanthanoide', cell(X0 + (3 + ci) * CW, Y0 + 7 * CW + 26 + ri * CW, c[0], c[1], GCOL.lanthanoide))));
  let s = `<rect x="0" y="0" width="1050" height="560" rx="24" fill="#fff"/>`;
  /* main group numbers I–VIII above the main group columns, period numbers on the left */
  const HG = { 1: 'I', 2: 'II', 13: 'III', 14: 'IV', 15: 'V', 16: 'VI', 17: 'VII', 18: 'VIII' };
  for (const [col, r] of Object.entries(HG)) s += txt(X0 + (col - 1) * CW + CW / 2, Y0 - 12 - (col == 2 || col >= 13 && col <= 17 ? 0 : 0), r, 17, '#1971c2');
  for (let p = 1; p <= 7; p++) s += txt(X0 - 16, Y0 + (p - 1) * CW + 31, p, 17, '#495057');
  s += `<text x="${X0 - 16}" y="${Y0 - 12}" ${FONT} font-size="12" font-weight="700" fill="#495057" text-anchor="middle">Per.</text>`;
  s += txt(X0 + 7.5 * CW + CW / 2, Y0 + 2 * CW + 20, 'Nebengruppen-Elemente stehen in der Mitte', 15, '#868e96');
  for (const g of ['haupt', 'wasserstoff', 'alkalimetalle', 'erdalkalimetalle', 'nebengruppen', 'halogene', 'edelgase', 'lanthanoide']) s += g === 'haupt' ? groups[g] : part(g, groups[g]);
  return s;
}

/* ------------------------------------------------------------------ */
/* 10. Trends: atomic radius and ionisation energy                    */
/* ------------------------------------------------------------------ */
function tendenzenArt() {
  /* main groups I–VIII, periods 1–5, circle size like covalent radii (schematic) */
  const x0 = 150, y0 = 110, dx = 78, dy = 72;
  let s = `<rect x="0" y="0" width="900" height="560" rx="24" fill="#fff"/>`;
  for (let p = 0; p < 5; p++) for (let g = 0; g < 8; g++) {
    if (p === 0 && g > 0 && g < 7) continue;
    const r = 10 + p * 5 + (7 - g) * 2.2;
    s += `<circle cx="${x0 + g * dx}" cy="${y0 + p * dy}" r="${r}" fill="#495057" opacity=".82"/>`;
  }
  s += part('radiusperiode', arrow(160, 60, 700, 60, '#1971c2', 6) + txt(430, 46, 'in der Periode nach rechts: Atomradius nimmt ab', 19, '#1971c2'));
  s += part('radiusgruppe', arrow(70, 100, 70, 430, '#1971c2', 6) + `<text x="40" y="270" ${FONT} font-weight="800" font-size="19" fill="#1971c2" text-anchor="middle" transform="rotate(-90 40 270)">in der Gruppe nach unten: Atomradius nimmt zu</text>`);
  s += part('ieperiode', arrow(160, 480, 700, 480, '#e8590c', 6) + txt(430, 515, 'Ionisierungsenergie nimmt nach rechts zu (Tendenz)', 19, '#e8590c'));
  s += part('iegruppe', arrow(820, 430, 820, 100, '#e8590c', 6) + `<text x="856" y="270" ${FONT} font-weight="800" font-size="19" fill="#e8590c" text-anchor="middle" transform="rotate(-90 856 270)">nach oben: Ionisierungsenergie nimmt zu</text>`);
  return s;
}

/* ------------------------------------------------------------------ */
/* Registry: parts in label order. at = point on the structure, mk = marker position. */
const zu = (id, name, alts, info) => ({ id, name, alts, at: ZU[id].at, mk: ZU[id].mk, info });
export const DIAGRAMS = {
  stoffbaum: {
    title: 'Der Stoff-Stammbaum', vb: [0, 0, 900, 470], art: stoffbaumArt,
    note: 'Materie besteht aus Stoffen: Stoffgemische oder Reinstoffe.',
    parts: [
      { id: 'gemisch', name: 'Stoffgemische', alts: ['Stoffgemische', 'Stoffgemisch', 'Gemische', 'Gemisch'], at: [140, 190], mk: [50, 190], info: 'Bestehen aus mehreren Stoffen, in beliebigem Mengenverhältnis.' },
      { id: 'reinstoff', name: 'Reinstoffe', alts: ['Reinstoffe', 'Reinstoff', 'reine Stoffe'], at: [760, 190], mk: [850, 190], info: 'Bestehen nur aus einer einzigen Stoffart.' },
      { id: 'heterogen', name: 'heterogene Gemische', alts: ['heterogen', 'heterogene Gemische', 'heterogenes Gemisch', 'heterogene Stoffe', 'uneinheitlich'], at: [210, 360], mk: [222, 428], info: 'Uneinheitlich: Die Bestandteile kann man erkennen (Auge, Lupe, Mikroskop). Beispiel: Sand in Wasser.' },
      { id: 'homogen', name: 'homogene Gemische', alts: ['homogen', 'homogene Gemische', 'homogenes Gemisch', 'homogene Stoffe', 'einheitlich', 'Lösung'], at: [430, 360], mk: [442, 428], info: 'Einheitlich: Die Bestandteile kann man nicht erkennen. Beispiel: Salzwasser (eine Lösung).' },
      { id: 'verbindung', name: 'Verbindungen', alts: ['Verbindungen', 'Verbindung', 'chemische Verbindung'], at: [640, 360], mk: [652, 428], info: 'Reinstoffe, die sich chemisch in andere Stoffe zerlegen lassen. Beispiel: Wasser → Wasserstoff + Sauerstoff.' },
      { id: 'element', name: 'Elemente', alts: ['Elemente', 'Element', 'chemisches Element'], at: [860, 360], mk: [866, 428], info: 'Reinstoffe, die sich chemisch nicht weiter zerlegen lassen. Nur eine Atomsorte.' },
    ],
  },
  zustaende: {
    title: 'Aggregatzustände und ihre Änderungen', vb: [0, 0, 900, 620], art: zustaendeArt,
    note: 'Wie auf dem Schneemann-Arbeitsblatt: Welche Zustandsänderung gehört zu welchem Pfeil?',
    parts: [
      zu('schmelzen', 'Schmelzen', ['Schmelzen', 'schmelzen'], 'fest → flüssig. Energie wird zugeführt. Beispiel: Der Schneemann schmilzt in der Sonne.'),
      zu('erstarren', 'Erstarren', ['Erstarren', 'Gefrieren', 'erstarren'], 'flüssig → fest. Energie wird abgegeben. Beispiel: Wasser gefriert zu Eis.'),
      zu('verdampfen', 'Verdampfen', ['Verdampfen', 'Sieden', 'Verdunsten'], 'flüssig → gasförmig. Energie wird zugeführt. Beispiel: Wasser kocht und wird zu Wasserdampf.'),
      zu('kondensieren', 'Kondensieren', ['Kondensieren', 'Kondensation'], 'gasförmig → flüssig. Energie wird abgegeben. Beispiel: Dampf schlägt sich als Tröpfchen am kalten Fenster nieder.'),
      zu('sublimieren', 'Sublimieren', ['Sublimieren', 'Sublimation'], 'fest → gasförmig, ohne vorher flüssig zu werden. Energie wird zugeführt. Beispiel: Schnee verschwindet bei Kälte und sehr trockener Luft.'),
      zu('resublimieren', 'Resublimieren', ['Resublimieren', 'Resublimation', 'Deposition'], 'gasförmig → fest, ohne vorher flüssig zu werden. Energie wird abgegeben. Beispiel: Reif in kalten Nächten.'),
    ],
  },
  teilchen: {
    title: 'Teilchenmodell der Aggregatzustände', vb: [0, 0, 900, 360], art: teilchenArt,
    note: 'Welcher Kasten zeigt welchen Aggregatzustand?',
    parts: [
      { id: 'fest', name: 'fest', alts: ['fest', 'Feststoff', 's', 'solid'], at: [160, 200], mk: [62, 36], info: 'Teilchen liegen dicht und geordnet (wie in einem Gitter, Kristall). Sie zittern nur an ihrem Platz. Anziehungskräfte sind stark.' },
      { id: 'fluessig', name: 'flüssig', alts: ['flüssig', 'fluessig', 'Flüssigkeit', 'l', 'liquid'], at: [450, 280], mk: [352, 36], info: 'Teilchen sind noch nahe beieinander, aber ungeordnet und gegeneinander verschiebbar. Es gibt noch Anziehungskräfte.' },
      { id: 'gas', name: 'gasförmig', alts: ['gasförmig', 'gasfoermig', 'Gas', 'g', 'gaseous'], at: [740, 200], mk: [642, 36], info: 'Teilchen sind weit voneinander entfernt und fliegen schnell und frei umher. Anziehungskräfte spielen (fast) keine Rolle.' },
    ],
  },
  atom: {
    title: 'Das Atom: Kern und Hülle', vb: [0, 0, 700, 540], art: atomArt,
    note: 'Kern-Hülle-Modell (Rutherford) mit den drei Elementarteilchen.',
    parts: [
      { id: 'kern', name: 'Atomkern', alts: ['Atomkern', 'Kern'], at: [400, 230], mk: [610, 70], info: 'Winzig klein, aber fast die ganze Masse des Atoms. Enthält die Protonen und Neutronen. Er ist positiv geladen.' },
      { id: 'huelle', name: 'Atomhülle', alts: ['Atomhülle', 'Hülle', 'Elektronenhülle', 'Atomhuelle'], at: [190, 120], mk: [60, 60], info: 'Der große Raum um den Kern. Hier bewegen sich die Elektronen.' },
      { id: 'proton', name: 'Proton', alts: ['Proton', 'Protonen', 'p+'], at: [389, 248], mk: [620, 300], info: 'Elementarteilchen im Kern, positiv geladen (p⁺). Die Zahl der Protonen ist die Ordnungszahl.' },
      { id: 'neutron', name: 'Neutron', alts: ['Neutron', 'Neutronen', 'n0', 'n'], at: [324, 270], mk: [90, 330], info: 'Elementarteilchen im Kern, ungeladen (neutral, n⁰).' },
      { id: 'elektron', name: 'Elektron', alts: ['Elektron', 'Elektronen', 'e-'], at: [490, 210], mk: [620, 430], info: 'Elementarteilchen in der Hülle, negativ geladen (e⁻), sehr leicht.' },
    ],
  },
  modelle: {
    title: 'Die Atommodelle im Vergleich', vb: [0, 0, 1000, 340], art: modelleArt,
    note: 'Welches Bild gehört zu welchem Atommodell?',
    parts: [
      { id: 'dalton', name: 'Kugelmodell (Dalton)', alts: ['Kugelmodell', 'Dalton', 'Daltonsches Atommodell', 'Kugelmodell Dalton'], at: [127, 175], mk: [52, 56], info: 'John Dalton (1766–1844): Atome sind extrem kleine, unteilbare Kugeln. Alle Atome eines Elements sind gleich.' },
      { id: 'thomson', name: 'Rosinenkuchenmodell (Thomson)', alts: ['Rosinenkuchenmodell', 'Thomson', 'Rosinenkuchen', 'Plumpudding'], at: [377, 175], mk: [302, 56], info: 'Joseph Thomson (1856–1940): eine positiv geladene Masse, in der die negativen Elektronen stecken wie Rosinen im Kuchen.' },
      { id: 'rutherford', name: 'Kern-Hülle-Modell (Rutherford)', alts: ['Kern-Hülle-Modell', 'Rutherford', 'Kern Hülle Modell', 'Kernhüllemodell'], at: [627, 175], mk: [552, 56], info: 'Ernest Rutherford (1871–1937): winziger positiver Kern mit fast der ganzen Masse, darum eine Hülle mit den Elektronen. Das Atom ist fast leer.' },
      { id: 'bohr', name: 'Schalenmodell (Bohr)', alts: ['Schalenmodell', 'Bohr', 'Bohrsches Atommodell', 'Schalenmodell Bohr'], at: [877, 175], mk: [802, 56], info: 'Niels Bohr (1885–1962): Elektronen bewegen sich nur auf ganz bestimmten Kreisbahnen (Schalen = Energieniveaus).' },
    ],
  },
  bohr: {
    title: 'Schalenmodell (Bohr) am Beispiel Natrium', vb: [0, 0, 700, 580], art: bohrArt,
    parts: [
      { id: 'kern', name: 'Atomkern', alts: ['Atomkern', 'Kern'], at: [300, 290], mk: [70, 70], info: 'Natrium: 11 Protonen und 12 Neutronen (Massenzahl 23).' },
      { id: 'kschale', name: '1. Schale (K-Schale)', alts: ['1. Schale', 'K-Schale', 'erste Schale', 'K Schale', '1 Schale'], at: [360, 350], mk: [620, 400], info: 'Innerste Schale, niedrigste Energie. Hier haben höchstens 2 Elektronen Platz.' },
      { id: 'lschale', name: '2. Schale (L-Schale)', alts: ['2. Schale', 'L-Schale', 'zweite Schale', 'L Schale', '2 Schale'], at: [406, 396], mk: [620, 480], info: 'Hier haben höchstens 8 Elektronen Platz.' },
      { id: 'mschale', name: '3. Schale (M-Schale)', alts: ['3. Schale', 'M-Schale', 'dritte Schale', 'M Schale', '3 Schale', 'Außenschale', 'äußerste Schale'], at: [300, 75], mk: [80, 470], info: 'Bei Natrium die äußerste Schale. Darauf sitzt nur 1 Elektron.' },
      { id: 'aussenelektron', name: 'Außenelektron', alts: ['Außenelektron', 'Aussenelektron', 'Valenzelektron', 'Außenelektronen'], at: [481, 174], mk: [620, 90], info: 'Das Elektron auf der äußersten Schale. Natrium hat 1 Außenelektron, darum steht es in der I. Hauptgruppe.' },
    ],
  },
  orbitale: {
    title: 'Die Formen der Orbitale', vb: [0, 0, 900, 340], art: orbitaleArt,
    note: 'Ein Orbital ist ein Raum, in dem sich die Elektronen mit hoher Wahrscheinlichkeit aufhalten (Elektronenwolke).',
    parts: [
      { id: 's', name: 's-Orbital', alts: ['s-Orbital', 's', 's Orbital', 'Kugel'], at: [150, 175], mk: [60, 50], info: 'Kugelförmig. Pro Energieniveau gibt es 1 s-Orbital.' },
      { id: 'p', name: 'p-Orbital', alts: ['p-Orbital', 'p', 'p Orbital', 'Hantel'], at: [505, 175], mk: [360, 50], info: 'Hantelförmig (zwei „Keulen“). Ab dem 2. Energieniveau gibt es 3 p-Orbitale (px, py, pz).' },
      { id: 'd', name: 'd-Orbital', alts: ['d-Orbital', 'd', 'd Orbital', 'Kleeblatt'], at: [789, 214], mk: [660, 50], info: 'Meist kleeblattförmig (vier „Keulen“). Ab dem 3. Energieniveau gibt es 5 d-Orbitale.' },
    ],
  },
  stockwerke: {
    title: 'Energieniveaus der Orbitale (Stockwerke)', vb: [0, 0, 700, 620], art: stockwerkeArt,
    note: 'Jedes Kästchen ist ein Orbital mit Platz für 2 Elektronen. Unten = wenig Energie: Das wird zuerst besetzt.',
    parts: LEVELS.map((L) => {
      const nm = L.id.slice(1);
      const xEnd = L.x + L.n * 44 - 4;
      return { id: L.id, name: `${nm}-Orbital${L.n > 1 ? 'e' : ''}`, alts: [nm, nm + '-Orbital', nm + '-Orbitale', nm + ' Orbital'], at: [xEnd, L.y - 17], mk: [Math.min(xEnd + 50, 670), L.y - 17],
        info: { o1s: '1. Energieniveau: nur ein s-Orbital, max. 2 Elektronen. Wird als Erstes besetzt.', o2s: '2. Energieniveau, s-Orbital: max. 2 Elektronen.', o2p: '2. Energieniveau, drei p-Orbitale: max. 6 Elektronen. 2s + 2p = 8 Elektronen.', o3s: '3. Energieniveau, s-Orbital: max. 2 Elektronen.', o3p: '3. Energieniveau, drei p-Orbitale: max. 6 Elektronen.', o4s: '4. Energieniveau, s-Orbital. Es liegt energetisch tiefer als 3d und wird deshalb vor 3d besetzt (Kalium, Calcium).', o3d: '3. Energieniveau, fünf d-Orbitale: max. 10 Elektronen. Wird erst nach 4s besetzt.', o4p: '4. Energieniveau, drei p-Orbitale: wird nach 3d besetzt.' }[L.id] };
    }),
  },
  nuklid: {
    title: 'So schreibt man ein Atom: Massenzahl, Ordnungszahl, Symbol', vb: [0, 0, 700, 320], art: nuklidArt,
    parts: [
      { id: 'massenzahl', name: 'Massenzahl A', alts: ['Massenzahl', 'Massenzahl A', 'A', 'Nukleonenzahl'], at: [300, 100], mk: [110, 70], info: 'Oben links: Massenzahl A = Anzahl der Protonen + Anzahl der Neutronen. Bei Fluor: 19.' },
      { id: 'ordnungszahl', name: 'Ordnungszahl Z', alts: ['Ordnungszahl', 'Ordnungszahl Z', 'Z', 'Kernladungszahl', 'Protonenzahl'], at: [300, 235], mk: [110, 260], info: 'Unten links: Ordnungszahl Z = Anzahl der Protonen = Anzahl der Elektronen (im ungeladenen Atom). Bei Fluor: 9.' },
      { id: 'symbol', name: 'Elementsymbol', alts: ['Elementsymbol', 'Symbol', 'chemisches Symbol'], at: [420, 160], mk: [610, 160], info: 'Die Anfangsbuchstaben des lateinischen oder griechischen Namens. F = Fluor.' },
    ],
  },
  pse: {
    title: 'Das Periodensystem der Elemente (PSE)', vb: [0, 0, 1050, 560], art: pseArt,
    note: 'Senkrechte Spalten = Gruppen · waagrechte Zeilen = Perioden. Römische Zahlen = Hauptgruppen I–VIII.',
    parts: [
      { id: 'wasserstoff', name: 'Wasserstoff', alts: ['Wasserstoff', 'H'], at: [134, 94], mk: [42, 94], info: 'Steht über den Alkalimetallen in der I. Hauptgruppe (1 Außenelektron), ist aber kein Metall und gehört NICHT zu den Alkalimetallen.' },
      { id: 'alkalimetalle', name: 'Alkalimetalle', alts: ['Alkalimetalle', 'Alkalimetall', 'I. Hauptgruppe', '1. Hauptgruppe'], at: [118, 262], mk: [42, 262], info: 'I. Hauptgruppe ohne Wasserstoff: Li, Na, K, Rb, Cs, Fr. 1 Außenelektron, sehr reaktionsfreudig.' },
      { id: 'erdalkalimetalle', name: 'Erdalkalimetalle', alts: ['Erdalkalimetalle', 'Erdalkalimetall', 'II. Hauptgruppe', '2. Hauptgruppe'], at: [182, 136], mk: [182, 30], info: 'II. Hauptgruppe: Be, Mg, Ca, Sr, Ba, Ra. 2 Außenelektronen.' },
      { id: 'nebengruppen', name: 'Nebengruppen (Übergangsmetalle)', alts: ['Nebengruppen', 'Nebengruppenelemente', 'Übergangsmetalle', 'Nebengruppe', 'Uebergangsmetalle'], at: [470, 240], mk: [470, 140], info: 'Der Block in der Mitte (ab der 4. Periode). Alles Metalle, z. B. Eisen (Fe), Kupfer (Cu), Gold (Au).' },
      { id: 'halogene', name: 'Halogene', alts: ['Halogene', 'Halogen', 'VII. Hauptgruppe', '7. Hauptgruppe'], at: [902, 150], mk: [880, 30], info: 'VII. Hauptgruppe: F, Cl, Br, I, At. 7 Außenelektronen, nehmen gern 1 Elektron auf.' },
      { id: 'edelgase', name: 'Edelgase', alts: ['Edelgase', 'Edelgas', 'VIII. Hauptgruppe', '8. Hauptgruppe'], at: [974, 238], mk: [1018, 238], info: 'VIII. Hauptgruppe: He, Ne, Ar, Kr, Xe, Rn. Voll besetzte Außenschale (8 Außenelektronen, Helium 2), sehr reaktionsträge.' },
      { id: 'lanthanoide', name: 'Lanthanoide und Actinoide', alts: ['Lanthanoide und Actinoide', 'Lanthanoide', 'Actinoide', 'f-Block', 'Lanthanoide Actinoide'], at: [254, 450], mk: [60, 470], info: 'Werden unten extra hingeschrieben, sonst wäre die Tabelle zu breit (f-Block).' },
    ],
  },
  tendenzen: {
    title: 'Tendenzen im Periodensystem', vb: [0, 0, 900, 560], art: tendenzenArt,
    note: 'Die Punkte zeigen die Größe der Atome (Hauptgruppen I–VIII, Perioden 1–5, schematisch).',
    parts: [
      { id: 'radiusperiode', name: 'Atomradius in der Periode', alts: [], at: [700, 60], mk: [760, 60], info: 'Von links nach rechts nimmt der Atomradius ab: Die Kernladung wird größer und zieht die Elektronen stärker an.' },
      { id: 'radiusgruppe', name: 'Atomradius in der Gruppe', alts: [], at: [70, 430], mk: [70, 480], info: 'Von oben nach unten nimmt der Atomradius zu: Mit jeder Periode kommt eine Elektronenschale dazu.' },
      { id: 'ieperiode', name: 'Ionisierungsenergie in der Periode', alts: [], at: [700, 480], mk: [760, 480], info: 'Von links nach rechts nimmt die Ionisierungsenergie zu (mit kleinen Ausnahmen). Am größten bei den Edelgasen.' },
      { id: 'iegruppe', name: 'Ionisierungsenergie in der Gruppe', alts: [], at: [820, 300], mk: [765, 330], info: 'Von unten nach oben nimmt die Ionisierungsenergie zu. Kleine Atome halten ihre Elektronen fester.' },
    ],
  },
};

/* Build the SVG markup. opts: { numbers, only:[ids], hl:[ids], arrow, legend } */
export function diagramSVG(id, opts = {}) {
  const d = DIAGRAMS[id];
  const [x, y, w, hgt] = d.vb;
  const only = opts.only ? new Set(opts.only) : null;
  const nums = numbering(id, opts.only);
  let s = `<svg viewBox="${x} ${y} ${w} ${hgt}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${d.title}">`;
  s += `<g class="art${opts.arrow ? '' : ' no-arrow'}">${d.art()}</g>`;
  if (opts.markers !== false) {
    const r = w > 800 ? 30 : 22;
    for (const p of d.parts) {
      if (only && !only.has(p.id)) continue;
      const [ax, ay] = p.at, [mx, my] = p.mk;
      s += `<g class="mk" data-part="${p.id}" tabindex="0">` +
        `<line class="lead" x1="${mx}" y1="${my}" x2="${ax}" y2="${ay}"/>` +
        `<circle cx="${ax}" cy="${ay}" r="5" fill="#3b3346"/>` +
        `<circle cx="${mx}" cy="${my}" r="${r}"/>` +
        `<text x="${mx}" y="${my + 1}" style="font-size:${r}px">${nums[p.id]}</text></g>`;
    }
  }
  s += `</svg>`;
  return s;
}

/* Marker numbers: fixed if the worksheet has them, otherwise 1..n in order. */
export function numbering(id, onlyIds) {
  const d = DIAGRAMS[id];
  const list = onlyIds ? d.parts.filter((p) => onlyIds.includes(p.id)) : d.parts;
  const fixed = d.parts.length && d.parts.every((p) => p.n);
  const out = {};
  list.forEach((p, i) => { out[p.id] = fixed ? p.n : (onlyIds ? i + 1 : d.parts.indexOf(p) + 1); });
  return out;
}

export function partById(id, pid) { return DIAGRAMS[id].parts.find((p) => p.id === pid); }

export function highlight(root, ids = []) {
  const set = new Set(ids);
  root.classList.toggle('dim', set.size > 0);
  root.querySelectorAll('.part').forEach((g) => g.classList.toggle('hl', set.has(g.dataset.part)));
}

/* Zoom the SVG inside `root` onto the parts `ids` (animated viewBox). Empty ids = whole picture. */
export function zoomTo(root, ids = [], opts = {}) {
  const svg = root.querySelector('svg');
  if (!svg) return null;
  if (!svg.dataset.vb) svg.dataset.vb = svg.getAttribute('viewBox');
  const [fx, fy, fw, fh] = svg.dataset.vb.split(/\s+/).map(Number);
  let target = [fx, fy, fw, fh];
  if (ids && ids.length) {
    let x1 = Infinity, y1 = Infinity, x2 = -Infinity, y2 = -Infinity;
    for (const id of ids) root.querySelectorAll(`.part[data-part="${id}"]`).forEach((g) => {
      let b; try { b = g.getBBox(); } catch (e) { return; }
      if (!b || (!b.width && !b.height)) return;
      x1 = Math.min(x1, b.x); y1 = Math.min(y1, b.y); x2 = Math.max(x2, b.x + b.width); y2 = Math.max(y2, b.y + b.height);
    });
    if (x1 < Infinity) {
      const ar = opts.aspect || fw / fh;
      const pad = Math.max(x2 - x1, y2 - y1) * 0.35 + 24;
      let w = x2 - x1 + pad * 2, hh = y2 - y1 + pad * 2;
      if (w / hh > ar) hh = w / ar; else w = hh * ar;
      const minW = fw * (opts.minFrac || 0.42);
      if (w < minW) { w = minW; hh = w / ar; }
      if (w > fw && hh > fh) { w = fw; hh = fh; }
      const cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
      let x = cx - w / 2, y = cy - hh / 2;
      if (w <= fw) x = Math.max(fx, Math.min(x, fx + fw - w)); else x = fx + (fw - w) / 2;
      if (hh <= fh) y = Math.max(fy, Math.min(y, fy + fh - hh)); else y = fy + (fh - hh) / 2;
      target = [x, y, w, hh];
    }
  }
  const from = (opts.from || svg.getAttribute('viewBox').split(/\s+/).map(Number));
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const dur = reduce ? 0 : (opts.duration ?? 700);
  const t0 = performance.now();
  const ease = (u) => (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2);
  const step = (t) => {
    const u = dur ? Math.min(1, (t - t0) / dur) : 1, e = ease(u);
    svg.setAttribute('viewBox', from.map((v, k) => (v + (target[k] - v) * e).toFixed(1)).join(' '));
    if (u < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
  return target;
}
