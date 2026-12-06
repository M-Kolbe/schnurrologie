/* ChemieCoach look: logo, round illustrations (emblems), chapter rings and collectible badges.
   All drawn as SVG, no image files. Icons come from icons.js. */
import { PATHS } from './icons.js';

export const APP_NAME = 'ChemieCoach';

let uid = 0;
const nid = (p) => `${p}${++uid}`;
const iconPaths = (name) => PATHS[name] || '';

/* Logo: rounded square, orange to violet, with a white atom. */
export function logoSVG(size = '') {
  const g = nid('lg');
  return `<svg class="logo" viewBox="0 0 48 48" ${size ? `width="${size}" height="${size}"` : ''} aria-hidden="true">
<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f08c00"/><stop offset="1" stop-color="#7048e8"/></linearGradient></defs>
<rect width="48" height="48" rx="13" fill="url(#${g})"/>
<g fill="none" stroke="#fff" stroke-width="2.2"><ellipse cx="24" cy="24" rx="15" ry="6"/><ellipse cx="24" cy="24" rx="15" ry="6" transform="rotate(60 24 24)"/><ellipse cx="24" cy="24" rx="15" ry="6" transform="rotate(120 24 24)"/></g>
<circle cx="24" cy="24" r="3.2" fill="#fff"/></svg>`;
}

/* Round illustration with an icon: replaces any mascot. kind sets icon + colour. */
const KINDS = {
  happy: ['sparkle', '#0b8f80'],
  wow: ['trophy', '#e99a0c'],
  good: ['check', '#14915a'],
  oops: ['refresh', '#ef5f3c'],
  book: ['book', '#6656e0'],
  think: ['bulb', '#e99a0c'],
  alert: ['alert', '#ef5f3c'],
  film: ['film', '#0b8f80'],
  clock: ['clock', '#6656e0'],
  rank: ['medal', '#6656e0'],
  flame: ['flame', '#ef5f3c'],
};
export function emblem(kind = 'happy', opts = {}) {
  const [ic, col] = KINDS[kind] || KINDS.happy;
  const icon = opts.icon || ic, c = opts.color || col, g = nid('eg');
  return `<svg class="emblem" viewBox="0 0 120 120" aria-hidden="true">
<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".78"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>
<circle cx="60" cy="60" r="56" fill="${c}" opacity=".13"/>
<circle cx="60" cy="60" r="42" fill="url(#${g})"/>
<circle cx="60" cy="60" r="42" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>
<g transform="translate(36 36) scale(2)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${iconPaths(icon)}</g>
<g fill="${c}"><circle cx="104" cy="28" r="4" opacity=".55"/><circle cx="16" cy="86" r="3" opacity=".45"/><path d="M98 92l2.2 5.8L106 100l-5.8 2.2L98 108l-2.2-5.8L90 100l5.8-2.2z" opacity=".6"/></g></svg>`;
}

/* Chapter picture: chapter icon in its colour, surrounded by a progress ring. */
export function chapterArt(icon, color, m = 0, deco = false) {
  const r = 50, C = 2 * Math.PI * r, done = deco ? 1 : Math.max(0, Math.min(1, m));
  return `<svg class="chapart" viewBox="0 0 120 120" aria-hidden="true">
<circle cx="60" cy="60" r="${r}" fill="none" stroke="${color}" stroke-opacity=".16" stroke-width="9"/>
${done > 0.005 ? `<circle cx="60" cy="60" r="${r}" fill="none" stroke="${color}" stroke-width="9" stroke-linecap="round" stroke-dasharray="${(C * done).toFixed(1)} ${C.toFixed(1)}" transform="rotate(-90 60 60)"${deco ? ' stroke-opacity=".5"' : ''}/>` : ''}
<circle cx="60" cy="60" r="38" fill="${color}"/>
<g transform="translate(40 40) scale(1.667)" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${iconPaths(icon)}</g>
${done >= 0.8 && !deco ? `<g transform="translate(84 6)"><circle cx="14" cy="14" r="14" fill="#14915a" stroke="#fff" stroke-width="3"/><path d="M8 14.5l4 4 8-8.5" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>` : ''}</svg>`;
}

/* Collectible badges: one per chapter (unlocked at 80 %) and six bonus badges. Each carries a real fact. */
export const BADGES = [
  { id: 'stoffe', ch: 'stoffe', name: 'Stoff-Sortiererin', icon: 'layers', color: '#2f9e44',
    fact: 'Luft ist ein Gemisch: ungefähr 78 % Stickstoff, 21 % Sauerstoff und knapp 1 % Argon.' },
  { id: 'zustaende', ch: 'zustaende', name: 'Schneemann-Expertin', icon: 'snow', color: '#1c7ed6',
    fact: 'Trockeneis ist festes Kohlenstoffdioxid. Bei normalem Luftdruck wird es bei −78,5 °C direkt gasförmig, ohne zu schmelzen: Es sublimiert.' },
  { id: 'teilchen', ch: 'teilchen', name: 'Teilchen-Kennerin', icon: 'dots', color: '#0c8599',
    fact: 'Wolfram hat den höchsten Schmelzpunkt aller Metalle: rund 3400 °C. Darum nahm man es früher für die Glühdrähte in Glühbirnen.' },
  { id: 'modelle', ch: 'modelle', name: 'Modell-Forscherin', icon: 'atom', color: '#7048e8',
    fact: 'Ein Atom ist ungefähr 10 000- bis 100 000-mal so groß wie sein Kern. Ein Atom ist also fast leer, genau wie Rutherford herausfand.' },
  { id: 'kern', ch: 'kern', name: 'Kern-Rechnerin', icon: 'nucleus', color: '#e03131',
    fact: 'Ein Proton ist ungefähr 1836-mal so schwer wie ein Elektron. Deshalb steckt fast die ganze Masse eines Atoms im Kern.' },
  { id: 'huelle', ch: 'huelle', name: 'Orbital-Profi', icon: 'shells', color: '#9c36b5',
    fact: 'Natriumdampf-Lampen leuchten gelb-orange. Dieses Licht geben Natrium-Atome ab, wenn ihre Elektronen auf eine niedrigere Schale zurückfallen.' },
  { id: 'pse', ch: 'pse', name: 'PSE-Meisterin', icon: 'table', color: '#e8590c',
    fact: 'Mendelejew ließ in seinem Periodensystem Lücken für Elemente, die noch niemand kannte, und sagte ihre Eigenschaften voraus. Später wurden sie gefunden, zum Beispiel Gallium und Germanium.' },
  { id: 'tendenzen', ch: 'tendenzen', name: 'Tendenz-Expertin', icon: 'trend', color: '#c2255c',
    fact: 'Helium hat die höchste Ionisierungsenergie aller Elemente. Cäsium, ganz links unten, gibt sein Außenelektron dagegen besonders leicht ab.' },
  { id: 'serie', name: 'Dranbleiberin', icon: 'flame', color: '#ef5f3c', bonus: 'Lerne 3 Tage hintereinander',
    fact: 'Wer an mehreren Tagen kurz lernt, behält mehr als bei einem einzigen langen Lerntag. Das nennt man verteiltes Lernen.' },
  { id: 'tippen', name: 'Tipp-Profi', icon: 'pen', color: '#2f7fd1', bonus: 'Schaffe deine erste Tipp-Runde (Stufe 2)',
    fact: 'Antworten selbst aufschreiben trainiert das Erinnern viel stärker als nur die richtige Antwort wiederzuerkennen.' },
  { id: 'hundert', name: 'Hunderterin', icon: 'target', color: '#14915a', bonus: '100 richtige Antworten',
    fact: 'Bis heute kennt man 118 Elemente. Rund 90 davon kommen in der Natur vor, die übrigen wurden im Labor hergestellt.' },
  { id: 'blitz', name: 'Blitzschnell', icon: 'bolt', color: '#e99a0c', bonus: 'Schaffe eine 10er-Combo',
    fact: 'Licht ist so schnell, dass es in einer Sekunde ungefähr siebeneinhalbmal um die Erde laufen könnte.' },
  { id: 'einser', name: 'Einser-Kandidatin', icon: 'trophy', color: '#c98314', bonus: 'Probearbeit mit Note 1 (Sehr gut)',
    fact: 'Probearbeiten sind eine der wirksamsten Lernmethoden: Du übst genau das, was in der echten Arbeit verlangt wird.' },
  { id: 'nachteule', name: 'Nachteule', icon: 'moon', color: '#6656e0', bonus: 'Alle Kapitel einmal gelernt',
    fact: 'Im Schlaf speichert das Gehirn das Gelernte ab. Gut schlafen vor der Arbeit lohnt sich also.' },
];
export const badgeById = (id) => BADGES.find((b) => b.id === id);

/* No old ids in the chemistry app. */
export const OLD_IDS = {};

/* Medal with ribbon. Locked badges are grey with a lock. */
export function badgeSVG(b, has = true) {
  const c = has ? b.color : '#9aa5ad', g = nid('bg');
  return `<svg class="badge${has ? '' : ' locked'}" viewBox="0 0 120 120" aria-hidden="true">
<defs><linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${c}" stop-opacity=".75"/><stop offset="1" stop-color="${c}"/></linearGradient></defs>
<path d="M40 70l-12 40 16-6 10 12 10-34z" fill="${c}" opacity=".55"/><path d="M80 70l12 40-16-6-10 12-10-34z" fill="${c}" opacity=".55"/>
<circle cx="60" cy="54" r="44" fill="${c}" opacity=".18"/>
<circle cx="60" cy="54" r="36" fill="url(#${g})"/>
<circle cx="60" cy="54" r="30" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-dasharray="3 4"/>
<g transform="translate(42 36) scale(1.5)" fill="none" stroke="#fff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">${iconPaths(has ? b.icon : 'lock')}</g></svg>`;
}
