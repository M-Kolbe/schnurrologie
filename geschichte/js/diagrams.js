/* The figures of the history notes, redrawn as SVG (schematic, not true maps).
   Every labelable structure is a <g class="part" data-part="id">, every label a numbered marker.
   The pictures never print the name of a part: only hints. The names come with the numbers. */

const OUT = '#3b3346';
const FONT = 'font-family="Figtree, Nunito, sans-serif"';
const part = (id, inner) => `<g class="part" data-part="${id}">${inner}</g>`;
const txt = (x, y, s, size = 20, col = OUT, extra = '') => `<text x="${x}" y="${y}" ${FONT} font-weight="800" font-size="${size}" fill="${col}" text-anchor="middle" ${extra}>${s}</text>`;
const thin = (x, y, s, size = 18, col = '#495057', extra = '') => `<text x="${x}" y="${y}" ${FONT} font-weight="600" font-size="${size}" fill="${col}" text-anchor="middle" ${extra}>${s}</text>`;
const lines = (x, y, arr, size = 20, col = OUT, gap = 1.25) => arr.map((s, i) => txt(x, y + i * size * gap, s, size, col)).join('');

/* arrow from (x1,y1) to (x2,y2) with a filled head */
function arrow(x1, y1, x2, y2, col, w = 6) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L;
  const hx = x2 - ux * 22, hy = y2 - uy * 22, nx = -uy, ny = ux;
  return `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>` +
    `<path d="M${x2.toFixed(1)} ${y2.toFixed(1)} L${(hx + nx * 13).toFixed(1)} ${(hy + ny * 13).toFixed(1)} L${(hx - nx * 13).toFixed(1)} ${(hy - ny * 13).toFixed(1)} Z" fill="${col}"/>`;
}

/* ------------------------------------------------------------------ */
/* 1. Gesellschaft im alten Rom (Pyramide)                             */
/* ------------------------------------------------------------------ */
function romArt() {
  const xl = (y) => 450 - (y - 40) * (300 / 440), xr = (y) => 900 - xl(y);
  const band = (y1, y2, fill) => `<path d="M${xl(y1)} ${y1} L${xr(y1)} ${y1} L${xr(y2)} ${y2} L${xl(y2)} ${y2} Z" fill="${fill}" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/>`;
  let s = `<rect x="0" y="0" width="900" height="520" rx="24" fill="#fff8ec"/>`;
  s += arrow(70, 470, 70, 60, '#c2410c', 7) + txt(42, 265, 'Macht und Reichtum', 20, '#c2410c', 'transform="rotate(-90 42 265)"');
  s += part('patrizier', `<path d="M450 40 L${xr(170)} 170 L${xl(170)} 170 Z" fill="#f4b740" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/>` + lines(450, 128, ['reicher', 'Stadtadel'], 19));
  s += part('plebejer', band(170, 380, '#fde2a8') + lines(450, 270, ['große Masse', 'des einfachen Volkes', 'reich oder arm'], 22));
  s += part('proletarier', band(380, 480, '#f6d6c9') + txt(450, 440, 'völlig verarmt', 22));
  s += thin(450, 508, 'wenige oben · sehr viele unten', 17);
  return s;
}

/* ------------------------------------------------------------------ */
/* 2. Patron und Klient                                                */
/* ------------------------------------------------------------------ */
function patronArt() {
  let s = `<rect x="0" y="0" width="900" height="440" rx="24" fill="#fff8ec"/>`;
  const person = (cx, fill, a, b, big) => `<rect x="${cx - 130}" y="120" width="260" height="200" rx="26" fill="${fill}" stroke="${OUT}" stroke-width="4"/>` +
    `<circle cx="${cx}" cy="175" r="${big ? 34 : 28}" fill="#fff" stroke="${OUT}" stroke-width="4"/>` +
    `<path d="M${cx - (big ? 56 : 44)} 262 q${big ? 56 : 44} -62 ${big ? 112 : 88} 0" fill="#fff" stroke="${OUT}" stroke-width="4"/>` + txt(cx, 292, a, 20) + thin(cx, 312, b, 16);
  s += part('patron', person(180, '#f4b740', 'reicher Patrizier', 'viel Geld, viel Macht', true));
  s += part('klient', person(720, '#c9e3f6', 'armer Bürger', 'braucht Hilfe', false));
  s += part('gabe', arrow(330, 150, 570, 150, '#2f9e44', 8) + txt(450, 118, '🍞  💰  🔨', 30));
  s += part('stimme', arrow(570, 290, 330, 290, '#1c7ed6', 8) + txt(450, 345, '🗳️', 34));
  s += thin(450, 410, 'ein Geschäft auf Gegenseitigkeit', 19, OUT);
  return s;
}

/* ------------------------------------------------------------------ */
/* 3. Wer herrschte in Italien? (senkrechte Kette)                     */
/* ------------------------------------------------------------------ */
const ITA = [
  ['westrom', 'bis 476', ['letzter Kaiser:', 'Romulus Augustulus'], '#e8590c'],
  ['odoaker', 'ab 476', ['Germanenführer,', 'setzt den Kaiser ab'], '#a61e4d'],
  ['ostgoten', 'bis 526', ['König Theoderich', '(Dietrich von Bern)'], '#5f3dc4'],
  ['ostrom', 'ca. 40 Jahre', ['Kaiser Justinian,', 'Zentrum Konstantinopel'], '#1971c2'],
  ['langobarden', 'ab 568', ['die „Langbärte“,', 'Hauptstadt Pavia'], '#2b8a3e'],
];
function italienArt() {
  let s = `<rect x="0" y="0" width="700" height="720" rx="24" fill="#f3f6fb"/>`;
  ITA.forEach(([id, yr, hint, col], i) => {
    const y = 30 + i * 138;
    if (i) s += arrow(300, y - 32, 300, y - 4, '#868e96', 5);
    s += txt(95, y + 62, yr, 22, col);
    s += part(id, `<rect x="180" y="${y}" width="380" height="100" rx="18" fill="#fff" stroke="${col}" stroke-width="5"/>` + `<rect x="180" y="${y}" width="16" height="100" rx="8" fill="${col}"/>` + lines(378, y + 44, hint, 21));
  });
  return s;
}

/* ------------------------------------------------------------------ */
/* 4. Völkerwanderung: Schema-Karte Europa                             */
/* ------------------------------------------------------------------ */
const VKP = {
  hunnen: [820, 250, '#495057'], westgoten: [255, 395, '#e8590c'], vandalen: [455, 585, '#c2255c'], ostgoten: [560, 470, '#5f3dc4'],
  langobarden: [490, 400, '#2b8a3e'], angelsachsen: [190, 170, '#1971c2'], bajuwaren: [580, 330, '#0c8599'], alemannen: [445, 330, '#e67700'], franken: [330, 255, '#c92a2a'],
};
function europaArt() {
  let s = `<rect x="0" y="0" width="900" height="640" rx="24" fill="#cfe6f6"/>`;
  const land = '#f6efd9', st = `stroke="#c9b98f" stroke-width="3"`;
  /* continent, Spain, Italy, Africa, Britain (schematic shapes) */
  s += `<path d="M250 120 Q330 70 430 95 Q520 60 640 80 Q760 70 900 90 L900 470 Q820 450 760 430 Q690 470 640 430 Q600 410 575 400 Q545 395 520 385 Q470 370 430 380 Q380 400 330 380 Q300 360 250 350 Q215 320 230 270 Q200 230 230 190 Q215 150 250 120 Z" fill="${land}" ${st}/>`;
  s += `<path d="M95 370 Q150 340 250 350 Q300 360 320 390 Q300 450 250 480 Q170 500 110 480 Q70 440 95 370 Z" fill="${land}" ${st}/>`;
  s += `<path d="M520 385 Q560 395 585 430 Q610 470 650 495 Q640 515 615 505 Q580 485 560 500 Q530 470 515 430 Q505 400 520 385 Z" fill="${land}" ${st}/>`;
  s += `<path d="M60 560 Q200 535 360 545 Q520 530 700 545 Q800 550 900 545 L900 640 L60 640 Z" fill="${land}" ${st}/>`;
  s += `<path d="M175 70 Q230 85 215 140 Q240 185 205 220 Q160 235 145 200 Q120 150 150 110 Q150 80 175 70 Z" fill="${land}" ${st}/>`;
  const reg = (x, y, t) => `<text x="${x}" y="${y}" ${FONT} font-style="italic" font-weight="600" font-size="19" fill="#8a7d5a" text-anchor="middle">${t}</text>`;
  s += reg(178, 130, 'Britannien') + reg(300, 310, 'Gallien') + reg(180, 440, 'Spanien') + reg(590, 520, 'Italien') + reg(330, 615, 'Afrika (Karthago)') +
    reg(500, 160, 'Germanien') + reg(690, 200, 'Böhmen') + reg(720, 380, 'Donau') + reg(470, 500, 'Mittelmeer') + reg(790, 300, 'aus Zentralasien');
  s += `<path d="M640 360 Q700 350 760 365 Q820 380 880 372" fill="none" stroke="#7fb3d5" stroke-width="5"/>`; /* Danube */
  s += arrow(880, 250, 700, 260, '#495057', 7);
  for (const [id, [x, y, c]] of Object.entries(VKP)) s += part(id, `<circle cx="${x}" cy="${y}" r="17" fill="${c}" stroke="#fff" stroke-width="4"/>`);
  return s;
}

/* ------------------------------------------------------------------ */
/* 5. Die Stände im Mittelalter (Haus ohne Treppe)                     */
/* ------------------------------------------------------------------ */
function staendeArt() {
  let s = `<rect x="0" y="0" width="900" height="560" rx="24" fill="#f3f0ff"/>`;
  s += `<path d="M270 160 L450 50 L630 160 Z" fill="#b197fc" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/>`;
  s += `<path d="M450 70 v40 M435 85 h30" stroke="#fff" stroke-width="6" stroke-linecap="round"/>`;
  const floor = (id, y, fill, a, b, ic) => part(id, `<rect x="290" y="${y}" width="320" height="120" fill="${fill}" stroke="${OUT}" stroke-width="4"/>` + txt(350, y + 72, ic, 38) + lines(480, y + 52, [a, b], 22));
  s += floor('klerus', 160, '#e5dbff', 'betet', 'für alle', '✝️');
  s += floor('adel', 280, '#d0bfff', 'schützt', 'und kämpft', '⚔️');
  s += floor('dritter', 400, '#ffe8cc', 'arbeitet:', 'große Mehrheit', '🌾');
  s += `<g opacity=".9">${txt(150, 300, 'keine Treppe:', 21, '#c92a2a')}${txt(150, 328, 'kein Aufstieg', 21, '#c92a2a')}` +
    `<path d="M95 420 h30 v-30 h30 v-30 h30 v-30" fill="none" stroke="#868e96" stroke-width="6"/><path d="M90 340 L215 440 M215 340 L90 440" stroke="#c92a2a" stroke-width="6" stroke-linecap="round"/></g>`;
  s += thin(450, 548, 'Vereinfachtes Bild: Die Wirklichkeit war vielfältiger.', 17);
  return s;
}

/* ------------------------------------------------------------------ */
/* 6. Einteilung des Mittelalters: Abschnitte und Dynastien            */
/* ------------------------------------------------------------------ */
const yX = (y) => 60 + (y - 450) * (880 / 1080);
const DYN = [
  ['fma', 500, 1050, '#364fc7', 0], ['hma', 1050, 1250, '#4c6ef5', 0], ['sma', 1250, 1500, '#748ffc', 0],
  ['merowinger', 482, 751, '#2b8a3e', 1], ['karolinger', 751, 911, '#40c057', 1], ['ottonen', 919, 1024, '#7048e8', 1],
  ['salier', 1024, 1125, '#9775fa', 1], ['staufer', 1138, 1254, '#ae3ec9', 1], ['habsburger', 1273, 1500, '#e03131', 1],
];
function dynastienArt() {
  let s = `<rect x="0" y="0" width="1000" height="470" rx="24" fill="#f5f7ff"/>`;
  s += `<text x="60" y="72" ${FONT} font-weight="800" font-size="20" fill="#495057">Abschnitte</text>`;
  s += `<text x="60" y="222" ${FONT} font-weight="800" font-size="20" fill="#495057">Herrscherfamilien (Dynastien)</text>`;
  for (const [id, a, b, col, row] of DYN) {
    const x = yX(a), w = yX(b) - x, y = row ? 235 : 85;
    s += part(id, `<rect x="${x}" y="${y}" width="${w}" height="56" rx="10" fill="${col}" stroke="#fff" stroke-width="3"/>` + txt(x + w / 2, y + 36, `${a}–${b === 1500 && id === 'habsburger' ? '…' : b}`, w < 110 ? 15 : 19, '#fff'));
  }
  s += `<path d="M${yX(482)} 300 v12 h${yX(911) - yX(482)} v-12" fill="none" stroke="#2b8a3e" stroke-width="3"/>` + txt((yX(482) + yX(911)) / 2, 334, 'zusammen: das Frankenreich', 17, '#2b8a3e');
  s += `<line x1="${yX(450)}" y1="410" x2="${yX(1530)}" y2="410" stroke="${OUT}" stroke-width="3"/>`;
  for (let y = 500; y <= 1500; y += 100) s += `<line x1="${yX(y)}" y1="402" x2="${yX(y)}" y2="418" stroke="${OUT}" stroke-width="3"/>` + thin(yX(y), 444, String(y), 17);
  return s;
}

/* ------------------------------------------------------------------ */
/* 7. Machtwechsel im Frankenreich (senkrechte Kette)                  */
/* ------------------------------------------------------------------ */
const FRK = [
  ['chlodwig', '482–511', ['vereint die Franken,', 'wird Christ'], '#2b8a3e'],
  ['schwach', 'danach', ['Machtkämpfe und Morde', 'schwächen die Könige'], '#868e96'],
  ['martell', '732', ['Hausmeier, siegt bei', 'Tours und Poitiers'], '#e67700'],
  ['pippin', '751', ['schickt Childerich III.', 'ins Kloster, wird König'], '#40c057'],
  ['karl', '768–814', ['Sohn Pippins,', 'ab 800 Kaiser'], '#1971c2'],
];
function frankenArt() {
  let s = `<rect x="0" y="0" width="700" height="720" rx="24" fill="#f1f8f3"/>`;
  s += txt(682, 170, 'Merowinger', 18, '#2b8a3e', 'transform="rotate(90 682 170)"') + `<line x1="662" y1="40" x2="662" y2="300" stroke="#2b8a3e" stroke-width="5" stroke-linecap="round"/>`;
  s += txt(682, 500, 'Karolinger', 18, '#40c057', 'transform="rotate(90 682 500)"') + `<line x1="662" y1="320" x2="662" y2="680" stroke="#40c057" stroke-width="5" stroke-linecap="round"/>`;
  FRK.forEach(([id, yr, hint, col], i) => {
    const y = 30 + i * 138;
    if (i) s += arrow(300, y - 32, 300, y - 4, '#868e96', 5);
    s += txt(95, y + 62, yr, 22, col);
    s += part(id, `<rect x="180" y="${y}" width="400" height="100" rx="18" fill="#fff" stroke="${col}" stroke-width="5"/>` + `<rect x="180" y="${y}" width="16" height="100" rx="8" fill="${col}"/>` + lines(388, y + 44, hint, 21));
  });
  return s;
}

/* ------------------------------------------------------------------ */
/* 8. Karls Verwaltung: Hofämter, Hofkapelle, Tross und Pfalz          */
/* ------------------------------------------------------------------ */
const HOF = {
  truchsess: [170, 140, '🍖', ['Tafel, Essen,', 'Hofhaltung']], kaemmerer: [450, 95, '💰', ['Schatz', 'und Kammer']], mundschenk: [730, 140, '🍷', ['Wein und', 'Getränke']],
  hofkapelle: [170, 450, '✝️', ['Gottesdienst,', 'Urkunden']], tross: [450, 505, '🐎', ['zieht mit', 'dem König']], pfalz: [730, 450, '🏰', ['Regierungsort', 'auf der Reise']],
};
function hofArt() {
  let s = `<rect x="0" y="0" width="900" height="600" rx="24" fill="#fff9db"/>`;
  for (const [x, y] of Object.values(HOF)) s += `<line x1="450" y1="300" x2="${x}" y2="${y}" stroke="#e9d8a6" stroke-width="6"/>`;
  s += `<circle cx="450" cy="300" r="88" fill="#ffd43b" stroke="${OUT}" stroke-width="4"/>` + txt(450, 290, '👑', 46) + txt(450, 335, 'der König', 21);
  for (const [id, [x, y, ic, hint]] of Object.entries(HOF)) {
    s += part(id, `<rect x="${x - 115}" y="${y - 55}" width="230" height="110" rx="20" fill="#fff" stroke="${OUT}" stroke-width="4"/>` + txt(x - 72, y + 14, ic, 36) + lines(x + 30, y - 6, hint, 19));
  }
  s += thin(250, 300, 'Hofämter oben', 17) + thin(650, 300, 'unterwegs unten', 17);
  return s;
}

/* ------------------------------------------------------------------ */
/* 9. Vertrag von Verdun 843 (Schema West – Mitte – Ost)               */
/* ------------------------------------------------------------------ */
function verdunArt() {
  let s = `<rect x="0" y="0" width="900" height="540" rx="24" fill="#cfe6f6"/>`;
  s += `<text x="450" y="44" ${FONT} font-style="italic" font-weight="600" font-size="19" fill="#5c7f99" text-anchor="middle">Nordsee</text>`;
  s += part('west', `<path d="M60 90 L390 70 L400 250 L380 470 L120 490 Q70 400 90 300 Q50 200 60 90 Z" fill="#ffd8a8" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/>` + lines(230, 270, ['romanisch', 'geprägte Sprache'], 22));
  s += part('mitte', `<path d="M390 70 L520 66 L510 250 L540 420 L560 520 L470 520 L420 420 L400 250 Z" fill="#d3f9d8" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/>` + lines(462, 210, ['schmaler', 'Keil'], 20) + thin(495, 505, 'Italien', 17));
  s += part('ost', `<path d="M520 66 L850 90 Q870 250 840 420 L560 470 L540 420 L510 250 Z" fill="#a5d8ff" stroke="${OUT}" stroke-width="4" stroke-linejoin="round"/>` + lines(690, 270, ['germanisch', 'geprägte Sprache'], 22));
  s += txt(450, 112, '843', 26, '#c92a2a');
  s += thin(120, 520, '← Westen', 19, OUT) + thin(800, 520, 'Osten →', 19, OUT);
  return s;
}

/* ------------------------------------------------------------------ */
/* 10. Das Deutsche Reich im 10. Jahrhundert (Schema)                  */
/* ------------------------------------------------------------------ */
const HZ = {
  friesland: [[100, 60, 240, 110], '#a5d8ff'], sachsen: [[350, 60, 300, 140], '#ffd8a8'], lothringen: [[70, 180, 210, 200], '#d0bfff'],
  franken: [[290, 210, 230, 130], '#ffc9c9'], thueringen: [[530, 210, 160, 130], '#c3fae8'], schwaben: [[160, 400, 230, 130], '#ffec99'],
  bayern: [[400, 360, 250, 160], '#b2f2bb'], kaernten: [[470, 530, 230, 80], '#fcc2d7'], ostmark: [[660, 370, 150, 90], '#e9ecef'],
};
function reichArt() {
  let s = `<rect x="0" y="0" width="900" height="640" rx="24" fill="#f8f9fa"/>`;
  s += `<text x="110" y="45" ${FONT} font-style="italic" font-weight="600" font-size="19" fill="#5c7f99">Nordsee</text>`;
  for (const [id, [[x, y, w, hh], c]] of Object.entries(HZ)) {
    s += part(id, `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="18" fill="${c}" stroke="${OUT}" stroke-width="3"${id === 'ostmark' ? ' stroke-dasharray="10 7"' : ''}/>` + (id === 'ostmark' ? lines(x + w / 2 - 22, y + 40, ['Grenz-', 'gebiet'], 17, '#495057') : ''));
  }
  s += arrow(880, 330, 820, 405, '#c92a2a', 6) + txt(840, 300, 'Ungarn', 21, '#c92a2a');
  return s;
}

/* ------------------------------------------------------------------ */
/* 11. Von Konrad zu den Saliern (senkrechte Kette)                    */
/* ------------------------------------------------------------------ */
const OTT = [
  ['konrad', '911', ['ein Franke, nach', 'Ludwig dem Kind'], '#868e96'],
  ['heinrich', '919–936', ['ein Sachse:', 'der erste Ottone'], '#7048e8'],
  ['otto', '936–973', ['sein Sohn,', '„der Große“'], '#5f3dc4'],
  ['lechfeld', '955', ['Sieg über', 'die Ungarn'], '#c92a2a'],
  ['kaiser', '962', ['das Kaisertum geht', 'auf das Reich über'], '#e67700'],
  ['salier', 'ab 1024', ['die nächste', 'Herrscherfamilie'], '#1971c2'],
];
function ottonenArt() {
  let s = `<rect x="0" y="0" width="700" height="850" rx="24" fill="#f6f2ff"/>`;
  OTT.forEach(([id, yr, hint, col], i) => {
    const y = 30 + i * 136;
    if (i) s += arrow(300, y - 32, 300, y - 4, '#868e96', 5);
    s += txt(95, y + 62, yr, 22, col);
    s += part(id, `<rect x="180" y="${y}" width="400" height="100" rx="18" fill="#fff" stroke="${col}" stroke-width="5"/>` + `<rect x="180" y="${y}" width="16" height="100" rx="8" fill="${col}"/>` + lines(388, y + 44, hint, 21));
  });
  return s;
}

/* ------------------------------------------------------------------ */
/* 12. Zeitleiste 375 – 1054                                           */
/* ------------------------------------------------------------------ */
const ZL = [
  ['z375', 375, 'V'], ['z410', 410, 'V'], ['z455', 455, 'V'], ['z476', 476, 'V'], ['z482', 482, 'F'], ['z568', 568, 'V'], ['z732', 732, 'F'],
  ['z751', 751, 'F'], ['z800', 800, 'F'], ['z843', 843, 'F'], ['z919', 919, 'O'], ['z955', 955, 'O'], ['z962', 962, 'O'], ['z1054', 1054, 'O'],
];
const ZLC = { V: ['#e8590c', 'Völkerwanderung'], F: ['#2b8a3e', 'Frankenreich'], O: ['#7048e8', 'Ottonen'] };
function zeitArt() {
  const row = (i) => 60 + i * 58;
  let s = `<rect x="0" y="0" width="560" height="890" rx="24" fill="#fbfbfd"/>`;
  /* era bands on the right */
  const band = (a, b, k) => { const y1 = row(a) - 26, y2 = row(b) + 26; return `<rect x="440" y="${y1}" width="22" height="${y2 - y1}" rx="11" fill="${ZLC[k][0]}"/>` + txt(500, (y1 + y2) / 2, ZLC[k][1], 19, ZLC[k][0], `transform="rotate(90 500 ${(y1 + y2) / 2})"`); };
  s += band(0, 5, 'V') + band(6, 9, 'F') + band(10, 13, 'O');
  s += `<line x1="140" y1="30" x2="140" y2="${row(13) + 30}" stroke="${OUT}" stroke-width="4"/>`;
  ZL.forEach(([id, y, k], i) => {
    s += `<text x="112" y="${row(i) + 8}" ${FONT} font-weight="800" font-size="22" fill="${ZLC[k][0]}" text-anchor="end">${y}</text>`;
    s += part(id, `<circle cx="140" cy="${row(i)}" r="12" fill="${ZLC[k][0]}" stroke="#fff" stroke-width="4"/>`);
  });
  return s;
}

export const DIAGRAMS = {
  rom: {
    title: 'Die Gesellschaft im alten Rom', vb: [0, 0, 900, 520], art: romArt,
    parts: [
      { id: 'patrizier', name: 'Patrizier', alts: ['Patrizier', 'Patrizierin', 'Stadtadel', 'Adel'], at: [450, 92], mk: [820, 92], info: 'Die reiche, mächtige Oberschicht, der Stadtadel. Wenige Familien mit viel Macht. Von pater = Vater.' },
      { id: 'plebejer', name: 'Plebejer', alts: ['Plebejer', 'Plebs', 'Plebejerin', 'Volk'], at: [600, 236], mk: [820, 236], info: 'Die große Masse des einfachen Volkes. Sie konnten reich oder arm sein, hatten aber wenig Macht.' },
      { id: 'proletarier', name: 'Proletarier', alts: ['Proletarier', 'Proles', 'Proletarierin'], at: [620, 425], mk: [820, 425], info: 'Die völlig Verarmten aus der Klasse der Plebejer (Proles). Von proles = Nachkommen: Sie hatten nichts außer ihren Kindern.' },
    ],
  },
  patron: {
    title: 'Patron und Klient: ein Geschäft auf Gegenseitigkeit', vb: [0, 0, 900, 440], art: patronArt,
    parts: [
      { id: 'patron', name: 'Patron', alts: ['Patron', 'der Patron', 'Schutzherr'], at: [180, 140], mk: [70, 60], info: 'Ein reicher Patrizier. Er unterstützt seine Klienten mit Essen, Geld und Arbeit.' },
      { id: 'klient', name: 'Klient', alts: ['Klient', 'Klienten', 'der Klient'], at: [720, 140], mk: [830, 60], info: 'Ein armer Mensch, der sich an einen Patron wendet, um Essen, Geld und Arbeit zu bekommen.' },
      { id: 'gabe', name: 'Essen, Geld und Arbeit', alts: ['Essen, Geld und Arbeit', 'Essen Geld Arbeit', 'Essen, Geld, Arbeit', 'Unterstützung', 'Hilfe'], at: [450, 150], mk: [560, 108], info: 'Das gibt der Patron dem Klienten.' },
      { id: 'stimme', name: 'Wahlstimme', alts: ['Wahlstimme', 'Stimme', 'seine Stimme', 'die Wahlstimme', 'Stimmen'], at: [450, 290], mk: [510, 338], info: 'Das gibt der Klient dem Patron: Er wählt ihn oder seine Leute.' },
    ],
  },
  italien: {
    title: 'Wer herrschte in Italien? (476 bis 568)', vb: [0, 0, 700, 720], art: italienArt,
    parts: ITA.map(([id], i) => ({ id, at: [560, 80 + i * 138], mk: [630, 80 + i * 138] })).map((p) => Object.assign(p, {
      westrom: { name: 'Westrom', alts: ['Westrom', 'Weströmisches Reich', 'weströmisches Kaisertum', 'Römisches Reich'], info: 'Das weströmische Reich endet 476: Odoaker setzt den letzten Kaiser Romulus Augustulus ab.' },
      odoaker: { name: 'Odoaker', alts: ['Odoaker'], info: 'Germanenführer. Er setzt 476 Romulus Augustulus ab und regiert in Italien, bis die Ostgoten ihn besiegen.' },
      ostgoten: { name: 'Ostgoten', alts: ['Ostgoten', 'Theoderich', 'Ostgotenreich'], info: 'Die Ostgoten unter Theoderich beenden Odoakers Herrschaft. Ihr Reich hält bis zu Theoderichs Tod 526.' },
      ostrom: { name: 'Ostrom (Byzanz)', alts: ['Ostrom', 'Byzanz', 'Oströmisches Reich', 'Justinian'], info: 'Kaiser Justinian stellt noch einmal für etwa 40 Jahre die Reichseinheit her. Zentrum: Konstantinopel, nicht mehr Rom.' },
      langobarden: { name: 'Langobarden', alts: ['Langobarden', 'Langobardenreich'], info: '568 beenden die Langobarden („Langbärte“) die oströmische Herrschaft in Italien. Hauptstadt Pavia, daher die Lombardei.' },
    }[p.id])),
  },
  europa: {
    title: 'Die Völkerwanderung: wer siedelte wo?', vb: [0, 0, 900, 640], art: europaArt,
    note: 'Schema, keine echte Landkarte. Die Punkte zeigen, wo die Völker ihre Reiche gründeten oder siedelten.',
    parts: [
      { id: 'hunnen', name: 'Hunnen', alts: ['Hunnen', 'Hunne'], at: VKP.hunnen, mk: [820, 190], info: 'Aus Zentralasien. Sie lösen die Völkerwanderung aus. König Attila (= Etzel im Nibelungenlied). Ab 453 vertrieben.' },
      { id: 'angelsachsen', name: 'Angelsachsen', alts: ['Angelsachsen', 'Angeln und Sachsen'], at: VKP.angelsachsen, mk: [80, 250], info: 'Sammelvolk aus Angeln, Sachsen, Jüten, Friesen und Niederfranken. Ab dem 5. Jh. auf den Britischen Inseln (Raum London).' },
      { id: 'franken', name: 'Franken', alts: ['Franken', 'Frankenreich'], at: VKP.franken, mk: [330, 190], info: '„Die Kühnen“. Unter Chlodwig I. (um 500) gründen sie das Fränkische Reich in Gallien: die großen Gewinner.' },
      { id: 'westgoten', name: 'Westgoten', alts: ['Westgoten', 'Westgote'], at: VKP.westgoten, mk: [255, 520], info: 'Unter Alarich plündern sie 410 Rom. Danach gründen sie in Gallien das Tolosanische Reich (Toulouse).' },
      { id: 'alemannen', name: 'Alemannen', alts: ['Alemannen', 'Alamannen'], at: VKP.alemannen, mk: [400, 260], info: '„Alle Männer“. Am Limes, später Bodensee, Schweiz, Vorarlberg. Kolumban christianisiert sie, Klöster St. Gallen und Reichenau.' },
      { id: 'bajuwaren', name: 'Bajuwaren', alts: ['Bajuwaren', 'Baiern', 'Bayern'], at: VKP.bajuwaren, mk: [640, 290], info: 'Aus Böhmen. Vorfahren der Bayern, Tiroler, Salzburger und Oberösterreicher.' },
      { id: 'langobarden', name: 'Langobarden', alts: ['Langobarden'], at: VKP.langobarden, mk: [420, 445], info: '568 Reich in Italien, Hauptstadt Pavia. Daher der Name Lombardei.' },
      { id: 'ostgoten', name: 'Ostgoten', alts: ['Ostgoten', 'Ostgote'], at: VKP.ostgoten, mk: [660, 480], info: 'Unter Theoderich (Dietrich von Bern) ein Reich in Italien, bis 526.' },
      { id: 'vandalen', name: 'Vandalen', alts: ['Vandalen', 'Wandalen'], at: VKP.vandalen, mk: [560, 590], info: 'Über Spanien nach Afrika (Karthago). 455 plündern sie unter Geiserich Rom. Daher „Vandalismus“.' },
    ],
  },
  staende: {
    title: 'Die Stände im Mittelalter', vb: [0, 0, 900, 560], art: staendeArt,
    parts: [
      { id: 'klerus', name: 'Klerus', alts: ['Klerus', 'Geistliche', 'Kirchenleute', 'Geistlichkeit', 'erster Stand'], at: [600, 200], mk: [790, 200], info: 'Die Kirchenleute: Kapläne, Diakone, Bischöfe, Erzbischöfe, Kardinäle, Papst, Mönche, Äbte.' },
      { id: 'adel', name: 'Adel', alts: ['Adel', 'Adelige', 'Adlige', 'zweiter Stand'], at: [600, 320], mk: [790, 330], info: 'Ritter (einfacher Adel), Graf, Baron, Herzog, König, Kaiser.' },
      { id: 'dritter', name: 'Bauern, Handwerker, Bürger, Kaufleute', alts: ['Bauern', 'Bauern und Bürger', 'Bauern, Handwerker, Bürger, Kaufleute', 'dritter Stand', 'Bürger', 'Handwerker'], at: [600, 450], mk: [790, 460], info: 'Die große Mehrheit der Menschen. Aufsteigen in einen höheren Stand war kaum möglich.' },
    ],
  },
  dynastien: {
    title: 'Einteilung des Mittelalters', vb: [0, 0, 1000, 470], art: dynastienArt,
    note: 'Die Grenzen sind ungefähre Jahre. Bücher setzen sie leicht unterschiedlich.',
    parts: DYN.map(([id, a, b, , row], i) => ({ id, at: [(yX(a) + yX(b)) / 2, row ? 235 : 85], mk: [(yX(a) + yX(b)) / 2 + (id === 'salier' ? 12 : 0), row ? 172 : 34] })).map((p) => Object.assign(p, {
      fma: { name: 'Frühmittelalter', alts: ['Frühmittelalter', 'FMA', 'frühes Mittelalter'], info: 'Ca. 500 bis 1050. Herrscherfamilien: Merowinger und Karolinger.' },
      hma: { name: 'Hochmittelalter', alts: ['Hochmittelalter', 'HMA', 'hohes Mittelalter'], info: 'Ca. 1050 bis 1250. Herrscherfamilien: Ottonen, Salier, Staufer (die Ottonen beginnen schon 919).' },
      sma: { name: 'Spätmittelalter', alts: ['Spätmittelalter', 'SMA', 'spätes Mittelalter'], info: 'Ca. 1250 bis 1500. Herrscherfamilie: Habsburger.' },
      merowinger: { name: 'Merowinger', alts: ['Merowinger'], info: 'Erste Königsfamilie der Franken. Chlodwig I. (482–511), Dagobert, Childerich. Bis 751.' },
      karolinger: { name: 'Karolinger', alts: ['Karolinger'], info: 'Ab 751: Pippin, Karl der Große. Benannt nach Karl. Bis 911.' },
      ottonen: { name: 'Ottonen', alts: ['Ottonen', 'Liudolfinger'], info: 'Sächsische Könige ab 919: Heinrich I., Otto I. der Große. Bis 1024.' },
      salier: { name: 'Salier', alts: ['Salier'], info: 'Folgen ab 1024 auf die Ottonen.' },
      staufer: { name: 'Staufer', alts: ['Staufer', 'Hohenstaufen'], info: 'Herrscherfamilie im Hochmittelalter (Zusatzwissen: z. B. Friedrich Barbarossa).' },
      habsburger: { name: 'Habsburger', alts: ['Habsburger', 'Haus Habsburg'], info: 'Herrscherfamilie im Spätmittelalter. Der letzte Kaiser Karl I. von Österreich (bis 1918) war ein Habsburger.' },
    }[p.id])),
  },
  franken: {
    title: 'Der Machtwechsel im Frankenreich', vb: [0, 0, 700, 720], art: frankenArt,
    parts: FRK.map(([id], i) => ({ id, at: [580, 80 + i * 138], mk: [622, 80 + i * 138] })).map((p) => Object.assign(p, {
      chlodwig: { name: 'Chlodwig I.', alts: ['Chlodwig', 'Chlodwig I.', 'Chlodwig I', 'Chlodwig der Erste'], info: 'Merowinger, 482–511. Vereint die fränkischen Stämme, indem er alle Rivalen umbringt. Wird Christ, weil er die christliche kelto-romanische Bevölkerung für die Verwaltung braucht.' },
      schwach: { name: 'schwache Merowingerkönige', alts: ['schwache Könige', 'schwache Merowingerkönige', 'Merowinger', 'Machtkämpfe'], info: 'Ständige Machtkämpfe und Morde schwächen die Merowinger. Die Hausmeier übernehmen die eigentliche Macht.' },
      martell: { name: 'Karl Martell', alts: ['Karl Martell', 'Martell'], info: 'Hausmeier (höchster Verwaltungsbeamter). Besiegt 732 bei Tours und Poitiers die Araber. Martell = Hammer.' },
      pippin: { name: 'Pippin', alts: ['Pippin', 'Pippin der Jüngere', 'Pippin der Kurze'], info: 'Sohn Karl Martells. Schiebt den letzten Merowinger Childerich III. ins Kloster ab und lässt sich 751 zum König wählen.' },
      karl: { name: 'Karl der Große', alts: ['Karl der Große', 'Karl der Grosse', 'Karl', 'Karl d. Gr.'], info: 'Sohn Pippins, regiert 768–814. Weihnachten 800 von Papst Leo III. zum Kaiser gekrönt.' },
    }[p.id])),
  },
  hof: {
    title: 'So regierte Karl der Große', vb: [0, 0, 900, 600], art: hofArt,
    note: 'Die Aufgaben der Hofämter (Essen, Schatz, Getränke) sind Zusatzwissen, im Heft stehen nur die Namen.',
    parts: Object.entries(HOF).map(([id, [x, y]]) => ({ id, at: [x + 100, y - 40], mk: [x + 115, y - 62] })).map((p) => Object.assign(p, {
      truchsess: { name: 'Truchsess', alts: ['Truchsess', 'Truchseß'], info: 'Hohes Hofamt für einen besonders vertrauenswürdigen Adeligen. Zuständig für Tafel und Hofhaltung.' },
      kaemmerer: { name: 'Kämmerer', alts: ['Kämmerer', 'Kaemmerer', 'Kammerer'], info: 'Hohes Hofamt: verwaltet die Kammer, also den Schatz des Königs.' },
      mundschenk: { name: 'Mundschenk', alts: ['Mundschenk', 'Schenk'], info: 'Hohes Hofamt: zuständig für Wein und Getränke am Hof.' },
      hofkapelle: { name: 'Hofkapelle', alts: ['Hofkapelle', 'Hofkapläne', 'Kleriker', 'Kapelle'], info: 'Kleriker (Geistliche, Hofkapläne): Gottesdienste, Kirchenmusik und das Ausstellen von Urkunden.' },
      tross: { name: 'Tross', alts: ['Tross', 'Troß', 'Kaiserzug', 'Gefolge'], info: 'Der Kaiserzug: der König mit Gefolge (Ritter, Kämpfer) und Hof (Bedienstete, Frauen, Kinder) zieht durchs Reich.' },
      pfalz: { name: 'Pfalz', alts: ['Pfalz', 'Pfalzen', 'Kaiserpfalz', 'Königspfalz'], info: 'Regierungsort, an dem der Tross Station macht, z. B. Aachen, Speyer, Worms, Waiblingen.' },
    }[p.id])),
  },
  verdun: {
    title: 'Der Vertrag von Verdun 843', vb: [0, 0, 900, 540], art: verdunArt,
    note: 'Schema von West nach Ost, keine echte Landkarte.',
    parts: [
      { id: 'west', name: 'Westfrankenreich', alts: ['Westfrankenreich', 'Westfranken', 'Westreich', 'Frankreich'], at: [230, 180], mk: [150, 140], info: 'Bekommt Karl der Kahle. Romanisch geprägte Sprache. Daraus entsteht Frankreich.' },
      { id: 'mitte', name: 'Mittelreich', alts: ['Mittelreich', 'Lotharingien', 'Mittelfranken', 'Reich Lothars'], at: [462, 300], mk: [462, 360], info: 'Bekommt Lothar. Schmaler Keil von der Nordsee bis Italien (u. a. Lothringen, Elsass, Burgund, Schweiz). Später zwischen Ost und West aufgeteilt.' },
      { id: 'ost', name: 'Ostfrankenreich', alts: ['Ostfrankenreich', 'Ostfranken', 'Ostreich', 'Deutschland'], at: [690, 180], mk: [770, 140], info: 'Bekommt Ludwig der Deutsche. Germanisch geprägte Sprache. Daraus entsteht Deutschland.' },
    ],
  },
  reich: {
    title: 'Das Deutsche Reich im 10. Jahrhundert', vb: [0, 0, 900, 640], art: reichArt,
    note: 'Schema: Lage der Stammesherzogtümer ungefähr, keine echte Landkarte.',
    parts: Object.entries(HZ).map(([id, [[x, y, w, hh]]]) => ({ id, at: id === 'ostmark' ? [x + w - 4, y + hh / 2] : [x + w / 2, y + hh / 2], mk: id === 'ostmark' ? [x + w - 4, y + hh / 2] : [x + w / 2, y + hh / 2] })).map((p) => Object.assign(p, {
      friesland: { name: 'Friesland', alts: ['Friesland', 'Friesen'], info: 'Stammesherzogtum ganz im Nordwesten an der Nordsee.' },
      sachsen: { name: 'Sachsen', alts: ['Sachsen'], info: 'Stammesherzogtum im Norden. Von hier kommen Heinrich I. und Otto I., die Ottonen.' },
      lothringen: { name: 'Lothringen', alts: ['Lothringen'], info: 'Stammesherzogtum im Westen. Der Name kommt von Lothar (Mittelreich 843).' },
      franken: { name: 'Franken', alts: ['Franken'], info: 'Stammesherzogtum in der Mitte. Konrad I. (911) war ein Franke.' },
      thueringen: { name: 'Thüringen', alts: ['Thüringen', 'Thueringen'], info: 'Stammesherzogtum in der Mitte, östlich von Franken.' },
      schwaben: { name: 'Schwaben', alts: ['Schwaben', 'Alemannien'], info: 'Stammesherzogtum im Südwesten (das Gebiet der Alemannen).' },
      bayern: { name: 'Bayern', alts: ['Bayern', 'Baiern'], info: 'Stammesherzogtum im Südosten (das Gebiet der Bajuwaren).' },
      kaernten: { name: 'Kärnten', alts: ['Kärnten', 'Kaernten'], info: 'Stammesherzogtum im Süden.' },
      ostmark: { name: 'Mark (Ostmark)', alts: ['Mark', 'Marken', 'Ostmark', 'Marchia Orientalis', 'Ostarrichi'], info: 'Mark = befestigtes Grenzgebiet, oft von den Ungarn überfallen. Aus der Marchia Orientalis (Ostmark) wird Ostarrîchi, das spätere Österreich.' },
    }[p.id])),
  },
  ottonen: {
    title: 'Von Konrad bis zu den Saliern', vb: [0, 0, 700, 850], art: ottonenArt,
    parts: OTT.map(([id], i) => ({ id, at: [580, 80 + i * 136], mk: [640, 80 + i * 136] })).map((p) => Object.assign(p, {
      konrad: { name: 'Konrad I.', alts: ['Konrad', 'Konrad I.', 'Konrad I', 'Konrad der Erste'], info: '911 stirbt Ludwig das Kind. Die Herzöge wählen den Franken Konrad. Er hält sich nur 7 Jahre.' },
      heinrich: { name: 'Heinrich I.', alts: ['Heinrich', 'Heinrich I.', 'Heinrich I', 'Heinrich der Erste'], info: 'Sachse, 919–936. Mit ihm kommen die Ottonen an die Macht. Er bleibt König, nicht Kaiser.' },
      otto: { name: 'Otto I. der Große', alts: ['Otto I.', 'Otto der Große', 'Otto', 'Otto I', 'Otto I. der Große', 'Otto der Grosse'], info: 'Sohn Heinrichs, 936–973. Festigt die Macht gegen die Herzöge und gegen die Ungarn.' },
      lechfeld: { name: 'Schlacht auf dem Lechfeld', alts: ['Lechfeld', 'Schlacht auf dem Lechfeld', 'Schlacht am Lechfeld'], info: '955: Otto I. besiegt die Ungarn. Sie ziehen sich in ihr heutiges Gebiet zurück.' },
      kaiser: { name: 'Kaiserkrönung Ottos I.', alts: ['Kaiserkrönung', 'Kaiserkrönung Ottos', 'Otto wird Kaiser', 'Kaiser'], info: '962: Otto I. wird Kaiser. Das römische Kaisertum geht auf das Deutsche Reich über.' },
      salier: { name: 'Salier', alts: ['Salier'], info: 'Ab 1024 folgen die Salier auf die Ottonen.' },
    }[p.id])),
  },
  zeit: {
    title: 'Zeitleiste 375 bis 1054', vb: [0, 0, 560, 890], art: zeitArt,
    parts: ZL.map(([id], i) => ({ id, at: [140, 60 + i * 58], mk: [228, 60 + i * 58] })).map((p) => Object.assign(p, {
      z375: { name: 'Die Hunnen ziehen nach Westen', alts: ['Hunnen', 'Hunnen ziehen nach Westen', 'Beginn der Völkerwanderung', 'Völkerwanderung'], info: 'Um 375: Die Hunnen lösen die Völkerwanderung aus.' },
      z410: { name: 'Alarich plündert Rom', alts: ['Alarich plündert Rom', 'Plünderung Roms durch die Westgoten', 'Westgoten plündern Rom', 'Alarich'], info: '410: Die Westgoten unter Alarich plündern Rom.' },
      z455: { name: 'Die Vandalen plündern Rom', alts: ['Vandalen plündern Rom', 'Geiserich plündert Rom', 'Vandalen', 'Geiserich'], info: '455: Die Vandalen unter Geiserich plündern Rom.' },
      z476: { name: 'Ende Westroms', alts: ['Ende Westroms', 'Untergang Westroms', 'Odoaker setzt Romulus Augustulus ab', 'Ende des weströmischen Reiches'], info: '476: Odoaker setzt Romulus Augustulus ab.' },
      z482: { name: 'Chlodwig I. wird König der Franken', alts: ['Chlodwig', 'Chlodwig wird König', 'Chlodwig I.'], info: '482: Chlodwig I. wird König (bis 511).' },
      z568: { name: 'Die Langobarden erobern Italien', alts: ['Langobarden', 'Langobarden in Italien', 'Langobardenreich'], info: '568: Ende der oströmischen Herrschaft in Italien.' },
      z732: { name: 'Schlacht bei Tours und Poitiers', alts: ['Tours und Poitiers', 'Schlacht bei Tours und Poitiers', 'Karl Martell besiegt die Araber', 'Poitiers'], info: '732: Karl Martell besiegt die Araber.' },
      z751: { name: 'Pippin wird König', alts: ['Pippin wird König', 'Pippin', 'Karolinger werden Könige'], info: '751: Die Karolinger übernehmen das Königtum.' },
      z800: { name: 'Kaiserkrönung Karls des Großen', alts: ['Kaiserkrönung Karls', 'Karl wird Kaiser', 'Kaiserkrönung Karls des Großen', 'Kaiserkrönung'], info: 'Weihnachten 800, durch Papst Leo III.' },
      z843: { name: 'Vertrag von Verdun', alts: ['Vertrag von Verdun', 'Verdun', 'Teilung des Frankenreichs'], info: '843: Das Frankenreich wird in drei Teile geteilt.' },
      z919: { name: 'Heinrich I. wird König', alts: ['Heinrich I.', 'Heinrich wird König', 'Ottonen kommen an die Macht'], info: '919: Die Ottonen (Sachsen) kommen an die Macht.' },
      z955: { name: 'Schlacht auf dem Lechfeld', alts: ['Lechfeld', 'Schlacht auf dem Lechfeld'], info: '955: Otto I. besiegt die Ungarn.' },
      z962: { name: 'Otto I. wird Kaiser', alts: ['Otto wird Kaiser', 'Kaiserkrönung Ottos', 'Otto I. wird Kaiser', 'Kaiserkrönung'], info: '962: Das Kaisertum geht auf das Deutsche Reich über.' },
      z1054: { name: 'Das große Schisma', alts: ['Schisma', 'großes Schisma', 'Kirchenspaltung', 'Das große Schisma'], info: '1054: Bruch zwischen römisch-katholischer Westkirche und orthodoxer Ostkirche.' },
    }[p.id])),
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
