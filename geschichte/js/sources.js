/* Where everything comes from: the photographed pages of the history notes ("Heft").
   kind 'heft'   = stands like this in the notes (text, table or picture)
   kind 'app'    = exercise or summary made by the app from the notes (pages given)
   kind 'zusatz' = extra knowledge, not in the notes (with a link to check it)
   Every question, card and Lernkarte section gets one of these. */
import { icon as I } from './icons.js';
import { esc } from './util.js';

export const H = (...where) => ({ kind: 'heft', where });
export const A = (...where) => ({ kind: 'app', where });
export const Z = (what, url, ...where) => ({ kind: 'zusatz', what, url, where });
export const note = (s, n) => ({ ...s, note: n });

/* ---- the places in the notes (checked against the 7 photos) ---- */
export const P = {
  ANT: 'Heftseite „Die griechisch-römische Antike“ (Gesellschaftsklassen, Patron und Klient)',
  ROM: 'Handout „Rom – Untergang und Völkerwanderung“',
  ROMv: 'Handout „Rom – Untergang und Völkerwanderung“ · Abschnitt Völkerwanderung',
  MA: 'Heftseite „Das Mittelalter“',
  EIN: 'Heftseite „Einteilung des Mittelalters“',
  FRK: 'Heftseite „Das Reich der Franken“ (Merowinger, Karolinger)',
  KARL: 'Heftseite „Karl der Große“ (Verwaltung, Tross und Pfalz)',
  VER: 'Heftseite „Das Ende des karolingischen Frankenreichs“ (Verdun 843)',
  OTT: 'Heftseite „Das Reich der Ottonen und Salier“',
};

const W = 'https://de.wikipedia.org/wiki/';
export const LINK = {
  patrizier: W + 'Patrizier_(Antike)', plebejer: W + 'Plebejer', proletarier: W + 'Proletarier', klientel: W + 'Klientel_(Antike)',
  attisch: W + 'Attische_Demokratie', westrom: W + 'Westr%C3%B6misches_Reich', byzanz: W + 'Byzantinisches_Reich',
  voelker: W + 'V%C3%B6lkerwanderung', hunnen: W + 'Hunnen', mittelalter: W + 'Mittelalter', staende: W + 'St%C3%A4ndegesellschaft',
  schisma: W + 'Morgenl%C3%A4ndisches_Schisma', augustinus: W + 'Augustinus_von_Hippo', merowinger: W + 'Merowinger',
  karolinger: W + 'Karolinger', karl: W + 'Karl_der_Gro%C3%9Fe', minuskel: W + 'Karolingische_Minuskel', pfalz: W + 'Pfalz_(Bauwerk)',
  hofamt: W + 'Hofamt', verdun: W + 'Vertrag_von_Verdun', ottonen: W + 'Ottonen', lechfeld: W + 'Schlacht_auf_dem_Lechfeld',
  ostarrichi: W + 'Ostarr%C3%AEchi', kurfuerst: W + 'Kurf%C3%BCrst', staufer: W + 'Staufer',
};

/* ---- display ---- */
const LABEL = { heft: 'Quelle in deinem Heft', app: 'Übung der App · Stoff aus dem Heft', zusatz: 'Zusatzwissen · nicht so im Heft' };
const ICON = { heft: 'book', app: 'sparkle', zusatz: 'info' };

export function srcHTML(s, { compact = false } = {}) {
  if (!s) return '';
  const where = (s.where || []).map(esc);
  let body = '';
  if (s.kind === 'zusatz') {
    body = `<b>${esc(s.what)}</b>` + (where.length ? ` · passt zu ${where.join('; ')}` : '') +
      (s.url ? ` · <a href="${s.url}" target="_blank" rel="noopener">nachlesen</a>` : '');
  } else body = where.join('<br>');
  if (s.note && !compact) body += `<span class="srcnote">${esc(s.note)}</span>`;
  return `<div class="src ${s.kind}"><span class="srclbl">${I(ICON[s.kind])}${LABEL[s.kind]}</span><span class="srcwhere">${body}</span></div>`;
}

export function srcShort(s) {
  if (!s) return '';
  if (s.short) return s.short;
  const w = (s.where || [])[0] || '';
  return w.split(' · ')[0];
}

/* figures */
export const DIAGRAM_SRC = {
  rom: H(P.ANT),
  patron: H(P.ANT),
  italien: note(A(P.ROM), 'Die Kette ist von der App aus dem Text des Handouts gezeichnet.'),
  europa: note(A(P.ROMv), 'Schema der App, keine echte Landkarte. Die Orte stehen im Handout.'),
  staende: note(A(P.MA), 'Das Bild „Haus ohne Treppe“ ist von der App. Die drei Stände stehen im Heft.'),
  dynastien: H(P.EIN),
  franken: note(A(P.FRK), 'Die Kette ist von der App aus dem Heft gezeichnet.'),
  hof: note(A(P.KARL), 'Die Aufgaben von Truchsess, Kämmerer und Mundschenk sind Zusatzwissen.'),
  verdun: note(A(P.VER), 'Schema der App, keine echte Landkarte.'),
  reich: note(A(P.OTT), 'Die Namen stehen im Heft. Die ungefähre Lage hat die App als Schema gezeichnet.'),
  ottonen: A(P.OTT),
  zeit: A(P.ROM, P.FRK, P.KARL, P.VER, P.OTT, P.MA),
};
