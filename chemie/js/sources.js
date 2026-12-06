/* Where everything comes from: the photographed pages of the chemistry folder ("Mappe").
   kind 'heft'   = stands like this in the folder (text, figure, table or task)
   kind 'app'    = exercise or summary made by the app from the folder (pages given)
   kind 'zusatz' = extra knowledge, not in the folder (with a link to check it)
   Every question, card and Lernkarte section gets one of these. */
import { icon as I } from './icons.js';
import { esc } from './util.js';

export const H = (...where) => ({ kind: 'heft', where });
export const A = (...where) => ({ kind: 'app', where });
export const Z = (what, url, ...where) => ({ kind: 'zusatz', what, url, where });
export const note = (s, n) => ({ ...s, note: n });

/* ---- the places in the folder (checked against the 9 photos) ---- */
export const P = {
  MAT: 'Blatt „Materie – Stoffe …“ (Kapitel Stoffe – Trennmethoden – Aggregatzustände)',
  AB: 'Arbeitsblatt Aggregatzustände (Schneemann)',
  AB1: 'Arbeitsblatt Aggregatzustände · Aufgabe 1 (s, l, g in die Kreise)',
  AB2: 'Arbeitsblatt Aggregatzustände · Aufgabe 2 (Zustandsänderungen in die Rechtecke)',
  AB3: 'Arbeitsblatt Aggregatzustände · Aufgabe 3 (Teilchenmodell zeichnen)',
  AB4: 'Arbeitsblatt Aggregatzustände · Aufgabe 4 (Aussagen mit Pfeil)',
  TXT: 'Text „Der wundersame Wechsel der Zustände“ (GEO kompakt)',
  AT1: 'Atombau · Seite „Atombau und Periodensystem der Elemente“ (Demokrit, Elementarteilchen)',
  DAL: 'Atombau · Daltonsche Atomtheorie (Kugelmodell)',
  THR: 'Atombau · Thomson (Rosinenkuchenmodell) und Rutherford (Kern-Hülle-Modell)',
  SYM: 'Atombau · Kasten „Elementsymbole“ (Massenzahl, Ordnungszahl)',
  ION: 'Atombau · Ionen (Kation, Anion)',
  ISO: 'Atombau · Isotope (Beispiel Chlor)',
  MAS: 'Atombau · Atommassen (u)',
  HUE: 'Atombau · Atomhülle – Elektronenhülle',
  EMS: 'Atombau · Elektromagnetische Strahlung',
  BOHR: 'Atombau · Bohr’sches Atommodell (Schalenmodell)',
  ORB: 'Atombau · Das Orbitalmodell',
  STW: 'Atombau · Zusammenfassung Hauptquantenzahl und „Hotel“-Bild (Stockwerke)',
  SPD: 'Atombau · s-, p- und d-Orbitale (Abbildungen)',
  AUF: 'Atombau · Die Besetzung der Elektronenhülle (Aufbauprinzip)',
  PSE: 'Das Periodensystem der Elemente (PSE) · Text und Tabelle',
  BLK: 'Abbildung „Die Blöcke im Periodensystem“',
  RAD: 'Text „Der Atomradius“',
  IEt: 'Text „Ionisierungsenergien“',
  EAt: 'Text „Elektronenaffinität“',
  T1: 'Tendenzen im Periodensystem · Aufgabe 1 (Atomradius)',
  T2: 'Tendenzen im Periodensystem · Aufgabe 2 (Diagramm Ionisierungsenergien)',
  T3: 'Tendenzen im Periodensystem · Aufgabe 3 (Tabelle Metalle / Nichtmetalle)',
};

const W = 'https://de.wikipedia.org/wiki/';
export const LINK = {
  stoff: W + 'Stoffgemisch', element: W + 'Chemisches_Element', verbindung: W + 'Chemische_Verbindung',
  aggregat: W + 'Aggregatzustand', energie: W + 'Phasen%C3%BCbergang', pse: W + 'Periodensystem',
  orbital: W + 'Atomorbital', eakonf: W + 'Elektronenkonfiguration', ion: W + 'Ion', isotop: W + 'Isotop',
  metall: W + 'Metalle', heisenberg: W + 'Heisenbergsche_Unsch%C3%A4rferelation', alkali: W + 'Alkalimetalle', erdalkali: W + 'Erdalkalimetalle',
  hauptgruppe: W + 'Hauptgruppe',
};

/* ---- display ---- */
const LABEL = { heft: 'Quelle in deiner Mappe', app: 'Übung der App · Stoff aus der Mappe', zusatz: 'Zusatzwissen · nicht so in der Mappe' };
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
  stoffbaum: H(P.MAT),
  zustaende: H(P.AB, P.AB1, P.AB2),
  teilchen: H(P.AB3, P.TXT),
  atom: H(P.AT1, P.THR),
  modelle: A(P.DAL, P.THR, P.BOHR),
  bohr: note(A(P.BOHR, P.HUE), 'Beispiel Natrium (2 – 8 – 1) ist von der App gewählt.'),
  orbitale: H(P.SPD),
  stockwerke: H(P.STW, P.AUF),
  nuklid: H(P.SYM),
  pse: H(P.PSE, P.BLK),
  tendenzen: H(P.T1, P.RAD, P.IEt),
};
