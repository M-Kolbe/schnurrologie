/* All learning content for the chemistry test (10.12.2026, Klasse 6AC).
   Based on the 9 photos of the chemistry folder ("Mappe"). Every question carries its source.
   ⚠️ boxes mark places where a handwritten answer on the photos is wrong or the folder is imprecise. */
import { H, A, Z, note, P, LINK } from './sources.js';

/* ---------- question builders (same types as the Bio app) ---------- */
const F = (q, a, alts = [], wrong = [], ex = '') => ({ t: 'fact', q, a, alts: [a, ...alts], wrong, ex });
const TF = (s, ok, fix = '', ex = '') => ({ t: 'tf', q: s, ok, fix, ex });
const MC = (q, a, wrong, ex = '') => ({ t: 'mc', q, a, wrong, ex });
const MULTI = (q, right, wrong, ex = '') => ({ t: 'multi', q, right, wrong, ex });
const ORDER = (q, items, ex = '') => ({ t: 'order', q, items, ex });
const MATCH = (q, pairs, ex = '') => ({ t: 'match', q, pairs, ex });
const SORT = (q, buckets, items, ex = '') => ({ t: 'sort', q, buckets, items, ex });
const CLOZE = (q, text, extra = [], ex = '') => ({ t: 'cloze', q, text, extra, ex });
const LABEL = (d, parts, q) => ({ t: 'label', d, parts, q: q || 'Beschrifte die Abbildung.' });
const EXPLAIN = (q, points, model) => ({ t: 'explain', q, points, model });
const PICK = (d, q, a, wrong, ex = '', more = {}) => ({ t: 'pick', d, q, a, wrong, ex, markers: false, ...more });
/* key = stable name for the "Mappe Seite für Seite" list; heft = original task from the folder */
const k = (key, q, heft) => Object.assign(q, { key }, heft ? { heft } : {});

/* ---------- the chapters ---------- */
export const CHAPTERS = [
  /* ================================================================ */
  {
    id: 'stoffe', title: 'Materie, Stoffe, Elemente, Verbindungen', short: 'Stoffe', color: '#2f9e44', icon: '🧱', page: 'Blatt „Materie – Stoffe“',
    story: 'Alles um dich herum ist Materie. Hier lernst du, wie man Stoffe ordnet: Gemisch oder Reinstoff, Verbindung oder Element.',
    learn: `
<h2>Materie und Stoffe</h2>
<p>Alles, was Masse hat und Platz (Raum) einnimmt, ist <span class="k">Materie</span>. Materie besteht aus <b>Stoffen</b>, zum Beispiel Wasser, Eisen, Luft oder Salz.</p>
<div class="figure" data-diagram="stoffbaum"></div>
<h3>Der Stoff-Stammbaum</h3>
<div class="tablewrap"><table>
<tr><th>Materie</th><th colspan="2">Was bedeutet das?</th></tr>
<tr><td rowspan="2"><b>Stoffgemische</b><br><span class="small">mehrere Stoffe gemischt</span></td><td><b>heterogen</b> (uneinheitlich)</td><td>Man kann die Bestandteile <b>erkennen</b> (mit Auge, Lupe oder Mikroskop). Beispiele: Sand in Wasser, Müsli, Granit</td></tr>
<tr><td><b>homogen</b> (einheitlich)</td><td>Man kann die Bestandteile <b>nicht erkennen</b>. Beispiele: Salzwasser (eine <b>Lösung</b>), Zuckerwasser, Luft</td></tr>
<tr><td rowspan="2"><b>Reinstoffe</b><br><span class="small">nur eine einzige Stoffart</span></td><td><b>Verbindungen</b></td><td>chemisch in andere Stoffe <b>zerlegbar</b>. Beispiel: Wasser → Wasserstoff + Sauerstoff</td></tr>
<tr><td><b>Elemente</b></td><td>chemisch <b>nicht weiter zerlegbar</b>. Bausteine: Atome einer einzigen Sorte. Beispiele: Sauerstoff, Eisen, Gold</td></tr>
</table></div>
<div class="box merk"><span class="t">💡 Merksatz</span><b>He</b>terogen = <b>He</b>rausfinden geht (man sieht die Teile). <b>Ho</b>mogen = <b>Ho</b>ffnungslos, man sieht nichts mehr.</div>
<h3>Lösungen trennen</h3>
<p>In einer <b>Lösung</b> (z. B. Salzwasser) sind die Stoffe so fein verteilt, dass man sie nicht mehr unterscheiden kann. Filtrieren hilft nicht. Durch <b>Eindampfen</b> (das Wasser verdampft) werden Wasser und Salz wieder getrennt: Das Salz bleibt zurück.</p>
<h3>Reinstoffe: Verbindung oder Element?</h3>
<ul>
<li><b>Verbindung</b> = Reinstoff, der sich <b>chemisch</b> in andere Stoffe zerlegen lässt. Beispiel: Wasser lässt sich in die Elemente Wasserstoff und Sauerstoff zerlegen. Weitere: Kochsalz (Natriumchlorid), Kohlenstoffdioxid.</li>
<li><b>Element</b> = Reinstoff, der sich chemisch <b>nicht weiter</b> zerlegen lässt. Er besteht nur aus <b>einer Atomsorte</b>. Die Bausteine der Elemente sind die <b>Atome</b>.</li>
<li>Eine <b>chemische Verbindung</b> besteht aus Atomen von <b>zwei oder mehr Elementen</b>, immer im <b>festen Mengenverhältnis</b> (Dalton: konstante Proportionen).</li>
</ul>
<div class="box tip"><span class="t">🍫 Bild im Kopf</span><b>Gemisch</b> = Studentenfutter: Du kannst Nüsse und Rosinen wieder auseinander sortieren, jede behält ihren Geschmack.<br><b>Verbindung</b> = gebackener Kuchen: Aus Mehl, Eiern und Zucker ist etwas ganz Neues geworden.</div>
<h3>Gemisch oder Verbindung?</h3>
<div class="tablewrap"><table>
<tr><th></th><th>Stoffgemisch</th><th>Verbindung</th></tr>
<tr><td>Eigenschaften</td><td>die Bestandteile behalten ihre Eigenschaften</td><td>ganz neue Eigenschaften</td></tr>
<tr><td>Mengenverhältnis</td><td>beliebig (viel oder wenig Salz im Wasser)</td><td>immer fest</td></tr>
<tr><td>Trennen</td><td>mit Trennmethoden (z. B. Filtrieren, Eindampfen)</td><td>nur chemisch zerlegbar</td></tr>
</table></div>
<div class="box fix"><span class="t">⚠️ Hinweis zu diesem Blatt</span>Das Blatt „Materie – Stoffe …“ ist auf deinem Foto nur am Rand zu sehen. Die Begriffe oben (heterogen, homogen, Lösung, Reinstoff, Verbindung, Element) stehen darauf. Lies das Blatt in deiner Mappe trotzdem noch einmal ganz durch, falls dort noch etwas Eigenes steht.</div>
`,
    video: [
      { intro: true, say: 'Hallo! Wir starten mit der wichtigsten Ordnung der Chemie: Wie teilt man Stoffe ein?' },
      { d: 'stoffbaum', hl: [], say: 'Alles, was Masse hat und Platz einnimmt, ist Materie. Materie besteht aus Stoffen.' },
      { d: 'stoffbaum', hl: ['gemisch', 'heterogen', 'homogen'], say: 'Ein Stoffgemisch besteht aus mehreren Stoffen. Sieht man die Bestandteile, ist es heterogen, wie Sand in Wasser. Sieht man sie nicht, ist es homogen, wie Salzwasser.' },
      { d: 'stoffbaum', hl: ['reinstoff'], say: 'Ein Reinstoff besteht nur aus einer einzigen Stoffart.' },
      { d: 'stoffbaum', hl: ['verbindung'], say: 'Lässt sich ein Reinstoff chemisch zerlegen, ist er eine Verbindung. Wasser zum Beispiel lässt sich in Wasserstoff und Sauerstoff zerlegen.' },
      { d: 'stoffbaum', hl: ['element'], say: 'Lässt er sich nicht weiter zerlegen, ist er ein Element. Elemente bestehen aus nur einer Atomsorte.' },
      { big: 'HEterogen: HErausfinden geht\nHOmogen: HOffnungslos', say: 'Merksatz: Heterogen, herausfinden geht. Homogen, hoffnungslos, man sieht die Teile nicht mehr.' },
    ],
    yt: [
      { title: 'Videos: Reinstoffe und Stoffgemische einfach erklärt', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Reinstoffe+und+Stoffgemische+einfach+erkl%C3%A4rt' },
      { title: 'Videos: Element und Verbindung Unterschied Chemie', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Element+und+Verbindung+Unterschied+Chemie' },
      { title: 'Stoffgemisch', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: 'https://de.wikipedia.org/wiki/Stoffgemisch' },
    ],
    qs: [
      [H(P.MAT),
        LABEL('stoffbaum', 'all', 'Beschrifte den Stoff-Stammbaum.'),
        F('Wie nennt man alles, was Masse hat und Raum einnimmt?', 'Materie', [], ['Energie', 'Element', 'Lösung'], 'Materie besteht aus Stoffen.'),
        MC('In welche zwei großen Gruppen teilt man die Stoffe ein?', 'Stoffgemische und Reinstoffe', ['Elemente und Atome', 'Feststoffe und Gase', 'Metalle und Salze'], 'Gemische bestehen aus mehreren Stoffen, Reinstoffe nur aus einer Stoffart.'),
        F('Ein Gemisch, in dem man die Bestandteile erkennen kann, ist …', 'heterogen', ['heterogenes Gemisch', 'uneinheitlich'], ['homogen', 'rein', 'elementar'], 'Heterogen = uneinheitlich, z. B. Sand in Wasser.'),
        F('Ein Gemisch, in dem man die Bestandteile nicht mehr erkennen kann, ist …', 'homogen', ['homogenes Gemisch', 'einheitlich'], ['heterogen', 'Element', 'Verbindung'], 'Homogen = einheitlich, z. B. Salzwasser.'),
        SORT('Heterogen oder homogen?', ['heterogen', 'homogen'], [['Sand in Wasser', 0], ['Müsli', 0], ['Granit', 0], ['Salzwasser', 1], ['Zuckerwasser', 1], ['Luft', 1]], 'Heterogen: Teile erkennbar. Homogen: Teile nicht erkennbar.'),
        MC('Wie nennt man ein homogenes Gemisch aus Salz und Wasser?', 'Lösung', ['Suspension', 'Verbindung', 'Element'], 'Salz löst sich im Wasser: Es entsteht eine Lösung.'),
        k('mat-trenn', MC('Wie trennt man Salz und Wasser in Salzwasser wieder?', 'Eindampfen: Das Wasser verdampft, das Salz bleibt zurück', ['Filtrieren durch einen Kaffeefilter', 'Mit einem Magneten', 'Gar nicht, das geht nie wieder'], 'Gelöstes Salz geht durch jeden Filter hindurch.')),
        TF('Salzwasser kann man mit einem Filter in Salz und Wasser trennen.', false, 'Gelöstes Salz geht durch den Filter. Man trennt durch Eindampfen.'),
        F('Wie heißt ein Reinstoff, der sich chemisch nicht weiter zerlegen lässt?', 'Element', ['Elemente', 'chemisches Element'], ['Verbindung', 'Gemisch', 'Lösung'], 'Elemente bestehen aus nur einer Atomsorte.'),
        F('Wie heißt ein Reinstoff, der sich chemisch in andere Stoffe zerlegen lässt?', 'Verbindung', ['chemische Verbindung', 'Verbindungen'], ['Element', 'Gemisch', 'Lösung'], 'Beispiel: Wasser → Wasserstoff + Sauerstoff.'),
        k('mat-sort', SORT('Element, Verbindung oder Gemisch?', ['Element', 'Verbindung', 'Gemisch'], [['Sauerstoff', 0], ['Eisen', 0], ['Gold', 0], ['Wasser', 1], ['Kochsalz (Natriumchlorid)', 1], ['Kohlenstoffdioxid', 1], ['Luft', 2], ['Salzwasser', 2], ['Sand in Wasser', 2]], 'Elemente: eine Atomsorte. Verbindungen: aus mehreren Elementen in festem Verhältnis. Gemische: mehrere Stoffe in beliebigem Verhältnis.')),
        MC('In welche Elemente lässt sich Wasser zerlegen?', 'Wasserstoff und Sauerstoff', ['Natrium und Chlor', 'Kohlenstoff und Sauerstoff', 'Wasser ist ein Element und lässt sich nicht zerlegen'], 'Wasser ist eine Verbindung.'),
        TF('Wasser ist ein Element.', false, 'Wasser ist eine Verbindung aus Wasserstoff und Sauerstoff.'),
        TF('Luft ist ein Reinstoff.', false, 'Luft ist ein (homogenes) Gemisch aus mehreren Gasen, vor allem Stickstoff und Sauerstoff.'),
        TF('Ein Element besteht aus nur einer Atomsorte.', true),
        CLOZE('Lückentext: Stoffe', 'Alles, was Masse hat und Raum einnimmt, nennt man {Materie}. Sie besteht aus Stoffen. {Stoffgemische|Gemische} lassen sich in heterogene und {homogene} Stoffe einteilen. In {heterogenen} Stoffen kann man die Bestandteile erkennen. {Reinstoffe} bestehen nur aus einer einzigen Stoffart. Lassen sie sich chemisch zerlegen, sind es {Verbindungen}, sonst {Elemente}. Die Bausteine der Elemente sind die {Atome}.', ['Lösungen', 'Moleküle', 'Ionen'])],
      [H(P.DAL),
        MC('Was ist eine chemische Verbindung (nach Dalton)?', 'Eine Verknüpfung von Atomen aus zwei oder mehr Elementen in einem festen Mengenverhältnis', ['Ein Gemisch aus beliebig vielen Stoffen in beliebigem Verhältnis', 'Ein einzelnes Atom', 'Ein Stoff, der nur aus einer Atomsorte besteht'], 'Das nennt man das Gesetz der konstanten Proportionen.'),
        F('Wie heißt das Gesetz: Eine Verbindung enthält ihre Atome immer im gleichen Mengenverhältnis?', 'konstante Proportionen', ['Gesetz der konstanten Proportionen', 'konstanten Proportionen'], ['Massenerhaltung', 'Unschärferelation', 'Pauli-Prinzip'], 'Steht bei der Daltonschen Atomtheorie.')],
      [note(A(P.MAT), 'Die Vergleichstabelle Gemisch / Verbindung ist eine Zusammenfassung der App.'),
        SORT('Stoffgemisch oder Verbindung?', ['Stoffgemisch', 'Verbindung'], [['Bestandteile behalten ihre Eigenschaften', 0], ['Mengenverhältnis beliebig', 0], ['mit Filtrieren oder Eindampfen trennbar', 0], ['ganz neue Eigenschaften', 1], ['Mengenverhältnis immer fest', 1], ['nur chemisch zerlegbar', 1]]),
        k('mat-erkl', EXPLAIN('Erkläre den Unterschied zwischen einem Element und einer Verbindung. Nenne je ein Beispiel.', ['Beide sind Reinstoffe', 'Element: chemisch nicht weiter zerlegbar, nur eine Atomsorte (z. B. Sauerstoff, Eisen)', 'Verbindung: chemisch zerlegbar, aus Atomen von zwei oder mehr Elementen in festem Verhältnis (z. B. Wasser)'], 'Elemente und Verbindungen sind beide Reinstoffe. Ein Element lässt sich chemisch nicht weiter zerlegen, es besteht nur aus einer Atomsorte, zum Beispiel Sauerstoff oder Eisen. Eine Verbindung lässt sich chemisch zerlegen, sie besteht aus Atomen von zwei oder mehr Elementen in einem festen Mengenverhältnis. Beispiel: Wasser lässt sich in Wasserstoff und Sauerstoff zerlegen.'))],
    ],
  },
  /* ================================================================ */
  {
    id: 'zustaende', title: 'Aggregatzustände und ihre Änderungen', short: 'Aggregatzustände', color: '#1c7ed6', icon: '⛄', page: 'Arbeitsblatt Schneemann',
    story: 'Der Schneemann schmilzt, Pfützen gefrieren, Wolken regnen ab: Wasser wechselt ständig seinen Zustand. Hier lernst du alle sechs Wechsel.',
    learn: `
<h2>Die drei Aggregatzustände</h2>
<p>Fast jeder Stoff kann in drei <span class="k">Aggregatzuständen</span> vorkommen (von lateinisch <i>aggregare</i> = ansammeln):</p>
<div class="tablewrap"><table>
<tr><th>Zustand</th><th>Buchstabe</th><th>englisch</th><th>Beispiel Wasser</th></tr>
<tr><td><b>fest</b></td><td><b>s</b></td><td>solid</td><td>Eis, Schnee, Schneemann</td></tr>
<tr><td><b>flüssig</b></td><td><b>l</b></td><td>liquid</td><td>Wasser, Pfütze</td></tr>
<tr><td><b>gasförmig</b></td><td><b>g</b></td><td>gaseous</td><td>Wasserdampf</td></tr>
</table></div>
<h2>Die sechs Zustandsänderungen</h2>
<div class="figure" data-diagram="zustaende"></div>
<div class="tablewrap"><table>
<tr><th>Name</th><th>von → nach</th><th>Energie</th><th>Beispiel</th></tr>
<tr><td><b>Schmelzen</b></td><td>fest → flüssig</td><td>wird zugeführt</td><td>Schneemann schmilzt in der Sonne</td></tr>
<tr><td><b>Erstarren</b></td><td>flüssig → fest</td><td>wird abgegeben</td><td>Pfütze gefriert zu Eis</td></tr>
<tr><td><b>Verdampfen</b></td><td>flüssig → gasförmig</td><td>wird zugeführt</td><td>Wasser kocht im Topf</td></tr>
<tr><td><b>Kondensieren</b></td><td>gasförmig → flüssig</td><td>wird abgegeben</td><td>Tröpfchen am kalten Fenster</td></tr>
<tr><td><b>Sublimieren</b></td><td>fest → gasförmig</td><td>wird zugeführt</td><td>Schnee verschwindet bei Kälte und sehr trockener Luft</td></tr>
<tr><td><b>Resublimieren</b></td><td>gasförmig → fest</td><td>wird abgegeben</td><td>Reif in kalten Nächten</td></tr>
</table></div>
<div class="box merk"><span class="t">💡 Merkhilfe</span><b>Sub</b>limieren und <b>Resub</b>limieren überspringen den flüssigen Zustand. „<b>Re</b>“ heißt „zurück“: Resublimieren ist der Rückweg vom Gas zum Feststoff.<br>Nach <b>oben</b> (s → l → g) braucht man Energie (Wärme), nach <b>unten</b> (g → l → s) wird Energie frei.</div>
<h2>Was ändert sich bei den Teilchen?</h2>
<p>Aufgabe 4 vom Arbeitsblatt: In welche Richtung stimmt die Aussage?</p>
<div class="tablewrap"><table>
<tr><th>Aussage</th><th>Richtung</th></tr>
<tr><td>Der Abstand zwischen den Teilchen wird größer.</td><td><b>fest → flüssig → gasförmig</b></td></tr>
<tr><td>Die Ordnung der Teilchen nimmt zu.</td><td><b>gasförmig → flüssig → fest</b></td></tr>
<tr><td>Die Anziehungskraft der Teilchen untereinander nimmt zu.</td><td><b>gasförmig → flüssig → fest</b></td></tr>
<tr><td>Die Geschwindigkeit der Teilchen nimmt zu.</td><td><b>fest → flüssig → gasförmig</b></td></tr>
</table></div>
<div class="box fix"><span class="t">⚠️ Bitte prüfen: Arbeitsblatt rechts (Wolke)</span>Links ist alles richtig: Schneemann <b>s</b>, Pfütze <b>l</b>, Schmelzen und Erstarren.<br>Rechts passen die Kreise und die Rechtecke auf deinem Blatt <b>nicht zusammen</b>. Du hast unten <b>s</b> (Schnee) und oben in der Wolke <b>l</b> eingetragen, aber zwischen s und g „kond/verd“ und zwischen g und l „resubl/subl“ geschrieben. Es gilt immer:<br>• zwischen <b>fest und gasförmig</b>: Sublimieren (s → g) und Resublimieren (g → s)<br>• zwischen <b>flüssig und gasförmig</b>: Verdampfen (l → g) und Kondensieren (g → l)<br>Mit deinen Kreisen (unten s, Wolke l) muss es also heißen: unten <b>Sublimieren</b> (Pfeil nach oben) und <b>Resublimieren</b> (Pfeil nach unten), oben bei der Wolke <b>Kondensieren</b> (Pfeil zur Wolke) und <b>Verdampfen</b> (Pfeil von der Wolke weg). Vergleich das mit der Lösung im Unterricht.</div>
`,
    video: [
      { intro: true, say: 'Jetzt geht es um den Schneemann! Wasser kann fest, flüssig oder gasförmig sein.' },
      { d: 'zustaende', hl: [], say: 'Die drei Aggregatzustände heißen fest, flüssig und gasförmig. Abgekürzt s, l und g, nach den englischen Wörtern solid, liquid und gaseous.' },
      { d: 'zustaende', hl: ['schmelzen'], say: 'Scheint die Sonne auf den Schneemann, schmilzt er. Schmelzen heißt: von fest zu flüssig.' },
      { d: 'zustaende', hl: ['erstarren'], say: 'Wird es kalt, gefriert die Pfütze wieder. Das heißt Erstarren: von flüssig zu fest.' },
      { d: 'zustaende', hl: ['verdampfen'], say: 'Kocht Wasser, wird es gasförmig. Das ist Verdampfen.' },
      { d: 'zustaende', hl: ['kondensieren'], say: 'Trifft der Dampf auf ein kaltes Fenster, entstehen Tröpfchen. Das ist Kondensieren: von gasförmig zu flüssig.' },
      { d: 'zustaende', hl: ['sublimieren'], say: 'Sublimieren heißt: von fest direkt zu gasförmig, ohne flüssig zu werden. So kann Schnee bei Kälte und sehr trockener Luft verschwinden.' },
      { d: 'zustaende', hl: ['resublimieren'], say: 'Der Rückweg heißt Resublimieren: von gasförmig direkt zu fest. So entsteht Reif in kalten Nächten.' },
      { d: 'zustaende', hl: ['schmelzen', 'verdampfen', 'sublimieren'], say: 'Für Schmelzen, Verdampfen und Sublimieren braucht man Energie, also Wärme.' },
      { d: 'zustaende', hl: ['erstarren', 'kondensieren', 'resublimieren'], say: 'Beim Erstarren, Kondensieren und Resublimieren wird Energie abgegeben.' },
      { big: 'RE = zurück\nResublimieren = Gas → fest', say: 'Merkhilfe: Re heißt zurück. Resublimieren ist der Rückweg vom Gas zum Feststoff.' },
    ],
    yt: [
      { title: 'Videos: Aggregatzustände und Zustandsänderungen einfach erklärt', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Aggregatzust%C3%A4nde+und+Zustands%C3%A4nderungen+einfach+erkl%C3%A4rt' },
      { title: 'Videos: Sublimieren Resublimieren erklärt', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Sublimieren+Resublimieren+erkl%C3%A4rt' },
      { title: 'Aggregatzustand', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: 'https://de.wikipedia.org/wiki/Aggregatzustand' },
    ],
    qs: [
      [H(P.AB1),
        k('ab-1', MATCH('Aufgabe 1: Welcher Buchstabe gehört zu welchem Aggregatzustand?', [['fest', 's (solid)'], ['flüssig', 'l (liquid)'], ['gasförmig', 'g (gaseous)']]), 'Arbeitsblatt, Aufgabe 1'),
        F('Wie viele Aggregatzustände gibt es (laut Mappe)?', '3', ['drei'], ['2', '4', '6'], 'fest, flüssig, gasförmig.'),
        MC('Wofür steht das „l“ beim Aggregatzustand?', 'liquid = flüssig', ['light = leicht', 'luftig = gasförmig', 'lose = fest']),
        MC('In welchem Aggregatzustand ist der Schneemann?', 'fest (s)', ['flüssig (l)', 'gasförmig (g)']),
        MC('In welchem Aggregatzustand ist die Pfütze unter dem Schneemann?', 'flüssig (l)', ['fest (s)', 'gasförmig (g)'])],
      [H(P.AB2, P.TXT),
        k('ab-2', LABEL('zustaende', 'all', 'Aufgabe 2: Benenne die Zustandsänderungen.'), 'Arbeitsblatt, Aufgabe 2'),
        F('Wie heißt der Übergang von fest zu flüssig?', 'Schmelzen', [], ['Erstarren', 'Sublimieren', 'Verdampfen'], 'Der Schneemann schmilzt.'),
        F('Wie heißt der Übergang von flüssig zu fest?', 'Erstarren', ['Gefrieren'], ['Schmelzen', 'Kondensieren', 'Resublimieren'], 'Wasser gefriert zu Eis.'),
        F('Wie heißt der Übergang von flüssig zu gasförmig?', 'Verdampfen', ['Sieden', 'Verdunsten'], ['Kondensieren', 'Sublimieren', 'Schmelzen'], 'Wasser kocht und wird zu Dampf.'),
        F('Wie heißt der Übergang von gasförmig zu flüssig?', 'Kondensieren', ['Kondensation'], ['Verdampfen', 'Resublimieren', 'Erstarren'], 'Dampf wird am kalten Fenster zu Tröpfchen.'),
        F('Wie heißt der Übergang von fest direkt zu gasförmig?', 'Sublimieren', ['Sublimation'], ['Resublimieren', 'Verdampfen', 'Schmelzen'], 'Der flüssige Zustand wird übersprungen.'),
        F('Wie heißt der Übergang von gasförmig direkt zu fest?', 'Resublimieren', ['Resublimation'], ['Sublimieren', 'Erstarren', 'Kondensieren'], 'Re = zurück.'),
        k('ab-match', MATCH('Ordne jeder Zustandsänderung die Richtung zu.', [['Schmelzen', 'fest → flüssig'], ['Erstarren', 'flüssig → fest'], ['Verdampfen', 'flüssig → gasförmig'], ['Kondensieren', 'gasförmig → flüssig'], ['Sublimieren', 'fest → gasförmig'], ['Resublimieren', 'gasförmig → fest']])),
        MATCH('Was passiert hier?', [['Reif bildet sich in einer kalten Nacht', 'Resublimieren'], ['Das Badezimmerfenster beschlägt', 'Kondensieren'], ['Eiswürfel im Glas werden zu Wasser', 'Schmelzen'], ['Wasser im Topf kocht', 'Verdampfen'], ['Wasser im Eisfach wird zu Eis', 'Erstarren']]),
        MC('Bei Kälte und sehr trockener Luft verschwindet Schnee, ohne vorher zu schmelzen. Wie heißt das?', 'Sublimieren', ['Verdampfen', 'Kondensieren', 'Resublimieren'], 'Fest → gasförmig direkt. Im Text steht „verflüchtigen“.'),
        SORT('Wird Energie zugeführt oder abgegeben?', ['Energie zugeführt', 'Energie abgegeben'], [['Schmelzen', 0], ['Verdampfen', 0], ['Sublimieren', 0], ['Erstarren', 1], ['Kondensieren', 1], ['Resublimieren', 1]], 'Richtung fest → gasförmig braucht Wärme. Der Rückweg gibt Wärme ab.'),
        TF('Beim Sublimieren wird ein Stoff zuerst flüssig und dann gasförmig.', false, 'Beim Sublimieren wird der Stoff direkt von fest zu gasförmig, ohne flüssig zu werden.'),
        TF('Beim Kondensieren wird ein Gas zu einer Flüssigkeit.', true),
        TF('Erstarren ist das Gegenteil von Schmelzen.', true),
        TF('Resublimieren ist der Übergang von fest zu gasförmig.', false, 'Resublimieren: gasförmig → fest. Fest → gasförmig heißt Sublimieren.'),
        PICK('zustaende', 'Zwischen welchen Zuständen gibt es Sublimieren und Resublimieren?', 'zwischen fest und gasförmig', ['zwischen fest und flüssig', 'zwischen flüssig und gasförmig', 'zwischen allen drei'], 'Sie überspringen den flüssigen Zustand.'),
        PICK('zustaende', 'Zwischen welchen Zuständen gibt es Verdampfen und Kondensieren?', 'zwischen flüssig und gasförmig', ['zwischen fest und gasförmig', 'zwischen fest und flüssig'], 'Verdampfen l → g, Kondensieren g → l.'),
        CLOZE('Lückentext: Zustandsänderungen', 'Beim {Schmelzen} wird ein Feststoff flüssig, beim {Erstarren} wird eine Flüssigkeit fest. Beim {Verdampfen} wird eine Flüssigkeit gasförmig, beim {Kondensieren} wird ein Gas flüssig. Geht ein Feststoff direkt in ein Gas über, nennt man das {Sublimieren}, der Rückweg heißt {Resublimieren}.', ['Lösen', 'Filtrieren'])],
      [H(P.AB4),
        k('ab-4', SORT('Aufgabe 4: In welche Richtung stimmt die Aussage?', ['fest → flüssig → gasförmig', 'gasförmig → flüssig → fest'], [['Der Abstand zwischen den Teilchen wird größer.', 0], ['Die Geschwindigkeit der Teilchen nimmt zu.', 0], ['Die Ordnung der Teilchen nimmt zu.', 1], ['Die Anziehungskraft der Teilchen untereinander nimmt zu.', 1]], 'Vom Feststoff zum Gas: mehr Abstand, mehr Tempo. Vom Gas zum Feststoff: mehr Ordnung, mehr Anziehung.'), 'Arbeitsblatt, Aufgabe 4'),
        MC('„Die Anziehungskraft der Teilchen untereinander nimmt zu.“ In welche Richtung stimmt das?', 'gasförmig → flüssig → fest', ['fest → flüssig → gasförmig'], 'Im Feststoff halten die Teilchen am stärksten zusammen.'),
        MC('„Die Ordnung der Teilchen nimmt zu.“ In welche Richtung stimmt das?', 'gasförmig → flüssig → fest', ['fest → flüssig → gasförmig'], 'Im Feststoff sind die Teilchen am geordnetsten (Gitter).'),
        MC('„Der Abstand zwischen den Teilchen wird größer.“ In welche Richtung stimmt das?', 'fest → flüssig → gasförmig', ['gasförmig → flüssig → fest'], 'Im Gas sind die Teilchen am weitesten voneinander entfernt.'),
        MC('„Die Geschwindigkeit der Teilchen nimmt zu.“ In welche Richtung stimmt das?', 'fest → flüssig → gasförmig', ['gasförmig → flüssig → fest'], 'Im Gas sausen die Teilchen am schnellsten umher.')],
    ],
  },
  /* ================================================================ */
  {
    id: 'teilchen', title: 'Teilchenmodell, Temperatur und Druck', short: 'Teilchenmodell', color: '#0c8599', icon: '🫧', page: 'Text „Der wundersame Wechsel“',
    story: 'Warum schmilzt Wachs schon bei 60 Grad, Eisen erst bei über 1500? Die Antwort steckt in winzigen Teilchen und ihren Anziehungskräften.',
    learn: `
<h2>Das Teilchenmodell</h2>
<p>Alle Stoffe bestehen aus winzigen <b>Teilchen</b> (Atomen oder Molekülen). Man kann sie sich wie <b>Kugeln</b> vorstellen. Die <span class="k">Temperatur</span> ist ein Maß dafür, <b>wie schnell sich die Teilchen bewegen</b>.</p>
<div class="figure" data-diagram="teilchen"></div>
<div class="tablewrap"><table>
<tr><th></th><th>fest</th><th>flüssig</th><th>gasförmig</th></tr>
<tr><td>Anordnung</td><td>dicht, regelmäßig (Gitter, Kristall)</td><td>dicht, aber ungeordnet</td><td>weit auseinander</td></tr>
<tr><td>Bewegung</td><td>zittern nur an ihrem Platz</td><td>verschieben sich gegeneinander</td><td>fliegen schnell und frei umher</td></tr>
<tr><td>Anziehungskräfte</td><td>stark</td><td>noch vorhanden</td><td>spielen (fast) keine Rolle</td></tr>
</table></div>
<h3>Was beim Erwärmen passiert</h3>
<ul>
<li><b>Fest:</b> Die Teilchen werden durch <b>Anziehungskräfte</b> zusammengehalten. Sie zittern oder drehen sich, bleiben aber an Ort und Stelle.</li>
<li><b>Schmelzen:</b> Mit steigender Temperatur zappeln die Teilchen immer heftiger. Am <b>Schmelzpunkt</b> haben sie so viel Bewegungsenergie, dass sie die Anziehung überwinden und sich gegeneinander verschieben. Der Stoff wird flüssig.</li>
<li><b>Sieden:</b> Erhitzt man weiter, bewegen sich die Teilchen so schnell, dass auch die letzte Ordnung verloren geht. Die Flüssigkeit siedet und verdampft. Im Gas sausen die Teilchen einzeln umher.</li>
<li><b>Abkühlen:</b> Der Prozess kehrt sich um: Gas → Flüssigkeit (kondensieren) → geordneter Feststoff (erstarren).</li>
</ul>
<h3>Starke und schwache Anziehungskräfte</h3>
<div class="tablewrap"><table>
<tr><th>Stoff</th><th>Anziehung</th><th>schmilzt bei etwa</th></tr>
<tr><td><b>Kochsalz</b></td><td>sehr stark: positiv geladene Natrium- und negativ geladene Chlorid-Teilchen ziehen sich elektrisch an</td><td>800 °C</td></tr>
<tr><td><b>Eisen</b> (Metall)</td><td>stark: starke elektrische Kräfte</td><td>über 1500 °C</td></tr>
<tr><td><b>Kerzenwachs</b></td><td>schwach: schwache Kräfte zwischen den Molekülen</td><td>60 °C</td></tr>
</table></div>
<div class="box merk"><span class="t">💡 Merksatz</span>Je <b>stärker</b> die Anziehungskräfte zwischen den Teilchen, desto <b>höher</b> der Schmelzpunkt.</div>
<h3>Auch der Druck zählt</h3>
<p>Nicht nur die Temperatur, auch der <b>Druck</b> bestimmt, wann ein Stoff schmilzt oder siedet. Je höher der Druck, desto stärker werden die Teilchen zusammengepresst, desto mehr Energie braucht man, um sie zu trennen.</p>
<ul>
<li><b>Dampfdrucktopf</b> (hoher Druck): Wasser kocht erst bei etwa <b>130 °C</b>.</li>
<li><b>Mount Everest</b> (niedriger Luftdruck): Wasser kocht schon bei etwa <b>70 °C</b>.</li>
<li>Bei trockener Luft und Kälte kann <b>Schnee direkt zu Gas</b> werden (Sublimieren). In extrem kalten Nächten wird Wasserdampf direkt zu <b>Reif</b> (Resublimieren).</li>
</ul>
<div class="box fix"><span class="t">⚠️ Genau genommen</span>Im Text steht „So verdampft Schnee bei sehr geringer Luftfeuchtigkeit“. Weil der Schnee dabei <b>nicht</b> zuerst flüssig wird, heißt das in der Chemie richtig <b>Sublimieren</b>.</div>
`,
    video: [
      { intro: true, say: 'Was passiert eigentlich mit den winzigen Teilchen, wenn ein Stoff schmilzt oder verdampft?' },
      { d: 'teilchen', hl: ['fest'], say: 'Im festen Zustand liegen die Teilchen dicht und geordnet, wie in einem Gitter. Sie zittern nur an ihrem Platz.' },
      { d: 'teilchen', hl: ['fluessig'], say: 'In einer Flüssigkeit sind die Teilchen noch nahe beieinander, aber ungeordnet. Sie können aneinander vorbeigleiten.' },
      { d: 'teilchen', hl: ['gas'], say: 'Im Gas sind die Teilchen weit voneinander entfernt und fliegen schnell und frei umher.' },
      { d: 'teilchen', hl: [], say: 'Die Temperatur ist ein Maß dafür, wie schnell sich die Teilchen bewegen. Je wärmer, desto schneller.' },
      { big: 'Kochsalz ≈ 800 °C\nEisen > 1500 °C\nWachs ≈ 60 °C', say: 'Je stärker die Anziehungskräfte, desto höher der Schmelzpunkt. Kochsalz schmilzt bei etwa 800 Grad, Eisen bei über 1500 Grad, Kerzenwachs schon bei etwa 60 Grad.' },
      { big: 'Dampfdrucktopf: 130 °C\nMount Everest: 70 °C', say: 'Auch der Druck zählt. Im Dampfdrucktopf kocht Wasser erst bei etwa 130 Grad, auf dem Mount Everest schon bei etwa 70 Grad.' },
    ],
    yt: [
      { title: 'Videos: Teilchenmodell Aggregatzustände erklärt', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Teilchenmodell+Aggregatzust%C3%A4nde+erkl%C3%A4rt' },
      { title: 'Videos: Siedepunkt Druck Dampfdrucktopf erklärt', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Siedepunkt+Druck+Dampfdrucktopf+erkl%C3%A4rt' },
      { title: 'Teilchenmodell', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: 'https://de.wikipedia.org/wiki/Teilchenmodell' },
    ],
    qs: [
      [H(P.AB3, P.TXT),
        k('ab-3', LABEL('teilchen', 'all', 'Aufgabe 3: Welches Teilchenmodell gehört zu welchem Aggregatzustand?'), 'Arbeitsblatt, Aufgabe 3'),
        MATCH('Ordne die Beschreibung dem Aggregatzustand zu.', [['dicht und geordnet, zittern nur am Platz', 'fest'], ['nah beieinander, aber ungeordnet und verschiebbar', 'flüssig'], ['weit auseinander, fliegen frei umher', 'gasförmig']]),
        PICK('teilchen', 'In welchem Zustand sind die Teilchen am weitesten voneinander entfernt?', 'gasförmig', ['fest', 'flüssig'], 'Im Gas spielen die Anziehungskräfte (fast) keine Rolle.'),
        PICK('teilchen', 'In welchem Zustand sind die Teilchen geordnet wie in einem Gitter (Kristall)?', 'fest', ['flüssig', 'gasförmig'])],
      [H(P.TXT),
        F('Wofür ist die Temperatur ein Maß?', 'wie schnell sich die Teilchen bewegen', ['Bewegung der Teilchen', 'Geschwindigkeit der Teilchen', 'Teilchenbewegung', 'wie schnell sich Teilchen bewegen'], ['wie groß die Teilchen sind', 'wie schwer der Stoff ist', 'wie viele Teilchen es gibt'], 'Je wärmer, desto schneller bewegen sich die Teilchen.'),
        MC('Was hält die Teilchen in einem Feststoff zusammen?', 'Anziehungskräfte', ['Klebstoff', 'die Schwerkraft', 'der Luftdruck']),
        MC('Was passiert mit den Teilchen am Schmelzpunkt?', 'Sie überwinden die Anziehung so weit, dass sie sich gegeneinander verschieben können', ['Sie bleiben genau an ihrem Platz', 'Sie fliegen einzeln und frei umher', 'Sie werden kleiner'], 'Der Stoff wird flüssig.'),
        MC('Warum hat Kochsalz einen so hohen Schmelzpunkt (ca. 800 °C)?', 'Positiv geladene Natrium- und negativ geladene Chlorid-Teilchen ziehen sich elektrisch sehr stark an', ['Weil Salz sehr schwer ist', 'Weil zwischen den Teilchen nur schwache Kräfte wirken', 'Weil Salz Wasser enthält']),
        MC('Warum schmilzt Kerzenwachs schon bei etwa 60 °C?', 'Zwischen seinen Molekülen wirken nur schwache Kräfte', ['Seine Teilchen sind elektrisch geladen', 'Es ist ein Metall', 'Wachs enthält viel Salz']),
        ORDER('Ordne nach dem Schmelzpunkt, vom niedrigsten zum höchsten.', ['Kerzenwachs (ca. 60 °C)', 'Kochsalz (ca. 800 °C)', 'Eisen (über 1500 °C)'], 'Je stärker die Anziehungskräfte, desto höher der Schmelzpunkt.'),
        TF('Je stärker die Anziehungskräfte zwischen den Teilchen, desto höher ist der Schmelzpunkt.', true),
        TF('In einem Gas halten starke Anziehungskräfte die Teilchen zusammen.', false, 'Im Gas spielen die Anziehungskräfte (fast) keine Rolle, die Teilchen fliegen frei umher.'),
        F('Bei welcher Temperatur kocht Wasser im Dampfdrucktopf ungefähr?', '130 °C', ['130', '130 Grad', 'etwa 130 Grad'], ['100 °C', '70 °C', '200 °C'], 'Höherer Druck → höherer Siedepunkt.'),
        F('Bei welcher Temperatur kocht Wasser auf dem Mount Everest ungefähr?', '70 °C', ['70', '70 Grad', 'etwa 70 Grad'], ['100 °C', '130 °C', '0 °C'], 'Niedrigerer Luftdruck → niedrigerer Siedepunkt.'),
        MC('Was passiert mit dem Siedepunkt, wenn der Druck steigt?', 'Er steigt', ['Er sinkt', 'Er bleibt gleich'], 'Die Teilchen werden stärker zusammengepresst, man braucht mehr Energie.'),
        TF('Ob ein Stoff schmilzt oder siedet, hängt nur von der Temperatur ab.', false, 'Auch der Druck beeinflusst, wann ein Phasenübergang stattfindet.'),
        MC('Woher kommt das Wort „Aggregatzustand“?', 'von lateinisch aggregare = ansammeln', ['von griechisch atomos = unteilbar', 'von englisch aggregate = Motor', 'vom Namen eines Chemikers']),
        k('txt-erkl', EXPLAIN('Erkläre mit dem Teilchenmodell, was beim Erhitzen von Eis passiert, bis es Wasserdampf ist.', ['Eis (fest): Teilchen dicht und geordnet, zittern nur am Platz, starke Anziehung', 'Erwärmen: Teilchen bewegen sich schneller (Temperatur = Maß für die Bewegung)', 'Schmelzpunkt: Anziehung wird überwunden, Teilchen verschieben sich → flüssig', 'Siedepunkt: Teilchen so schnell, dass sie sich ganz trennen → gasförmig, fliegen frei umher'], 'Im Eis liegen die Wasserteilchen dicht und geordnet, sie zittern nur an ihrem Platz und werden von Anziehungskräften zusammengehalten. Beim Erwärmen bewegen sie sich immer schneller. Am Schmelzpunkt können sie die Anziehung so weit überwinden, dass sie sich gegeneinander verschieben: Das Eis wird flüssig. Erhitzt man weiter, werden die Teilchen so schnell, dass sie sich ganz voneinander lösen. Das Wasser siedet und wird zu Wasserdampf, in dem die Teilchen frei umherfliegen.'))],
    ],
  },
  /* ================================================================ */
  {
    id: 'modelle', title: 'Die Atommodelle', short: 'Atommodelle', color: '#7048e8', icon: '⚛️', page: 'Atombau',
    story: 'Wie sieht ein Atom aus? Über 2000 Jahre haben Forscher immer bessere Modelle gebaut: von der Kugel bis zur Elektronenwolke.',
    learn: `
<h2>Die Idee vom Atom</h2>
<p><b>Leukipp und Demokrit</b> (altgriechische Atomtheorie): Das <span class="k">Atom</span> ist das kleinste Teilchen. <i>atomos</i> (griechisch) heißt <b>unteilbar</b>.</p>
<p>Heute wissen wir: Atome sind die Bausteine der Stoffteilchen (Materie). Sie bestehen aus noch kleineren <b>Elementarteilchen</b>: Protonen, Neutronen und Elektronen.</p>
<div class="figure" data-diagram="modelle"></div>
<h2>Die Atommodelle der Reihe nach</h2>
<div class="tablewrap"><table>
<tr><th>Forscher</th><th>Modell</th><th>Das Wichtigste</th></tr>
<tr><td><b>John Dalton</b><br>(1766–1844)</td><td><b>Kugelmodell</b></td><td>Atome sind extrem kleine Kugeln. Alle Atome eines Elements sind gleich. Bei Reaktionen werden Atome nur verbunden oder getrennt, nie neu gebildet oder zerstört.</td></tr>
<tr><td><b>Joseph Thomson</b><br>(1856–1940)</td><td><b>Rosinenkuchenmodell</b></td><td>Eine positiv geladene Masse, in der die negativen Elektronen stecken wie Rosinen im Kuchen.</td></tr>
<tr><td><b>Ernest Rutherford</b><br>(1871–1937)</td><td><b>Kern-Hülle-Modell</b></td><td>Ein winziger, positiver <b>Kern</b> mit fast der ganzen Masse und eine <b>Hülle</b> mit den Elektronen. Über die Verteilung der Elektronen in der Hülle konnte er noch nichts sagen.</td></tr>
<tr><td><b>Niels Bohr</b><br>(1885–1962)</td><td><b>Schalenmodell</b></td><td>Die Elektronen bewegen sich nur auf ganz bestimmten Kreisbahnen = <b>Schalen</b> (Energieniveaus).</td></tr>
<tr><td><b>Heisenberg</b> und andere</td><td><b>Orbitalmodell</b></td><td>Man kann Ort und Geschwindigkeit eines Elektrons nicht gleichzeitig bestimmen. Statt Bahnen gibt es <b>Orbitale</b> = Räume, in denen sich die Elektronen mit hoher Wahrscheinlichkeit aufhalten.</td></tr>
</table></div>
<div class="box merk"><span class="t">💡 Merksatz für die Reihenfolge</span><b>D</b>er <b>T</b>iger <b>R</b>ennt <b>B</b>is <b>O</b>stern.<br><span class="small">Dalton → Thomson → Rutherford → Bohr → Orbitalmodell</span></div>
<h3>Daltons Atomtheorie</h3>
<ul>
<li>Elemente bestehen aus extrem kleinen Teilchen, den <b>Atomen</b>. Alle Atome eines Elements sind gleich.</li>
<li>Bei chemischen Reaktionen werden Atome miteinander verbunden oder voneinander getrennt. Es werden <b>keine Atome gebildet oder zerstört</b> (<b>Massenerhaltung</b>).</li>
<li>Chemische Verbindung = Verknüpfung der Atome von zwei oder mehr Elementen, immer im <b>festen Mengenverhältnis</b> (<b>konstante Proportionen</b>).</li>
</ul>
<h3>Bohrs Schalenmodell</h3>
<ul>
<li>Die Elektronen bewegen sich nur auf ganz bestimmten Kreisbahnen. Sie heißen <b>Energieniveaus</b> oder <b>Schalen</b>.</li>
<li><b>Innere Schalen haben weniger Energie</b> als äußere.</li>
<li>Die Schalen werden <b>von innen nach außen</b> aufgefüllt.</li>
<li><b>Grundzustand</b> = Zustand niedrigster Energie: Die Elektronen sind möglichst nahe am Kern. Der Grundzustand ist <b>stabil</b>.</li>
</ul>
<h3>Atome senden Licht aus</h3>
<p>Um ein Elektron auf eine höhere Schale zu heben, braucht man <b>Energie</b>. Fällt es wieder zurück, wird die Energie meist als <b>Licht</b> (elektromagnetische Welle) abgegeben. Diese Energie entspricht genau dem Energieunterschied der Schalen. Darum leuchtet jedes Element in seinen eigenen Farben: Über dieses <b>Linienspektrum</b> lassen sich die Elemente erkennen.</p>
<h3>Das Orbitalmodell</h3>
<p><b>Heisenberg</b> stellte die <b>Unschärferelation</b> auf: Ort und Geschwindigkeit eines Elektrons lassen sich nicht beide gleichzeitig genau bestimmen. Darum gibt es keine festen Bahnen mehr, sondern nur Räume, in denen sich die Elektronen mit hoher Wahrscheinlichkeit aufhalten.</p>
<p><b>Orbital</b> = Raum mit der größten Aufenthaltswahrscheinlichkeit für die Elektronen (Elektronenwolke, negative Ladungswolke). Mehr dazu im Kapitel „Elektronenhülle“.</p>
<div class="box fix"><span class="t">⚠️ Kleine Korrektur zur Jahreszahl</span>In der Mappe steht „Heisenberg stellte 1926 das Prinzip der Unschärferelation auf“. Veröffentlicht hat Heisenberg die Unschärferelation <b>1927</b>. Falls die Jahreszahl im Test gefragt wird, schreib, was ihr im Unterricht gelernt habt.</div>
`,
    video: [
      { intro: true, say: 'Wie sieht ein Atom aus? Wir reisen durch die Geschichte der Atommodelle.' },
      { big: 'atomos = unteilbar', say: 'Schon die alten Griechen Leukipp und Demokrit sagten: Das Atom ist das kleinste Teilchen. Atomos heißt unteilbar.' },
      { d: 'modelle', hl: ['dalton'], say: 'John Dalton stellte sich Atome als winzige, massive Kugeln vor. Das ist das Kugelmodell. Alle Atome eines Elements sind gleich.' },
      { d: 'modelle', hl: ['thomson'], say: 'Joseph Thomson dachte: Das Atom ist eine positive Masse, in der die negativen Elektronen stecken wie Rosinen im Kuchen. Das Rosinenkuchenmodell.' },
      { d: 'modelle', hl: ['rutherford'], say: 'Ernest Rutherford fand heraus: Das Atom hat einen winzigen positiven Kern mit fast der ganzen Masse. Darum herum ist die Hülle mit den Elektronen. Das Kern-Hülle-Modell.' },
      { d: 'modelle', hl: ['bohr'], say: 'Niels Bohr sagte: Die Elektronen bewegen sich nur auf bestimmten Kreisbahnen, den Schalen. Das ist das Schalenmodell.' },
      { d: 'bohr', hl: ['kschale', 'lschale', 'mschale'], say: 'Innere Schalen haben weniger Energie. Die Schalen werden von innen nach außen aufgefüllt.' },
      { d: 'bohr', hl: ['aussenelektron'], say: 'Springt ein Elektron auf eine höhere Schale und fällt wieder zurück, gibt es die Energie als Licht ab. So leuchtet jedes Element in seinen eigenen Farben.' },
      { d: 'orbitale', hl: [], say: 'Heute benutzt man das Orbitalmodell. Ein Orbital ist ein Raum, in dem sich die Elektronen mit hoher Wahrscheinlichkeit aufhalten.' },
      { big: 'Der Tiger Rennt Bis Ostern', say: 'Merksatz: Der Tiger Rennt Bis Ostern. Dalton, Thomson, Rutherford, Bohr, Orbitalmodell.' },
    ],
    yt: [
      { title: 'Videos: Atommodelle Dalton Thomson Rutherford Bohr erklärt', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Atommodelle+Dalton+Thomson+Rutherford+Bohr+erkl%C3%A4rt' },
      { title: 'Videos: Orbitalmodell einfach erklärt', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Orbitalmodell+einfach+erkl%C3%A4rt' },
      { title: 'Atommodell', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: 'https://de.wikipedia.org/wiki/Atommodell' },
    ],
    qs: [
      [H(P.AT1),
        F('Was bedeutet das griechische Wort „atomos“?', 'unteilbar', ['nicht teilbar', 'das Unteilbare'], ['winzig', 'Kugel', 'Kern'], 'Leukipp und Demokrit: Das Atom ist das kleinste Teilchen.'),
        MULTI('Welche Griechen begründeten die altgriechische Atomtheorie?', ['Leukipp', 'Demokrit'], ['Dalton', 'Bohr', 'Heisenberg'])],
      [H(P.DAL, P.THR, P.BOHR, P.ORB),
        k('mod-label', LABEL('modelle', 'all', 'Welches Bild zeigt welches Atommodell?')),
        k('mod-order', ORDER('Bring die Atommodelle in die zeitliche Reihenfolge.', ['Kugelmodell (Dalton)', 'Rosinenkuchenmodell (Thomson)', 'Kern-Hülle-Modell (Rutherford)', 'Schalenmodell (Bohr)', 'Orbitalmodell'], 'Merksatz: Der Tiger Rennt Bis Ostern.')),
        k('mod-match', MATCH('Wer hat welches Atommodell aufgestellt?', [['Dalton', 'Kugelmodell'], ['Thomson', 'Rosinenkuchenmodell'], ['Rutherford', 'Kern-Hülle-Modell'], ['Bohr', 'Schalenmodell']])),
        F('Wie heißt das Atommodell von John Dalton?', 'Kugelmodell', ['Kugel-Modell', 'Kugelmodel'], ['Schalenmodell', 'Rosinenkuchenmodell', 'Kern-Hülle-Modell']),
        F('Wie heißt das Atommodell von Joseph Thomson?', 'Rosinenkuchenmodell', ['Rosinenkuchen', 'Rosinenkuchen-Modell', 'Plumpudding-Modell'], ['Kugelmodell', 'Kern-Hülle-Modell', 'Orbitalmodell']),
        F('Wie heißt das Atommodell von Ernest Rutherford?', 'Kern-Hülle-Modell', ['Kernhüllemodell', 'Kern Hülle Modell', 'Kern-Hülle'], ['Schalenmodell', 'Kugelmodell', 'Rosinenkuchenmodell']),
        F('Wie heißt das Atommodell von Niels Bohr?', 'Schalenmodell', ['Schalen-Modell', 'Bohrsches Atommodell'], ['Orbitalmodell', 'Kern-Hülle-Modell', 'Kugelmodell'])],
      [H(P.DAL),
        MULTI('Was sagt Daltons Atomtheorie?', ['Elemente bestehen aus extrem kleinen Teilchen, den Atomen', 'Alle Atome eines Elements sind gleich', 'Bei Reaktionen werden keine Atome gebildet oder zerstört'], ['Atome haben einen Kern und eine Hülle', 'Elektronen kreisen auf Schalen', 'Atome eines Elements sind alle verschieden']),
        F('Bei Reaktionen werden keine Atome gebildet oder zerstört. Wie heißt dieses Gesetz?', 'Massenerhaltung', ['Gesetz der Massenerhaltung', 'Erhaltung der Masse'], ['konstante Proportionen', 'Pauli-Prinzip', 'Hund’sche Regel']),
        TF('Nach Dalton sind alle Atome eines Elements gleich.', true)],
      [H(P.THR, P.HUE),
        MC('Was ist neu am Kern-Hülle-Modell von Rutherford?', 'Ein winziger positiver Kern mit fast der ganzen Masse, darum eine Hülle mit den Elektronen', ['Elektronen stecken wie Rosinen in einer positiven Masse', 'Elektronen kreisen auf festen Schalen', 'Atome sind massive Kugeln']),
        TF('Rutherford wusste schon genau, wie die Elektronen in der Hülle verteilt sind.', false, 'Rutherford konnte noch keine Aussagen über die Verteilung der Elektronen machen. Das kam erst mit Bohr und dem Orbitalmodell.'),
        MC('Welche Atommodelle beschäftigen sich mit der Elektronenhülle?', 'Das Bohr’sche Atommodell und das Orbitalmodell', ['Das Kugelmodell und das Rosinenkuchenmodell', 'Nur das Kugelmodell', 'Nur das Rosinenkuchenmodell'])],
      [H(P.BOHR),
        MULTI('Was gilt im Schalenmodell von Bohr?', ['Elektronen bewegen sich nur auf bestimmten Kreisbahnen (Schalen)', 'Innere Schalen haben weniger Energie', 'Die Schalen werden von innen nach außen aufgefüllt'], ['Äußere Schalen haben weniger Energie', 'Elektronen können überall sein', 'Die Schalen werden von außen nach innen aufgefüllt']),
        F('Wie nennt man die Kreisbahnen der Elektronen bei Bohr noch?', 'Energieniveaus', ['Schalen', 'Energieniveau', 'Elektronenschalen'], ['Orbitale', 'Gruppen', 'Perioden']),
        TF('Äußere Schalen haben weniger Energie als innere.', false, 'Innere Schalen haben weniger Energie.'),
        MC('Was ist der Grundzustand eines Atoms?', 'Der Zustand niedrigster Energie: Die Elektronen sind möglichst nahe am Kern, er ist stabil', ['Der Zustand höchster Energie', 'Wenn alle Elektronen auf der äußersten Schale sind', 'Wenn das Atom geladen ist']),
        MC('Was passiert, wenn ein Elektron auf eine niedrigere Schale zurückfällt?', 'Es gibt Energie ab, meist als Licht', ['Es nimmt Energie auf', 'Das Atom zerfällt', 'Nichts, Elektronen fallen nie zurück'], 'Die Energie entspricht dem Energieunterschied der Schalen.'),
        F('Wie heißt das Muster aus Farben, an dem man ein Element erkennt?', 'Linienspektrum', ['Spektrum', 'Linienspektren'], ['Periodensystem', 'Orbital', 'Isotop'])],
      [H(P.EMS),
        MC('Welche Formel zeigt die Energie von Licht (Planck)?', 'E = h · f', ['c = λ · f', 'A = p + n', 'E = m · g'], 'h = Planck’sches Wirkungsquantum, f = Frequenz. Je höher die Frequenz, desto mehr Energie.'),
        TF('Licht mit höherer Frequenz hat mehr Energie.', true, '', 'E = h · f.'),
        MC('Wie hängen Ausbreitungsgeschwindigkeit c, Wellenlänge λ und Frequenz f zusammen?', 'c = λ · f', ['c = λ + f', 'E = h · f', 'c = λ : f'], 'c ist die Lichtgeschwindigkeit, rund 300 000 km pro Sekunde.'),
        MATCH('Welche Größe beschreibt was bei einer Welle?', [['Wellenlänge λ', 'Abstand von Wellenberg zu Wellenberg'], ['Frequenz f', 'Anzahl der Wellen pro Sekunde'], ['Amplitude A', 'Höhe der Welle, bestimmt die Helligkeit']])],
      [H(P.ORB),
        F('Wer stellte die Unschärferelation auf?', 'Heisenberg', ['Werner Heisenberg'], ['Bohr', 'Dalton', 'Rutherford']),
        MC('Was sagt die Unschärferelation?', 'Ort und Geschwindigkeit eines Elektrons lassen sich nicht beide gleichzeitig genau bestimmen', ['Elektronen kreisen auf festen Bahnen', 'Atome sind unteilbar', 'Ein Orbital hat Platz für 2 Elektronen']),
        F('Wie heißt der Raum, in dem sich Elektronen mit größter Wahrscheinlichkeit aufhalten?', 'Orbital', ['Orbitale', 'Elektronenwolke'], ['Schale', 'Kern', 'Periode'], 'Orbital = Elektronenwolke, negative Ladungswolke.'),
        k('mod-erkl', EXPLAIN('Vergleiche das Schalenmodell von Bohr mit dem Orbitalmodell.', ['Bohr: Elektronen auf bestimmten Kreisbahnen (Schalen = Energieniveaus)', 'Orbitalmodell: keine festen Bahnen, weil man Ort und Geschwindigkeit nicht gleichzeitig bestimmen kann (Heisenberg)', 'Orbital = Raum mit größter Aufenthaltswahrscheinlichkeit (Elektronenwolke)', 'Gemeinsam: Energieniveaus (Schalen = Stockwerke mit Orbitalen)'], 'Im Schalenmodell von Bohr bewegen sich die Elektronen auf bestimmten Kreisbahnen, den Schalen oder Energieniveaus. Im Orbitalmodell gibt es keine festen Bahnen mehr, weil man nach Heisenberg Ort und Geschwindigkeit eines Elektrons nicht gleichzeitig bestimmen kann. Man gibt nur Räume an, in denen sich die Elektronen mit hoher Wahrscheinlichkeit aufhalten: die Orbitale. Die Schalen von Bohr kann man als Stockwerke (Energieniveaus) ins Orbitalmodell übernehmen, jedes Stockwerk hat mehrere Orbitale.'))],
    ],
  },
  /* ================================================================ */
  {
    id: 'kern', title: 'Atomkern: Elementarteilchen, Isotope und Ionen', short: 'Atomkern & Ionen', color: '#e03131', icon: '🎯', page: 'Atombau',
    story: 'Protonen, Neutronen, Elektronen: Mit nur zwei Zahlen weißt du, wie jedes Atom gebaut ist. Hier lernst du rechnen wie ein Profi.',
    learn: `
<h2>Die Elementarteilchen</h2>
<div class="figure" data-diagram="atom"></div>
<div class="tablewrap"><table>
<tr><th>Teilchen</th><th>Zeichen</th><th>Ladung</th><th>Ort</th></tr>
<tr><td><b>Proton</b></td><td>p⁺</td><td>positiv</td><td>Kern</td></tr>
<tr><td><b>Neutron</b></td><td>n⁰</td><td>neutral (ungeladen)</td><td>Kern</td></tr>
<tr><td><b>Elektron</b></td><td>e⁻</td><td>negativ</td><td>Hülle</td></tr>
</table></div>
<div class="box merk"><span class="t">💡 Merksatz</span><b>P</b>roton = <b>p</b>ositiv · <b>N</b>eutron = <b>n</b>eutral · <b>E</b>lektron = <b>e</b>xtra leicht und negativ.</div>
<h2>Elementsymbole</h2>
<p>Jedes Element hat sein eigenes Buchstabensymbol: die Anfangsbuchstaben des lateinischen oder griechischen Namens (z. B. H, O, Na = Natrium, Cl = Chlor, F = Fluor).</p>
<div class="figure" data-diagram="nuklid"></div>
<ul>
<li><b>Massenzahl A</b> (oben) = Anzahl der Protonen + Anzahl der Neutronen</li>
<li><b>Ordnungszahl Z</b> (unten) = Anzahl der Protonen = Anzahl der Elektronen (im ungeladenen Atom)</li>
</ul>
<div class="box tip"><span class="t">🧮 So rechnest du (Beispiel Fluor, Massenzahl 19, Ordnungszahl 9)</span>Protonen = Ordnungszahl = <b>9</b><br>Elektronen = Protonen = <b>9</b><br>Neutronen = Massenzahl − Ordnungszahl = 19 − 9 = <b>10</b></div>
<h2>Ionen</h2>
<p><span class="k">Ionen</span> sind <b>geladene Teilchen</b>. Sie entstehen, wenn ein Atom Elektronen abgibt oder aufnimmt. Die Protonen im Kern ändern sich dabei nie.</p>
<ul>
<li><b>Kation</b> = <b>positiv</b> geladen: mehr Protonen als Elektronen (Elektronen wurden abgegeben). Beispiel: Na⁺ hat 11 Protonen, aber nur 10 Elektronen.</li>
<li><b>Anion</b> = <b>negativ</b> geladen: mehr Elektronen als Protonen (Elektronen wurden aufgenommen). Beispiel: Cl⁻ hat 17 Protonen und 18 Elektronen.</li>
</ul>
<div class="box merk"><span class="t">💡 Merksatz</span>Ka<b>t</b>ion hat ein <b>+</b> (das t sieht aus wie ein Plus). <b>An</b>ion = <b>a</b>lles <b>n</b>egativ.</div>
<h2>Isotope</h2>
<p><span class="k">Isotope</span> sind Atome eines Elements mit der <b>gleichen Ordnungszahl</b> (gleiche Protonenzahl), aber <b>unterschiedlicher Masse</b>, weil sie unterschiedlich viele <b>Neutronen</b> haben. Für die chemischen Eigenschaften ist die Ordnungszahl maßgeblich, die Masse ist unwichtig.</p>
<div class="tablewrap"><table>
<tr><th>Beispiel Chlor</th><th>Protonen</th><th>Neutronen</th><th>Elektronen</th></tr>
<tr><td><b>Chlor-35</b> (Massenzahl 35, Ordnungszahl 17)</td><td>17</td><td>18</td><td>17</td></tr>
<tr><td><b>Chlor-37</b> (Massenzahl 37, Ordnungszahl 17)</td><td>17</td><td>20</td><td>17</td></tr>
</table></div>
<h2>Atommassen</h2>
<p>Atome sind unvorstellbar leicht. Deshalb gibt man ihre Masse in der <b>atomaren Masseneinheit u</b> (atomic mass unit) an. Die relativen Atommassen beziehen sich auf das Kohlenstoff-Isotop <b>C-12</b>:</p>
<p class="center"><b>1 u = 1/12 der Masse eines C-12-Atoms = 1,6605 · 10⁻²⁷ kg</b></p>
`,
    video: [
      { intro: true, say: 'Jetzt schauen wir ins Atom hinein: Protonen, Neutronen und Elektronen.' },
      { d: 'atom', hl: ['kern'], say: 'In der Mitte ist der winzige Atomkern. Er enthält fast die ganze Masse.' },
      { d: 'atom', hl: ['proton'], say: 'Im Kern sitzen die Protonen. Sie sind positiv geladen.' },
      { d: 'atom', hl: ['neutron'], say: 'Daneben die Neutronen. Sie sind neutral, also ungeladen.' },
      { d: 'atom', hl: ['elektron', 'huelle'], say: 'In der Hülle bewegen sich die Elektronen. Sie sind negativ geladen und sehr leicht.' },
      { d: 'nuklid', hl: ['massenzahl'], say: 'So schreibt man ein Atom: Oben steht die Massenzahl, also Protonen plus Neutronen.' },
      { d: 'nuklid', hl: ['ordnungszahl'], say: 'Unten steht die Ordnungszahl. Sie ist die Zahl der Protonen und, im ungeladenen Atom, auch der Elektronen.' },
      { big: 'Neutronen =\nMassenzahl − Ordnungszahl', say: 'Fluor hat die Massenzahl 19 und die Ordnungszahl 9. Also 9 Protonen, 9 Elektronen und 19 minus 9 gleich 10 Neutronen.' },
      { big: 'Kation +\nAnion −', say: 'Ionen sind geladene Teilchen. Ein Kation ist positiv, es hat Elektronen abgegeben. Ein Anion ist negativ, es hat Elektronen aufgenommen.' },
      { big: 'Chlor-35 und Chlor-37', say: 'Isotope haben gleich viele Protonen, aber verschieden viele Neutronen. Chlor-35 hat 18 Neutronen, Chlor-37 hat 20 Neutronen.' },
    ],
    yt: [
      { title: 'Videos: Protonen Neutronen Elektronen berechnen Massenzahl Ordnungszahl', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Protonen+Neutronen+Elektronen+berechnen+Massenzahl+Ordnungszahl' },
      { title: 'Videos: Isotope einfach erklärt', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Isotope+einfach+erkl%C3%A4rt' },
      { title: 'Videos: Ionen Kation Anion einfach erklärt', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Ionen+Kation+Anion+einfach+erkl%C3%A4rt' },
      { title: 'Isotop', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: 'https://de.wikipedia.org/wiki/Isotop' },
    ],
    qs: [
      [H(P.AT1),
        k('kern-label', LABEL('atom', 'all', 'Beschrifte das Atom.')),
        MULTI('Aus welchen Elementarteilchen sind Atome aufgebaut?', ['Protonen', 'Neutronen', 'Elektronen'], ['Ionen', 'Moleküle', 'Orbitale']),
        MATCH('Welche Ladung hat welches Teilchen?', [['Proton', 'positiv (p⁺)'], ['Neutron', 'neutral (n⁰)'], ['Elektron', 'negativ (e⁻)']]),
        SORT('Wo sitzt das Teilchen?', ['im Kern', 'in der Hülle'], [['Protonen', 0], ['Neutronen', 0], ['Elektronen', 1]]),
        F('Welches Elementarteilchen ist negativ geladen?', 'Elektron', ['Elektronen'], ['Proton', 'Neutron', 'Kation']),
        F('Welches Elementarteilchen ist ungeladen?', 'Neutron', ['Neutronen'], ['Proton', 'Elektron', 'Anion']),
        TF('Elektronen sitzen im Atomkern.', false, 'Elektronen sind in der Hülle. Im Kern sind Protonen und Neutronen.')],
      [H(P.SYM),
        k('kern-nuklid', LABEL('nuklid', 'all', 'Was bedeuten die Zahlen am Elementsymbol?')),
        F('Was ist die Massenzahl A?', 'Protonen + Neutronen', ['Anzahl der Protonen plus Anzahl der Neutronen', 'Protonen und Neutronen', 'Summe aus Protonen und Neutronen'], ['Protonen + Elektronen', 'nur die Protonen', 'nur die Neutronen']),
        MC('Was ist die Ordnungszahl Z?', 'die Anzahl der Protonen (= Anzahl der Elektronen im ungeladenen Atom)', ['die Anzahl der Neutronen', 'Protonen + Neutronen', 'die Anzahl der Schalen']),
        MC('Woher kommen die Elementsymbole?', 'von den Anfangsbuchstaben des lateinischen oder griechischen Namens', ['von den deutschen Namen', 'vom Namen des Entdeckers', 'sie sind zufällig gewählt']),
        F('Fluor (Massenzahl 19, Ordnungszahl 9): Wie viele Neutronen hat es?', '10', ['zehn'], ['9', '19', '28'], '19 − 9 = 10.'),
        F('Fluor (Massenzahl 19, Ordnungszahl 9): Wie viele Elektronen hat es?', '9', ['neun'], ['10', '19', '8'], 'Elektronen = Protonen = Ordnungszahl.'),
        F('Natrium (Massenzahl 23, Ordnungszahl 11): Wie viele Neutronen hat es?', '12', ['zwölf'], ['11', '23', '34'], '23 − 11 = 12.'),
        F('Kohlenstoff (Massenzahl 12, Ordnungszahl 6): Wie viele Protonen hat es?', '6', ['sechs'], ['12', '18', '8']),
        F('Sauerstoff (Massenzahl 16, Ordnungszahl 8): Wie viele Neutronen hat es?', '8', ['acht'], ['16', '24', '6'], '16 − 8 = 8.'),
        F('Kalium (Massenzahl 39, Ordnungszahl 19): Wie viele Neutronen hat es?', '20', ['zwanzig'], ['19', '39', '58'], '39 − 19 = 20.'),
        F('Ein Atom hat 13 Protonen und 14 Neutronen. Wie groß ist seine Massenzahl?', '27', ['siebenundzwanzig'], ['13', '14', '1'], '13 + 14 = 27 (das ist Aluminium).'),
        { t: 'grid', q: 'Ergänze die Teilchen-Tabelle.', key: 'kern-grid' }],
      [H(P.ION),
        F('Wie nennt man geladene Teilchen?', 'Ionen', ['Ion'], ['Isotope', 'Elemente', 'Neutronen']),
        F('Wie heißt ein positiv geladenes Ion?', 'Kation', ['Kationen'], ['Anion', 'Isotop', 'Neutron'], 'Mehr Protonen als Elektronen.'),
        F('Wie heißt ein negativ geladenes Ion?', 'Anion', ['Anionen'], ['Kation', 'Proton', 'Isotop'], 'Mehr Elektronen als Protonen.'),
        k('ion-sort', SORT('Kation oder Anion?', ['Kation (+)', 'Anion (−)'], [['Na⁺', 0], ['Mg²⁺', 0], ['K⁺', 0], ['Cl⁻', 1], ['F⁻', 1], ['O²⁻', 1]])),
        MC('Ein Atom gibt ein Elektron ab. Was entsteht?', 'ein positiv geladenes Ion (Kation)', ['ein negativ geladenes Ion (Anion)', 'ein Isotop', 'ein neues Element'], 'Jetzt gibt es mehr Protonen als Elektronen.'),
        MC('Ein Atom nimmt ein Elektron auf. Was entsteht?', 'ein negativ geladenes Ion (Anion)', ['ein positiv geladenes Ion (Kation)', 'ein Isotop', 'ein Edelgas']),
        F('Wie viele Elektronen hat ein Natrium-Ion Na⁺ (Ordnungszahl 11)?', '10', ['zehn'], ['11', '12', '9'], 'Natrium hat ein Elektron abgegeben: 11 − 1 = 10.'),
        F('Wie viele Elektronen hat ein Chlorid-Ion Cl⁻ (Ordnungszahl 17)?', '18', ['achtzehn'], ['17', '16', '35'], 'Chlor hat ein Elektron aufgenommen: 17 + 1 = 18.'),
        F('Wie viele Elektronen hat ein Magnesium-Ion Mg²⁺ (Ordnungszahl 12)?', '10', ['zehn'], ['12', '14', '2'], '12 − 2 = 10.'),
        TF('Wenn ein Atom zum Ion wird, ändert sich die Zahl der Protonen.', false, 'Nur die Zahl der Elektronen ändert sich. Die Protonen im Kern bleiben gleich.')],
      [H(P.ISO),
        F('Wie nennt man Atome eines Elements mit gleicher Ordnungszahl, aber unterschiedlicher Masse?', 'Isotope', ['Isotop'], ['Ionen', 'Kationen', 'Moleküle']),
        MC('Worin unterscheiden sich Isotope eines Elements?', 'in der Zahl der Neutronen', ['in der Zahl der Protonen', 'in der Zahl der Elektronen', 'im Elementsymbol'], 'Gleiche Protonenzahl, unterschiedliche Neutronenzahl → unterschiedliche Masse.'),
        F('Chlor-35 (Ordnungszahl 17): Wie viele Neutronen?', '18', ['achtzehn'], ['17', '35', '20'], '35 − 17 = 18.'),
        F('Chlor-37 (Ordnungszahl 17): Wie viele Neutronen?', '20', ['zwanzig'], ['17', '18', '37'], '37 − 17 = 20.'),
        MC('Was bestimmt die chemischen Eigenschaften eines Atoms?', 'die Ordnungszahl (Protonenzahl)', ['die Masse', 'die Zahl der Neutronen', 'die Massenzahl'], 'Die Masse ist für die chemischen Eigenschaften von untergeordneter Bedeutung.'),
        TF('Chlor-35 und Chlor-37 haben gleich viele Protonen.', true, '', 'Beide haben die Ordnungszahl 17.'),
        TF('Isotope haben unterschiedlich viele Protonen.', false, 'Isotope haben gleich viele Protonen, aber unterschiedlich viele Neutronen.'),
        k('iso-erkl', EXPLAIN('Erkläre, was Isotope sind, am Beispiel Chlor-35 und Chlor-37.', ['gleiche Ordnungszahl (17 Protonen), also dasselbe Element', 'unterschiedliche Neutronenzahl: 18 bzw. 20', 'dadurch unterschiedliche Masse (35 bzw. 37)', 'chemische Eigenschaften gleich, weil die Ordnungszahl zählt'], 'Isotope sind Atome desselben Elements mit gleicher Ordnungszahl, aber unterschiedlicher Masse, weil sie verschieden viele Neutronen haben. Chlor-35 und Chlor-37 haben beide 17 Protonen und 17 Elektronen. Chlor-35 hat 35 − 17 = 18 Neutronen, Chlor-37 hat 37 − 17 = 20 Neutronen. Chemisch verhalten sie sich gleich, denn dafür ist die Ordnungszahl maßgeblich.'))],
      [H(P.MAS),
        F('In welcher Einheit gibt man die Masse von Atomen an?', 'u', ['atomare Masseneinheit', 'atomic mass unit', 'unit'], ['kg', 'g', 'eV']),
        MC('Worauf bezieht sich die atomare Masseneinheit u?', 'auf 1/12 der Masse eines Kohlenstoff-Atoms C-12', ['auf die Masse eines Wasserstoff-Atoms', 'auf 1 Gramm', 'auf die Masse eines Elektrons']),
        MC('Wie viel ist 1 u?', '1,6605 · 10⁻²⁷ kg', ['1 g', '1,6605 · 10²⁷ kg', '12 kg'], 'Atome sind unvorstellbar leicht.')],
    ],
  },
  /* ================================================================ */
  {
    id: 'huelle', title: 'Elektronenhülle: Schalen, Orbitale, Aufbauprinzip', short: 'Elektronenhülle', color: '#9c36b5', icon: '🏨', page: 'Atombau',
    story: 'Die Elektronen wohnen in einem Hotel: Stockwerke, Zimmer, höchstens zwei Gäste pro Zimmer. Wer die Hausordnung kennt, kann jedes Atom besetzen.',
    learn: `
<h2>Schalen im Schalenmodell</h2>
<div class="figure" data-diagram="bohr"></div>
<p>Die Schalen werden von innen nach außen gefüllt. Auf die <b>1. Schale</b> passen höchstens <b>2</b> Elektronen, auf die <b>2. Schale</b> höchstens <b>8</b>. Natrium (11 Elektronen) hat deshalb <b>2 – 8 – 1</b>.</p>
<p>Die Elektronen auf der äußersten Schale heißen <b>Außenelektronen</b>. Sie bestimmen, wie sich ein Element chemisch verhält.</p>
<h2>Vom Schalenmodell zum Orbitalmodell</h2>
<p>Die Kugelschalen (Energieniveaus) von Bohr werden im Orbitalmodell zu <b>Stockwerken</b>. Jedes Stockwerk hat mehrere Bereiche, die <b>Orbitale</b>. Die Stockwerke werden mit der <b>Hauptquantenzahl n</b> durchnummeriert.</p>
<div class="tablewrap"><table>
<tr><th>Hauptquantenzahl</th><th>Orbitale im Stockwerk</th><th>max. Elektronen</th></tr>
<tr><td>n = 1</td><td>1s</td><td>2</td></tr>
<tr><td>n = 2</td><td>2s, 2p (3 Stück)</td><td>8</td></tr>
<tr><td>n = 3</td><td>3s, 3p (3), 3d (5)</td><td>18</td></tr>
<tr><td>n = 4</td><td>4s, 4p (3), 4d (5), 4f (7)</td><td>32</td></tr>
</table></div>
<h2>Die Orbitale</h2>
<div class="figure" data-diagram="orbitale"></div>
<ul>
<li><b>Orbital</b> = Raum mit der größten Aufenthaltswahrscheinlichkeit für die Elektronen (Elektronenwolke, negative Ladungswolke).</li>
<li>Ein Orbital hat Platz für <b>höchstens 2 Elektronen</b>. Diese müssen eine <b>unterschiedliche Eigenrotation („Spin“)</b> haben. Man zeichnet sie als Pfeile ↑↓.</li>
<li><b>s-Orbital:</b> kugelförmig, 1 pro Stockwerk · <b>p-Orbitale:</b> hantelförmig, 3 Stück · <b>d-Orbitale:</b> 5 Stück · <b>f-Orbitale:</b> 7 Stück</li>
</ul>
<h2>Die Besetzung der Elektronenhülle (Aufbauprinzip)</h2>
<div class="figure" data-diagram="stockwerke"></div>
<ol>
<li><b>Gesetz vom Minimum der Energie:</b> Energieärmere Zustände sind stabiler als energiereichere. Die Elektronen kommen ins <b>niedrigst mögliche</b> Energieniveau. Höhere werden erst befüllt, wenn die darunter liegenden voll sind.</li>
<li><b>Pauli-Prinzip:</b> Jedes Orbital kann <b>höchstens 2 Elektronen</b> aufnehmen. Diese müssen einen <b>entgegengesetzten Spin</b> haben.</li>
<li><b>Hund’sche Regel:</b> Orbitale gleicher Energie (die drei p-, fünf d- und sieben f-Orbitale) werden zuerst mit <b>je einem</b> Elektron besetzt, bevor eine Doppelbesetzung erfolgt.</li>
</ol>
<div class="box tip"><span class="t">🏨 Das Elektronen-Hotel</span><b>Stockwerke</b> = Energieniveaus (n = 1, 2, 3 …) · <b>Zimmer</b> = Orbitale (s, p, d) · <b>Gäste</b> = Elektronen.<br>Hausordnung: Unten zuerst (Minimum der Energie). Höchstens 2 Gäste pro Zimmer, und die schlafen „Kopf an Fuß“ ↑↓ (Pauli). Gleich gute Zimmer bekommt zuerst jeder für sich allein (Hund).</div>
<h3>Reihenfolge der Besetzung</h3>
<p class="center"><b>1s → 2s → 2p → 3s → 3p → 4s → 3d → 4p</b></p>
<p>Achtung: <b>4s</b> liegt energetisch tiefer als <b>3d</b> und wird darum zuerst besetzt (Kalium, Calcium).</p>
<div class="tablewrap"><table>
<tr><th>Element</th><th>Elektronen</th><th>Schreibweise</th><th>Schalen</th></tr>
<tr><td>Wasserstoff H</td><td>1</td><td>1s¹</td><td>1</td></tr>
<tr><td>Helium He</td><td>2</td><td>1s²</td><td>2</td></tr>
<tr><td>Kohlenstoff C</td><td>6</td><td>1s² 2s² 2p²</td><td>2 – 4</td></tr>
<tr><td>Stickstoff N</td><td>7</td><td>1s² 2s² 2p³</td><td>2 – 5</td></tr>
<tr><td>Sauerstoff O</td><td>8</td><td>1s² 2s² 2p⁴</td><td>2 – 6</td></tr>
<tr><td>Neon Ne</td><td>10</td><td>1s² 2s² 2p⁶</td><td>2 – 8</td></tr>
<tr><td>Natrium Na</td><td>11</td><td>1s² 2s² 2p⁶ 3s¹</td><td>2 – 8 – 1</td></tr>
<tr><td>Chlor Cl</td><td>17</td><td>1s² 2s² 2p⁶ 3s² 3p⁵</td><td>2 – 8 – 7</td></tr>
<tr><td>Kalium K</td><td>19</td><td>1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹</td><td>2 – 8 – 8 – 1</td></tr>
</table></div>
<div class="box merk"><span class="t">💡 So liest du 2p⁴</span><b>2</b> = Stockwerk (Hauptquantenzahl) · <b>p</b> = Art der Orbitale · <b>⁴</b> = 4 Elektronen darin.</div>
<div class="box tip"><span class="t">✏️ Kästchen-Schreibweise am Beispiel Stickstoff (2p³)</span>Die drei 2p-Kästchen bekommen je <b>einen</b> Pfeil: [↑] [↑] [↑] (Hund’sche Regel). Erst beim Sauerstoff (2p⁴) wird ein Kästchen doppelt besetzt: [↑↓] [↑] [↑].</div>
`,
    video: [
      { intro: true, say: 'Willkommen im Elektronen-Hotel! Hier lernst du, wo die Elektronen wohnen.' },
      { d: 'bohr', hl: ['kschale'], say: 'Im Schalenmodell passen auf die erste Schale höchstens zwei Elektronen.' },
      { d: 'bohr', hl: ['lschale'], say: 'Auf die zweite Schale passen höchstens acht.' },
      { d: 'bohr', hl: ['aussenelektron'], say: 'Natrium hat 11 Elektronen: zwei, acht und eins. Das eine Elektron außen ist das Außenelektron.' },
      { d: 'orbitale', hl: ['s'], say: 'Im Orbitalmodell sind die Schalen Stockwerke mit Zimmern, den Orbitalen. Das s-Orbital ist kugelförmig.' },
      { d: 'orbitale', hl: ['p'], say: 'Die p-Orbitale sind hantelförmig. Davon gibt es drei pro Stockwerk.' },
      { d: 'orbitale', hl: ['d'], say: 'Von den d-Orbitalen gibt es fünf. In jedes Orbital passen höchstens zwei Elektronen mit entgegengesetztem Spin.' },
      { d: 'stockwerke', hl: ['o1s', 'o2s'], say: 'Regel eins: Die Elektronen ziehen zuerst ganz unten ein, dort ist die Energie am niedrigsten. Erst 1s, dann 2s.' },
      { d: 'stockwerke', hl: ['o2p'], say: 'Regel zwei, das Pauli-Prinzip: Höchstens zwei Elektronen pro Orbital, mit entgegengesetztem Spin. Regel drei, die Hund’sche Regel: Die drei p-Orbitale bekommen zuerst je ein Elektron.' },
      { d: 'stockwerke', hl: ['o4s', 'o3d'], say: 'Achtung Falle: 4s liegt tiefer als 3d und wird darum zuerst besetzt.' },
      { big: '1s 2s 2p 3s 3p 4s 3d', say: 'Die Reihenfolge lautet: 1s, 2s, 2p, 3s, 3p, 4s, 3d.' },
    ],
    yt: [
      { title: 'Videos: Elektronenkonfiguration Pauli Prinzip Hundsche Regel einfach erklärt', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Elektronenkonfiguration+Pauli+Prinzip+Hundsche+Regel+einfach+erkl%C3%A4rt' },
      { title: 'Videos: Orbitale s p d einfach erklärt', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Orbitale+s+p+d+einfach+erkl%C3%A4rt' },
      { title: 'Elektronenkonfiguration', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: 'https://de.wikipedia.org/wiki/Elektronenkonfiguration' },
    ],
    qs: [
      [A(P.BOHR, P.STW),
        k('bohr-label', LABEL('bohr', 'all', 'Beschrifte das Natrium-Atom im Schalenmodell.')),
        F('Wie viele Elektronen passen höchstens auf die 1. Schale?', '2', ['zwei'], ['8', '1', '18'], 'n = 1 hat nur das 1s-Orbital.'),
        F('Wie viele Elektronen passen höchstens auf die 2. Schale?', '8', ['acht'], ['2', '18', '6'], '2s (2) + 2p (6) = 8.'),
        F('Wie viele Elektronen passen höchstens ins 3. Stockwerk (n = 3)?', '18', ['achtzehn'], ['8', '32', '9'], '3s (2) + 3p (6) + 3d (10) = 18.'),
        MC('Wie sind die 11 Elektronen von Natrium auf die Schalen verteilt?', '2 – 8 – 1', ['2 – 9', '8 – 2 – 1', '2 – 2 – 7'], 'Von innen nach außen auffüllen.'),
        MC('Wie sind die 17 Elektronen von Chlor auf die Schalen verteilt?', '2 – 8 – 7', ['2 – 8 – 8', '8 – 8 – 1', '2 – 7 – 8']),
        MC('Wie sind die 19 Elektronen von Kalium auf die Schalen verteilt?', '2 – 8 – 8 – 1', ['2 – 8 – 9', '2 – 8 – 1 – 8', '2 – 17'], 'Das 4s-Orbital wird vor 3d besetzt.'),
        F('Wie heißen die Elektronen auf der äußersten Schale?', 'Außenelektronen', ['Aussenelektronen', 'Valenzelektronen', 'Außenelektron'], ['Kernelektronen', 'Neutronen', 'Ionen'])],
      [H(P.STW, P.ORB),
        F('Mit welcher Zahl werden die Stockwerke (Energieniveaus) durchnummeriert?', 'Hauptquantenzahl', ['Hauptquantenzahl n', 'n'], ['Ordnungszahl', 'Massenzahl', 'Gruppennummer']),
        MC('Wie werden Bohrs Schalen ins Orbitalmodell übernommen?', 'als Stockwerke (Energieniveaus) mit mehreren Bereichen, den Orbitalen', ['gar nicht', 'als Atomkern', 'als Ionen']),
        F('Wie viele Elektronen passen höchstens in ein Orbital?', '2', ['zwei'], ['1', '8', '6'], 'Mit unterschiedlichem Spin.'),
        F('Wie heißt die Eigenrotation der Elektronen?', 'Spin', [], ['Orbit', 'Schale', 'Ion'])],
      [H(P.SPD),
        k('orb-label', LABEL('orbitale', 'all', 'Welche Orbitalform ist das?')),
        MATCH('Welche Form hat das Orbital?', [['s-Orbital', 'Kugel'], ['p-Orbital', 'Hantel'], ['d-Orbital', 'meist Kleeblatt (vier Keulen)']]),
        MATCH('Wie viele Orbitale dieser Art gibt es pro Stockwerk?', [['s', '1'], ['p', '3'], ['d', '5'], ['f', '7']]),
        F('Wie viele p-Orbitale gibt es in einem Stockwerk (ab n = 2)?', '3', ['drei'], ['1', '5', '7']),
        F('Wie viele d-Orbitale gibt es in einem Stockwerk (ab n = 3)?', '5', ['fünf'], ['3', '7', '10'])],
      [H(P.AUF),
        k('auf-match', MATCH('Ordne die Regel ihrem Inhalt zu.', [['Gesetz vom Minimum der Energie', 'Erst die niedrigsten Energieniveaus füllen'], ['Pauli-Prinzip', 'Höchstens 2 Elektronen pro Orbital, entgegengesetzter Spin'], ['Hund’sche Regel', 'Energiegleiche Orbitale zuerst einfach besetzen']])),
        F('Wie heißt die Regel: Jedes Orbital hat höchstens 2 Elektronen mit entgegengesetztem Spin?', 'Pauli-Prinzip', ['Pauli Prinzip', 'Pauliprinzip', 'Pauli'], ['Hund’sche Regel', 'Aufbauprinzip', 'Unschärferelation']),
        F('Wie heißt die Regel: Energiegleiche Orbitale werden zuerst mit je einem Elektron besetzt?', 'Hund’sche Regel', ['Hundsche Regel', 'Hund Regel', 'Hund-Regel', 'Hund'], ['Pauli-Prinzip', 'Minimum der Energie', 'Oktettregel']),
        F('Welches Orbital wird als Erstes besetzt?', '1s', ['1s-Orbital', '1 s'], ['2s', '2p', '3s']),
        k('auf-order', ORDER('Bring die Orbitale in die Reihenfolge ihrer Besetzung.', ['1s', '2s', '2p', '3s', '3p', '4s', '3d'], '4s kommt vor 3d!')),
        k('stw-label', LABEL('stockwerke', ['o1s', 'o2s', 'o2p', 'o3s', 'o3p', 'o4s', 'o3d'], 'Benenne die Orbitale im Energie-Schema.')),
        MC('Was wird zuerst besetzt: 4s oder 3d?', '4s', ['3d', 'beide gleichzeitig'], '4s liegt energetisch tiefer als 3d.'),
        TF('Höhere Energieniveaus werden erst befüllt, wenn die darunter liegenden vollständig besetzt sind.', true),
        TF('Zwei Elektronen in einem Orbital haben den gleichen Spin.', false, 'Sie müssen einen entgegengesetzten Spin haben (Pauli-Prinzip).'),
        MC('Wie ist die Elektronenkonfiguration von Sauerstoff (8 Elektronen)?', '1s² 2s² 2p⁴', ['1s² 2s² 2p⁶', '1s² 2p⁶', '1s² 2s⁶'], '2 + 2 + 4 = 8.'),
        MC('Wie ist die Elektronenkonfiguration von Natrium (11 Elektronen)?', '1s² 2s² 2p⁶ 3s¹', ['1s² 2s² 2p⁷', '1s² 2s² 2p⁶ 3p¹', '1s² 2s² 3s⁷']),
        MC('Wie ist die Elektronenkonfiguration von Kohlenstoff (6 Elektronen)?', '1s² 2s² 2p²', ['1s² 2s⁴', '1s² 2p⁴', '1s⁶']),
        MC('Wie ist die Elektronenkonfiguration von Kalium (19 Elektronen)?', '1s² 2s² 2p⁶ 3s² 3p⁶ 4s¹', ['1s² 2s² 2p⁶ 3s² 3p⁶ 3d¹', '1s² 2s² 2p⁶ 3s² 3p⁷', '1s² 2s² 2p⁶ 3s² 3d⁷']),
        MC('Stickstoff hat 2p³. Wie sind die drei 2p-Kästchen besetzt?', '[↑] [↑] [↑]', ['[↑↓] [↑] [ ]', '[↑↓↑] [ ] [ ]', '[↑↑] [↑] [ ]'], 'Hund’sche Regel: erst jedes Kästchen einfach.'),
        MC('Sauerstoff hat 2p⁴. Wie sind die drei 2p-Kästchen besetzt?', '[↑↓] [↑] [↑]', ['[↑↓] [↑↓] [ ]', '[↑] [↑] [↑] [↑]', '[↑↑] [↑↓] [ ]']),
        k('auf-erkl', EXPLAIN('Erkläre die drei Regeln des Aufbauprinzips.', ['Minimum der Energie: Elektronen besetzen zuerst die niedrigsten Energieniveaus; höhere erst, wenn die unteren voll sind', 'Pauli-Prinzip: höchstens 2 Elektronen pro Orbital, mit entgegengesetztem Spin', 'Hund’sche Regel: energiegleiche Orbitale (3 p, 5 d, 7 f) zuerst einfach, dann doppelt besetzen'], 'Nach dem Gesetz vom Minimum der Energie kommen die Elektronen zuerst ins niedrigst mögliche Energieniveau, höhere Niveaus werden erst befüllt, wenn die darunter voll sind. Nach dem Pauli-Prinzip kann jedes Orbital höchstens zwei Elektronen aufnehmen, und diese müssen einen entgegengesetzten Spin haben. Nach der Hund’schen Regel werden Orbitale gleicher Energie, also die drei p-, fünf d- und sieben f-Orbitale, zuerst mit je einem Elektron besetzt, bevor eines doppelt besetzt wird.'))],
    ],
  },
  /* ================================================================ */
  {
    id: 'pse', title: 'Das Periodensystem der Elemente', short: 'Periodensystem', color: '#e8590c', icon: '🗂️', page: 'PSE',
    story: 'Das Periodensystem ist der Spickzettel der Chemie. Wer es lesen kann, weiß sofort, wie ein Atom gebaut ist.',
    learn: `
<h2>Wie das PSE entstand</h2>
<p>Im 19. Jahrhundert hatten der Russe <b>Dmitri Mendelejew</b> und der Deutsche <b>Lothar Meyer</b> unabhängig voneinander dieselbe Idee: Sie reihten die Elemente nach <b>steigender Atommasse</b> und fassten Elemente mit <b>ähnlichen Eigenschaften</b> in Gruppen zusammen.</p>
<div class="figure" data-diagram="pse"></div>
<h2>Gruppen und Perioden</h2>
<ul>
<li><b>Gruppen</b> = die <b>senkrechten Spalten</b>.</li>
<li><b>Perioden</b> = die <b>waagrechten Zeilen</b> (1 bis 7).</li>
<li>Es gibt <b>8 Hauptgruppen</b> (I bis VIII) und in der Mitte die <b>Nebengruppen</b> (Übergangsmetalle).</li>
</ul>
<div class="box merk"><span class="t">💡 Merksatz</span><b>G</b>ruppen <b>g</b>ehen nach unten (senkrecht), <b>P</b>erioden <b>p</b>ilgern nach rechts (waagrecht).</div>
<h3>Was die Nummern verraten</h3>
<div class="tablewrap"><table>
<tr><th>Nummer</th><th>verrät</th><th>Beispiel Natrium (Na)</th></tr>
<tr><td><b>Ordnungszahl</b></td><td>Protonen = Elektronen</td><td>11</td></tr>
<tr><td><b>Hauptgruppe</b></td><td>Anzahl der <b>Außenelektronen</b></td><td>I. Hauptgruppe → 1 Außenelektron</td></tr>
<tr><td><b>Periode</b></td><td>Anzahl der besetzten <b>Schalen</b></td><td>3. Periode → 3 Schalen</td></tr>
</table></div>
<p>Elemente mit der gleichen Anzahl an Außenelektronen stehen <b>untereinander</b> in einer Gruppe. Sie haben daher <b>ähnliche Eigenschaften</b>, denn die werden von den Außenelektronen bestimmt.</p>
<h3>Die Elementfamilien</h3>
<div class="tablewrap"><table>
<tr><th>Hauptgruppe</th><th>Name</th><th>Elemente</th><th>Außenelektronen</th></tr>
<tr><td>I</td><td><b>Alkalimetalle</b></td><td>Li, Na, K, Rb, Cs, Fr (ohne H!)</td><td>1</td></tr>
<tr><td>II</td><td><b>Erdalkalimetalle</b></td><td>Be, Mg, Ca, Sr, Ba, Ra</td><td>2</td></tr>
<tr><td>VII</td><td><b>Halogene</b></td><td>F, Cl, Br, I, At</td><td>7</td></tr>
<tr><td>VIII</td><td><b>Edelgase</b></td><td>He, Ne, Ar, Kr, Xe, Rn</td><td>8 (Helium: 2)</td></tr>
</table></div>
<div class="box merk"><span class="t">💡 Merksatz für die Halogene</span><b>F</b>ritz <b>Cl</b>aus <b>Br</b>aucht <b>I</b>mmer <b>At</b>em: F, Cl, Br, I, At.</div>
<h3>Die Blöcke</h3>
<p>Je nachdem, welches Orbital zuletzt besetzt wird, teilt man das PSE in Blöcke: <b>s-Block</b> (I. und II. Hauptgruppe und Helium), <b>p-Block</b> (III. bis VIII. Hauptgruppe), <b>d-Block</b> (Nebengruppen, Übergangsmetalle), <b>f-Block</b> (Lanthanoide und Actinoide).</p>
<div class="box fix"><span class="t">⚠️ Bitte prüfen: deine Beschriftung im PSE</span><b>„Erdalkalimetalle“</b> steht auf deinem Blatt bei der unteren Extra-Zeile (das sind die <b>Lanthanoide und Actinoide</b>). Die <b>Erdalkalimetalle</b> sind die <b>II. Hauptgruppe</b>, also die 2. Spalte (Be, Mg, Ca …).<br><b>„Zeilen“</b> steht bei einer Klammer um die Spalten der Halogene und Edelgase. Spalten sind <b>Gruppen</b>, Zeilen sind <b>Perioden</b>.<br>Richtig sind: Alkalimetalle (1. Spalte), Nebengruppen (Mitte), Hauptgruppen = Anzahl Außenelektronen, Halogene, Edelgase.</div>
`,
    video: [
      { intro: true, say: 'Jetzt kommt das Periodensystem. Es sieht kompliziert aus, ist aber ganz logisch.' },
      { big: 'Mendelejew und Lothar Meyer', say: 'Im 19. Jahrhundert ordneten Mendelejew und Lothar Meyer die Elemente nach steigender Atommasse und fassten ähnliche Elemente in Gruppen zusammen.' },
      { d: 'pse', hl: ['alkalimetalle', 'halogene'], say: 'Die senkrechten Spalten heißen Gruppen, die waagrechten Zeilen heißen Perioden.' },
      { d: 'pse', hl: ['alkalimetalle', 'wasserstoff'], say: 'Die erste Hauptgruppe sind die Alkalimetalle. Wasserstoff steht zwar darüber, ist aber kein Alkalimetall.' },
      { d: 'pse', hl: ['erdalkalimetalle'], say: 'Die zweite Hauptgruppe sind die Erdalkalimetalle, zum Beispiel Magnesium und Calcium.' },
      { d: 'pse', hl: ['nebengruppen'], say: 'In der Mitte stehen die Nebengruppen, die Übergangsmetalle, wie Eisen, Kupfer und Gold.' },
      { d: 'pse', hl: ['halogene'], say: 'Die siebte Hauptgruppe sind die Halogene: Fluor, Chlor, Brom, Iod.' },
      { d: 'pse', hl: ['edelgase'], say: 'Die achte Hauptgruppe sind die Edelgase. Ihre Außenschale ist voll, darum reagieren sie kaum.' },
      { big: 'Hauptgruppe = Außenelektronen\nPeriode = Schalen', say: 'Die Nummer der Hauptgruppe verrät die Zahl der Außenelektronen. Die Nummer der Periode verrät die Zahl der Schalen.' },
    ],
    yt: [
      { title: 'Videos: Periodensystem einfach erklärt Hauptgruppen Perioden', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Periodensystem+einfach+erkl%C3%A4rt+Hauptgruppen+Perioden' },
      { title: 'Videos: Alkalimetalle Erdalkalimetalle Halogene Edelgase', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Alkalimetalle+Erdalkalimetalle+Halogene+Edelgase' },
      { title: 'Periodensystem', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: 'https://de.wikipedia.org/wiki/Periodensystem' },
    ],
    qs: [
      [H(P.PSE),
        k('pse-label', LABEL('pse', 'all', 'Beschrifte die Bereiche im Periodensystem.')),
        MULTI('Wer stellte im 19. Jahrhundert das Periodensystem auf?', ['Dmitri Mendelejew', 'Lothar Meyer'], ['John Dalton', 'Niels Bohr', 'Ernest Rutherford'], 'Sie hatten unabhängig voneinander dieselbe Idee.'),
        MC('Wonach reihten Mendelejew und Meyer die Elemente?', 'nach steigender Atommasse', ['nach dem Alphabet', 'nach der Farbe', 'nach dem Jahr ihrer Entdeckung']),
        F('Wie heißen die senkrechten Spalten im PSE?', 'Gruppen', ['Gruppe'], ['Perioden', 'Schalen', 'Blöcke']),
        F('Wie heißen die waagrechten Zeilen im PSE?', 'Perioden', ['Periode'], ['Gruppen', 'Spalten', 'Familien']),
        TF('Die waagrechten Zeilen im PSE heißen Gruppen.', false, 'Die waagrechten Zeilen heißen Perioden. Gruppen sind die senkrechten Spalten.'),
        F('Wie viele Hauptgruppen gibt es?', '8', ['acht'], ['7', '18', '10']),
        F('Wie viele Perioden gibt es?', '7', ['sieben'], ['8', '18', '6']),
        MC('Warum haben Elemente einer Gruppe ähnliche Eigenschaften?', 'Sie haben die gleiche Anzahl an Außenelektronen', ['Sie haben die gleiche Masse', 'Sie haben gleich viele Neutronen', 'Sie wurden im gleichen Jahr entdeckt'], 'Die Eigenschaften werden von den Außenelektronen bestimmt.'),
        MC('Was verrät die Nummer der Hauptgruppe?', 'die Anzahl der Außenelektronen', ['die Anzahl der Schalen', 'die Anzahl der Neutronen', 'die Massenzahl']),
        MC('Was verrät die Nummer der Periode?', 'die Anzahl der besetzten Schalen', ['die Anzahl der Außenelektronen', 'die Anzahl der Protonen', 'die Ladung']),
        F('Chlor steht in der VII. Hauptgruppe. Wie viele Außenelektronen hat es?', '7', ['sieben'], ['17', '1', '8']),
        F('Magnesium steht in der 3. Periode. Wie viele Schalen hat es?', '3', ['drei'], ['2', '12', '4']),
        F('Sauerstoff steht in der VI. Hauptgruppe. Wie viele Außenelektronen hat es?', '6', ['sechs'], ['8', '2', '16'])],
      [H(P.PSE, P.BLK),
        F('Wie heißt die I. Hauptgruppe (ohne Wasserstoff)?', 'Alkalimetalle', ['Alkalimetall'], ['Erdalkalimetalle', 'Halogene', 'Edelgase']),
        F('Wie heißt die II. Hauptgruppe?', 'Erdalkalimetalle', ['Erdalkalimetall'], ['Alkalimetalle', 'Halogene', 'Übergangsmetalle']),
        F('Wie heißt die VII. Hauptgruppe?', 'Halogene', ['Halogen'], ['Edelgase', 'Alkalimetalle', 'Erdalkalimetalle']),
        F('Wie heißt die VIII. Hauptgruppe?', 'Edelgase', ['Edelgas'], ['Halogene', 'Alkalimetalle', 'Erdalkalimetalle']),
        k('pse-sort', SORT('Zu welcher Familie gehört das Element?', ['Alkalimetalle', 'Erdalkalimetalle', 'Halogene', 'Edelgase'], [['Natrium (Na)', 0], ['Kalium (K)', 0], ['Magnesium (Mg)', 1], ['Calcium (Ca)', 1], ['Chlor (Cl)', 2], ['Fluor (F)', 2], ['Neon (Ne)', 3], ['Helium (He)', 3]])),
        MC('Welches Element steht in der I. Hauptgruppe, ist aber KEIN Alkalimetall?', 'Wasserstoff (H)', ['Lithium (Li)', 'Natrium (Na)', 'Kalium (K)'], 'Wasserstoff hat 1 Außenelektron, ist aber ein Nichtmetall.'),
        MC('Wie heißen die Elemente in der Mitte des PSE (Nebengruppen)?', 'Übergangsmetalle', ['Edelgase', 'Halogene', 'Nichtmetalle']),
        MC('Wie heißen die Elemente, die unten extra hingeschrieben werden?', 'Lanthanoide und Actinoide', ['Erdalkalimetalle', 'Halogene', 'Edelgase'], 'Sonst wäre die Tabelle zu breit.'),
        MC('Wie viele Außenelektronen hat Helium?', '2', ['8', '1', '0'], 'Helium steht bei den Edelgasen (VIII), hat aber nur 2 Elektronen: Seine einzige Schale ist damit voll.'),
        TF('Die Erdalkalimetalle stehen in der 2. Spalte des PSE.', true),
        MATCH('Welcher Block gehört zu welchen Elementen?', [['s-Block', 'I. und II. Hauptgruppe'], ['p-Block', 'III. bis VIII. Hauptgruppe'], ['d-Block', 'Nebengruppen'], ['f-Block', 'Lanthanoide und Actinoide']]),
        PICK('pse', 'Wo stehen die Edelgase?', 'ganz rechts, in der letzten Spalte', ['ganz links, in der ersten Spalte', 'in der Mitte', 'in der unteren Extra-Zeile']),
        k('pse-erkl', EXPLAIN('Was kannst du aus der Stellung von Natrium (Ordnungszahl 11, I. Hauptgruppe, 3. Periode) im PSE ablesen?', ['Ordnungszahl 11: 11 Protonen und 11 Elektronen', 'I. Hauptgruppe: 1 Außenelektron, Alkalimetall', '3. Periode: 3 besetzte Schalen (2 – 8 – 1)', 'ähnliche Eigenschaften wie Lithium und Kalium (gleiche Gruppe)'], 'Natrium hat die Ordnungszahl 11, also 11 Protonen und 11 Elektronen. Es steht in der I. Hauptgruppe, hat also 1 Außenelektron und gehört zu den Alkalimetallen. In der 3. Periode heißt: Es hat 3 besetzte Schalen, verteilt als 2 – 8 – 1. Weil Lithium und Kalium in derselben Gruppe stehen, haben sie ähnliche Eigenschaften.'))],
    ],
  },
  /* ================================================================ */
  {
    id: 'tendenzen', title: 'Tendenzen: Atomradius, Ionisierungsenergie, Metalle', short: 'Tendenzen', color: '#c2255c', icon: '📈', page: 'Tendenzen im PSE',
    story: 'Im Periodensystem gibt es Regeln, die von oben nach unten und von links nach rechts gelten. Mit zwei Pfeilen im Kopf löst du jede Aufgabe.',
    learn: `
<h2>Der Atomradius</h2>
<div class="figure" data-diagram="tendenzen"></div>
<ul>
<li><b>In einer Gruppe</b> nimmt der Atomradius <b>von oben nach unten zu</b>, weil von einer Periode zur nächsten jeweils eine <b>Elektronenschale hinzukommt</b>.</li>
<li><b>In einer Periode</b> nimmt der Atomradius <b>von links nach rechts ab</b>, weil die <b>zunehmende Ladung des Kerns</b> (mehr Protonen) die Elektronen stärker anzieht.</li>
</ul>
<div class="box merk"><span class="t">💡 Merksatz</span>Die größten Atome wohnen <b>links unten</b> (z. B. Cäsium, Francium), die kleinsten <b>rechts oben</b> (Helium).</div>
<h2>Ionisierungsenergie</h2>
<p>Die <span class="k">Ionisierungsenergie</span> ist die Energie, die notwendig ist, um ein Elektron vom Atom zu entfernen, gegen die Anziehungskraft des Kerns:</p>
<p class="center"><b>A → A⁺ + e⁻</b></p>
<ul>
<li>In einer <b>Gruppe</b> nimmt sie von oben nach unten <b>ab</b>. Beispiel VIII. Hauptgruppe: Helium hat die höchste, dann Neon, Argon, Krypton.</li>
<li>In einer <b>Periode</b> nimmt sie von links nach rechts (tendenziell) <b>zu</b>. Beispiel 2. Periode: Lithium hat die kleinste, Neon die größte. Es gibt kleine Ausnahmen (Bor ist etwas niedriger als Beryllium, Sauerstoff etwas niedriger als Stickstoff).</li>
<li>Im Diagramm sind die <b>Edelgase die Gipfel</b> (He, Ne, Ar, Kr) und die <b>Alkalimetalle die Täler</b> (Li, Na, K, Rb).</li>
</ul>
<div class="box tip"><span class="t">🔗 Aufgabe 2b: Zusammenhang Atomradius und Ionisierungsenergie</span>Je <b>größer der Atomradius</b>, desto weiter ist das äußere Elektron vom Kern entfernt, desto <b>schwächer</b> wird es angezogen, desto <b>kleiner ist die Ionisierungsenergie</b>. Kleine Atome halten ihre Elektronen fester.</div>
<h2>Elektronenaffinität</h2>
<p>Die <span class="k">Elektronenaffinität</span> ist die Energie, die bei der <b>Aufnahme eines Elektrons</b> durch ein Atom umgesetzt wird. Sie zeigt die Tendenz, Elektronen in die Hülle aufzunehmen. Dabei entstehen <b>negative Ionen</b>:</p>
<p class="center"><b>A + e⁻ → A⁻</b></p>
<h2>Metalle und Nichtmetalle (Aufgabe 3)</h2>
<div class="tablewrap"><table>
<tr><th></th><th>Metalle</th><th>Nichtmetalle</th></tr>
<tr><td>Ionisierungsenergie</td><td><b>gering</b></td><td><b>groß</b></td></tr>
<tr><td>Elektronenaffinität</td><td><b>gering</b></td><td><b>groß</b></td></tr>
<tr><td>Außenelektronen</td><td><b>wenige</b></td><td><b>viele</b></td></tr>
<tr><td>bilden gerne</td><td>positive Ionen (Kationen)</td><td>negative Ionen (Anionen)</td></tr>
<tr><td>im PSE</td><td>links und in der Mitte</td><td>rechts oben</td></tr>
</table></div>
<div class="box tip"><span class="t">🧠 Logisch statt auswendig</span>Ein Metall wie Natrium hat nur <b>wenige</b> Außenelektronen. Es gibt sie leicht ab (<b>geringe</b> Ionisierungsenergie) und will keine neuen dazu (<b>geringe</b> Elektronenaffinität).<br>Ein Nichtmetall wie Chlor hat <b>viele</b> (7) Außenelektronen. Es gibt keins her (<b>große</b> Ionisierungsenergie) und nimmt gern eins auf (<b>große</b> Elektronenaffinität).</div>
<div class="box fix"><span class="t">⚠️ Achtung: Tabelle auf deinem Blatt ist vertauscht</span>Auf deinem Blatt steht bei <b>Metalle</b> „groß, gering, viele“ und bei <b>Nichtmetalle</b> „wenig, groß, gering“. Das ist <b>falsch</b> (der Pfeil darunter zeigt wohl, dass es getauscht werden soll). Richtig ist:<br><b>Metalle:</b> Ionisierungsenergie <b>gering</b>, Elektronenaffinität <b>gering</b>, Außenelektronen <b>wenige</b>.<br><b>Nichtmetalle:</b> Ionisierungsenergie <b>groß</b>, Elektronenaffinität <b>groß</b>, Außenelektronen <b>viele</b>.<br>Die Wörter der Aufgabe (wenige, groß 2×, gering 2×, viele) passen genau dazu.</div>
<div class="box fix"><span class="t">⚠️ Achtung: Pfeile zum Atomradius</span>Deine Pfeile sind richtig: nach unten „zunehmender Radius“, nach rechts „abnehmender Radius“.</div>
`,
    video: [
      { intro: true, say: 'Jetzt kommen die Tendenzen im Periodensystem. Zwei Pfeile, und du kannst alles erklären.' },
      { d: 'tendenzen', hl: ['radiusgruppe'], say: 'In einer Gruppe werden die Atome nach unten größer. Mit jeder Periode kommt eine Elektronenschale dazu.' },
      { d: 'tendenzen', hl: ['radiusperiode'], say: 'In einer Periode werden die Atome nach rechts kleiner. Der Kern hat mehr Protonen und zieht die Elektronen stärker an.' },
      { big: 'A → A⁺ + e⁻', say: 'Die Ionisierungsenergie ist die Energie, die man braucht, um ein Elektron vom Atom zu entfernen.' },
      { d: 'tendenzen', hl: ['ieperiode', 'iegruppe'], say: 'Sie nimmt nach rechts und nach oben zu. Die Edelgase haben die höchsten Werte, die Alkalimetalle die niedrigsten.' },
      { big: 'großer Radius →\nkleine Ionisierungsenergie', say: 'Je größer das Atom, desto weiter ist das äußere Elektron vom Kern weg, desto leichter kann man es entfernen.' },
      { big: 'A + e⁻ → A⁻', say: 'Die Elektronenaffinität ist die Energie bei der Aufnahme eines Elektrons. Dabei entstehen negative Ionen.' },
      { big: 'Metalle: gering · gering · wenige\nNichtmetalle: groß · groß · viele', say: 'Metalle haben eine geringe Ionisierungsenergie, eine geringe Elektronenaffinität und wenige Außenelektronen. Nichtmetalle haben eine große Ionisierungsenergie, eine große Elektronenaffinität und viele Außenelektronen.' },
    ],
    yt: [
      { title: 'Videos: Atomradius Ionisierungsenergie Periodensystem Tendenzen', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Atomradius+Ionisierungsenergie+Periodensystem+Tendenzen' },
      { title: 'Videos: Elektronenaffinität einfach erklärt', ch: 'YouTube-Suche (simpleclub, Studyflix …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Elektronenaffinit%C3%A4t+einfach+erkl%C3%A4rt' },
      { title: 'Ionisierungsenergie', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: 'https://de.wikipedia.org/wiki/Ionisierungsenergie' },
    ],
    qs: [
      [H(P.T1, P.RAD),
        k('ten-1', MC('Aufgabe 1: Wie ändert sich der Atomradius innerhalb einer Gruppe von oben nach unten?', 'Er nimmt zu', ['Er nimmt ab', 'Er bleibt gleich'], 'Mit jeder Periode kommt eine Elektronenschale hinzu.'), 'Tendenzen, Aufgabe 1'),
        MC('Wie ändert sich der Atomradius innerhalb einer Periode von links nach rechts?', 'Er nimmt ab', ['Er nimmt zu', 'Er bleibt gleich'], 'Die zunehmende Kernladung zieht die Elektronen stärker an.'),
        MC('Warum werden die Atome in einer Gruppe nach unten größer?', 'Von Periode zu Periode kommt jeweils eine Elektronenschale hinzu', ['Der Kern wird kleiner', 'Die Elektronen werden schwerer', 'Es gibt weniger Protonen']),
        MC('Warum werden die Atome in einer Periode nach rechts kleiner?', 'Die zunehmende Ladung des Kerns zieht die Elektronen stärker an', ['Es kommen Schalen dazu', 'Es gibt weniger Elektronen', 'Die Neutronen stoßen die Elektronen ab']),
        MC('Welches Atom ist größer: Natrium (Na) oder Chlor (Cl)? Beide stehen in der 3. Periode.', 'Natrium', ['Chlor', 'Beide gleich groß'], 'Nach rechts nimmt der Radius ab, Chlor steht weiter rechts.'),
        MC('Welches Atom ist größer: Lithium (Li, 2. Periode) oder Kalium (K, 4. Periode)?', 'Kalium', ['Lithium', 'Beide gleich groß'], 'Nach unten nimmt der Radius zu.'),
        TF('Der Atomradius nimmt innerhalb einer Periode von links nach rechts zu.', false, 'Er nimmt ab, weil die Kernladung zunimmt.'),
        PICK('tendenzen', 'Wo im PSE stehen die größten Atome?', 'links unten', ['rechts oben', 'links oben', 'rechts unten'])],
      [H(P.IEt, P.T2),
        F('Wie heißt die Energie, die nötig ist, um ein Elektron vom Atom zu entfernen?', 'Ionisierungsenergie', ['Ionisationsenergie', 'Ionisierungsenergien'], ['Elektronenaffinität', 'Bindungsenergie', 'Atommasse']),
        MC('Welche Gleichung beschreibt die Ionisierung?', 'A → A⁺ + e⁻', ['A + e⁻ → A⁻', 'A → A⁻ + e⁻', 'A + A → A₂']),
        k('ten-2a', MC('Aufgabe 2a: Wie ändert sich die Ionisierungsenergie in der VIII. Hauptgruppe von oben nach unten (He, Ne, Ar, Kr)?', 'Sie nimmt ab', ['Sie nimmt zu', 'Sie bleibt gleich'], 'Helium hat die höchste Ionisierungsenergie von allen Elementen.'), 'Tendenzen, Aufgabe 2a'),
        MC('Wie ändert sich die Ionisierungsenergie in der 2. Periode von Lithium bis Neon?', 'Sie nimmt (mit kleinen Ausnahmen) zu', ['Sie nimmt ab', 'Sie bleibt gleich'], 'Lithium hat die kleinste, Neon die größte. Ausnahmen: Bor und Sauerstoff liegen etwas tiefer.'),
        MC('Welche Elemente bilden im Diagramm die „Gipfel“ (höchste Ionisierungsenergie)?', 'die Edelgase (He, Ne, Ar, Kr)', ['die Alkalimetalle (Li, Na, K, Rb)', 'die Halogene', 'die Übergangsmetalle']),
        MC('Welche Elemente bilden im Diagramm die „Täler“ (niedrigste Ionisierungsenergie)?', 'die Alkalimetalle (Li, Na, K, Rb)', ['die Edelgase', 'die Halogene', 'die Erdalkalimetalle']),
        F('Welches Element hat die höchste Ionisierungsenergie?', 'Helium', ['He'], ['Neon', 'Fluor', 'Wasserstoff']),
        k('ten-2b', MC('Aufgabe 2b: Welcher Zusammenhang besteht zwischen Atomradius und Ionisierungsenergie?', 'Je größer der Atomradius, desto kleiner die Ionisierungsenergie', ['Je größer der Atomradius, desto größer die Ionisierungsenergie', 'Es gibt keinen Zusammenhang'], 'Das äußere Elektron ist weiter vom Kern weg und wird schwächer angezogen.'), 'Tendenzen, Aufgabe 2b'),
        TF('Kleine Atome halten ihre Außenelektronen fester als große Atome.', true),
        k('ten-erkl', EXPLAIN('Aufgabe 2b: Erkläre den Zusammenhang zwischen dem Atomradius und der Ionisierungsenergie.', ['großer Atomradius → äußeres Elektron weit vom Kern entfernt', 'Anziehung durch den Kern schwächer', 'deshalb wenig Energie nötig → kleine Ionisierungsenergie', '(umgekehrt: kleine Atome → große Ionisierungsenergie)'], 'Je größer der Atomradius ist, desto weiter ist das äußerste Elektron vom Kern entfernt. Dann wird es vom positiven Kern schwächer angezogen, und man braucht weniger Energie, um es zu entfernen. Große Atome haben also eine kleine Ionisierungsenergie, kleine Atome eine große.'), 'Tendenzen, Aufgabe 2b')],
      [H(P.EAt),
        F('Wie heißt die Energie, die bei der Aufnahme eines Elektrons durch ein Atom umgesetzt wird?', 'Elektronenaffinität', ['Elektronenaffinitaet'], ['Ionisierungsenergie', 'Atomradius', 'Spin']),
        MC('Welche Gleichung beschreibt die Aufnahme eines Elektrons?', 'A + e⁻ → A⁻', ['A → A⁺ + e⁻', 'A⁺ + e⁻ → A²⁺', 'A → A⁻ + e⁻']),
        MC('Welche Ionen entstehen, wenn ein Atom ein Elektron aufnimmt?', 'negative Ionen (Anionen)', ['positive Ionen (Kationen)', 'gar keine Ionen', 'Isotope'])],
      [H(P.T3),
        k('ten-3', { t: 'sort', q: 'Aufgabe 3: Was passt zu Metallen, was zu Nichtmetallen?', buckets: ['Metalle', 'Nichtmetalle'], items: [['Ionisierungsenergie gering', 0], ['Elektronenaffinität gering', 0], ['wenige Außenelektronen', 0], ['Ionisierungsenergie groß', 1], ['Elektronenaffinität groß', 1], ['viele Außenelektronen', 1]], ex: 'Metalle geben Elektronen leicht ab, Nichtmetalle nehmen gern welche auf.' }, 'Tendenzen, Aufgabe 3'),
        CLOZE('Aufgabe 3 als Lückentext', 'Metalle haben eine {geringe} Ionisierungsenergie, eine {geringe} Elektronenaffinität und {wenige} Außenelektronen. Nichtmetalle haben eine {große} Ionisierungsenergie, eine {große} Elektronenaffinität und {viele} Außenelektronen.', [], 'Merke: Metalle gering · gering · wenige. Nichtmetalle groß · groß · viele.'),
        TF('Metalle haben eine große Ionisierungsenergie.', false, 'Metalle haben eine geringe Ionisierungsenergie: Sie geben Elektronen leicht ab.'),
        TF('Nichtmetalle haben viele Außenelektronen.', true),
        TF('Metalle haben viele Außenelektronen.', false, 'Metalle haben wenige Außenelektronen.'),
        MC('Welche Ionen bilden Metalle bevorzugt?', 'positive Ionen (Kationen)', ['negative Ionen (Anionen)', 'gar keine'], 'Sie geben ihre wenigen Außenelektronen leicht ab. Beispiel: Na → Na⁺'),
        MC('Welche Ionen bilden Nichtmetalle (z. B. Chlor) bevorzugt?', 'negative Ionen (Anionen)', ['positive Ionen (Kationen)', 'gar keine'], 'Sie nehmen gern Elektronen auf. Beispiel: Cl → Cl⁻'),
        MC('Wo stehen die Nichtmetalle im PSE?', 'rechts oben', ['links unten', 'in der Mitte', 'nur in der ersten Spalte'])],
    ],
  },
];

/* ---------- Stoff-Stammbaum: a small figure for chapter 1 (drawn here, registered in diagrams via addDiagram) ---------- */

/* ---------- the particle table for the "Tabelle" exercise ---------- */
const N = (n, ...w) => [String(n), ...w];
export const GRID = {
  cols: ['Teilchen', 'Protonen', 'Neutronen', 'Elektronen', 'Massenzahl'],
  fixed: [0],
  rows: [
    [['Fluor-Atom F (Z = 9)'], N(9, 'neun'), N(10, 'zehn'), N(9, 'neun'), N(19)],
    [['Natrium-Atom Na (Z = 11)'], N(11, 'elf'), N(12, 'zwölf'), N(11, 'elf'), N(23)],
    [['Natrium-Ion Na⁺ (Z = 11)'], N(11, 'elf'), N(12, 'zwölf'), N(10, 'zehn'), N(23)],
    [['Chlor-35-Atom (Z = 17)'], N(17), N(18), N(17), N(35)],
    [['Chlor-37-Atom (Z = 17)'], N(17), N(20, 'zwanzig'), N(17), N(37)],
    [['Chlorid-Ion Cl⁻ (Chlor-35, Z = 17)'], N(17), N(18), N(18), N(35)],
    [['Kohlenstoff-Atom C (Z = 6)'], N(6, 'sechs'), N(6, 'sechs'), N(6, 'sechs'), N(12, 'zwölf')],
    [['Sauerstoff-Atom O (Z = 8)'], N(8, 'acht'), N(8, 'acht'), N(8, 'acht'), N(16)],
    [['Magnesium-Ion Mg²⁺ (Z = 12)'], N(12, 'zwölf'), N(12, 'zwölf'), N(10, 'zehn'), N(24)],
  ],
  extra: ['21', '7', '1'],
  note: 'Protonen = Ordnungszahl · Neutronen = Massenzahl − Protonen · Elektronen = Protonen (beim Kation weniger, beim Anion mehr).',
};

/* ---------- learning plan (Sun 6.12. – Thu 10.12.) ---------- */
export const PLAN = [
  { date: '2026-12-06', day: 'So', label: 'Start · Stoffe und Aggregatzustände', tasks: [
    { id: 'p0a', text: 'App am Handy zum Home-Bildschirm hinzufügen und Namen eintragen', link: '#/einstellungen' },
    { id: 'p0b', text: 'Kalter Vortest (10 Min.): eine Schnell-Runde ohne vorher zu lernen. Die Fehler zeigen dir die Lücken.', link: '#/mix' },
    { id: 'p0c', text: 'Stoffe: Film, Lernkarte, Stufe 1', link: '#/k/stoffe' },
    { id: 'p0d', text: 'Aggregatzustände: Film, Lernkarte, Schneemann-Bild beschriften', link: '#/k/zustaende' },
    { id: 'p0e', text: 'Teilchenmodell: Film, Lernkarte, Stufe 1', link: '#/k/teilchen' },
  ] },
  { date: '2026-12-07', day: 'Mo', label: 'Atombau', tasks: [
    { id: 'p1a', text: 'Aufwärmen: Schnell-Runde (wiederholt die Fehler von gestern)', link: '#/mix' },
    { id: 'p1b', text: 'Atommodelle: Film, Lernkarte, Stufe 1 (Reihenfolge: Der Tiger Rennt Bis Ostern)', link: '#/k/modelle' },
    { id: 'p1c', text: 'Atomkern & Ionen: Film, Lernkarte, Teilchen-Tabelle rechnen', link: '#/k/kern' },
    { id: 'p1d', text: 'Elektronenhülle: Film, Lernkarte, Stufe 1', link: '#/k/huelle' },
    { id: 'p1e', text: 'Aggregatzustände und Stoffe in Stufe 2 (eintippen)', link: '#/k/zustaende' },
  ] },
  { date: '2026-12-08', day: 'Di', label: 'Periodensystem und Tendenzen', tasks: [
    { id: 'p2a', text: 'Aufwärmen: Schnell-Runde', link: '#/mix' },
    { id: 'p2b', text: 'Periodensystem: Film, Lernkarte, PSE beschriften', link: '#/k/pse' },
    { id: 'p2c', text: 'Tendenzen: Film, Lernkarte, Metalle/Nichtmetalle-Tabelle', link: '#/k/tendenzen' },
    { id: 'p2d', text: 'Atombau-Kapitel in Stufe 2 (eintippen)', link: '#/k/kern' },
    { id: 'p2e', text: 'Drei Dinge laut jemandem erklären: Isotope, Aufbauprinzip, warum Atome nach unten größer werden', link: '' },
  ] },
  { date: '2026-12-09', day: 'Mi', label: 'Generalprobe', tasks: [
    { id: 'p3a', text: 'Probearbeit 1 (20 Min., wie echt)', link: '#/probe' },
    { id: 'p3b', text: 'Fehler anschauen und schwache Kapitel in Stufe 2 üben', link: '#/' },
    { id: 'p3c', text: 'Mappe Seite für Seite: alle Originalaufgaben einmal', link: '#/stoff' },
    { id: 'p3d', text: 'Probearbeit 2, Ziel: über 90 %', link: '#/probe' },
    { id: 'p3e', text: 'Früh schlafen gehen. Im Schlaf speichert das Gehirn alles ab!', link: '' },
  ] },
  { date: '2026-12-10', day: 'Do', label: 'Chemie-Test! 🍀', tasks: [
    { id: 'p4a', text: 'Frühstücken, 10 Fragen zum Aufwärmen, nichts Neues mehr', link: '#/mix' },
    { id: 'p4b', text: 'Im Test: zuerst alles Sichere beantworten. Genau lesen: nennen ≠ erklären', link: '' },
  ] },
];

/* ---------- the folder page by page: topics and the tasks printed on each page ---------- */
const K = (key) => ({ key });
export const WORKSHEETS = [
  { page: 'Stoffe', title: 'Materie – Stoffe – Verbindungen – Elemente', ch: 'stoffe',
    topics: ['Materie besteht aus Stoffen', 'Stoffgemische: heterogen und homogen', 'Lösungen und wie man sie trennt (Eindampfen)', 'Reinstoffe: Verbindungen (zerlegbar) und Elemente (nicht zerlegbar)', 'Bausteine der Elemente sind Atome'],
    tasks: [K('mat-sort'), K('mat-trenn'), K('mat-erkl')] },
  { page: 'Schneemann', title: 'Arbeitsblatt Aggregatzustände', ch: 'zustaende',
    topics: ['Aufgabe 1: s, l, g in die Kreise', 'Aufgabe 2: Schmelzen, Erstarren, Verdampfen, Kondensieren, Sublimieren, Resublimieren', 'Aufgabe 3: Teilchenmodell zu jedem Zustand', 'Aufgabe 4: Aussagen über Abstand, Ordnung, Anziehung, Geschwindigkeit mit Pfeil'],
    tasks: [K('ab-1'), K('ab-2'), K('ab-match'), K('ab-3'), K('ab-4')] },
  { page: 'Text', title: 'Der wundersame Wechsel der Zustände', ch: 'teilchen',
    topics: ['Temperatur = Maß für die Teilchenbewegung', 'Anziehungskräfte: Kochsalz, Eisen, Kerzenwachs', 'Schmelzen und Sieden im Teilchenmodell', 'Druck: Dampfdrucktopf 130 °C, Mount Everest 70 °C', 'Schnee verflüchtigt sich (Sublimieren), Reif (Resublimieren)'],
    tasks: [K('txt-erkl')] },
  { page: 'Atombau 1', title: 'Elementarteilchen · Dalton · Thomson · Rutherford · Elementsymbole', ch: 'modelle',
    topics: ['Leukipp und Demokrit: atomos = unteilbar', 'Elementarteilchen: Protonen, Elektronen, Neutronen', 'Dalton: Kugelmodell, Massenerhaltung, konstante Proportionen', 'Thomson: Rosinenkuchenmodell', 'Rutherford: Kern-Hülle-Modell', 'Elementsymbole: Massenzahl A und Ordnungszahl Z'],
    tasks: [K('mod-label'), K('mod-order'), K('mod-match'), K('kern-label'), K('kern-nuklid')] },
  { page: 'Atombau 2', title: 'Ionen · Isotope · Atommassen · Atomhülle', ch: 'kern',
    topics: ['Ionen: Kation (+), Anion (−)', 'Isotope: gleiche Ordnungszahl, unterschiedliche Neutronenzahl (Chlor-35, Chlor-37)', 'Atommassen: 1 u = 1/12 von C-12', 'Atomhülle: Rutherford ohne Aussage über die Elektronen; Bohr und Orbitalmodell', 'Elektromagnetische Strahlung (Seite daneben)'],
    tasks: [K('ion-sort'), K('kern-grid'), K('iso-erkl')] },
  { page: 'Atombau 3', title: 'Bohr’sches Atommodell · Orbitalmodell · Stockwerke', ch: 'huelle',
    topics: ['Bohr: Elektronen auf bestimmten Kreisbahnen = Energieniveaus/Schalen', 'Innere Schalen weniger Energie, von innen nach außen gefüllt, Grundzustand stabil', 'Energie wird als Licht abgegeben → Linienspektrum', 'Heisenberg: Unschärferelation', 'Orbital = Raum größter Aufenthaltswahrscheinlichkeit, max. 2 Elektronen mit verschiedenem Spin', 'Hauptquantenzahl und Stockwerke (Hotel-Bild)'],
    tasks: [K('bohr-label'), K('mod-erkl'), K('stw-label')] },
  { page: 'Atombau 4', title: 's-, p-, d-Orbitale · Aufbauprinzip', ch: 'huelle',
    topics: ['s-Orbital (Kugel), p-Orbitale (Hantel, 3), d-Orbitale (5)', 'Gesetz vom Minimum der Energie', 'Pauli-Prinzip', 'Hund’sche Regel'],
    tasks: [K('orb-label'), K('auf-match'), K('auf-order'), K('auf-erkl')] },
  { page: 'PSE', title: 'Das Periodensystem der Elemente', ch: 'pse',
    topics: ['Mendelejew und Lothar Meyer: nach steigender Atommasse', 'Gruppen (Spalten) und Perioden (Zeilen)', 'Hauptgruppen = Anzahl Außenelektronen, Nebengruppen', 'Alkalimetalle, Erdalkalimetalle, Halogene, Edelgase', 'Die Blöcke im PSE (s, p, d, f)'],
    tasks: [K('pse-label'), K('pse-sort'), K('pse-erkl')] },
  { page: 'Tendenzen', title: 'Tendenzen im Periodensystem (Aufgaben 1–3)', ch: 'tendenzen',
    topics: ['Aufgabe 1: Atomradius in Gruppe und Periode', 'Aufgabe 2: Diagramm der Ionisierungsenergien, Zusammenhang mit dem Atomradius', 'Elektronenaffinität', 'Aufgabe 3: Tabelle Metalle / Nichtmetalle'],
    tasks: [K('ten-1'), K('ten-2a'), K('ten-2b'), K('ten-erkl'), K('ten-3')] },
];

/* ---------- Steckbrief-Karten ---------- */
export const CARDS = {
  stoffe: [
    { t: 'Materie', ic: '🌍', d: 'stoffbaum', hl: [], rows: [['Was?', 'alles, was Masse hat und Raum einnimmt'], ['besteht aus', 'Stoffen'], ['Einteilung', 'Stoffgemische und Reinstoffe']] },
    { t: 'Heterogenes Gemisch', ic: '🥣', d: 'stoffbaum', hl: ['heterogen'], rows: [['Bedeutung', 'uneinheitlich'], ['Erkennen', 'Bestandteile sichtbar (Auge, Lupe, Mikroskop)'], ['Beispiele', 'Sand in Wasser, Müsli, Granit']], tip: 'HErausfinden geht' },
    { t: 'Homogenes Gemisch', ic: '🧂', d: 'stoffbaum', hl: ['homogen'], rows: [['Bedeutung', 'einheitlich'], ['Erkennen', 'Bestandteile nicht sichtbar'], ['Beispiele', 'Salzwasser (Lösung), Zuckerwasser, Luft'], ['Lösung trennen', 'Eindampfen, nicht Filtrieren']], tip: 'HOffnungslos, nichts zu sehen' },
    { t: 'Verbindung', ic: '💧', d: 'stoffbaum', hl: ['verbindung'], rows: [['Art', 'Reinstoff'], ['Zerlegbar?', 'ja, chemisch'], ['Aufbau', 'Atome von 2 oder mehr Elementen, festes Verhältnis'], ['Beispiele', 'Wasser, Kochsalz, Kohlenstoffdioxid']], tip: 'Wasser → Wasserstoff + Sauerstoff' },
    { t: 'Element', ic: '🥇', d: 'stoffbaum', hl: ['element'], rows: [['Art', 'Reinstoff'], ['Zerlegbar?', 'nein, chemisch nicht weiter'], ['Aufbau', 'nur eine Atomsorte'], ['Beispiele', 'Sauerstoff, Eisen, Gold, Wasserstoff']] },
  ],
  zustaende: [
    { t: 'Schmelzen', ic: '⛄', d: 'zustaende', hl: ['schmelzen'], rows: [['von → nach', 'fest → flüssig'], ['Energie', 'wird zugeführt'], ['Beispiel', 'Schneemann in der Sonne']] },
    { t: 'Erstarren', ic: '🧊', d: 'zustaende', hl: ['erstarren'], rows: [['von → nach', 'flüssig → fest'], ['Energie', 'wird abgegeben'], ['Beispiel', 'Pfütze gefriert']] },
    { t: 'Verdampfen', ic: '♨️', d: 'zustaende', hl: ['verdampfen'], rows: [['von → nach', 'flüssig → gasförmig'], ['Energie', 'wird zugeführt'], ['Beispiel', 'Wasser kocht']] },
    { t: 'Kondensieren', ic: '🪟', d: 'zustaende', hl: ['kondensieren'], rows: [['von → nach', 'gasförmig → flüssig'], ['Energie', 'wird abgegeben'], ['Beispiel', 'beschlagenes Fenster']] },
    { t: 'Sublimieren', ic: '🌨️', d: 'zustaende', hl: ['sublimieren'], rows: [['von → nach', 'fest → gasförmig (direkt)'], ['Energie', 'wird zugeführt'], ['Beispiel', 'Schnee verschwindet bei Kälte und trockener Luft']] },
    { t: 'Resublimieren', ic: '❄️', d: 'zustaende', hl: ['resublimieren'], rows: [['von → nach', 'gasförmig → fest (direkt)'], ['Energie', 'wird abgegeben'], ['Beispiel', 'Reif in kalten Nächten']], tip: 'Re = zurück' },
    { t: 'Aufgabe 4: Pfeile', ic: '➡️', rows: [['Abstand wird größer', 's → l → g'], ['Ordnung nimmt zu', 'g → l → s'], ['Anziehungskraft nimmt zu', 'g → l → s'], ['Geschwindigkeit nimmt zu', 's → l → g']] },
  ],
  teilchen: [
    { t: 'Fest (s)', ic: '🧱', d: 'teilchen', hl: ['fest'], rows: [['Anordnung', 'dicht, geordnet (Gitter, Kristall)'], ['Bewegung', 'zittern am Platz'], ['Anziehung', 'stark']] },
    { t: 'Flüssig (l)', ic: '💧', d: 'teilchen', hl: ['fluessig'], rows: [['Anordnung', 'dicht, ungeordnet'], ['Bewegung', 'verschieben sich gegeneinander'], ['Anziehung', 'noch vorhanden']] },
    { t: 'Gasförmig (g)', ic: '💨', d: 'teilchen', hl: ['gas'], rows: [['Anordnung', 'weit auseinander'], ['Bewegung', 'schnell und frei'], ['Anziehung', 'spielt (fast) keine Rolle']] },
    { t: 'Schmelzpunkte', ic: '🌡️', rows: [['Kerzenwachs', 'ca. 60 °C (schwache Kräfte)'], ['Kochsalz', 'ca. 800 °C (Na⁺ und Cl⁻ ziehen sich an)'], ['Eisen', 'über 1500 °C']], tip: 'stärkere Anziehung → höherer Schmelzpunkt' },
    { t: 'Druck und Siedepunkt', ic: '🏔️', rows: [['Dampfdrucktopf', 'Wasser kocht bei ca. 130 °C'], ['Mount Everest', 'Wasser kocht bei ca. 70 °C'], ['Regel', 'mehr Druck → höherer Siedepunkt']] },
  ],
  modelle: [
    { t: 'Demokrit & Leukipp', ic: '🏛️', rows: [['Zeit', 'Antike (altgriechisch)'], ['Idee', 'Atom = kleinstes Teilchen'], ['atomos', 'unteilbar']] },
    { t: 'Dalton', ic: '⚪', d: 'modelle', hl: ['dalton'], rows: [['Lebte', '1766–1844'], ['Modell', 'Kugelmodell'], ['Kernaussagen', 'Atome eines Elements gleich; Massenerhaltung; konstante Proportionen']] },
    { t: 'Thomson', ic: '🍰', d: 'modelle', hl: ['thomson'], rows: [['Lebte', '1856–1940'], ['Modell', 'Rosinenkuchenmodell'], ['Idee', 'positive Masse mit Elektronen wie Rosinen']] },
    { t: 'Rutherford', ic: '🎯', d: 'modelle', hl: ['rutherford'], rows: [['Lebte', '1871–1937'], ['Modell', 'Kern-Hülle-Modell'], ['Idee', 'winziger positiver Kern, Hülle mit Elektronen, Atom fast leer'], ['Offen', 'Verteilung der Elektronen']] },
    { t: 'Bohr', ic: '🪐', d: 'modelle', hl: ['bohr'], rows: [['Lebte', '1885–1962'], ['Modell', 'Schalenmodell'], ['Idee', 'Elektronen auf bestimmten Kreisbahnen (Schalen = Energieniveaus)'], ['Licht', 'Elektron fällt zurück → Licht → Linienspektrum']] },
    { t: 'Orbitalmodell', ic: '☁️', d: 'orbitale', hl: [], rows: [['Grundlage', 'Heisenbergs Unschärferelation'], ['Idee', 'keine Bahnen, nur Aufenthaltsräume'], ['Orbital', 'Raum größter Aufenthaltswahrscheinlichkeit']] },
  ],
  kern: [
    { t: 'Proton', ic: '➕', d: 'atom', hl: ['proton'], rows: [['Zeichen', 'p⁺'], ['Ladung', 'positiv'], ['Ort', 'Kern'], ['Anzahl', '= Ordnungszahl']] },
    { t: 'Neutron', ic: '⚪', d: 'atom', hl: ['neutron'], rows: [['Zeichen', 'n⁰'], ['Ladung', 'neutral'], ['Ort', 'Kern'], ['Anzahl', '= Massenzahl − Ordnungszahl']] },
    { t: 'Elektron', ic: '➖', d: 'atom', hl: ['elektron'], rows: [['Zeichen', 'e⁻'], ['Ladung', 'negativ'], ['Ort', 'Hülle'], ['Anzahl', '= Protonen (ungeladenes Atom)']] },
    { t: 'Massenzahl & Ordnungszahl', ic: '🔢', d: 'nuklid', hl: [], rows: [['Massenzahl A (oben)', 'Protonen + Neutronen'], ['Ordnungszahl Z (unten)', 'Protonen = Elektronen'], ['Beispiel Fluor', '9 p, 9 e, 10 n']] },
    { t: 'Ionen', ic: '⚡', rows: [['Was?', 'geladene Teilchen'], ['Kation', 'positiv: Elektronen abgegeben (Na⁺)'], ['Anion', 'negativ: Elektronen aufgenommen (Cl⁻)'], ['Protonen', 'ändern sich nie']], tip: 'Kation hat ein t wie +' },
    { t: 'Isotope', ic: '👯', rows: [['Gleich', 'Ordnungszahl (Protonen)'], ['Verschieden', 'Neutronen → Masse'], ['Beispiel', 'Chlor-35 (18 n), Chlor-37 (20 n)'], ['Chemie', 'gleich, die Ordnungszahl zählt']] },
    { t: 'Atommasse', ic: '⚖️', rows: [['Einheit', 'u (atomic mass unit)'], ['Bezug', 'Kohlenstoff-Isotop C-12'], ['1 u', '1/12 von C-12 = 1,6605 · 10⁻²⁷ kg']] },
  ],
  huelle: [
    { t: 'Schalen (Bohr)', ic: '🪐', d: 'bohr', hl: ['kschale', 'lschale', 'mschale'], rows: [['1. Schale', 'max. 2 Elektronen'], ['2. Schale', 'max. 8 Elektronen'], ['3. Schale', 'max. 18 Elektronen'], ['Füllen', 'von innen nach außen']] },
    { t: 'Orbital', ic: '☁️', d: 'orbitale', hl: [], rows: [['Was?', 'Raum größter Aufenthaltswahrscheinlichkeit'], ['Auch', 'Elektronenwolke, negative Ladungswolke'], ['Platz', 'max. 2 Elektronen, verschiedener Spin']] },
    { t: 's, p, d, f', ic: '🔵', d: 'orbitale', hl: ['s', 'p', 'd'], rows: [['s', '1 Orbital, Kugel, 2 e⁻'], ['p', '3 Orbitale, Hantel, 6 e⁻'], ['d', '5 Orbitale, 10 e⁻'], ['f', '7 Orbitale, 14 e⁻']] },
    { t: 'Aufbauprinzip', ic: '🏨', d: 'stockwerke', hl: [], rows: [['1. Minimum der Energie', 'unten zuerst'], ['2. Pauli-Prinzip', 'max. 2 e⁻ pro Orbital, entgegengesetzter Spin'], ['3. Hund’sche Regel', 'energiegleiche Orbitale erst einfach besetzen']] },
    { t: 'Reihenfolge', ic: '🪜', d: 'stockwerke', hl: ['o4s', 'o3d'], rows: [['Reihenfolge', '1s 2s 2p 3s 3p 4s 3d 4p'], ['Falle', '4s vor 3d'], ['Beispiel Na', '1s² 2s² 2p⁶ 3s¹']] },
  ],
  pse: [
    { t: 'PSE allgemein', ic: '🗂️', d: 'pse', hl: [], rows: [['Erfinder', 'Mendelejew und Lothar Meyer (19. Jh.)'], ['Ordnung damals', 'nach steigender Atommasse'], ['Gruppen', 'senkrechte Spalten'], ['Perioden', 'waagrechte Zeilen (1–7)']] },
    { t: 'Was die Nummern verraten', ic: '🔍', rows: [['Ordnungszahl', 'Protonen = Elektronen'], ['Hauptgruppe', 'Anzahl Außenelektronen'], ['Periode', 'Anzahl der Schalen']] },
    { t: 'Alkalimetalle', ic: '🔥', d: 'pse', hl: ['alkalimetalle'], rows: [['Gruppe', 'I. Hauptgruppe (ohne H)'], ['Elemente', 'Li, Na, K, Rb, Cs, Fr'], ['Außenelektronen', '1']] },
    { t: 'Erdalkalimetalle', ic: '🦴', d: 'pse', hl: ['erdalkalimetalle'], rows: [['Gruppe', 'II. Hauptgruppe'], ['Elemente', 'Be, Mg, Ca, Sr, Ba, Ra'], ['Außenelektronen', '2']] },
    { t: 'Halogene', ic: '🧪', d: 'pse', hl: ['halogene'], rows: [['Gruppe', 'VII. Hauptgruppe'], ['Elemente', 'F, Cl, Br, I, At'], ['Außenelektronen', '7']] },
    { t: 'Edelgase', ic: '🎈', d: 'pse', hl: ['edelgase'], rows: [['Gruppe', 'VIII. Hauptgruppe'], ['Elemente', 'He, Ne, Ar, Kr, Xe, Rn'], ['Außenelektronen', '8 (Helium 2)'], ['Besonders', 'volle Außenschale, reagieren kaum']] },
    { t: 'Nebengruppen', ic: '🔩', d: 'pse', hl: ['nebengruppen'], rows: [['Lage', 'Mitte des PSE, ab Periode 4'], ['Auch', 'Übergangsmetalle'], ['Beispiele', 'Eisen, Kupfer, Gold']] },
    { t: 'Blöcke', ic: '🧩', d: 'pse', hl: [], rows: [['s-Block', 'I. und II. Hauptgruppe'], ['p-Block', 'III. bis VIII. Hauptgruppe'], ['d-Block', 'Nebengruppen'], ['f-Block', 'Lanthanoide, Actinoide']] },
  ],
  tendenzen: [
    { t: 'Atomradius', ic: '⭕', d: 'tendenzen', hl: ['radiusgruppe', 'radiusperiode'], rows: [['Gruppe ↓', 'nimmt zu (neue Schale)'], ['Periode →', 'nimmt ab (mehr Kernladung)'], ['Größte Atome', 'links unten']] },
    { t: 'Ionisierungsenergie', ic: '⚡', d: 'tendenzen', hl: ['ieperiode', 'iegruppe'], rows: [['Was?', 'Energie, um ein Elektron zu entfernen'], ['Gleichung', 'A → A⁺ + e⁻'], ['Gruppe ↓', 'nimmt ab'], ['Periode →', 'nimmt zu (Ausnahmen)'], ['Höchste', 'Helium']] },
    { t: 'Radius ↔ Ionisierungsenergie', ic: '🔗', rows: [['großer Radius', 'kleine Ionisierungsenergie'], ['kleiner Radius', 'große Ionisierungsenergie'], ['Grund', 'Elektron weit weg → schwächer angezogen']] },
    { t: 'Elektronenaffinität', ic: '🧲', rows: [['Was?', 'Energie bei der Aufnahme eines Elektrons'], ['Gleichung', 'A + e⁻ → A⁻'], ['Es entstehen', 'negative Ionen']] },
    { t: 'Metalle', ic: '🔧', rows: [['Ionisierungsenergie', 'gering'], ['Elektronenaffinität', 'gering'], ['Außenelektronen', 'wenige'], ['bilden', 'Kationen']], tip: 'gering · gering · wenige' },
    { t: 'Nichtmetalle', ic: '🌬️', rows: [['Ionisierungsenergie', 'groß'], ['Elektronenaffinität', 'groß'], ['Außenelektronen', 'viele'], ['bilden', 'Anionen']], tip: 'groß · groß · viele' },
  ],
};

/* ---------- sources for cards and Lernkarte sections ---------- */
const CARD_SRC_BY_CH = {
  stoffe: H(P.MAT), zustaende: H(P.AB, P.TXT), teilchen: H(P.TXT, P.AB3), modelle: H(P.AT1, P.DAL, P.THR, P.BOHR, P.ORB),
  kern: H(P.AT1, P.SYM, P.ION, P.ISO, P.MAS), huelle: H(P.BOHR, P.ORB, P.STW, P.SPD, P.AUF), pse: H(P.PSE, P.BLK), tendenzen: H(P.RAD, P.IEt, P.EAt, P.T1, P.T2, P.T3),
};
const CARD_SRC_EXTRA = {
  'huelle:Schalen (Bohr)': note(A(P.BOHR, P.STW), 'Die Höchstzahlen 2, 8, 18 folgen aus den Orbitalen pro Stockwerk.'),
  'pse:Blöcke': H(P.BLK),
  'tendenzen:Metalle': H(P.T3), 'tendenzen:Nichtmetalle': H(P.T3),
};
for (const [ch, list] of Object.entries(CARDS)) list.forEach((c) => { c.src = CARD_SRC_EXTRA[ch + ':' + c.t] || CARD_SRC_BY_CH[ch]; });

export const LEARN_SRC = {
  stoffe: { 'Materie und Stoffe': note(H(P.MAT), 'Die Definition „Masse und Raum“ ist von der App ergänzt.'), 'Der Stoff-Stammbaum': H(P.MAT), 'Lösungen trennen': H(P.MAT), 'Reinstoffe: Verbindung oder Element?': H(P.MAT, P.DAL), 'Gemisch oder Verbindung?': A(P.MAT, P.DAL) },
  zustaende: { 'Die drei Aggregatzustände': H(P.AB1, P.TXT), 'Die sechs Zustandsänderungen': H(P.AB2, P.TXT), 'Was ändert sich bei den Teilchen?': H(P.AB4) },
  teilchen: { 'Das Teilchenmodell': H(P.AB3, P.TXT), 'Was beim Erwärmen passiert': H(P.TXT), 'Starke und schwache Anziehungskräfte': H(P.TXT), 'Auch der Druck zählt': H(P.TXT) },
  modelle: { 'Die Idee vom Atom': H(P.AT1), 'Die Atommodelle der Reihe nach': H(P.DAL, P.THR, P.BOHR, P.ORB), 'Daltons Atomtheorie': H(P.DAL), 'Bohrs Schalenmodell': H(P.BOHR), 'Atome senden Licht aus': H(P.BOHR, P.EMS), 'Das Orbitalmodell': H(P.ORB) },
  kern: { 'Die Elementarteilchen': H(P.AT1), 'Elementsymbole': H(P.SYM), 'Ionen': H(P.ION), 'Isotope': H(P.ISO), 'Atommassen': H(P.MAS) },
  huelle: { 'Schalen im Schalenmodell': note(A(P.BOHR, P.STW), 'Beispiel Natrium und die Höchstzahlen pro Schale sind von der App ergänzt.'), 'Vom Schalenmodell zum Orbitalmodell': H(P.ORB, P.STW), 'Die Orbitale': H(P.ORB, P.SPD), 'Die Besetzung der Elektronenhülle (Aufbauprinzip)': H(P.AUF), 'Reihenfolge der Besetzung': note(A(P.AUF, P.STW), 'Die Beispiel-Tabelle ist von der App.') },
  pse: { 'Wie das PSE entstand': H(P.PSE), 'Gruppen und Perioden': H(P.PSE), 'Was die Nummern verraten': H(P.PSE, P.BLK), 'Die Elementfamilien': H(P.PSE), 'Die Blöcke': H(P.BLK) },
  tendenzen: { 'Der Atomradius': H(P.RAD, P.T1), 'Ionisierungsenergie': H(P.IEt, P.T2), 'Elektronenaffinität': H(P.EAt), 'Metalle und Nichtmetalle (Aufgabe 3)': H(P.T3) },
};

/* ---------- flatten questions, attach ids and sources ---------- */

/* ---------- Lernziele: what Celli must be able to do (only Teststoff, only what is in the Mappe).
   g = indices of the question groups (qs) of the chapter that train this goal. ---------- */
/* The 4 Lernziele exactly as Herr Längle wrote them (Teststoff für den 10.12.26). */
export const ZIELE = [
  { t: 'Materie – Stoffe – Verbindungen – Elemente', ch: ['stoffe'] },
  { t: 'Aggregatzustände', ch: ['zustaende', 'teilchen'] },
  { t: 'Atombau (Atommodelle)', ch: ['modelle', 'kern', 'huelle'] },
  { t: 'Periodensystem', ch: ['pse', 'tendenzen'] },
];
export const LERNZIELE = {
  stoffe: [
    { t: 'Ich kann Stoffe einteilen: Stoffgemische (heterogen, homogen) und Reinstoffe (Verbindungen, Elemente), jeweils mit Beispiel.', g: [0, 2] },
    { t: 'Ich kann erklären, was eine chemische Verbindung ist (Atome mehrerer Elemente im festen Mengenverhältnis).', g: [1] },
  ],
  zustaende: [
    { t: 'Ich kenne die drei Aggregatzustände und ihre Buchstaben s, l, g.', g: [0] },
    { t: 'Ich kann alle sechs Zustandsänderungen benennen und sagen, ob dabei Energie zugeführt oder abgegeben wird.', g: [1] },
    { t: 'Ich weiß, wie sich Abstand, Ordnung, Anziehung und Geschwindigkeit der Teilchen von fest bis gasförmig ändern.', g: [2] },
  ],
  teilchen: [
    { t: 'Ich kann das Teilchenmodell für fest, flüssig und gasförmig zeichnen und beschreiben.', g: [0] },
    { t: 'Ich kann Schmelzen und Sieden mit Teilchenbewegung, Temperatur, Anziehungskräften und Druck erklären.', g: [1] },
  ],
  modelle: [
    { t: 'Ich kann die Atommodelle der Reihe nach nennen und beschreiben: Demokrit, Dalton, Thomson, Rutherford, Bohr, Orbitalmodell.', g: [0, 1, 2, 3] },
    { t: 'Ich kann das Schalenmodell von Bohr erklären, auch warum Atome Licht aussenden.', g: [4, 5] },
    { t: 'Ich kann das Orbitalmodell und die Unschärferelation von Heisenberg erklären.', g: [6] },
  ],
  kern: [
    { t: 'Ich kenne Protonen, Neutronen und Elektronen mit Ladung und Ort im Atom.', g: [0] },
    { t: 'Ich kann aus Massenzahl und Ordnungszahl die Zahl der Protonen, Neutronen und Elektronen berechnen.', g: [1] },
    { t: 'Ich kann erklären, was Ionen sind (Kation, Anion).', g: [2] },
    { t: 'Ich kann Isotope erklären (Chlor-35 und Chlor-37) und kenne die atomare Masseneinheit u.', g: [3, 4] },
  ],
  huelle: [
    { t: 'Ich kann die Elektronen eines Atoms auf die Schalen verteilen.', g: [0] },
    { t: 'Ich kenne Orbitale (s, p, d), die Hauptquantenzahl und den Spin.', g: [1, 2] },
    { t: 'Ich kann die drei Regeln für die Besetzung der Elektronenhülle erklären und anwenden.', g: [3] },
  ],
  pse: [
    { t: 'Ich kann den Aufbau des PSE erklären (Gruppen, Perioden, Haupt- und Nebengruppen) und daraus Außenelektronen und Schalen ablesen.', g: [0] },
    { t: 'Ich kenne die Alkalimetalle, Erdalkalimetalle, Halogene und Edelgase und die Blöcke im PSE.', g: [1] },
  ],
  tendenzen: [
    { t: 'Ich kann erklären, wie sich der Atomradius in Gruppen und Perioden ändert und warum.', g: [0] },
    { t: 'Ich kann die Ionisierungsenergie erklären, ihre Trends nennen und mit dem Atomradius verknüpfen.', g: [1] },
    { t: 'Ich kann erklären, was die Elektronenaffinität ist.', g: [2] },
    { t: 'Ich kann Metalle und Nichtmetalle nach Ionisierungsenergie, Elektronenaffinität und Außenelektronen unterscheiden.', g: [3] },
  ],
};
for (const ch of CHAPTERS) {
  ch.q = [];
  ch.lz = LERNZIELE[ch.id].map((l) => ({ t: l.t }));
  ch.qs.forEach(([src, ...qs], gi) => {
    const lz = LERNZIELE[ch.id].findIndex((l) => l.g.includes(gi));
    if (lz < 0) throw new Error('group without Lernziel ' + ch.id + ' ' + gi);
    for (const q of qs) { if (!q.src) q.src = src; q.lz = lz; ch.q.push(q); }
  });
  delete ch.qs;
}
for (const ch of CHAPTERS) ch.q.forEach((q, i) => { q.id = `${ch.id}-${i}`; q.ch = ch.id; });
export const chapterById = (id) => CHAPTERS.find((c) => c.id === id);
export const ALL_QUESTIONS = CHAPTERS.flatMap((c) => c.q);
for (const w of WORKSHEETS) for (const t of w.tasks) if (t.key) {
  const q = ALL_QUESTIONS.find((x) => x.key === t.key);
  if (!q) throw new Error('missing key ' + t.key);
  t.ref = q.id;
}
