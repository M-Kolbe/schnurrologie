/* All learning content for the history test: Antike, Untergang Roms, Völkerwanderung, Mittelalter,
   Franken, Karl der Große, Verdun 843, Ottonen und Salier.
   Based on the 7 photos of the history notes ("Heft"). Every question carries its source.
   ⚠️ boxes mark places where a word in the handwritten notes is misspelt or wrong. */
import { H, A, Z, note, P, LINK } from './sources.js';
import { S } from './store.js';

/* ---------- question builders (same types as the Bio and Chemie apps) ---------- */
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
/* key = stable name for the "Heft Seite für Seite" list */
const k = (key, q, heft) => Object.assign(q, { key }, heft ? { heft } : {});

/* ---------- the chapters ---------- */
export const CHAPTERS = [
  /* ================================================================ */
  {
    id: 'antike', title: 'Die griechisch-römische Antike: Gesellschaft in Rom', short: 'Antike', color: '#e67700', icon: '🏛️', page: 'Heftseite Antike',
    story: 'Wer hatte im alten Rom das Sagen, und wie hingen Arm und Reich voneinander ab? Hier lernst du Patrizier, Plebejer, Proletarier und das Geschäft zwischen Patron und Klient.',
    learn: `
<h2>Gesellschaftsklassen in Rom</h2>
<p>Die römische Gesellschaft war in <span class="k">Klassen</span> geteilt. Wenige hatten viel Macht, sehr viele hatten wenig.</p>
<div class="figure" data-diagram="rom"></div>
<div class="tablewrap"><table>
<tr><th>Klasse</th><th>Wer?</th></tr>
<tr><td><b>Patrizier</b></td><td>die reiche, mächtige <b>Oberschicht</b>, der <b>Stadtadel</b></td></tr>
<tr><td><b>Plebejer</b></td><td>die <b>große Masse des einfachen Volkes</b>: wenig mächtig, reich oder auch arm</td></tr>
<tr><td><b>Proletarier</b> (Proles)</td><td><b>völlig verarmte</b> Personen aus der Klasse der Plebejer</td></tr>
</table></div>
<div class="box merk"><span class="t">💡 Merksatz</span><b>Pa</b>trizier kommt von <i>pater</i> = Vater: die „Väter“ der Stadt. <b>Pleb</b>s = die vielen Leute. <b>Prol</b>etarier von <i>proles</i> = Nachkommen: Sie besaßen nichts außer ihren Kindern.</div>
<h2>Patron und Klient</h2>
<p>Zwischen Reich und Arm gab es ein <b>Geschäft auf Gegenseitigkeit</b>:</p>
<div class="figure" data-diagram="patron"></div>
<ul>
<li><b>Klienten</b> sind arme Personen, die sich an einen Patron wenden, um <b>Essen, Geld und Arbeit</b> zu bekommen. Dafür geben sie ihm ihre <b>Wahlstimme</b>.</li>
<li>Der <b>Patron</b> ist ein reicher Patrizier. Er unterstützt seine Klienten mit Essen, Geld und Arbeit und bekommt dafür ihre <b>Wahlstimmen</b>.</li>
</ul>
<div class="box tip"><span class="t">🤝 Bild im Kopf</span>Wie ein Deal unter Nachbarn: Der reiche Nachbar hilft dir mit Essen und Arbeit, und du stimmst bei der Wahl für ihn. Heute wäre das Stimmenkauf und verboten.</div>
<h2>Im Schulbuch nachlesen</h2>
<ul>
<li>S. 28–33: Leben in der Antike: Gesellschaft, Familie, Alltag</li>
<li>S. 34–36: Sport und Spiele</li>
<li>S. 38–41: Religion und Philosophie</li>
<li>S. 44–49: Die griechische Polis und die <b>attische Demokratie</b></li>
<li>S. 50–60: Ereignisse im antiken Griechenland und Rom</li>
</ul>
<p>Die <b>attische Demokratie</b> heißt so nach der Landschaft <b>Attika</b> rund um Athen.</p>
<div class="box fix"><span class="t">⚠️ Rotstift</span>Im Heft steht „Grichisch, Römische Antike“ und „Atlische Demokratie“. Richtig: <b>griechisch-römische Antike</b> und <b>attische Demokratie</b>.</div>
`,
    video: [
      { intro: true, say: 'Willkommen im alten Rom! Heute schauen wir, wer dort wie viel Macht hatte.' },
      { d: 'rom', hl: [], say: 'Die römische Gesellschaft war in Klassen geteilt. Ganz oben wenige, ganz unten sehr viele.' },
      { d: 'rom', hl: ['patrizier'], say: 'Oben stehen die Patrizier: die reiche, mächtige Oberschicht, der Stadtadel.' },
      { d: 'rom', hl: ['plebejer'], say: 'Darunter die Plebejer, die große Masse des einfachen Volkes. Sie konnten reich oder arm sein, hatten aber wenig Macht.' },
      { d: 'rom', hl: ['proletarier'], say: 'Die Proletarier waren die völlig Verarmten aus der Klasse der Plebejer.' },
      { d: 'patron', hl: ['patron', 'klient'], say: 'Arm und Reich machten ein Geschäft: der Patron, ein reicher Patrizier, und der Klient, ein armer Bürger.' },
      { d: 'patron', hl: ['gabe'], say: 'Der Patron gibt dem Klienten Essen, Geld und Arbeit.' },
      { d: 'patron', hl: ['stimme'], say: 'Dafür gibt der Klient dem Patron seine Wahlstimme.' },
      { big: 'Patron gibt: Essen, Geld, Arbeit\nKlient gibt: Wahlstimme', say: 'Merke: Der Patron gibt Essen, Geld und Arbeit. Der Klient gibt seine Wahlstimme.' },
    ],
    yt: [
      { title: 'Videos: Patrizier und Plebejer einfach erklärt', ch: 'YouTube-Suche (simpleclub, MrWissen2go …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Patrizier+und+Plebejer+einfach+erkl%C3%A4rt' },
      { title: 'Videos: Patron und Klient im alten Rom', ch: 'YouTube-Suche', kind: 'search', url: 'https://www.youtube.com/results?search_query=Patron+und+Klient+altes+Rom' },
      { title: 'Klientel (Antike)', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: LINK.klientel },
    ],
    qs: [
      [H(P.ANT),
        k('ant-label', LABEL('rom', 'all', 'Beschrifte die Gesellschaftspyramide Roms.')),
        F('Wie hieß die reiche, mächtige Oberschicht in Rom?', 'Patrizier', ['die Patrizier', 'Stadtadel'], ['Plebejer', 'Proletarier', 'Klienten'], 'Die Patrizier waren der Stadtadel.'),
        F('Wie hieß die große Masse des einfachen Volkes in Rom?', 'Plebejer', ['die Plebejer', 'Plebs'], ['Patrizier', 'Proletarier', 'Patrone'], 'Plebejer konnten reich oder arm sein, hatten aber wenig Macht.'),
        F('Wie hießen die völlig verarmten Plebejer?', 'Proletarier', ['die Proletarier', 'Proles'], ['Patrizier', 'Patrone', 'Senatoren'], 'Proletarier (Proles) = die Ärmsten unter den Plebejern.'),
        MC('Was stimmt über die Plebejer?', 'Sie hatten wenig Macht, konnten aber reich oder arm sein', ['Sie waren alle sehr arm', 'Sie waren der Stadtadel', 'Sie durften nicht wählen'], 'Im Heft: „wenig mächtig, reich oder auch arm“.'),
        k('ant-match', MATCH('Ordne zu.', [['Patrizier', 'reicher Stadtadel'], ['Plebejer', 'einfaches Volk'], ['Proletarier', 'völlig verarmt']])),
        TF('Alle Plebejer waren arm.', false, 'Plebejer konnten auch reich sein. Sie hatten aber wenig Macht.'),
        TF('Die Proletarier gehörten zur Klasse der Plebejer.', true),
        CLOZE('Lückentext: Gesellschaft in Rom', 'Die reiche, mächtige Oberschicht waren die {Patrizier}. Die große Masse des einfachen Volkes waren die {Plebejer}. Die völlig Verarmten unter ihnen nannte man {Proletarier}.', ['Klienten', 'Senatoren']),
      ],
      [H(P.ANT),
        k('pat-label', LABEL('patron', 'all', 'Beschrifte: Wer gibt wem was?')),
        F('Wie heißt ein reicher Patrizier, der arme Leute unterstützt?', 'Patron', ['der Patron'], ['Klient', 'Plebejer', 'Proletarier'], 'Der Patron unterstützt seine Klienten.'),
        F('Wie heißt ein armer Mensch, der sich an einen Patron wendet?', 'Klient', ['der Klient', 'Klienten'], ['Patron', 'Patrizier', 'Senator'], 'Klienten bekommen Essen, Geld und Arbeit.'),
        F('Was gibt der Klient dem Patron?', 'seine Wahlstimme', ['Wahlstimme', 'die Wahlstimme', 'Stimme', 'seine Stimme'], ['Geld', 'Land', 'Essen'], 'Ein Geschäft auf Gegenseitigkeit.'),
        MULTI('Was bekommt der Klient vom Patron?', ['Essen', 'Geld', 'Arbeit'], ['die Wahlstimme', 'einen Adelstitel', 'ein Haus in Rom'], 'Der Klient gibt dafür seine Wahlstimme.'),
        TF('Der Patron gibt dem Klienten seine Wahlstimme.', false, 'Umgekehrt: Der Klient gibt dem Patron die Wahlstimme. Der Patron gibt Essen, Geld und Arbeit.'),
        PICK('patron', 'Was zeigt der grüne Pfeil vom Patron zum Klienten?', 'Essen, Geld und Arbeit', ['die Wahlstimme', 'Steuern', 'Soldaten'], 'Der blaue Pfeil zurück ist die Wahlstimme.', { hl: ['gabe'] }),
        k('ant-erkl', EXPLAIN('Erkläre das Verhältnis zwischen Patron und Klient.', ['Patron = reicher Patrizier', 'Klient = armer Mensch, der Hilfe braucht', 'Patron gibt Essen, Geld und Arbeit', 'Klient gibt dafür seine Wahlstimme (Geschäft auf Gegenseitigkeit)'], 'Der Patron war ein reicher Patrizier. Arme Menschen, die Klienten, wandten sich an ihn. Er unterstützte sie mit Essen, Geld und Arbeit. Dafür gaben sie ihm ihre Wahlstimme. Es war also ein Geschäft auf Gegenseitigkeit.')),
      ],
      [Z('Wortherkunft der Klassennamen', LINK.patrizier, P.ANT),
        MC('Von welchem lateinischen Wort kommt „Patrizier“?', 'pater = Vater', ['patria = Heimat', 'pax = Frieden', 'panis = Brot'], 'Die Patrizier waren die „Väter“ der Stadt.'),
        MC('Was bedeutet „proles“, das Wort in „Proletarier“?', 'Nachkommen (Kinder)', ['Arbeit', 'Armut', 'Volk'], 'Proletarier besaßen nichts außer ihren Kindern.'),
      ],
      [H(P.ANT),
        F('Wie heißt die Demokratie im antiken Athen?', 'attische Demokratie', ['Attische Demokratie', 'attisch'], ['römische Demokratie', 'atlische Demokratie', 'Polis-Monarchie'], 'Nach der Landschaft Attika um Athen.'),
        MC('Woher hat die attische Demokratie ihren Namen?', 'Von der Landschaft Attika rund um Athen', ['Von einem König Attikus', 'Vom Gott Atlas', 'Von der Stadt Rom'], 'Darum „attisch“, nicht „atlisch“.'),
        TF('Die griechische Stadt mit ihrem Umland nennt man Polis.', true, '', 'Steht im Heft bei „Die griechische Polis und die attische Demokratie“.'),
      ],
    ],
  },
  /* ================================================================ */
  {
    id: 'untergang', title: 'Der Untergang Westroms (476 und 568)', short: 'Untergang Roms', color: '#c92a2a', icon: '🏚️', page: 'Handout Rom',
    story: 'Rom ist nicht an einem Tag erbaut worden, und es ging auch nicht an einem Tag unter. Hier lernst du die zwei wichtigen Jahreszahlen und wer danach in Italien herrschte.',
    learn: `
<h2>Ein langsamer Untergang</h2>
<p>„Rom ist auch nicht an einem Tag erbaut worden.“ Ebenso wenig ging es an einem Tag unter: Das <b>weströmische Reich</b> zerbrach langsam, in rund <b>200 Jahren</b>, zwischen dem 4. und 6. Jahrhundert.</p>
<p>Das <b>oströmische Reich (Byzanz)</b> bestand noch bis <b>1453</b>. Dann wurde es von den Türken erobert und islamisiert.</p>
<h2>Zwei Jahreszahlen für den Untergang</h2>
<h3>476: Ende des weströmischen Kaisertums</h3>
<p>Der Germanenführer <span class="k">Odoaker</span> setzt den letzten weströmischen Kaiser <b>Romulus Augustulus</b> ab. „Augustulus“ ist ein <b>Diminutiv</b> (eine Verkleinerung): „kleiner Erhabener“. Odoakers Regierung beenden bald die <b>Ostgoten</b> unter <b>Theoderich</b>.</p>
<h3>568: Reich der Langobarden in Italien</h3>
<p>Theoderichs Ostgotenreich hielt nur bis zu seinem Tod <b>526</b>. Dann stellte der oströmische Kaiser <b>Justinian</b> noch einmal für etwa <b>40 Jahre</b> die Reichseinheit her. Zentrum war aber nicht mehr Rom, das mehrmals gestürmt und geplündert worden war, sondern <b>Konstantinopel</b>.</p>
<p><b>568</b> beenden die <span class="k">Langobarden</span> („Langbärte“) die oströmische Herrschaft in Italien. Hauptstadt: <b>Pavia</b>. Die Region <b>Lombardei</b> erinnert bis heute an sie.</p>
<h2>Wer herrschte in Italien?</h2>
<div class="figure" data-diagram="italien"></div>
<div class="box merk"><span class="t">💡 Merksatz</span><b>„Fünf-sechs-acht: Langbärte an der Macht.“</b> Und für 476: Augustulus heißt „kleiner Erhabener“, ein <b>kleiner Kaiser</b> am großen Ende.</div>
<h2>Wie fühlten sich die Menschen?</h2>
<p>Die Zeit des Untergangs und der Völkerwanderung war furchtbar. Viele glaubten, das in der <b>Apokalypse des Johannes</b> (dem letzten Buch der Bibel) vorhergesagte <b>Weltende</b> sei gekommen. Trost und Hoffnung auf ein besseres Leben im Jenseits bot die <b>christliche Religion</b>, die ab nun vorherrschte. Es war nicht das Ende der Welt, aber das <b>Ende der Antike</b>.</p>
<div class="box tip"><span class="t">🏚️ Bild im Kopf</span>Wie ein altes Haus: Erst bröckelt der Putz (Plünderungen 410 und 455), dann wird der Hausherr hinausgeworfen (476). Danach wohnen nacheinander verschiedene Mieter darin: Odoaker, Ostgoten, Ostrom, Langobarden. Das Nachbarhaus Ostrom steht noch fast 1000 Jahre, bis 1453.</div>
`,
    video: [
      { intro: true, say: 'Wie ging das mächtige Römische Reich unter? Die Antwort: langsam.' },
      { big: '476\nEnde Westroms', say: 'Die wichtigste Jahreszahl ist 476. Der Germanenführer Odoaker setzt den letzten weströmischen Kaiser ab, Romulus Augustulus.' },
      { big: 'Augustulus =\n„kleiner Erhabener“', say: 'Augustulus ist eine Verkleinerung. Es bedeutet kleiner Erhabener. Ein kleiner Kaiser am großen Ende.' },
      { d: 'italien', hl: ['westrom', 'odoaker'], say: 'Nach dem Ende Westroms regiert Odoaker in Italien.' },
      { d: 'italien', hl: ['ostgoten'], say: 'Dann beenden die Ostgoten unter Theoderich seine Herrschaft. Ihr Reich hält bis zu Theoderichs Tod im Jahr 526.' },
      { d: 'italien', hl: ['ostrom'], say: 'Danach holt der oströmische Kaiser Justinian Italien noch einmal für etwa 40 Jahre zurück. Das Zentrum ist jetzt Konstantinopel.' },
      { d: 'italien', hl: ['langobarden'], say: '568 kommen die Langobarden, die Langbärte. Hauptstadt wird Pavia. Die Lombardei trägt bis heute ihren Namen.' },
      { big: '476 und 568\nOstrom bis 1453', say: 'Merke: 476 und 568 sind die beiden Daten für den Untergang. Ostrom, also Byzanz, besteht noch bis 1453.' },
    ],
    yt: [
      { title: 'Videos: Untergang des Weströmischen Reiches 476', ch: 'YouTube-Suche (MrWissen2go, simpleclub …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Untergang+Westr%C3%B6misches+Reich+476+erkl%C3%A4rt' },
      { title: 'Videos: Langobarden in Italien 568', ch: 'YouTube-Suche', kind: 'search', url: 'https://www.youtube.com/results?search_query=Langobarden+Italien+568' },
      { title: 'Weströmisches Reich', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: LINK.westrom },
    ],
    qs: [
      [H(P.ROM),
        F('In welchem Jahr endet das weströmische Kaisertum?', '476', ['476 n. Chr.', 'im Jahr 476'], ['410', '455', '568'], 'Odoaker setzt Romulus Augustulus ab.'),
        F('Wer setzte 476 den letzten weströmischen Kaiser ab?', 'Odoaker', [], ['Theoderich', 'Alarich', 'Attila'], 'Odoaker war ein Germanenführer.'),
        F('Wie hieß der letzte weströmische Kaiser?', 'Romulus Augustulus', ['Augustulus', 'Romulus'], ['Justinian', 'Augustus', 'Konstantin'], '„Augustulus“ ist eine Verkleinerung.'),
        k('unt-augustulus', MC('Was bedeutet „Augustulus“?', 'kleiner Erhabener', ['großer Kaiser', 'letzter Römer', 'Sohn des Augustus'], 'Ein Diminutiv, also eine Verkleinerungsform.')),
        F('Wie nennt man eine Verkleinerungsform wie „Augustulus“?', 'Diminutiv', ['Verkleinerung', 'Verkleinerungsform'], ['Superlativ', 'Plural', 'Imperativ'], 'Wie im Deutschen: Haus → Häuschen.'),
        MC('Wie lange dauerte es ungefähr, bis Westrom zerbrach?', 'rund 200 Jahre (4. bis 6. Jahrhundert)', ['einen Tag', 'ungefähr 20 Jahre', 'über 1000 Jahre'], '„Rom ist auch nicht an einem Tag erbaut worden.“'),
        TF('Das Römische Reich ging an einem einzigen Tag unter.', false, 'Westrom zerbrach langsam, in rund 200 Jahren.'),
        F('Bis wann bestand das oströmische Reich (Byzanz)?', '1453', ['bis 1453'], ['476', '568', '1054'], 'Dann wurde es von den Türken erobert.'),
        F('Wie nennt man das oströmische Reich auch?', 'Byzanz', ['Byzantinisches Reich', 'Byzantinisches Kaiserreich'], ['Westrom', 'Pavia', 'Attika'], 'Hauptstadt war Konstantinopel.'),
        MC('Wer eroberte 1453 das oströmische Reich?', 'die Türken', ['die Langobarden', 'die Franken', 'die Hunnen'], 'Danach wurde es islamisiert.'),
      ],
      [H(P.ROM),
        k('unt-label', LABEL('italien', 'all', 'Wer herrschte nacheinander in Italien? Beschrifte.')),
        k('unt-order', ORDER('Bring die Herrscher in Italien in die richtige Reihenfolge.', ['Westrom (bis 476)', 'Odoaker', 'Ostgoten unter Theoderich', 'Ostrom unter Justinian', 'Langobarden (ab 568)'], 'Westrom → Odoaker → Ostgoten → Ostrom → Langobarden.')),
        F('Welches Volk beendete Odoakers Herrschaft?', 'die Ostgoten', ['Ostgoten'], ['die Westgoten', 'die Vandalen', 'die Hunnen'], 'Unter ihrem König Theoderich.'),
        F('Wie hieß der König der Ostgoten?', 'Theoderich', [], ['Alarich', 'Geiserich', 'Chlodwig'], 'Sein Reich hielt bis zu seinem Tod 526.'),
        F('In welchem Jahr starb Theoderich?', '526', ['im Jahr 526'], ['476', '568', '453'], 'Danach kam Ostrom unter Justinian.'),
        F('Welcher oströmische Kaiser stellte die Reichseinheit noch einmal her?', 'Justinian', ['Kaiser Justinian'], ['Romulus Augustulus', 'Theoderich', 'Konstantin'], 'Für etwa 40 Jahre.'),
        MC('Was war unter Justinian das Zentrum des Reiches?', 'Konstantinopel', ['Rom', 'Pavia', 'Karthago'], 'Rom war mehrmals gestürmt und geplündert worden.'),
        F('Welches Volk beendete 568 die oströmische Herrschaft in Italien?', 'Langobarden', ['die Langobarden'], ['Ostgoten', 'Franken', 'Vandalen'], 'Die „Langbärte“.'),
        F('Was bedeutet der Name „Langobarden“?', 'Langbärte', ['die Langbärte', 'lange Bärte'], ['Langschwerter', 'die Kühnen', 'alle Männer'], 'Daher kommt auch „Lombardei“.'),
        F('Wie hieß die Hauptstadt der Langobarden?', 'Pavia', [], ['Rom', 'Mailand', 'Ravenna'], 'In der heutigen Lombardei.'),
        MC('Welche Region in Italien erinnert bis heute an die Langobarden?', 'Lombardei', ['Toskana', 'Sizilien', 'Venetien'], 'Langobarden → Lombardei.'),
        k('unt-match', MATCH('Ordne die Jahreszahl zu.', [['476', 'Ende des weströmischen Kaisertums'], ['526', 'Tod Theoderichs'], ['568', 'Langobarden in Italien'], ['1453', 'Ende von Byzanz']])),
        CLOZE('Lückentext: zwei Jahreszahlen', '{476} setzt der Germanenführer {Odoaker} den letzten weströmischen Kaiser ab. {568} beenden die {Langobarden} die oströmische Herrschaft in Italien. Ihre Hauptstadt ist {Pavia}.', ['Theoderich', '455', 'Ravenna']),
      ],
      [H(P.ROM),
        MC('Was glaubten viele Menschen in dieser furchtbaren Zeit?', 'Das in der Apokalypse des Johannes vorhergesagte Weltende sei gekommen', ['Rom werde bald wieder aufgebaut', 'Die Hunnen seien Götter', 'Der Kaiser komme zurück'], 'Die Apokalypse ist das letzte Buch der Bibel.'),
        F('Was bot den Menschen Trost und Hoffnung auf ein besseres Leben im Jenseits?', 'die christliche Religion', ['das Christentum', 'christliche Religion', 'der christliche Glaube'], ['die römischen Götter', 'der Kaiser', 'die Philosophie'], 'Sie herrschte ab nun vor.'),
        MC('Wessen Ende war es wirklich?', 'das Ende der Antike', ['das Ende der Welt', 'das Ende des Christentums', 'das Ende Europas'], 'Danach beginnt das Mittelalter.'),
        TF('Die Apokalypse des Johannes ist das letzte Buch der Bibel.', true),
        k('unt-erkl', EXPLAIN('Erkläre, warum man sagt: „Rom ging nicht an einem Tag unter.“ Nenne die zwei wichtigen Jahreszahlen.', ['Westrom zerbrach langsam, in rund 200 Jahren (4.–6. Jh.)', '476: Odoaker setzt Romulus Augustulus ab', 'danach Ostgoten und Ostrom (Justinian)', '568: Langobarden beenden die oströmische Herrschaft in Italien', 'Ostrom (Byzanz) besteht bis 1453'], 'Das weströmische Reich zerbrach nicht plötzlich, sondern in rund 200 Jahren. 476 setzte der Germanenführer Odoaker den letzten Kaiser Romulus Augustulus ab. Danach herrschten die Ostgoten und noch einmal Ostrom unter Justinian. 568 beendeten die Langobarden die oströmische Herrschaft in Italien. Ostrom selbst bestand bis 1453.')),
      ],
    ],
  },
  /* ================================================================ */
  {
    id: 'voelker', title: 'Die Völkerwanderung', short: 'Völkerwanderung', color: '#0c8599', icon: '🐎', page: 'Handout Rom',
    story: 'Die Hunnen stoßen den ersten Dominostein an, und ganz Europa gerät in Bewegung. Hier lernst du, welches Volk wohin zog und wer am Ende gewann.',
    learn: `
<h2>Ganz Europa in Bewegung</h2>
<p>Hand in Hand mit dem Niedergang Roms ging eine gewaltige <span class="k">Wanderbewegung</span> der Völker im Norden und Osten. Auslöser waren die <b>Hunnen</b>.</p>
<div class="figure" data-diagram="europa"></div>
<h3>Die Hunnen: der Auslöser</h3>
<p>Ursprünglich in <b>Zentralasien</b> beheimatet. Unter König <b>Attila</b> (vermutlich der im Nibelungenlied besungene <b>Etzel</b>) eroberten sie Gallien und fielen in Italien ein. Gemeinsame Heere aus <b>Römern, Franken und Westgoten</b> vertrieben sie ab <b>453</b>.</p>
<h2>Die Völker im Steckbrief</h2>
<div class="tablewrap"><table>
<tr><th>Volk</th><th>Das Wichtigste</th></tr>
<tr><td><b>Westgoten</b><br><span class="small">Anführer Alarich</span></td><td>Von Kaiser <b>Valens</b> im Römischen Reich angesiedelt. Wegen Versorgungsproblemen gegen Rom: Belagerung ab 408, <b>Plünderung 410</b>. Sie wollten weiter nach Afrika (Kornkammer), doch Alarich starb bei <b>Cosenza</b>. Der Sage nach liegt sein Schatz mit ihm im Fluss <b>Busento</b>. Danach gründeten sie in Gallien das <b>Tolosanische Reich</b> (Tolosa = Toulouse).</td></tr>
<tr><td><b>Vandalen</b><br><span class="small">König Geiserich</span></td><td>Ursprünglich an der unteren Donau. Vor den Hunnen über Spanien nach <b>Afrika</b> (Karthago, heute Tunesien). Mit der erbeuteten römischen Flotte eroberten sie Korsika und Sardinien und <b>plünderten 455 Rom</b> („Vandalismus“). Feldherr <b>Belisar</b> zerschlug ihr Reich.</td></tr>
<tr><td><b>Ostgoten</b><br><span class="small">König Theoderich</span></td><td>Beendeten Odoakers Herrschaft in Italien. Theoderich ist vermutlich <b>Dietrich von Bern</b> aus den Sagen und dem Nibelungenlied. Reich bis 526.</td></tr>
<tr><td><b>Langobarden</b></td><td>„Langbärte“. <b>568</b> Reich in Italien, Hauptstadt <b>Pavia</b>, daher <b>Lombardei</b>.</td></tr>
<tr><td><b>Angelsachsen</b></td><td>Sammelvolk aus Angeln, Sachsen, Jüten, Friesen und Niederfranken. Als Kaiser <b>Honorius</b> die Britischen Inseln aufgeben musste, siedelten sie ab dem 5. Jh. dort (Raum <b>London</b>).</td></tr>
<tr><td><b>Bajuwaren</b></td><td>Aus <b>Böhmen</b>. Vorfahren der <b>Bayern, Tiroler, Salzburger und Oberösterreicher</b>. Als römische Verbündete verdrängten sie die keltischen Räter und Noriker und vermischten sich mit den Römern am Limes.</td></tr>
<tr><td><b>Alemannen</b></td><td>„Alle (wehrhaften) Männer“. Siedelten am <b>Limes</b>, um zu rauben und zu plündern. Verehrten bis ins 7. Jh. den Gott <b>Wodan</b>. Von den Franken in die Berge abgedrängt (Vorarlberg, Schweiz). Der irische Missionar <b>Kolumban</b> christianisierte sie, Klöster <b>St. Gallen (614)</b> und <b>Reichenau (724)</b>.</td></tr>
<tr><td><b>Franken</b></td><td>„Die Kühnen“, später „die Freien“. Großstamm aus vielen germanischen Kleinstämmen, um 250 als <i>Franci</i> erwähnt. Unter <b>Chlodwig I.</b> (um 500) entsteht das Fränkische Reich: die <b>großen Gewinner</b>.</td></tr>
</table></div>
<p>Im Heft abgebildet: die <b>Reiterscheibe von Pliezhausen</b> (alemannisch). Die kleine Figur hinter dem Reiter gilt als göttlicher Sieghelfer.</p>
<div class="box merk"><span class="t">💡 Merksatz</span><b>A vor G</b>, wie im Alphabet: <b>A</b>larich plündert Rom zuerst (410), <b>G</b>eiserich danach (455). Namen, die weiterleben: Vandalen → Vandalismus, Langobarden → Lombardei, Theoderich → Dietrich von Bern, Bajuwaren → Bayern.</div>
<div class="box tip"><span class="t">🁢 Bild im Kopf</span>Wie Dominosteine: Die Hunnen stoßen den ersten Stein an, jedes Volk schiebt das nächste weiter, bis am Ende Westrom umfällt. Übrig bleiben neue Reiche, und das stärkste bauen die Franken.</div>
`,
    video: [
      { intro: true, say: 'Im vierten und fünften Jahrhundert gerät ganz Europa in Bewegung. Das nennt man die Völkerwanderung.' },
      { d: 'europa', hl: ['hunnen'], say: 'Auslöser sind die Hunnen aus Zentralasien. Ihr König Attila heißt im Nibelungenlied Etzel. Ab 453 werden sie von Römern, Franken und Westgoten vertrieben.' },
      { d: 'europa', hl: ['westgoten'], say: 'Die Westgoten unter Alarich plündern 410 Rom. Danach gründen sie in Gallien das Tolosanische Reich, rund um Toulouse.' },
      { d: 'europa', hl: ['vandalen'], say: 'Die Vandalen ziehen über Spanien nach Afrika, nach Karthago. 455 plündern sie unter Geiserich Rom. Daher kommt das Wort Vandalismus.' },
      { d: 'europa', hl: ['ostgoten', 'langobarden'], say: 'In Italien herrschen erst die Ostgoten unter Theoderich, später ab 568 die Langobarden.' },
      { d: 'europa', hl: ['angelsachsen', 'alemannen', 'bajuwaren'], say: 'Die Angelsachsen siedeln in Britannien, die Alemannen am Bodensee und die Bajuwaren im Alpenvorland. Sie sind die Vorfahren der Bayern und vieler Österreicher.' },
      { d: 'europa', hl: ['franken'], say: 'Die großen Gewinner sind die Franken. Unter Chlodwig entsteht um 500 das Fränkische Reich.' },
      { big: 'A vor G\n410 Alarich · 455 Geiserich', say: 'Eselsbrücke: A vor G wie im Alphabet. Alarich plündert Rom 410, Geiserich 455.' },
    ],
    yt: [
      { title: 'Videos: Völkerwanderung einfach erklärt', ch: 'YouTube-Suche (MrWissen2go, simpleclub …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=V%C3%B6lkerwanderung+einfach+erkl%C3%A4rt' },
      { title: 'Videos: Hunnen und Attila', ch: 'YouTube-Suche', kind: 'search', url: 'https://www.youtube.com/results?search_query=Hunnen+Attila+V%C3%B6lkerwanderung' },
      { title: 'Völkerwanderung', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: LINK.voelker },
    ],
    qs: [
      [H(P.ROMv),
        F('Welches Volk löste die Völkerwanderung aus?', 'die Hunnen', ['Hunnen'], ['die Franken', 'die Vandalen', 'die Römer'], 'Sie kamen aus Zentralasien.'),
        MC('Woher kamen die Hunnen ursprünglich?', 'aus Zentralasien', ['aus Skandinavien', 'aus Afrika', 'aus Spanien'], 'Von dort zogen sie nach Westen.'),
        F('Wie hieß der König der Hunnen?', 'Attila', ['König Attila'], ['Alarich', 'Geiserich', 'Odoaker'], 'Im Nibelungenlied heißt er Etzel.'),
        F('Wie heißt Attila im Nibelungenlied?', 'Etzel', [], ['Dietrich', 'Siegfried', 'Hagen'], 'Dietrich von Bern ist dagegen Theoderich.'),
        MULTI('Wer vertrieb die Hunnen ab 453?', ['Römer', 'Franken', 'Westgoten'], ['Vandalen', 'Langobarden', 'Angelsachsen'], 'Gemeinsame Heere aus Römern, Franken und Westgoten.'),
        TF('Die Hunnen eroberten Gallien und fielen in Italien ein.', true),
      ],
      [H(P.ROMv),
        F('Welches Volk plünderte 410 Rom?', 'die Westgoten', ['Westgoten'], ['die Vandalen', 'die Hunnen', 'die Franken'], 'Unter ihrem Anführer Alarich.'),
        F('Wie hieß der Anführer der Westgoten?', 'Alarich', [], ['Geiserich', 'Theoderich', 'Attila'], 'A vor G: Alarich 410, Geiserich 455.'),
        F('Welcher Kaiser hatte die Westgoten im Römischen Reich angesiedelt?', 'Valens', ['Kaiser Valens'], ['Honorius', 'Justinian', 'Augustus'], 'Wegen Versorgungsproblemen wandten sie sich später gegen Rom.'),
        MC('Wo liegt der Sage nach Alarichs Schatz?', 'mit ihm im Fluss Busento bei Cosenza', ['in Toulouse', 'im Tiber in Rom', 'in Karthago'], 'Der Fluss wurde dafür kurz umgeleitet.'),
        F('Wie hieß das Reich der Westgoten in Gallien?', 'Tolosanisches Reich', ['das Tolosanische Reich', 'Tolosanisch'], ['Langobardenreich', 'Mittelreich', 'Vandalenreich'], 'Tolosa = Toulouse.'),
        F('Welches Volk plünderte 455 Rom?', 'die Vandalen', ['Vandalen'], ['die Westgoten', 'die Hunnen', 'die Ostgoten'], 'Unter König Geiserich.'),
        F('Wie hieß der König der Vandalen?', 'Geiserich', [], ['Alarich', 'Chlodwig', 'Theoderich'], 'Er griff mit der erbeuteten römischen Flotte an.'),
        MC('Wo gründeten die Vandalen ihr Reich?', 'in Afrika (Karthago, heute Tunesien)', ['in Britannien', 'in Toulouse', 'in Pavia'], 'Über Spanien nach Afrika.'),
        MC('Welches Wort erinnert bis heute an die Vandalen?', 'Vandalismus', ['Lombardei', 'Bayern', 'Frankreich'], 'Wegen der Plünderung Roms 455.'),
        F('Welcher Feldherr zerschlug das Vandalenreich?', 'Belisar', [], ['Odoaker', 'Attila', 'Alarich'], 'Ein Feldherr Ostroms.'),
        k('vk-match', MATCH('Ordne den Anführer dem Volk zu.', [['Alarich', 'Westgoten'], ['Geiserich', 'Vandalen'], ['Theoderich', 'Ostgoten'], ['Attila', 'Hunnen'], ['Chlodwig I.', 'Franken']])),
        k('vk-order', ORDER('Bring in die richtige Reihenfolge.', ['Die Hunnen ziehen nach Westen', 'Alarich plündert Rom (410)', 'Die Hunnen werden vertrieben (453)', 'Geiserich plündert Rom (455)', 'Ende Westroms (476)'], 'A vor G: erst Alarich, dann Geiserich.')),
      ],
      [H(P.ROMv),
        F('Welcher Gotenkönig ist vermutlich Dietrich von Bern aus den Sagen?', 'Theoderich', ['Theoderich der Große'], ['Alarich', 'Odoaker', 'Chlodwig'], 'Er war König der Ostgoten.'),
        MC('Wer waren die Angelsachsen?', 'Ein Sammelvolk aus Angeln, Sachsen, Jüten, Friesen und Niederfranken', ['Ein Stamm aus Böhmen', 'Die Bewohner von Karthago', 'Römische Soldaten in Britannien'], 'Sie siedelten ab dem 5. Jh. in Britannien.'),
        F('Welcher Kaiser musste die Britischen Inseln aufgeben?', 'Honorius', ['Kaiser Honorius'], ['Valens', 'Justinian', 'Augustulus'], 'Danach kamen die Angelsachsen.'),
        MC('Von welchen heutigen Menschen sind die Bajuwaren die „Vorfahren“?', 'Bayern, Tiroler, Salzburger und Oberösterreicher', ['Franzosen und Belgier', 'Engländer', 'Italiener in der Lombardei'], 'Sie kamen aus Böhmen.'),
        F('Woher kamen die Bajuwaren?', 'aus Böhmen', ['Böhmen'], ['aus Zentralasien', 'aus Afrika', 'aus Britannien'], 'Sie verdrängten die keltischen Räter und Noriker.'),
        MC('Was bedeutet der Name „Alemannen“?', 'alle (wehrhaften) Männer', ['die Kühnen', 'die Langbärte', 'die Freien'], 'Oder abwertend: zusammengelaufene Menschen.'),
        F('Welchen Gott verehrten die Alemannen bis ins 7. Jahrhundert?', 'Wodan', ['Odin'], ['Jupiter', 'Zeus', 'Mars'], 'Mit Bieropfern.'),
        F('Welcher irische Missionar christianisierte die Alemannen?', 'Kolumban', [], ['Augustinus', 'Bonifatius', 'Gallus'], 'Seine Gefolgsleute gründeten Klöster.'),
        MULTI('Welche Klöster entstanden bei den Alemannen?', ['St. Gallen', 'Reichenau', 'Säckingen', 'St. Trudpert'], ['Pavia', 'Aachen', 'Toulouse'], 'St. Gallen (614) und Reichenau (724) sind die bekanntesten.'),
        k('vk-sort', MATCH('Wo siedelte welches Volk?', [['Angelsachsen', 'Britannien'], ['Westgoten', 'Gallien (Toulouse)'], ['Vandalen', 'Afrika (Karthago)'], ['Langobarden', 'Italien (Pavia)'], ['Alemannen', 'Bodensee, Schweiz, Vorarlberg'], ['Bajuwaren', 'Alpenvorland (Bayern)']])),
        MATCH('Welche Namen leben weiter?', [['Vandalen', 'Vandalismus'], ['Langobarden', 'Lombardei'], ['Bajuwaren', 'Bayern'], ['Theoderich', 'Dietrich von Bern'], ['Attila', 'Etzel']]),
      ],
      [H(P.ROMv),
        k('vk-label', LABEL('europa', 'all', 'Welches Volk siedelte wo? Beschrifte die Schema-Karte.')),
        MC('Was bedeutet der Name „Franken“?', 'die Kühnen (später: die Freien)', ['alle Männer', 'die Langbärte', 'die Reiter'], 'Ein Großstamm aus vielen Kleinstämmen.'),
        F('Unter welchem König entstand um 500 das Fränkische Reich?', 'Chlodwig I.', ['Chlodwig', 'Chlodwig I'], ['Karl der Große', 'Pippin', 'Theoderich'], 'Ein Merowinger.'),
        MC('Wer waren die großen Gewinner der Völkerwanderung?', 'die Franken', ['die Hunnen', 'die Vandalen', 'die Westgoten'], 'Ihr Reich prägte Europa.'),
        TF('Die Franken wurden erstmals um 250 als „Franci“ erwähnt.', true),
        MC('Was ist auf der Reiterscheibe von Pliezhausen (alemannisch) hinter dem Reiter zu sehen?', 'eine kleine Figur, die als göttlicher Sieghelfer gilt', ['ein Hunne', 'ein römischer Kaiser', 'ein Mönch'], 'Abgebildet im Handout.'),
        k('vk-erkl', EXPLAIN('Erkläre, wie die Völkerwanderung ablief und wer am Ende gewann.', ['Auslöser: die Hunnen aus Zentralasien (Attila)', 'germanische Völker weichen ins Römische Reich aus', 'Westgoten plündern Rom 410, Vandalen 455', 'neue Reiche entstehen (z. B. Westgoten, Vandalen, Ostgoten, Langobarden)', 'Gewinner: die Franken unter Chlodwig'], 'Die Hunnen aus Zentralasien drängten unter Attila nach Westen. Dadurch kamen viele germanische Völker in Bewegung und zogen ins Römische Reich. Die Westgoten plünderten 410 Rom, die Vandalen 455. Die Völker gründeten eigene Reiche, zum Beispiel die Westgoten in Gallien und die Vandalen in Afrika. Die großen Gewinner waren die Franken: Unter Chlodwig entstand um 500 das Fränkische Reich.')),
      ],
    ],
  },
  /* ================================================================ */
  {
    id: 'mittelalter', title: 'Das Mittelalter: Merkmale und Einteilung', short: 'Mittelalter', color: '#364fc7', icon: '🏰', page: 'Heftseiten Mittelalter und Einteilung',
    story: 'Rund 1000 Jahre Mittelalter: Wer betete, wer kämpfte, wer arbeitete? Und wie teilt man die lange Zeit ein?',
    learn: `
<h2>Was ist das Mittelalter?</h2>
<p>Die Epoche der europäischen Geschichte <b>zwischen Antike und Neuzeit</b>, etwa <b>500 bis 1500</b>. Die Menschen selbst glaubten nicht, in einer „mittleren“ Zeit zu leben: Sie hielten ihre Zeit für die bis zum Weltende dauernde, christliche Zeit (<i>aetas christiana</i>), die mit dem <b>Jüngsten Tag</b> und dem Weltgericht Gottes endet.</p>
<h3>Woher kommt „feudal“?</h3>
<ul>
<li><b>feudum</b> (Latein) = <b>Lehen</b> = das Verliehene. Land wurde gegen Treue und Dienste verliehen.</li>
<li><b>fihu</b> (Althochdeutsch) = <b>Vieh</b> = Lehengut = Reichtum.</li>
</ul>
<p>Im Mittelalter entstanden <span class="k">christliche Feudalstaaten</span> aus den romanischen, germanischen, keltischen und slawischen Völkern.</p>
<h2>Die Stände</h2>
<p>Eine streng nach <span class="k">Ständen</span> geordnete und daher <b>starre</b> Gesellschaft. Wie im antiken Rom gab es kaum eine Möglichkeit, in einen höheren Stand aufzusteigen. Die Einteilung ist eine starke Vereinfachung der damaligen Wirklichkeit.</p>
<div class="figure" data-diagram="staende"></div>
<div class="tablewrap"><table>
<tr><th>Stand</th><th>Wer gehört dazu?</th></tr>
<tr><td><b>Klerus</b> (Kirchenleute)</td><td>Kapläne, Diakone, Bischöfe, Erzbischöfe, Kardinäle, Papst, Mönche, Äbte</td></tr>
<tr><td><b>Adel</b></td><td>Ritter (einfacher Adel), Graf, Baron, Herzog, König, Kaiser</td></tr>
<tr><td><b>Bauern, Handwerker, Bürger, Kaufleute</b></td><td>die große Mehrheit</td></tr>
</table></div>
<h2>Was das Mittelalter prägte</h2>
<h3>Der christliche Glaube</h3>
<p>Eine am Christentum ausgerichtete Geisteshaltung zeigte sich in ganz Europa: in Literatur, Kunst, Wissenschaft und Architektur. <b>Latein</b> war die gemeinsame Kultur- und Bildungssprache und ist bis heute die Sprache der katholischen Kirche.</p>
<h3>Die Idee der Einheit der Kirche</h3>
<p>Sie geht zurück auf <span class="k">Augustinus</span> (Bischof im 4./5. Jh., Kirchenlehrer, katholischer Heiliger) und sein Buch <b>„De civitate Dei“</b> (Vom Gottesstaat). Seit dem großen <b>Schisma 1054</b> gibt es diese Einheit nicht mehr: Der Bruch zwischen der römisch-katholischen <b>Westkirche</b> und der orthodoxen <b>Ostkirche</b> besteht bis heute.</p>
<div class="box fix"><span class="t">⚠️ Rotstift</span>Im Heft steht „Augustinus, römischer Bischof“. Augustinus war Bischof von <b>Hippo</b> in Nordafrika, nicht von Rom.</div>
<h3>Die Idee des Universalkaisers</h3>
<p>Ein Kaiser als Herrscher über alle, von Gott bestimmt und von der Kirche eingesetzt, <b>„gesalbt und gekrönt“</b>. Umsetzen konnten das nur wenige, etwa <b>Karl der Große</b> und <b>Otto I.</b> Ab etwa 1500 hatten immer mehr die Landesherren die Macht. Die Idee hielt sich aber bis <b>1918</b>: Nach dem Ersten Weltkrieg wurde der letzte Kaiser, <b>Karl I. von Österreich</b> (Haus Habsburg-Lothringen), abgesetzt. Aus dem Mittelalter überlieferte Glaubensgründe hinderten ihn daran, selbst abzudanken.</p>
<h2>Die Einteilung des Mittelalters</h2>
<p>Man teilt es in <b>drei Abschnitte</b> oder nach den <b>Herrscherfamilien (Dynastien)</b> ein. Merowinger und Karolinger bilden zusammen das Frankenreich.</p>
<div class="figure" data-diagram="dynastien"></div>
<div class="tablewrap"><table>
<tr><th>Abschnitt</th><th>Zeit (ungefähr)</th><th>Dynastien</th></tr>
<tr><td><b>Frühmittelalter</b> (FMA)</td><td>ca. 500–1050</td><td>Merowinger, Karolinger</td></tr>
<tr><td><b>Hochmittelalter</b> (HMA)</td><td>ca. 1050–1250</td><td>Ottonen, Salier, Staufer</td></tr>
<tr><td><b>Spätmittelalter</b> (SMA)</td><td>ca. 1250–1500</td><td>Habsburger</td></tr>
</table></div>
<div class="box merk"><span class="t">💡 Merksatz</span>Früh, Hoch, Spät ist wie ein Tag: Morgen, Mittag, Abend. <b>F</b>rühmittelalter = <b>F</b>ranken (Merowinger, Karolinger). Die <b>H</b>absburger stehen am Ende. Und: feudum, fihu, <b>Vieh</b>: Wer Vieh hatte, war reich.</div>
<div class="box tip"><span class="t">🏠 Bild im Kopf</span>Die Stände sind wie ein Haus mit drei Stockwerken, aber <b>ohne Treppe</b>: oben wird gebetet (Klerus), in der Mitte geschützt und gekämpft (Adel), unten gearbeitet (Bauern, Bürger). In welchem Stock du geboren wirst, da bleibst du.</div>
`,
    video: [
      { intro: true, say: 'Das Mittelalter: rund tausend Jahre europäische Geschichte. Was hat diese Zeit geprägt?' },
      { big: 'ca. 500 bis 1500\nzwischen Antike und Neuzeit', say: 'Das Mittelalter liegt zwischen Antike und Neuzeit, ungefähr von 500 bis 1500.' },
      { big: 'feudum = Lehen\nfihu = Vieh', say: 'Das Wort feudal kommt von feudum, Lehen, das Verliehene, und von fihu, Vieh. Vieh bedeutete Reichtum.' },
      { d: 'staende', hl: ['klerus'], say: 'Die Gesellschaft war in Stände geteilt. Der Klerus, das sind die Kirchenleute: vom Kaplan bis zum Papst, dazu Mönche und Äbte.' },
      { d: 'staende', hl: ['adel'], say: 'Der Adel: vom einfachen Ritter über Graf, Herzog und König bis zum Kaiser.' },
      { d: 'staende', hl: ['dritter'], say: 'Und die große Mehrheit: Bauern, Handwerker, Bürger und Kaufleute. Aufsteigen war kaum möglich.' },
      { big: 'Glaube · Einheit der Kirche\nUniversalkaiser', say: 'Geprägt war das Mittelalter vom christlichen Glauben, von der Idee der Einheit der Kirche nach Augustinus, und von der Idee des Universalkaisers.' },
      { big: '1054\ndas große Schisma', say: 'Seit dem großen Schisma 1054 sind die katholische Westkirche und die orthodoxe Ostkirche getrennt, bis heute.' },
      { d: 'dynastien', hl: ['fma', 'hma', 'sma'], say: 'Man teilt das Mittelalter in Frühmittelalter, Hochmittelalter und Spätmittelalter.' },
      { d: 'dynastien', hl: ['merowinger', 'karolinger', 'ottonen', 'salier', 'staufer', 'habsburger'], say: 'Oder nach den Herrscherfamilien: Merowinger und Karolinger im Frühmittelalter, Ottonen, Salier und Staufer im Hochmittelalter, die Habsburger im Spätmittelalter.' },
    ],
    yt: [
      { title: 'Videos: Mittelalter einfach erklärt', ch: 'YouTube-Suche (MrWissen2go, simpleclub …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Mittelalter+einfach+erkl%C3%A4rt' },
      { title: 'Videos: Ständegesellschaft im Mittelalter', ch: 'YouTube-Suche', kind: 'search', url: 'https://www.youtube.com/results?search_query=St%C3%A4ndegesellschaft+Mittelalter+erkl%C3%A4rt' },
      { title: 'Mittelalter', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: LINK.mittelalter },
    ],
    qs: [
      [H(P.MA),
        F('Von wann bis wann dauerte das Mittelalter ungefähr?', '500 bis 1500', ['500–1500', 'ca. 500 bis 1500', '500-1500', 'von 500 bis 1500'], ['476 bis 1054', '800 bis 1200', '1000 bis 2000'], 'Zwischen Antike und Neuzeit.'),
        MC('Zwischen welchen Epochen liegt das Mittelalter?', 'zwischen Antike und Neuzeit', ['zwischen Steinzeit und Antike', 'zwischen Neuzeit und Gegenwart', 'zwischen Bronzezeit und Eisenzeit'], '„Mittel“-Alter.'),
        MC('Wie sahen die Menschen damals ihre eigene Zeit?', 'als christliche Zeit, die bis zum Weltende (Jüngster Tag) dauert', ['als „mittlere“ Zeit zwischen zwei Epochen', 'als dunkles Zeitalter', 'als Neuzeit'], 'Lateinisch: aetas christiana.'),
        TF('Die Menschen im Mittelalter wussten, dass sie im „Mittelalter“ lebten.', false, 'Sie hielten ihre Zeit für die christliche Zeit bis zum Weltende (aetas christiana).'),
        F('Was bedeutet das lateinische Wort „feudum“?', 'Lehen', ['das Lehen', 'das Verliehene'], ['Vieh', 'Kaiser', 'Kirche'], 'Davon kommt „feudal“.'),
        F('Was bedeutet das althochdeutsche Wort „fihu“?', 'Vieh', ['das Vieh'], ['Lehen', 'Kirche', 'Feld'], 'Vieh = Lehengut = Reichtum.'),
        MC('Welche Staaten entstanden im Mittelalter?', 'christliche Feudalstaaten', ['Demokratien', 'römische Provinzen', 'Stadtstaaten nach griechischem Vorbild'], 'Aus romanischen, germanischen, keltischen und slawischen Völkern.'),
      ],
      [H(P.MA),
        k('ma-label', LABEL('staende', 'all', 'Beschrifte die drei Stände.')),
        k('ma-sort', SORT('Zu welchem Stand gehört diese Person?', ['Klerus', 'Adel', 'Bauern, Bürger …'], [['Bischof', 0], ['Mönch', 0], ['Papst', 0], ['Abt', 0], ['Ritter', 1], ['Graf', 1], ['Herzog', 1], ['Kaiser', 1], ['Bauer', 2], ['Handwerker', 2], ['Kaufmann', 2]], 'Der Kaiser gehört zum Adel, der Papst zum Klerus.')),
        F('Wie nennt man die Kirchenleute als Stand?', 'Klerus', ['der Klerus', 'Geistliche'], ['Adel', 'Bürger', 'Patrizier'], 'Vom Kaplan bis zum Papst.'),
        MC('Wer war der einfachste Adelige?', 'der Ritter', ['der Graf', 'der Baron', 'der Herzog'], 'Ritter = einfacher Adel.'),
        TF('Im Mittelalter konnte man leicht in einen höheren Stand aufsteigen.', false, 'Die Ständegesellschaft war starr. Aufsteigen war kaum möglich.'),
        TF('Die Einteilung in drei Stände ist eine starke Vereinfachung der Wirklichkeit.', true),
        MC('Warum nennt man die Ständegesellschaft „starr“?', 'Weil man kaum in einen höheren Stand aufsteigen konnte', ['Weil alle gleich viel besaßen', 'Weil es keinen König gab', 'Weil man den Stand frei wählen durfte'], 'Wie im antiken Rom.'),
      ],
      [H(P.MA),
        F('Welche Sprache war die gemeinsame Kultur- und Bildungssprache?', 'Latein', ['Lateinisch'], ['Griechisch', 'Deutsch', 'Französisch'], 'Bis heute Sprache der katholischen Kirche.'),
        F('Auf wen geht die Idee der Einheit der Kirche zurück?', 'Augustinus', ['den heiligen Augustinus', 'Augustinus von Hippo'], ['Karl den Großen', 'Papst Leo III.', 'Kolumban'], 'Kirchenlehrer und Heiliger.'),
        MC('Wie heißt das Buch des Augustinus?', '„De civitate Dei“ (Vom Gottesstaat)', ['„Nibelungenlied“', '„Apokalypse“', '„Imperator Caesar Augustus“'], 'Darin geht es um die Einheit der Kirche.'),
        F('In welchem Jahr zerbrach die Einheit der Kirche (großes Schisma)?', '1054', ['im Jahr 1054'], ['1453', '800', '962'], 'Seitdem getrennt: Westkirche und Ostkirche.'),
        MC('Welche Kirchen trennten sich 1054?', 'die römisch-katholische Westkirche und die orthodoxe Ostkirche', ['die evangelische und die katholische Kirche', 'die Kirche in Rom und die in Pavia', 'die Kirche der Franken und die der Sachsen'], 'Der Bruch besteht bis heute.'),
        MC('Was ist ein Universalkaiser?', 'Ein Kaiser als Herrscher über alle, von Gott bestimmt und von der Kirche eingesetzt', ['Ein Kaiser, der vom Volk gewählt wird', 'Ein Kaiser nur für eine Stadt', 'Ein König ohne Krone'], '„Gesalbt und gekrönt“.'),
        MULTI('Wer konnte die Idee des Universalkaisers wirklich umsetzen?', ['Karl der Große', 'Otto I.'], ['Heinrich I.', 'Chlodwig I.', 'Odoaker'], 'Nur wenigen gelang das.'),
        F('Bis wann hielt sich die Idee des Kaisertums?', '1918', ['bis 1918'], ['1500', '1453', '1806'], 'Nach dem Ersten Weltkrieg wurde Karl I. von Österreich abgesetzt.'),
        F('Wie hieß der letzte Kaiser, der 1918 abgesetzt wurde?', 'Karl I. von Österreich', ['Karl I.', 'Karl I', 'Kaiser Karl'], ['Otto I.', 'Karl der Große', 'Franz Joseph'], 'Haus Habsburg-Lothringen.'),
        k('ma-multi', MULTI('Was prägte das Mittelalter? (laut Heft)', ['der christliche Glaube', 'die Stände', 'die Idee der Einheit der Kirche', 'die Idee des Universalkaisers'], ['die Demokratie', 'die Industrie', 'die Gleichheit aller Menschen'])),
        TF('Augustinus war Bischof von Rom.', false, 'Augustinus war Bischof von Hippo in Nordafrika. Bischof von Rom ist der Papst.'),
      ],
      [H(P.EIN),
        k('ein-label', LABEL('dynastien', 'all', 'Beschrifte die Abschnitte und die Herrscherfamilien.')),
        ORDER('Bring die Abschnitte des Mittelalters in die richtige Reihenfolge.', ['Frühmittelalter', 'Hochmittelalter', 'Spätmittelalter']),
        k('ein-sort', SORT('In welchen Abschnitt gehört die Herrscherfamilie?', ['Frühmittelalter', 'Hochmittelalter', 'Spätmittelalter'], [['Merowinger', 0], ['Karolinger', 0], ['Ottonen', 1], ['Salier', 1], ['Staufer', 1], ['Habsburger', 2]], 'FMA: Franken. HMA: Ottonen, Salier, Staufer. SMA: Habsburger.')),
        k('ein-order', ORDER('Bring die Herrscherfamilien in die richtige Reihenfolge.', ['Merowinger', 'Karolinger', 'Ottonen', 'Salier', 'Staufer', 'Habsburger'])),
        F('Welche zwei Dynastien bilden zusammen das Frankenreich?', 'Merowinger und Karolinger', ['Merowinger, Karolinger', 'Karolinger und Merowinger'], ['Ottonen und Salier', 'Staufer und Habsburger', 'Salier und Staufer'], 'Beide im Frühmittelalter.'),
        MATCH('Ordne die Abkürzung zu.', [['FMA', 'Frühmittelalter'], ['HMA', 'Hochmittelalter'], ['SMA', 'Spätmittelalter']]),
        MC('Wie nennt man eine Herrscherfamilie?', 'Dynastie', ['Epoche', 'Stand', 'Mark'], 'Zum Beispiel die Karolinger.'),
        PICK('dynastien', 'Welche Herrscherfamilie ist hier markiert?', 'Ottonen', ['Salier', 'Karolinger', 'Staufer'], '919–1024.', { hl: ['ottonen'] }),
      ],
    ],
  },
  /* ================================================================ */
  {
    id: 'franken', title: 'Das Reich der Franken: Merowinger und Karolinger', short: 'Franken', color: '#2b8a3e', icon: '⚔️', page: 'Heftseite Reich der Franken',
    story: 'Aus dem Frankenreich entstehen später Frankreich, Deutschland und Italien. Hier lernst du die zwei Königsfamilien und wie der Hausmeier zum König wurde.',
    learn: `
<h2>Ein neuer Mitbewerber</h2>
<p>Im Kampf um die Macht zwischen Italien (römische Patrizier, Papst, Langobarden) und Byzanz trat ein neuer Mitbewerber auf: das <span class="k">Frankenreich</span>. Es prägte Europa, denn aus ihm entstanden <b>Frankreich, Deutschland und Italien</b>.</p>
<h3>Wer waren die Franken?</h3>
<p>Verschiedene germanische Stämme, die Rom im <b>4. Jahrhundert in Gallien</b> ansiedelte. Sie vermischten sich mit der keltischen und romanischen Bevölkerung. Zwei Familien (Dynastien) wurden mächtig: die <b>Merowinger</b> und die <b>Karolinger</b>.</p>
<h2>Die Merowinger</h2>
<ul>
<li>Königsnamen: <b>Chlodwig, Dagobert, Childerich</b>.</li>
<li><b>Chlodwig I. (482–511)</b> vereinte die fränkischen Stämme, indem er alle Gegner und Konkurrenten <b>umbrachte</b>. Er eroberte große Teile des heutigen Frankreichs und Deutschlands.</li>
<li>Er nahm den <b>christlichen Glauben</b> an, weil er für die Verwaltung die bereits christliche <b>kelto-romanische Bevölkerung</b> brauchte.</li>
<li>Ständige <b>Machtkämpfe und Morde</b> schwächten die Merowinger so sehr, dass eine andere Familie an die Macht kam.</li>
</ul>
<h2>Die Karolinger</h2>
<ul>
<li>Sie waren <span class="k">Hausmeier</span> (lat. <i>major domus</i> = Hausoberster, daher der Name „Meier“), die höchsten Verwaltungsbeamten im Merowingerreich.</li>
<li><b>Karl Martell</b> galt als Held: <b>732</b> besiegte er in der Schlacht bei <b>Tours und Poitiers</b> die nach Westeuropa vordringenden <b>Araber</b>.</li>
<li>Sein Sohn <b>Pippin</b> schob den letzten Merowingerkönig <b>Childerich III.</b> in ein Kloster ab und ließ sich <b>751</b> selbst zum König wählen.</li>
</ul>
<h2>Der Machtwechsel</h2>
<div class="figure" data-diagram="franken"></div>
<div class="box merk"><span class="t">💡 Merksatz</span><b>Martell</b> heißt „Hammer“: Karl Martell hämmerte 732 die Araber zurück. Ein Meier ist bis heute ein Verwalter, daher der Name <b>Hausmeier</b>.</div>
<div class="box tip"><span class="t">🏢 Bild im Kopf</span>Wie in einer Firma: Der Chef (Merowinger-König) ist schwach, der Geschäftsführer (Hausmeier) macht die eigentliche Arbeit. Irgendwann setzt der Geschäftsführer den Chef vor die Tür und übernimmt die Firma selbst.</div>
<div class="box fix"><span class="t">⚠️ Rotstift</span>Im Heft steht „Schlacht von Portier 732“. Richtig: Schlacht bei <b>Tours und Poitiers</b> (in Frankreich).</div>
`,
    video: [
      { intro: true, say: 'Aus einem Haufen germanischer Stämme wird das mächtigste Reich Europas: das Frankenreich.' },
      { big: 'Frankenreich →\nFrankreich · Deutschland · Italien', say: 'Aus dem Frankenreich entstanden später Frankreich, Deutschland und Italien.' },
      { d: 'franken', hl: ['chlodwig'], say: 'Der Merowinger Chlodwig der Erste, König von 482 bis 511, vereinte die Franken. Er brachte alle Konkurrenten um und wurde Christ, weil er die christliche Bevölkerung für die Verwaltung brauchte.' },
      { d: 'franken', hl: ['schwach'], say: 'Danach schwächten Machtkämpfe und Morde die Merowinger.' },
      { big: 'Hausmeier = major domus\nhöchster Verwaltungsbeamter', say: 'Die eigentliche Macht hatten die Hausmeier, die höchsten Verwaltungsbeamten. Major domus heißt Hausoberster.' },
      { d: 'franken', hl: ['martell'], say: 'Der Hausmeier Karl Martell besiegte 732 bei Tours und Poitiers die Araber.' },
      { d: 'franken', hl: ['pippin'], say: 'Sein Sohn Pippin schickte den letzten Merowinger, Childerich den Dritten, ins Kloster und wurde 751 König. Jetzt herrschen die Karolinger.' },
      { d: 'franken', hl: ['karl'], say: 'Pippins Sohn ist Karl der Große.' },
    ],
    yt: [
      { title: 'Videos: Merowinger und Karolinger', ch: 'YouTube-Suche (MrWissen2go, simpleclub …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Merowinger+und+Karolinger+erkl%C3%A4rt' },
      { title: 'Videos: Chlodwig Taufe Frankenreich', ch: 'YouTube-Suche', kind: 'search', url: 'https://www.youtube.com/results?search_query=Chlodwig+Frankenreich+erkl%C3%A4rt' },
      { title: 'Merowinger', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: LINK.merowinger },
    ],
    qs: [
      [H(P.FRK),
        MULTI('Welche heutigen Länder entstanden aus dem Frankenreich?', ['Frankreich', 'Deutschland', 'Italien'], ['England', 'Spanien', 'Ungarn'], 'Darum prägte das Frankenreich Europa.'),
        MC('Wo siedelte Rom im 4. Jahrhundert die fränkischen Stämme an?', 'in Gallien', ['in Britannien', 'in Afrika', 'in Böhmen'], 'Dort vermischten sie sich mit Kelten und Romanen.'),
        MC('Mit wem kämpfte das Frankenreich um die Macht?', 'mit Italien (Patrizier, Papst, Langobarden) und Byzanz', ['mit den Hunnen und Vandalen', 'mit England und Spanien', 'mit den Habsburgern'], 'Es trat als neuer Mitbewerber auf.'),
        MATCH('Ordne zu.', [['Merowinger', 'erste Königsfamilie der Franken'], ['Karolinger', 'zweite Königsfamilie, ab 751'], ['Hausmeier', 'höchster Verwaltungsbeamter']]),
      ],
      [H(P.FRK),
        F('Welcher Merowinger vereinte die fränkischen Stämme?', 'Chlodwig I.', ['Chlodwig', 'Chlodwig I'], ['Karl Martell', 'Pippin', 'Childerich III.'], 'Er regierte 482–511.'),
        F('Wann regierte Chlodwig I.?', '482–511', ['482 bis 511', '482-511', 'von 482 bis 511'], ['768–814', '919–936', '476–526'], 'Ein Merowinger.'),
        MC('Wie vereinte Chlodwig die fränkischen Stämme?', 'Er brachte alle Gegner und Konkurrenten um', ['Durch Heiraten', 'Durch eine Wahl', 'Durch einen Vertrag mit Rom'], 'Ein brutaler Weg zur Macht.'),
        k('frk-christ', MC('Warum nahm Chlodwig den christlichen Glauben an?', 'Weil er für die Verwaltung die bereits christliche kelto-romanische Bevölkerung brauchte', ['Weil der Papst es befahl', 'Weil er Mönch werden wollte', 'Weil die Hunnen Christen waren'], 'Ein politischer Grund.')),
        MULTI('Welche Namen sind Königsnamen der Merowinger?', ['Chlodwig', 'Dagobert', 'Childerich'], ['Pippin', 'Otto', 'Lothar'], 'Pippin war schon ein Karolinger.'),
        TF('Ständige Machtkämpfe und Morde schwächten die Merowinger.', true),
      ],
      [H(P.FRK),
        F('Wie nennt man den höchsten Verwaltungsbeamten im Merowingerreich?', 'Hausmeier', ['Hausmeier', 'der Hausmeier', 'major domus', 'Majordomus'], ['Truchsess', 'Herzog', 'Kurfürst'], 'Lateinisch major domus = Hausoberster.'),
        MC('Was bedeutet „major domus“?', 'Hausoberster', ['großes Haus', 'König der Franken', 'oberster Priester'], 'Daher der Name „Meier“.'),
        F('Welcher Hausmeier besiegte 732 die Araber?', 'Karl Martell', ['Martell'], ['Pippin', 'Karl der Große', 'Chlodwig'], 'Er galt als Held.'),
        F('Wo besiegte Karl Martell 732 die Araber?', 'bei Tours und Poitiers', ['Tours und Poitiers', 'Poitiers', 'Tours'], ['auf dem Lechfeld', 'bei Verdun', 'bei Pavia'], 'Nicht „Portier“.'),
        F('In welchem Jahr war die Schlacht bei Tours und Poitiers?', '732', ['im Jahr 732'], ['751', '800', '955'], 'Karl Martell gegen die Araber.'),
        MC('Gegen wen kämpfte Karl Martell 732?', 'gegen die nach Westeuropa vordringenden Araber', ['gegen die Ungarn', 'gegen die Sachsen', 'gegen die Hunnen'], 'Bei Tours und Poitiers.'),
        F('Wer wurde 751 König der Franken?', 'Pippin', ['Pippin der Jüngere', 'Pippin der Kurze'], ['Karl Martell', 'Karl der Große', 'Childerich III.'], 'Sohn Karl Martells.'),
        F('Wie hieß der letzte Merowingerkönig?', 'Childerich III.', ['Childerich', 'Childerich III'], ['Chlodwig I.', 'Dagobert', 'Pippin'], 'Pippin schob ihn ins Kloster ab.'),
        MC('Was machte Pippin mit dem letzten Merowingerkönig?', 'Er schob ihn in ein Kloster ab', ['Er ließ ihn zum Kaiser krönen', 'Er machte ihn zum Hausmeier', 'Er schickte ihn nach Byzanz'], 'Danach ließ Pippin sich 751 zum König wählen.'),
        k('frk-label', LABEL('franken', 'all', 'Beschrifte den Machtwechsel im Frankenreich.')),
        k('frk-order', ORDER('Bring in die richtige Reihenfolge.', ['Chlodwig I. vereint die Franken', 'Machtkämpfe schwächen die Merowinger', 'Karl Martell siegt bei Tours und Poitiers (732)', 'Pippin wird König (751)', 'Karl der Große regiert (ab 768)'])),
        CLOZE('Lückentext: Karolinger', 'Die Karolinger waren {Hausmeier}, also die höchsten Verwaltungsbeamten. {Karl Martell} besiegte {732} die Araber. Sein Sohn {Pippin} wurde {751} König.', ['Chlodwig', '800', 'Kämmerer']),
        k('frk-erkl', EXPLAIN('Erkläre, wie die Karolinger die Merowinger ablösten.', ['Merowinger durch Machtkämpfe und Morde geschwächt', 'Karolinger waren Hausmeier (höchste Verwaltungsbeamte)', 'Karl Martell: Held, Sieg 732 bei Tours und Poitiers', 'Pippin schiebt Childerich III. ins Kloster ab', '751 lässt Pippin sich zum König wählen'], 'Die Merowinger wurden durch ständige Machtkämpfe und Morde geschwächt. Die eigentliche Macht hatten die Hausmeier aus der Familie der Karolinger. Karl Martell wurde als Held gefeiert, weil er 732 bei Tours und Poitiers die Araber besiegte. Sein Sohn Pippin schob den letzten Merowinger Childerich III. ins Kloster ab und ließ sich 751 zum König wählen.')),
      ],
    ],
  },
  /* ================================================================ */
  {
    id: 'karl', title: 'Karl der Große: Eroberer, Kaiser, Verwalter', short: 'Karl der Große', color: '#1971c2', icon: '👑', page: 'Heftseite Karl der Große',
    story: 'Karl eroberte ein riesiges Reich, wurde an Weihnachten 800 Kaiser und regierte ohne Hauptstadt: von unterwegs, mit Tross und Pfalzen.',
    learn: `
<h2>Karl der Große</h2>
<p>Sohn König Pippins, regierte <b>768–814</b>. Eine der eindrucksvollsten Herrschergestalten der europäischen Geschichte.</p>
<h3>Der Eroberer</h3>
<p>In <b>über 60 Feldzügen</b> unterwarf er <b>Langobarden, Bayern, Sachsen und Awaren</b>. Die unterworfenen germanischen und slawischen Stämme wurden teils mit <b>Zwang christianisiert</b>. Den Sachsen verbot er die Menschenopfer.</p>
<h3>Der Kaiser</h3>
<p>Am <b>Weihnachtstag 800</b> krönte ihn <b>Papst Leo III.</b> zum Kaiser. Zur germanischen Königswürde kam der lateinische Titel <b>„Imperator Caesar Augustus“</b>. Mit Karl war das mittelalterliche Ideal des <span class="k">Universalherrschers</span> erreicht. Das Frankenreich hatte seine größte Ausdehnung.</p>
<h2>So verwaltete Karl sein Reich</h2>
<div class="figure" data-diagram="hof"></div>
<div class="tablewrap"><table>
<tr><th>Bereich</th><th>Was Karl tat</th></tr>
<tr><td><b>Sprache und Schrift</b></td><td>Er reformierte die Schrift: die <b>karolingische Minuskel</b>. Er selbst konnte nicht schreiben.</td></tr>
<tr><td><b>Handel</b></td><td>Er vereinheitlichte <b>Münzen, Maße und Gewichte</b> und förderte so Handel und Märkte.</td></tr>
<tr><td><b>Hofämter</b></td><td>Besonders vertrauenswürdige Adelige erhielten hohe Ämter: <b>Truchsess, Kämmerer, Mundschenk</b>.</td></tr>
<tr><td><b>Hofkapelle</b></td><td>Kleriker (Geistliche, Hofkapläne) kümmerten sich um Gottesdienste, Kirchenmusik und das Ausstellen von <b>Urkunden</b>.</td></tr>
</table></div>
<h2>Reisekönigtum: Tross und Pfalz</h2>
<p>Der Hof der mittelalterlichen Herrscher war an <b>keinen festen Ort</b> gebunden. Es gab nur wenige Straßen und Brücken, dafür viele unpassierbare Wälder und Sümpfe. Aus einer Hauptstadt zu regieren war deshalb nicht möglich.</p>
<ul>
<li><b>Der Tross</b> (Kaiserzug): Der König zog mit seinem <b>Gefolge</b> (Ritter und Kämpfer) und dem <b>Hof</b> (Bedienstete, Frauen, Kinder) umher und erledigte vor Ort die Regierungsgeschäfte: Gericht halten, Kriege führen, Ämter verteilen.</li>
<li><b>Die Pfalzen</b>: die Regierungsorte, an denen der Tross Station machte, zum Beispiel <b>Aachen, Speyer, Worms, Waiblingen</b>.</li>
</ul>
<div class="box merk"><span class="t">💡 Merksatz</span>Kaiserkrönung <b>an Weihnachten 800</b>: ein Geschenk mit runder Zahl. Karl regiert 768–814, genau <b>46 Jahre</b>.</div>
<div class="box tip"><span class="t">🎸 Bild im Kopf</span>Reisekönigtum ist wie eine Tournee: Der König zieht mit seiner Crew (Tross) von Halle zu Halle (Pfalz) und „tritt dort auf“: Er hält Gericht und verteilt Ämter. Die Hofämter sind sein Team: Truchsess für die Tafel, Kämmerer für den Schatz, Mundschenk für die Getränke.</div>
`,
    video: [
      { intro: true, say: 'Karl der Große: Eroberer, Kaiser und Verwalter eines riesigen Reiches.' },
      { big: '768 – 814', say: 'Karl, der Sohn Pippins, regierte von 768 bis 814.' },
      { big: 'über 60 Feldzüge\nLangobarden · Bayern · Sachsen · Awaren', say: 'In über 60 Feldzügen unterwarf er Langobarden, Bayern, Sachsen und Awaren. Viele wurden mit Zwang christianisiert.' },
      { big: 'Weihnachten 800\nPapst Leo III.', say: 'Am Weihnachtstag 800 krönte ihn Papst Leo der Dritte zum Kaiser. Sein Titel: Imperator Caesar Augustus.' },
      { d: 'hof', hl: ['truchsess', 'kaemmerer', 'mundschenk'], say: 'Für die Verwaltung gab Karl vertrauenswürdigen Adeligen hohe Hofämter: Truchsess, Kämmerer und Mundschenk.' },
      { d: 'hof', hl: ['hofkapelle'], say: 'In der Hofkapelle kümmerten sich Geistliche um Gottesdienste, Kirchenmusik und Urkunden.' },
      { big: 'karolingische Minuskel\nMünzen · Maße · Gewichte', say: 'Karl reformierte die Schrift, die karolingische Minuskel, obwohl er selbst nicht schreiben konnte. Und er vereinheitlichte Münzen, Maße und Gewichte.' },
      { d: 'hof', hl: ['tross', 'pfalz'], say: 'Eine Hauptstadt gab es nicht. Der König zog mit seinem Tross von Pfalz zu Pfalz, zum Beispiel nach Aachen, Speyer, Worms und Waiblingen.' },
    ],
    yt: [
      { title: 'Videos: Karl der Große einfach erklärt', ch: 'YouTube-Suche (MrWissen2go, simpleclub …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Karl+der+Gro%C3%9Fe+einfach+erkl%C3%A4rt' },
      { title: 'Videos: Reisekönigtum Pfalz Mittelalter', ch: 'YouTube-Suche', kind: 'search', url: 'https://www.youtube.com/results?search_query=Reisek%C3%B6nigtum+Pfalz+Mittelalter' },
      { title: 'Karl der Große', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: LINK.karl },
    ],
    qs: [
      [H(P.KARL),
        F('Wann regierte Karl der Große?', '768–814', ['768 bis 814', '768-814', 'von 768 bis 814'], ['482–511', '919–936', '751–800'], 'Genau 46 Jahre.'),
        F('Wessen Sohn war Karl der Große?', 'Pippin', ['Pippins', 'König Pippin', 'Sohn von Pippin'], ['Karl Martell', 'Chlodwig', 'Ludwig'], 'Pippin wurde 751 König.'),
        MC('Wie viele Feldzüge führte Karl ungefähr?', 'über 60', ['etwa 5', 'genau 12', 'über 600'], 'Er unterwarf viele Völker.'),
        k('karl-multi', MULTI('Welche Völker unterwarf Karl?', ['Langobarden', 'Bayern', 'Sachsen', 'Awaren'], ['Ungarn', 'Vandalen', 'Hunnen'], 'Die Ungarn besiegte erst Otto I. 955.')),
        MC('Was verbot Karl den Sachsen?', 'die Menschenopfer', ['den Handel', 'die Jagd', 'das Schreiben'], 'Sie wurden teils mit Zwang christianisiert.'),
        F('Wann wurde Karl zum Kaiser gekrönt?', 'Weihnachten 800', ['800', 'im Jahr 800', '25. Dezember 800', 'Weihnachtstag 800'], ['Ostern 768', 'Weihnachten 814', '751'], 'Am Weihnachtstag.'),
        F('Welcher Papst krönte Karl zum Kaiser?', 'Leo III.', ['Papst Leo III.', 'Leo', 'Leo III'], ['Gregor I.', 'Leo I.', 'Augustinus'], 'Am Weihnachtstag 800.'),
        MC('Welchen lateinischen Titel bekam Karl?', 'Imperator Caesar Augustus', ['Rex Francorum Magnus', 'Major domus', 'Pater patriae'], 'Zur germanischen Königswürde dazu.'),
        TF('Karl der Große konnte selbst nicht schreiben.', true, '', 'Trotzdem reformierte er die Schrift.'),
        MC('Welches Ideal war mit Karl erreicht?', 'das Ideal des Universalherrschers', ['das Ideal der Demokratie', 'das Ideal des Wahlkönigtums', 'das Ideal der Ständegleichheit'], 'Das Frankenreich hatte seine größte Ausdehnung.'),
      ],
      [H(P.KARL),
        k('karl-label', LABEL('hof', 'all', 'Beschrifte: So regierte Karl der Große.')),
        F('Wie heißt die Schrift, die Karl einführte?', 'karolingische Minuskel', ['Karolingische Minuskel', 'Minuskel'], ['Keilschrift', 'Runenschrift', 'Fraktur'], 'Eine Reform von Sprache und Schrift.'),
        MULTI('Was vereinheitlichte Karl, um den Handel zu fördern?', ['Münzen', 'Maße', 'Gewichte'], ['Sprachen', 'Religionen', 'Steuern auf Brot'], 'Das förderte Handel und Märkte.'),
        k('karl-hof', MULTI('Welche sind Hofämter?', ['Truchsess', 'Kämmerer', 'Mundschenk'], ['Hausmeier', 'Kurfürst', 'Diakon'], 'Für besonders vertrauenswürdige Adelige.')),
        MC('Wer bekam die hohen Hofämter?', 'besonders vertrauenswürdige Adelige', ['Bauern aus dem Tross', 'Mönche aus St. Gallen', 'gewählte Bürger'], 'Truchsess, Kämmerer, Mundschenk.'),
        F('Wie heißt die Gruppe der Geistlichen am Hof?', 'Hofkapelle', ['die Hofkapelle', 'Hofkapläne'], ['Hofamt', 'Pfalz', 'Tross'], 'Kleriker, Hofkapläne.'),
        MULTI('Worum kümmerte sich die Hofkapelle?', ['Gottesdienste', 'Kirchenmusik', 'Ausstellen von Urkunden'], ['Kriege führen', 'Münzen prägen', 'Getränke'], 'Kleriker konnten lesen und schreiben.'),
        k('karl-match', MATCH('Ordne den Bereich zu.', [['Schrift', 'karolingische Minuskel'], ['Handel', 'Münzen, Maße, Gewichte'], ['Hofämter', 'Truchsess, Kämmerer, Mundschenk'], ['Hofkapelle', 'Gottesdienst, Urkunden']])),
      ],
      [H(P.KARL),
        F('Wie nennt man den Kaiserzug, mit dem der König umherzog?', 'Tross', ['der Tross', 'Troß', 'Kaiserzug'], ['Pfalz', 'Hofkapelle', 'Mark'], 'Gefolge und Hof zogen mit.'),
        F('Wie heißen die Regierungsorte, an denen der Tross Station machte?', 'Pfalzen', ['Pfalz', 'Kaiserpfalzen', 'Königspfalzen'], ['Marken', 'Klöster', 'Herzogtümer'], 'Zum Beispiel Aachen.'),
        k('karl-pfalz', MULTI('Welche Orte sind Pfalzen aus dem Heft?', ['Aachen', 'Speyer', 'Worms', 'Waiblingen'], ['Pavia', 'Toulouse', 'Karthago'])),
        k('karl-warum', MC('Warum gab es keine Hauptstadt?', 'Es gab nur wenige Straßen und Brücken, dafür viele unpassierbare Wälder und Sümpfe', ['Weil Karl das Reisen liebte', 'Weil der Papst es verbot', 'Weil alle Städte zerstört waren'], 'Aus einer Hauptstadt zu regieren war nicht möglich.')),
        MULTI('Was erledigte der König vor Ort?', ['Gericht halten', 'Kriege führen', 'Ämter verteilen'], ['Schulen bauen', 'Steuern online zahlen'], 'Das sind die Regierungsgeschäfte.'),
        SORT('Gehört das zum Gefolge oder zum Hof?', ['Gefolge', 'Hof'], [['Ritter', 0], ['Kämpfer', 0], ['Bedienstete', 1], ['Frauen', 1], ['Kinder', 1]], 'Im Heft: Gefolge (Ritter und Kämpfer), Hof (Bedienstete, Frauen, Kinder).'),
        PICK('hof', 'Wie heißt der markierte Teil: der Regierungsort auf der Reise?', 'Pfalz', ['Tross', 'Hofkapelle', 'Mark'], 'Der Tross macht in der Pfalz Station.', { hl: ['pfalz'] }),
        k('karl-erkl', EXPLAIN('Erkläre das Reisekönigtum. Verwende die Begriffe Tross und Pfalz.', ['kein fester Ort, keine Hauptstadt', 'Grund: wenige Straßen und Brücken, Wälder und Sümpfe', 'Tross = Kaiserzug mit Gefolge und Hof', 'Pfalzen = Regierungsorte (z. B. Aachen)', 'vor Ort: Gericht halten, Kriege führen, Ämter verteilen'], 'Der König hatte keine Hauptstadt, weil es kaum Straßen und Brücken gab, dafür viele Wälder und Sümpfe. Deshalb zog er mit dem Tross, also mit seinem Gefolge und seinem Hof, durch das Reich. In den Pfalzen, zum Beispiel Aachen oder Worms, machte er Station und erledigte die Regierungsgeschäfte: Er hielt Gericht, führte Kriege und verteilte Ämter.')),
      ],
    ],
  },
  /* ================================================================ */
  {
    id: 'teilung', title: 'Das Ende des karolingischen Frankenreichs (843)', short: 'Verdun 843', color: '#e8590c', icon: '✂️', page: 'Heftseite Ende des Frankenreichs',
    story: 'Drei Enkel, drei Reiche: 843 wird Karls Reich geteilt. Daraus entstehen später Frankreich und Deutschland, und um die Mitte wird über 1000 Jahre gestritten.',
    learn: `
<h2>Drei Enkel, drei Reiche</h2>
<p>Karls großes, fast ganz Europa umfassendes Reich wurde im <span class="k">Vertrag von Verdun 843</span> unter seinen <b>Enkeln</b> in <b>drei Teile</b> geteilt.</p>
<div class="figure" data-diagram="verdun"></div>
<div class="tablewrap"><table>
<tr><th>Teil</th><th>Wer?</th><th>Was wurde daraus?</th></tr>
<tr><td><b>Westfrankenreich</b></td><td><b>Karl der Kahle</b></td><td>romanisch geprägte Sprache → <b>Frankreich</b></td></tr>
<tr><td><b>Mittelreich</b></td><td><b>Lothar</b></td><td>schmaler Keil zwischen Nordsee und Italien, u. a. Lothringen, Elsass, Burgund, Schweiz</td></tr>
<tr><td><b>Ostfrankenreich</b></td><td><b>Ludwig der Deutsche</b></td><td>germanisch geprägte Sprache → <b>Deutschland</b></td></tr>
</table></div>
<h2>Was wurde aus dem Mittelreich?</h2>
<p>Es wurde später zwischen dem Ost- und dem Westfrankenreich <b>aufgeteilt</b>. Um diese Länder, etwa <b>Elsass und Lothringen</b>, stritten Frankreich und Deutschland noch bis zum <b>Zweiten Weltkrieg</b>.</p>
<div class="box merk"><span class="t">💡 Merksatz</span><b>8 – 4 – 3</b>: Der Countdown endet bei 3, also <b>drei Teile</b>. Ludwig <b>der Deutsche</b> bekommt Deutschland, und Lothars Name steckt bis heute in <b>Lothringen</b>.</div>
<div class="box tip"><span class="t">👨‍👩‍👦 Bild im Kopf</span>Wie drei Geschwister, die ein Erbe teilen: Jeder bekommt ein Stück, aber um das mittlere Stück streiten sich die beiden anderen noch über 1000 Jahre.</div>
<div class="box fix"><span class="t">⚠️ Rotstift</span>Im Heft steht „kardinisches Frankenreich“, „Karl den Kalen“ und „Lotha“. Richtig: <b>karolingisches</b> Frankenreich (nach Karl dem Großen), <b>Karl der Kahle</b>, <b>Lothar</b>.</div>
`,
    video: [
      { intro: true, say: 'Was passiert mit einem riesigen Reich, wenn der große Kaiser tot ist? Es wird geteilt.' },
      { big: '843\nVertrag von Verdun', say: 'Im Vertrag von Verdun 843 teilen Karls Enkel das Frankenreich in drei Teile.' },
      { d: 'verdun', hl: ['west'], say: 'Das Westfrankenreich bekommt Karl der Kahle. Dort spricht man romanisch. Daraus entsteht Frankreich.' },
      { d: 'verdun', hl: ['ost'], say: 'Das Ostfrankenreich bekommt Ludwig der Deutsche. Dort spricht man germanisch. Daraus entsteht Deutschland.' },
      { d: 'verdun', hl: ['mitte'], say: 'Das Mittelreich bekommt Lothar: ein schmaler Keil von der Nordsee bis Italien, mit Lothringen, Elsass, Burgund und der Schweiz.' },
      { big: 'Elsass und Lothringen\nStreit bis zum 2. Weltkrieg', say: 'Das Mittelreich wurde später zwischen Ost und West aufgeteilt. Um Elsass und Lothringen stritten Frankreich und Deutschland noch bis zum Zweiten Weltkrieg.' },
    ],
    yt: [
      { title: 'Videos: Vertrag von Verdun 843 erklärt', ch: 'YouTube-Suche', kind: 'search', url: 'https://www.youtube.com/results?search_query=Vertrag+von+Verdun+843+erkl%C3%A4rt' },
      { title: 'Vertrag von Verdun', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: LINK.verdun },
    ],
    qs: [
      [H(P.VER),
        F('In welchem Jahr wurde das Frankenreich geteilt?', '843', ['im Jahr 843'], ['800', '814', '911'], 'Vertrag von Verdun.'),
        F('Wie heißt der Vertrag, mit dem das Frankenreich geteilt wurde?', 'Vertrag von Verdun', ['Verdun', 'Teilungsvertrag von Verdun'], ['Vertrag von Pavia', 'Vertrag von Aachen', 'Vertrag von Worms'], '843.'),
        MC('Wer teilte das Reich unter sich auf?', 'Karls Enkel', ['Karls Söhne', 'Karls Hausmeier', 'die Stammesherzöge'], 'Drei Enkel, drei Reiche.'),
        MC('In wie viele Teile wurde das Reich 843 geteilt?', 'drei', ['zwei', 'vier', 'acht'], '8 – 4 – 3: Der Countdown endet bei 3.'),
        k('ver-label', LABEL('verdun', 'all', 'Beschrifte die drei Teile des Frankenreichs.')),
        k('ver-match', MATCH('Wer bekam welches Reich?', [['Karl der Kahle', 'Westfrankenreich'], ['Lothar', 'Mittelreich'], ['Ludwig der Deutsche', 'Ostfrankenreich']])),
        MATCH('Was entstand daraus?', [['Westfrankenreich', 'Frankreich'], ['Ostfrankenreich', 'Deutschland']]),
        F('Wer bekam das Ostfrankenreich?', 'Ludwig der Deutsche', ['Ludwig'], ['Karl der Kahle', 'Lothar', 'Ludwig das Kind'], 'Daraus wurde Deutschland.'),
        F('Wer bekam das Westfrankenreich?', 'Karl der Kahle', ['Karl'], ['Lothar', 'Ludwig der Deutsche', 'Karl Martell'], 'Daraus wurde Frankreich.'),
        F('Wer bekam das Mittelreich?', 'Lothar', ['Lothar I.', 'Lothar I'], ['Ludwig der Deutsche', 'Karl der Kahle', 'Konrad'], 'Sein Name steckt in Lothringen.'),
        PICK('verdun', 'Welche Sprache war in diesem Teil geprägt?', 'romanisch', ['germanisch', 'slawisch', 'griechisch'], 'Im Westfrankenreich, daraus wurde Frankreich.', { hl: ['west'] }),
        TF('Im Ostfrankenreich sprach man eine romanisch geprägte Sprache.', false, 'Im Ostfrankenreich war die Sprache germanisch geprägt, im Westfrankenreich romanisch.'),
        MC('Welches Gebiet hat seinen Namen von Lothar?', 'Lothringen', ['Lombardei', 'Elsass', 'Burgund'], 'Lothar → Lothringen.'),
      ],
      [H(P.VER),
        k('ver-mitte', MULTI('Was gehörte unter anderem zum Mittelreich?', ['Lothringen', 'Elsass', 'Burgund', 'Schweiz'], ['Sachsen', 'Bayern', 'Britannien'], 'Ein schmaler Keil zwischen Nordsee und Italien.')),
        MC('Was geschah später mit dem Mittelreich?', 'Es wurde zwischen Ost- und Westfrankenreich aufgeteilt', ['Es wurde ein eigenes Kaiserreich bis heute', 'Es fiel an Byzanz', 'Es wurde an die Ungarn verloren'], 'Danach gab es lange Streit.'),
        MC('Bis wann stritten Frankreich und Deutschland um Gebiete wie Elsass und Lothringen?', 'bis zum Zweiten Weltkrieg', ['bis 911', 'bis zum Schisma 1054', 'bis 1453'], 'Über 1000 Jahre nach Verdun.'),
        CLOZE('Lückentext: Verdun', 'Im Vertrag von {Verdun} {843} wurde das Frankenreich unter Karls {Enkeln} geteilt. {Karl der Kahle} bekam das Westfrankenreich, daraus wurde {Frankreich}. {Ludwig der Deutsche} bekam das Ostfrankenreich, daraus wurde {Deutschland}. {Lothar} bekam das Mittelreich.', ['Söhnen', '800', 'Italien']),
        k('ver-erkl', EXPLAIN('Erkläre, was 843 mit dem Frankenreich passierte und welche Folgen das bis heute hat.', ['Vertrag von Verdun 843: Teilung unter Karls Enkeln in drei Reiche', 'West: Karl der Kahle → Frankreich (romanisch)', 'Ost: Ludwig der Deutsche → Deutschland (germanisch)', 'Mitte: Lothar, später zwischen Ost und West aufgeteilt', 'Streit um Elsass und Lothringen bis zum Zweiten Weltkrieg'], 'Im Vertrag von Verdun 843 teilten Karls Enkel das Frankenreich in drei Teile. Karl der Kahle bekam das romanisch geprägte Westfrankenreich, daraus wurde Frankreich. Ludwig der Deutsche bekam das germanisch geprägte Ostfrankenreich, daraus wurde Deutschland. Lothar bekam das Mittelreich, das später zwischen Ost und West aufgeteilt wurde. Um Gebiete wie Elsass und Lothringen stritten Frankreich und Deutschland noch bis zum Zweiten Weltkrieg.')),
      ],
    ],
  },
  /* ================================================================ */
  {
    id: 'ottonen', title: 'Das Reich der Ottonen und Salier', short: 'Ottonen', color: '#7048e8', icon: '🛡️', page: 'Heftseite Ottonen und Salier',
    story: 'Aus dem Ostfrankenreich wird das Deutsche Reich, und es holt sich die Kaiserkrone. Hier lernst du Wahlkönigtum, Marken, Lechfeld 955 und 962.',
    learn: `
<h2>Das Deutsche Reich im 10. Jahrhundert</h2>
<p>Aus dem Ostfrankenreich wird das Deutsche Reich. Es bestand aus <span class="k">Stammesherzogtümern</span>: <b>Sachsen, Friesland, Thüringen, Franken, Lothringen, Schwaben, Bayern, Kärnten</b>.</p>
<div class="figure" data-diagram="reich"></div>
<h3>Marken</h3>
<p><b>Marken</b> sind befestigte <b>Grenzgebiete</b> im Osten, die oft von den <b>Ungarn</b> überfallen wurden. Ein solches Grenzgebiet war die <b>Marchia Orientalis</b> („Ostmark“). Als die Ungarn besiegt waren, entstand daraus <b>Ostarrîchi</b>, das spätere <b>Österreich</b>.</p>
<h3>Wahlkönigtum</h3>
<p>Das Königtum war <b>nicht erblich</b>. Die mächtigsten Stammesherzöge <b>wählten</b> den König. Ab dem 13. Jahrhundert hießen sie <span class="k">Kurfürsten</span> (<i>küren</i> = wählen). Daraus entstand eine ständige <b>Rivalität</b>, ein Kampf um die Macht zwischen König und Stammesherzögen.</p>
<h2>Von Konrad zu Otto dem Großen</h2>
<div class="figure" data-diagram="ottonen"></div>
<div class="tablewrap"><table>
<tr><th>Jahr</th><th>Was geschah?</th></tr>
<tr><td><b>911</b></td><td>Ludwig das Kind stirbt. Die Herzöge wählen den Franken <b>Konrad</b>. Er hält sich nur 7 Jahre.</td></tr>
<tr><td><b>919–936</b></td><td>Die Sachsen kommen an die Macht: <b>Heinrich I.</b>, der erste Ottone.</td></tr>
<tr><td><b>936–973</b></td><td>Sein Sohn <b>Otto I. der Große</b>.</td></tr>
<tr><td><b>955</b></td><td>Sieg über die Ungarn in der <b>Schlacht auf dem Lechfeld</b>.</td></tr>
<tr><td><b>962</b></td><td><b>Otto I. wird Kaiser.</b></td></tr>
<tr><td><b>ab 1024</b></td><td>Auf die Ottonen folgen die <b>Salier</b>.</td></tr>
</table></div>
<p>Heinrich I. und Otto I. festigten ihre Macht <b>nach innen</b> gegen die Herzöge und behaupteten sich <b>nach außen</b> gegen die Ungarn. Nach der Niederlage auf dem Lechfeld zogen sich die Ungarn in ihr heutiges Gebiet zurück. Mit Ottos Kaiserkrönung ging das <b>römische Kaisertum</b> auf das Deutsche Reich über: Es nannte sich nun <b>römisches Reich</b> (später „Heiliges Römisches Reich“).</p>
<h2>Alles auf einen Blick</h2>
<div class="figure" data-diagram="zeit"></div>
<div class="box merk"><span class="t">💡 Merksatz</span><b>Kür</b> heißt Wahl, wie die Kür beim Eiskunstlauf: die frei gewählte Übung. <b>955</b> Lechfeld, und genau <b>7 Jahre später (962)</b> wird Otto Kaiser.</div>
<div class="box tip"><span class="t">🗳️ Bild im Kopf</span>Wahlkönigtum ist wie die Wahl zum Klassensprecher: Nicht der Sohn des alten Sprechers wird es automatisch, sondern es wird abgestimmt, hier von den mächtigsten Herzögen. Und danach streitet man, wer eigentlich mehr zu sagen hat.</div>
<div class="box fix"><span class="t">⚠️ Rotstift</span>Im Heft steht „Heinrich und Otto errangen beide die Kaiserwürde“. Richtig: Nur <b>Otto I.</b> wurde Kaiser (962). Heinrich I. blieb König. Außerdem: <b>Lechfeld</b> (nicht „Rochfeld“) und <b>Ottonen</b> (nicht „Otonen“).</div>
`,
    video: [
      { intro: true, say: 'Aus dem Ostfrankenreich wird das Deutsche Reich, und es holt sich die Kaiserkrone.' },
      { d: 'reich', hl: ['sachsen', 'friesland', 'thueringen', 'franken', 'lothringen', 'schwaben', 'bayern', 'kaernten'], say: 'Das Reich bestand aus Stammesherzogtümern: Sachsen, Friesland, Thüringen, Franken, Lothringen, Schwaben, Bayern und Kärnten.' },
      { d: 'reich', hl: ['ostmark'], say: 'Im Osten lagen Marken, befestigte Grenzgebiete gegen die Ungarn. Aus der Ostmark wurde später Ostarrichi, also Österreich.' },
      { big: 'Wahlkönigtum\nküren = wählen', say: 'Das Königtum war nicht erblich. Die mächtigsten Herzöge wählten den König. Später hießen sie Kurfürsten, von küren, wählen.' },
      { d: 'ottonen', hl: ['konrad'], say: '911 stirbt Ludwig das Kind. Die Herzöge wählen den Franken Konrad. Er hält sich nur sieben Jahre.' },
      { d: 'ottonen', hl: ['heinrich', 'otto'], say: '919 kommen die Sachsen an die Macht: Heinrich der Erste, der erste Ottone. Ihm folgt sein Sohn Otto der Große.' },
      { d: 'ottonen', hl: ['lechfeld'], say: '955 besiegt Otto die Ungarn in der Schlacht auf dem Lechfeld.' },
      { d: 'ottonen', hl: ['kaiser'], say: '962 wird Otto Kaiser. Nur Otto, nicht sein Vater Heinrich! Das römische Kaisertum geht auf das Deutsche Reich über.' },
      { d: 'ottonen', hl: ['salier'], say: 'Ab 1024 folgen auf die Ottonen die Salier.' },
      { big: '955 Lechfeld\n962 Otto wird Kaiser', say: 'Merke: 955 Lechfeld, sieben Jahre später, 962, wird Otto Kaiser.' },
    ],
    yt: [
      { title: 'Videos: Otto der Große und die Ottonen', ch: 'YouTube-Suche (MrWissen2go, simpleclub …)', kind: 'search', url: 'https://www.youtube.com/results?search_query=Otto+der+Gro%C3%9Fe+Ottonen+erkl%C3%A4rt' },
      { title: 'Videos: Schlacht auf dem Lechfeld 955', ch: 'YouTube-Suche', kind: 'search', url: 'https://www.youtube.com/results?search_query=Schlacht+auf+dem+Lechfeld+955' },
      { title: 'Ostarrîchi', ch: 'Wikipedia (Text, oft schwieriger)', kind: 'web', url: LINK.ostarrichi },
    ],
    qs: [
      [H(P.OTT),
        F('Woraus bestand das Deutsche Reich im 10. Jahrhundert?', 'aus Stammesherzogtümern', ['Stammesherzogtümer', 'Stammesherzogtümern', 'Herzogtümern'], ['aus Pfalzen', 'aus römischen Provinzen', 'aus Stadtstaaten'], 'Sachsen, Bayern, Schwaben …'),
        k('ott-multi', MULTI('Welche waren Stammesherzogtümer?', ['Sachsen', 'Friesland', 'Thüringen', 'Franken', 'Lothringen', 'Schwaben', 'Bayern', 'Kärnten'], ['Lombardei', 'Gallien', 'Böhmen'], 'Acht Stammesherzogtümer stehen im Heft.')),
        LABEL('reich', 'all', 'Beschrifte die Stammesherzogtümer und die Mark (Schema).'),
        F('Wie nennt man ein befestigtes Grenzgebiet?', 'Mark', ['Marken', 'die Mark', 'Grenzmark'], ['Pfalz', 'Herzogtum', 'Lehen'], 'Zum Beispiel die Ostmark.'),
        MC('Wer überfiel die Marken im Osten oft?', 'die Ungarn', ['die Araber', 'die Vandalen', 'die Franken'], 'Bis zur Schlacht auf dem Lechfeld 955.'),
        F('Wie hieß die Ostmark auf Latein?', 'Marchia Orientalis', ['Marcia Orientalis'], ['Ostarrîchi', 'Civitas Dei', 'Major domus'], '„Ostmark“.'),
        F('Wie hieß das Gebiet, aus dem das spätere Österreich entstand?', 'Ostarrîchi', ['Ostarrichi', 'Ostmark'], ['Lothringen', 'Kärnten', 'Pavia'], 'Aus der Ostmark wurde Ostarrîchi.'),
      ],
      [H(P.OTT),
        TF('Das Königtum im Deutschen Reich war erblich.', false, 'Es war ein Wahlkönigtum: Die mächtigsten Stammesherzöge wählten den König.'),
        F('Wer wählte den König?', 'die mächtigsten Stammesherzöge', ['Stammesherzöge', 'die Herzöge', 'Herzöge', 'die Kurfürsten'], ['der Papst', 'das Volk', 'die Bischöfe'], 'Wahlkönigtum.'),
        F('Wie hießen die Königswähler ab dem 13. Jahrhundert?', 'Kurfürsten', ['die Kurfürsten'], ['Hausmeier', 'Truchsesse', 'Patrizier'], 'Küren = wählen.'),
        F('Was bedeutet „küren“?', 'wählen', [], ['krönen', 'kämpfen', 'kaufen'], 'Wie die Kür beim Eiskunstlauf.'),
        MC('Was entstand aus dem Wahlkönigtum?', 'eine ständige Rivalität zwischen König und Stammesherzögen', ['ein dauerhafter Frieden', 'die Demokratie', 'die Trennung der Kirche'], 'Ein Kampf um die Macht.'),
        k('ott-wahl', EXPLAIN('Erkläre das Wahlkönigtum.', ['Königtum nicht erblich', 'die mächtigsten Stammesherzöge wählten den König', 'ab dem 13. Jh. Kurfürsten (küren = wählen)', 'Folge: ständige Rivalität zwischen König und Herzögen'], 'Im Deutschen Reich war das Königtum nicht erblich. Die mächtigsten Stammesherzöge wählten den König. Ab dem 13. Jahrhundert nannte man sie Kurfürsten, von küren, wählen. Daraus entstand eine ständige Rivalität, ein Kampf um die Macht zwischen dem König und den Herzögen.')),
      ],
      [H(P.OTT),
        k('ott-label', LABEL('ottonen', 'all', 'Beschrifte: Von Konrad bis zu den Saliern.')),
        k('ott-order', ORDER('Bring in die richtige Reihenfolge.', ['Ludwig das Kind stirbt, Konrad wird König (911)', 'Heinrich I. wird König (919)', 'Otto I. wird König (936)', 'Schlacht auf dem Lechfeld (955)', 'Otto I. wird Kaiser (962)', 'Die Salier folgen (1024)'])),
        F('Welcher Franke wurde 911 zum König gewählt?', 'Konrad', ['Konrad I.', 'Konrad I'], ['Heinrich', 'Otto', 'Ludwig'], 'Er hielt sich nur 7 Jahre.'),
        F('Wessen Tod beendete 911 die Karolinger im Ostfrankenreich?', 'Ludwig das Kind', ['Ludwig'], ['Ludwig der Deutsche', 'Karl der Kahle', 'Lothar'], 'Danach wählten die Herzöge Konrad.'),
        F('Wer war der erste Ottone?', 'Heinrich I.', ['Heinrich', 'Heinrich I'], ['Otto I.', 'Konrad', 'Pippin'], 'Ein Sachse, König 919–936.'),
        MC('Aus welchem Stammesherzogtum kamen die Ottonen?', 'Sachsen', ['Bayern', 'Franken', 'Schwaben'], '„Die Sachsen kommen an die Macht.“'),
        F('Wie hieß der Sohn Heinrichs I.?', 'Otto I. der Große', ['Otto', 'Otto I.', 'Otto der Große', 'Otto I'], ['Konrad', 'Heinrich II.', 'Ludwig'], 'König 936–973.'),
        F('Wo besiegte Otto I. 955 die Ungarn?', 'auf dem Lechfeld', ['Lechfeld', 'am Lechfeld'], ['bei Tours und Poitiers', 'bei Verdun', 'bei Pavia'], 'Nicht „Rochfeld“.'),
        F('In welchem Jahr war die Schlacht auf dem Lechfeld?', '955', ['im Jahr 955'], ['962', '919', '732'], '7 Jahre vor der Kaiserkrönung.'),
        F('In welchem Jahr wurde Otto I. Kaiser?', '962', ['im Jahr 962'], ['955', '936', '800'], 'Das Kaisertum geht auf das Deutsche Reich über.'),
        k('ott-tf', TF('Heinrich I. und Otto I. wurden beide Kaiser.', false, 'Nur Otto I. wurde Kaiser (962). Heinrich I. blieb König.')),
        MC('Was taten die Ungarn nach der Niederlage auf dem Lechfeld?', 'Sie zogen sich in ihr heutiges Gebiet zurück', ['Sie eroberten Rom', 'Sie wurden Kurfürsten', 'Sie gründeten die Ostmark'], 'Danach entstand aus der Ostmark Ostarrîchi.'),
        MC('Wie nannte sich das Reich nach Ottos Kaiserkrönung?', 'römisches Reich (später „Heiliges Römisches Reich“)', ['Frankenreich', 'Ostarrîchi', 'Byzanz'], 'Das römische Kaisertum ging auf das Deutsche Reich über.'),
        F('Welche Herrscherfamilie folgte ab 1024 auf die Ottonen?', 'Salier', ['die Salier'], ['Staufer', 'Habsburger', 'Karolinger'], 'Danach kamen die Staufer.'),
        MULTI('Wogegen festigten Heinrich I. und Otto I. ihre Macht?', ['nach innen gegen die Herzöge', 'nach außen gegen die Ungarn'], ['gegen den Papst', 'gegen die Araber'], 'Innen und außen.'),
        k('ott-erkl', EXPLAIN('Erkläre, wie die Ottonen an die Macht kamen und wie Otto I. Kaiser wurde.', ['911: Ludwig das Kind stirbt, Herzöge wählen Konrad', '919: Sachse Heinrich I., erster Ottone', 'Otto I. der Große (936–973)', '955: Sieg über die Ungarn auf dem Lechfeld', '962: Otto I. wird Kaiser, römisches Kaisertum geht auf das Deutsche Reich über'], 'Nach dem Tod von Ludwig dem Kind 911 wählten die Herzöge den Franken Konrad, der sich nur sieben Jahre hielt. 919 kamen mit Heinrich I. die Sachsen an die Macht, er war der erste Ottone. Sein Sohn Otto I. der Große festigte die Macht gegen die Herzöge und besiegte 955 die Ungarn auf dem Lechfeld. 962 wurde Otto Kaiser. Damit ging das römische Kaisertum auf das Deutsche Reich über.')),
      ],
      [A(P.ROM, P.FRK, P.KARL, P.VER, P.OTT),
        k('zeit-label', LABEL('zeit', ['z410', 'z476', 'z732', 'z800', 'z843', 'z955', 'z962'], 'Was geschah in diesem Jahr? Beschrifte die Zeitleiste.')),
        LABEL('zeit', ['z375', 'z455', 'z482', 'z568', 'z751', 'z919', 'z1054'], 'Was geschah in diesem Jahr? Beschrifte die Zeitleiste (Teil 2).'),
        k('zeit-order', ORDER('Bring die großen Ereignisse in die richtige Reihenfolge.', ['Ende Westroms', 'Chlodwig I. wird König', 'Langobarden in Italien', 'Schlacht bei Tours und Poitiers', 'Kaiserkrönung Karls des Großen', 'Vertrag von Verdun', 'Schlacht auf dem Lechfeld', 'großes Schisma'])),
        MATCH('Ordne die Jahreszahl zu.', [['476', 'Ende Westroms'], ['732', 'Tours und Poitiers'], ['800', 'Karl wird Kaiser'], ['843', 'Vertrag von Verdun'], ['962', 'Otto wird Kaiser']]),
        MATCH('Zwei Kaiser, zwei Krönungen.', [['Karl der Große', '800, durch Papst Leo III.'], ['Otto I.', '962, nach dem Sieg auf dem Lechfeld']]),
      ],
    ],
  },
];

/* No fill-in table in history (the Chemie app had the Teilchen-Tabelle). engine.js still imports it. */
export const GRID = null;

/* ---------- learning plan: the 6 days up to the test date set in Einstellungen ---------- */
const WD = ['So', 'Mo', 'Di', 'Mi', 'Do', 'Fr', 'Sa'];
const ymd = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const PLAN_DAYS = [
  { label: 'Start · Antike und Untergang Roms', tasks: [
    { id: 'p0a', text: 'App am Handy zum Home-Bildschirm hinzufügen, Namen und Testdatum eintragen', link: '#/einstellungen' },
    { id: 'p0b', text: 'Kalter Vortest (10 Min.): eine Schnell-Runde ohne vorher zu lernen. Die Fehler zeigen dir die Lücken.', link: '#/mix' },
    { id: 'p0c', text: 'Antike: Film, Lernkarte, Stufe 1', link: '#/k/antike' },
    { id: 'p0d', text: 'Untergang Roms: Film, Lernkarte, Herrscher in Italien beschriften', link: '#/k/untergang' },
  ] },
  { label: 'Völkerwanderung und Mittelalter', tasks: [
    { id: 'p1a', text: 'Aufwärmen: Schnell-Runde (wiederholt die Fehler von gestern)', link: '#/mix' },
    { id: 'p1b', text: 'Völkerwanderung: Film, Steckbrief-Karten, Karte beschriften (A vor G!)', link: '#/k/voelker' },
    { id: 'p1c', text: 'Mittelalter: Film, Lernkarte, Stände und Dynastien beschriften', link: '#/k/mittelalter' },
    { id: 'p1d', text: 'Antike und Untergang in Stufe 2 (eintippen)', link: '#/k/untergang' },
  ] },
  { label: 'Franken und Karl der Große', tasks: [
    { id: 'p2a', text: 'Aufwärmen: Schnell-Runde', link: '#/mix' },
    { id: 'p2b', text: 'Franken: Film, Lernkarte, Machtwechsel beschriften', link: '#/k/franken' },
    { id: 'p2c', text: 'Karl der Große: Film, Lernkarte, Hof und Pfalz beschriften', link: '#/k/karl' },
    { id: 'p2d', text: 'Völkerwanderung und Mittelalter in Stufe 2 (eintippen)', link: '#/k/voelker' },
  ] },
  { label: 'Verdun und Ottonen', tasks: [
    { id: 'p3a', text: 'Aufwärmen: Schnell-Runde', link: '#/mix' },
    { id: 'p3b', text: 'Verdun 843: Film, Lernkarte, drei Reiche beschriften', link: '#/k/teilung' },
    { id: 'p3c', text: 'Ottonen: Film, Lernkarte, Zeitleiste beschriften', link: '#/k/ottonen' },
    { id: 'p3d', text: 'Drei Dinge laut jemandem erklären: Patron und Klient, Reisekönigtum, Wahlkönigtum', link: '' },
  ] },
  { label: 'Generalprobe', tasks: [
    { id: 'p4a', text: 'Probearbeit 1 (20 Min., wie echt)', link: '#/probe' },
    { id: 'p4b', text: 'Fehler anschauen und schwache Kapitel in Stufe 2 üben', link: '#/' },
    { id: 'p4c', text: 'Heft Seite für Seite: alle Aufgaben einmal', link: '#/stoff' },
    { id: 'p4d', text: 'Probearbeit 2, Ziel: über 90 %', link: '#/probe' },
    { id: 'p4e', text: 'Früh schlafen gehen. Im Schlaf speichert das Gehirn alles ab!', link: '' },
  ] },
  { label: 'Geschichte-Test! 🍀', tasks: [
    { id: 'p5a', text: 'Frühstücken, 10 Fragen zum Aufwärmen, nichts Neues mehr', link: '#/mix' },
    { id: 'p5b', text: 'Im Test: zuerst alles Sichere beantworten. Genau lesen: nennen ≠ erklären', link: '' },
  ] },
];
function buildPlan(exam) {
  const end = new Date((exam || '') + 'T00:00:00');
  if (isNaN(end)) return [];
  return PLAN_DAYS.map((p, i) => {
    const d = new Date(end); d.setDate(end.getDate() - (PLAN_DAYS.length - 1 - i));
    return { date: ymd(d), day: WD[d.getDay()], ...p };
  });
}
export const PLAN = buildPlan(S.settings.examDate);

/* ---------- the notes page by page: topics and the tasks for each page ---------- */
const K = (key) => ({ key });
export const WORKSHEETS = [
  { page: 'Antike', title: 'Die griechisch-römische Antike: Gesellschaftsklassen', ch: 'antike',
    topics: ['Patrizier, Plebejer, Proletarier (Proles)', 'Klienten und Patron: Essen, Geld, Arbeit gegen Wahlstimme', 'Schulbuch: griechische Polis und attische Demokratie'],
    tasks: [K('ant-label'), K('ant-match'), K('pat-label'), K('ant-erkl')] },
  { page: 'Handout Untergang', title: 'Rom – Untergang', ch: 'untergang',
    topics: ['Rom ging nicht an einem Tag unter (rund 200 Jahre)', '476: Odoaker setzt Romulus Augustulus ab', 'Ostgoten (Theoderich, † 526), Ostrom (Justinian, Konstantinopel)', '568: Langobarden, Pavia, Lombardei', 'Byzanz bis 1453', 'Apokalypse, christliche Religion, Ende der Antike'],
    tasks: [K('unt-augustulus'), K('unt-label'), K('unt-order'), K('unt-match'), K('unt-erkl')] },
  { page: 'Handout Völker', title: 'Völkerwanderung', ch: 'voelker',
    topics: ['Hunnen: Zentralasien, Attila = Etzel, ab 453 vertrieben', 'Westgoten (Alarich, 410, Busento, Toulouse)', 'Vandalen (Geiserich, Karthago, 455)', 'Ostgoten, Langobarden, Angelsachsen, Bajuwaren, Alemannen', 'Franken: die großen Gewinner'],
    tasks: [K('vk-match'), K('vk-order'), K('vk-sort'), K('vk-label'), K('vk-erkl')] },
  { page: 'Mittelalter', title: 'Das Mittelalter: Merkmale', ch: 'mittelalter',
    topics: ['ca. 500–1500, aetas christiana', 'feudum = Lehen, fihu = Vieh, Feudalstaaten', 'Stände: Klerus, Adel, Bauern/Handwerker/Bürger/Kaufleute', 'christlicher Glaube, Latein', 'Einheit der Kirche (Augustinus), Schisma 1054', 'Universalkaiser, bis 1918'],
    tasks: [K('ma-label'), K('ma-sort'), K('ma-multi')] },
  { page: 'Einteilung', title: 'Einteilung des Mittelalters', ch: 'mittelalter',
    topics: ['Frühmittelalter, Hochmittelalter, Spätmittelalter', 'Merowinger, Karolinger, Ottonen, Salier, Staufer, Habsburger'],
    tasks: [K('ein-label'), K('ein-sort'), K('ein-order')] },
  { page: 'Franken', title: 'Merowinger und Karolinger', ch: 'franken',
    topics: ['Aus dem Frankenreich: Frankreich, Deutschland, Italien', 'Chlodwig I. (482–511), Christentum', 'Hausmeier (major domus)', '732 Karl Martell, Tours und Poitiers', '751 Pippin wird König'],
    tasks: [K('frk-christ'), K('frk-label'), K('frk-order'), K('frk-erkl')] },
  { page: 'Karl der Große', title: 'Karl der Große · Verwaltung · Tross und Pfalz', ch: 'karl',
    topics: ['768–814, über 60 Feldzüge', 'Weihnachten 800: Kaiser (Papst Leo III.)', 'karolingische Minuskel; Münzen, Maße, Gewichte', 'Hofämter und Hofkapelle', 'Reisekönigtum: Tross und Pfalzen'],
    tasks: [K('karl-multi'), K('karl-label'), K('karl-hof'), K('karl-match'), K('karl-pfalz'), K('karl-warum'), K('karl-erkl')] },
  { page: 'Verdun 843', title: 'Vertrag von Verdun 843', ch: 'teilung',
    topics: ['Teilung unter Karls Enkeln', 'Westfranken (Karl der Kahle), Mittelreich (Lothar), Ostfranken (Ludwig der Deutsche)', 'Streit um Elsass und Lothringen'],
    tasks: [K('ver-label'), K('ver-match'), K('ver-mitte'), K('ver-erkl')] },
  { page: 'Ottonen', title: 'Das Reich der Ottonen und Salier', ch: 'ottonen',
    topics: ['Stammesherzogtümer und Marken (Ostarrîchi)', 'Wahlkönigtum, Kurfürsten', '911 Konrad, 919 Heinrich I., 936 Otto I.', '955 Lechfeld, 962 Otto wird Kaiser', 'ab 1024 Salier'],
    tasks: [K('ott-multi'), K('ott-wahl'), K('ott-label'), K('ott-order'), K('ott-tf'), K('ott-erkl'), K('zeit-label')] },
];

/* ---------- Steckbrief-Karten ---------- */
export const CARDS = {
  antike: [
    { t: 'Patrizier', ic: '🏛️', d: 'rom', hl: ['patrizier'], rows: [['Wer?', 'reiche, mächtige Oberschicht'], ['auch', 'Stadtadel'], ['Wort', 'pater = Vater']], tip: 'PAtrizier = PApa der Stadt' },
    { t: 'Plebejer', ic: '👥', d: 'rom', hl: ['plebejer'], rows: [['Wer?', 'große Masse des einfachen Volkes'], ['Macht', 'wenig'], ['Besitz', 'reich oder auch arm']] },
    { t: 'Proletarier', ic: '🥣', d: 'rom', hl: ['proletarier'], rows: [['Wer?', 'völlig verarmte Plebejer'], ['auch', 'Proles'], ['Wort', 'proles = Nachkommen']] },
    { t: 'Patron', ic: '💰', d: 'patron', hl: ['patron', 'gabe'], rows: [['Wer?', 'reicher Patrizier'], ['gibt', 'Essen, Geld, Arbeit'], ['bekommt', 'Wahlstimmen']] },
    { t: 'Klient', ic: '🗳️', d: 'patron', hl: ['klient', 'stimme'], rows: [['Wer?', 'armer Mensch, wendet sich an einen Patron'], ['bekommt', 'Essen, Geld, Arbeit'], ['gibt', 'seine Wahlstimme']], tip: 'Geschäft auf Gegenseitigkeit' },
    { t: 'Attische Demokratie', ic: '🏺', rows: [['Wo?', 'Athen'], ['Name', 'nach der Landschaft Attika'], ['Schulbuch', 'S. 44–49']] },
  ],
  untergang: [
    { t: '476', ic: '👑', d: 'italien', hl: ['westrom', 'odoaker'], rows: [['Was?', 'Ende des weströmischen Kaisertums'], ['Wer?', 'Odoaker (Germanenführer)'], ['abgesetzt', 'Romulus Augustulus („kleiner Erhabener“)']] },
    { t: 'Ostgoten in Italien', ic: '🗡️', d: 'italien', hl: ['ostgoten'], rows: [['König', 'Theoderich'], ['beenden', 'Odoakers Herrschaft'], ['Ende', '526, Tod Theoderichs']] },
    { t: 'Ostrom unter Justinian', ic: '🕌', d: 'italien', hl: ['ostrom'], rows: [['Dauer', 'etwa 40 Jahre Reichseinheit'], ['Zentrum', 'Konstantinopel, nicht Rom'], ['Byzanz', 'besteht bis 1453']] },
    { t: '568', ic: '🧔', d: 'italien', hl: ['langobarden'], rows: [['Was?', 'Langobarden beenden die oströmische Herrschaft in Italien'], ['Name', '„Langbärte“'], ['Hauptstadt', 'Pavia → Lombardei']], tip: 'Fünf-sechs-acht: Langbärte an der Macht' },
    { t: 'Ende der Antike', ic: '📖', rows: [['Gefühl', 'Weltende (Apokalypse des Johannes)'], ['Trost', 'christliche Religion'], ['Ergebnis', 'Ende der Antike, nicht der Welt']] },
  ],
  voelker: [
    { t: 'Hunnen', ic: '🏹', d: 'europa', hl: ['hunnen'], rows: [['Herkunft', 'Zentralasien'], ['König', 'Attila (= Etzel)'], ['Rolle', 'Auslöser der Völkerwanderung'], ['Ende', 'ab 453 vertrieben']] },
    { t: 'Westgoten', ic: '⚔️', d: 'europa', hl: ['westgoten'], rows: [['Anführer', 'Alarich'], ['410', 'plündern Rom'], ['Sage', 'Schatz im Busento bei Cosenza'], ['Reich', 'Tolosanisches Reich (Toulouse)']], tip: 'A vor G: Alarich zuerst' },
    { t: 'Vandalen', ic: '⛵', d: 'europa', hl: ['vandalen'], rows: [['König', 'Geiserich'], ['Weg', 'Donau → Spanien → Afrika (Karthago)'], ['455', 'plündern Rom → „Vandalismus“'], ['Ende', 'Feldherr Belisar']] },
    { t: 'Ostgoten und Langobarden', ic: '🇮🇹', d: 'europa', hl: ['ostgoten', 'langobarden'], rows: [['Ostgoten', 'Theoderich = Dietrich von Bern, bis 526'], ['Langobarden', '568, Pavia, Lombardei']] },
    { t: 'Angelsachsen', ic: '🏴', d: 'europa', hl: ['angelsachsen'], rows: [['Wer?', 'Angeln, Sachsen, Jüten, Friesen, Niederfranken'], ['Wohin?', 'Britische Inseln (Raum London)'], ['Wann?', 'ab dem 5. Jh., nach Kaiser Honorius']] },
    { t: 'Bajuwaren', ic: '🏔️', d: 'europa', hl: ['bajuwaren'], rows: [['Herkunft', 'Böhmen'], ['Vorfahren von', 'Bayern, Tirolern, Salzburgern, Oberösterreichern'], ['verdrängten', 'keltische Räter und Noriker']] },
    { t: 'Alemannen', ic: '⛪', d: 'europa', hl: ['alemannen'], rows: [['Name', '„alle Männer“'], ['Gott', 'Wodan'], ['Gebiet', 'Bodensee, Schweiz, Vorarlberg'], ['Klöster', 'St. Gallen (614), Reichenau (724), durch Kolumban']] },
    { t: 'Franken', ic: '🏆', d: 'europa', hl: ['franken'], rows: [['Name', '„die Kühnen“, später „die Freien“'], ['erwähnt', 'um 250 als Franci'], ['König', 'Chlodwig I. (um 500)'], ['Rolle', 'die großen Gewinner']] },
  ],
  mittelalter: [
    { t: 'Mittelalter', ic: '🏰', rows: [['Zeit', 'ca. 500–1500'], ['zwischen', 'Antike und Neuzeit'], ['damals gesehen als', 'aetas christiana, bis zum Jüngsten Tag']] },
    { t: 'feudal', ic: '🐄', rows: [['feudum', 'Lehen = das Verliehene'], ['fihu', 'Vieh = Lehengut = Reichtum'], ['Staaten', 'christliche Feudalstaaten']], tip: 'Wer Vieh hatte, war reich' },
    { t: 'Die Stände', ic: '🏠', d: 'staende', hl: [], rows: [['Klerus', 'Kaplan bis Papst, Mönche, Äbte'], ['Adel', 'Ritter bis Kaiser'], ['große Mehrheit', 'Bauern, Handwerker, Bürger, Kaufleute'], ['Aufstieg', 'kaum möglich (starr)']], tip: 'Haus mit drei Stockwerken, ohne Treppe' },
    { t: 'Einheit der Kirche', ic: '✝️', rows: [['Idee von', 'Augustinus (Bischof von Hippo)'], ['Buch', 'De civitate Dei (Vom Gottesstaat)'], ['Ende', '1054 großes Schisma: West- und Ostkirche']] },
    { t: 'Universalkaiser', ic: '👑', rows: [['Idee', 'Kaiser über alle, von Gott bestimmt, „gesalbt und gekrönt“'], ['geschafft', 'Karl der Große, Otto I.'], ['Ende', '1918: Karl I. von Österreich abgesetzt']] },
    { t: 'Einteilung', ic: '📏', d: 'dynastien', hl: [], rows: [['Frühmittelalter', 'Merowinger, Karolinger'], ['Hochmittelalter', 'Ottonen, Salier, Staufer'], ['Spätmittelalter', 'Habsburger']], tip: 'Früh, Hoch, Spät = Morgen, Mittag, Abend' },
  ],
  franken: [
    { t: 'Frankenreich', ic: '🗺️', rows: [['daraus', 'Frankreich, Deutschland, Italien'], ['Herkunft', 'germanische Stämme, von Rom im 4. Jh. in Gallien angesiedelt'], ['Dynastien', 'Merowinger, Karolinger']] },
    { t: 'Chlodwig I.', ic: '🗡️', d: 'franken', hl: ['chlodwig'], rows: [['Familie', 'Merowinger'], ['Zeit', '482–511'], ['tat', 'vereinte die Franken (brachte Rivalen um)'], ['Glaube', 'wurde Christ, für die Verwaltung']] },
    { t: 'Hausmeier', ic: '🗝️', rows: [['Latein', 'major domus = Hausoberster'], ['Was?', 'höchster Verwaltungsbeamter'], ['Familie', 'die Karolinger']] },
    { t: 'Karl Martell', ic: '🔨', d: 'franken', hl: ['martell'], rows: [['Amt', 'Hausmeier'], ['732', 'Sieg über die Araber bei Tours und Poitiers'], ['Name', 'Martell = Hammer']] },
    { t: 'Pippin', ic: '👑', d: 'franken', hl: ['pippin'], rows: [['Vater', 'Karl Martell'], ['751', 'wird König'], ['tat', 'schob Childerich III. ins Kloster ab']] },
  ],
  karl: [
    { t: 'Karl der Große', ic: '👑', rows: [['Zeit', '768–814'], ['Vater', 'Pippin'], ['Feldzüge', 'über 60: Langobarden, Bayern, Sachsen, Awaren']] },
    { t: 'Kaiserkrönung', ic: '🎄', rows: [['Wann?', 'Weihnachten 800'], ['Wer krönte?', 'Papst Leo III.'], ['Titel', 'Imperator Caesar Augustus']], tip: 'Ein Geschenk mit runder Zahl' },
    { t: 'Verwaltung', ic: '📜', d: 'hof', hl: ['truchsess', 'kaemmerer', 'mundschenk', 'hofkapelle'], rows: [['Schrift', 'karolingische Minuskel'], ['Handel', 'Münzen, Maße, Gewichte'], ['Hofämter', 'Truchsess, Kämmerer, Mundschenk'], ['Hofkapelle', 'Gottesdienst, Kirchenmusik, Urkunden']] },
    { t: 'Tross', ic: '🐎', d: 'hof', hl: ['tross'], rows: [['Was?', 'Kaiserzug'], ['Gefolge', 'Ritter und Kämpfer'], ['Hof', 'Bedienstete, Frauen, Kinder']] },
    { t: 'Pfalz', ic: '🏰', d: 'hof', hl: ['pfalz'], rows: [['Was?', 'Regierungsort auf der Reise'], ['Beispiele', 'Aachen, Speyer, Worms, Waiblingen'], ['Warum?', 'kaum Straßen und Brücken, keine Hauptstadt']] },
  ],
  teilung: [
    { t: 'Vertrag von Verdun', ic: '✂️', d: 'verdun', hl: [], rows: [['Wann?', '843'], ['Wer?', 'Karls drei Enkel'], ['Ergebnis', 'drei Reiche']], tip: '8 – 4 – 3: Countdown bis drei' },
    { t: 'Westfrankenreich', ic: '🇫🇷', d: 'verdun', hl: ['west'], rows: [['Herrscher', 'Karl der Kahle'], ['Sprache', 'romanisch geprägt'], ['später', 'Frankreich']] },
    { t: 'Mittelreich', ic: '🧩', d: 'verdun', hl: ['mitte'], rows: [['Herrscher', 'Lothar'], ['Lage', 'Keil von der Nordsee bis Italien'], ['u. a.', 'Lothringen, Elsass, Burgund, Schweiz'], ['später', 'zwischen Ost und West aufgeteilt']] },
    { t: 'Ostfrankenreich', ic: '🇩🇪', d: 'verdun', hl: ['ost'], rows: [['Herrscher', 'Ludwig der Deutsche'], ['Sprache', 'germanisch geprägt'], ['später', 'Deutschland']] },
  ],
  ottonen: [
    { t: 'Stammesherzogtümer', ic: '🛡️', d: 'reich', hl: [], rows: [['Norden', 'Sachsen, Friesland'], ['Mitte', 'Franken, Thüringen, Lothringen'], ['Süden', 'Schwaben, Bayern, Kärnten']] },
    { t: 'Mark', ic: '🧱', d: 'reich', hl: ['ostmark'], rows: [['Was?', 'befestigtes Grenzgebiet im Osten'], ['Feind', 'die Ungarn'], ['Ostmark', 'Marchia Orientalis → Ostarrîchi → Österreich']] },
    { t: 'Wahlkönigtum', ic: '🗳️', rows: [['erblich?', 'nein'], ['Wähler', 'die mächtigsten Stammesherzöge'], ['ab 13. Jh.', 'Kurfürsten (küren = wählen)'], ['Folge', 'Rivalität König gegen Herzöge']], tip: 'Kür = Wahl, wie beim Eiskunstlauf' },
    { t: 'Heinrich I.', ic: '🦅', d: 'ottonen', hl: ['heinrich'], rows: [['Zeit', '919–936'], ['Herkunft', 'Sachse, erster Ottone'], ['Titel', 'König, NICHT Kaiser']] },
    { t: 'Otto I. der Große', ic: '👑', d: 'ottonen', hl: ['otto', 'lechfeld', 'kaiser'], rows: [['Zeit', '936–973'], ['955', 'Sieg über die Ungarn auf dem Lechfeld'], ['962', 'wird Kaiser'], ['Folge', 'römisches Kaisertum geht ans Deutsche Reich']], tip: '955 + 7 = 962' },
    { t: 'Salier', ic: '➡️', d: 'ottonen', hl: ['salier'], rows: [['ab', '1024'], ['nach', 'den Ottonen'], ['danach', 'die Staufer']] },
  ],
};

/* ---------- sources for cards and Lernkarte sections ---------- */
const CARD_SRC_BY_CH = {
  antike: H(P.ANT), untergang: H(P.ROM), voelker: H(P.ROMv), mittelalter: H(P.MA, P.EIN),
  franken: H(P.FRK), karl: H(P.KARL), teilung: H(P.VER), ottonen: H(P.OTT),
};
const CARD_SRC_EXTRA = {
  'antike:Patrizier': note(H(P.ANT), 'Die Wortherkunft (pater = Vater) ist Zusatzwissen der App.'),
  'antike:Proletarier': note(H(P.ANT), 'Die Wortherkunft (proles = Nachkommen) ist Zusatzwissen der App.'),
  'mittelalter:Einteilung': H(P.EIN),
  'franken:Karl Martell': note(H(P.FRK), '„Martell = Hammer“ ist Zusatzwissen der App.'),
};
for (const [ch, list] of Object.entries(CARDS)) list.forEach((c) => { c.src = CARD_SRC_EXTRA[ch + ':' + c.t] || CARD_SRC_BY_CH[ch]; });

export const LEARN_SRC = {
  antike: { 'Gesellschaftsklassen in Rom': H(P.ANT), 'Patron und Klient': H(P.ANT), 'Im Schulbuch nachlesen': note(H(P.ANT), 'Der Satz zu Attika ist von der App ergänzt.') },
  untergang: { 'Ein langsamer Untergang': H(P.ROM), '476: Ende des weströmischen Kaisertums': H(P.ROM), '568: Reich der Langobarden in Italien': H(P.ROM), 'Wer herrschte in Italien?': A(P.ROM), 'Wie fühlten sich die Menschen?': H(P.ROM) },
  voelker: { 'Ganz Europa in Bewegung': H(P.ROMv), 'Die Hunnen: der Auslöser': H(P.ROMv), 'Die Völker im Steckbrief': H(P.ROMv) },
  mittelalter: { 'Was ist das Mittelalter?': H(P.MA), 'Woher kommt „feudal“?': H(P.MA), 'Die Stände': H(P.MA), 'Der christliche Glaube': H(P.MA), 'Die Idee der Einheit der Kirche': note(H(P.MA), 'Hippo als Bischofssitz ist eine Korrektur der App.'), 'Die Idee des Universalkaisers': H(P.MA), 'Die Einteilung des Mittelalters': H(P.EIN) },
  franken: { 'Ein neuer Mitbewerber': H(P.FRK), 'Wer waren die Franken?': H(P.FRK), 'Die Merowinger': H(P.FRK), 'Die Karolinger': H(P.FRK), 'Der Machtwechsel': A(P.FRK) },
  karl: { 'Karl der Große': H(P.KARL), 'Der Eroberer': H(P.KARL), 'Der Kaiser': H(P.KARL), 'So verwaltete Karl sein Reich': H(P.KARL), 'Reisekönigtum: Tross und Pfalz': H(P.KARL) },
  teilung: { 'Drei Enkel, drei Reiche': H(P.VER), 'Was wurde aus dem Mittelreich?': H(P.VER) },
  ottonen: { 'Das Deutsche Reich im 10. Jahrhundert': H(P.OTT), 'Marken': H(P.OTT), 'Wahlkönigtum': H(P.OTT), 'Von Konrad zu Otto dem Großen': H(P.OTT), 'Alles auf einen Blick': A(P.ROM, P.FRK, P.KARL, P.VER, P.OTT) },
};

/* ---------- Lernziele: what you must be able to do (only what is in the notes).
   g = indices of the question groups (qs) of the chapter that train this goal. ---------- */
export const ZIELE = [
  { t: 'Antike und Untergang Roms', ch: ['antike', 'untergang'] },
  { t: 'Völkerwanderung', ch: ['voelker'] },
  { t: 'Das Mittelalter: Merkmale und Einteilung', ch: ['mittelalter'] },
  { t: 'Franken, Karl der Große, Verdun, Ottonen', ch: ['franken', 'karl', 'teilung', 'ottonen'] },
];
export const LERNZIELE = {
  antike: [
    { t: 'Ich kann die Gesellschaftsklassen in Rom nennen und beschreiben: Patrizier, Plebejer, Proletarier.', g: [0, 2] },
    { t: 'Ich kann das Verhältnis von Patron und Klient erklären.', g: [1] },
    { t: 'Ich weiß, was die attische Demokratie ist.', g: [3] },
  ],
  untergang: [
    { t: 'Ich kann erklären, wie und wann Westrom unterging (476, Odoaker, Romulus Augustulus) und wie lange Byzanz bestand.', g: [0] },
    { t: 'Ich kann die Herrscher in Italien von 476 bis 568 der Reihe nach nennen.', g: [1] },
    { t: 'Ich kann beschreiben, wie die Menschen diese Zeit erlebten.', g: [2] },
  ],
  voelker: [
    { t: 'Ich weiß, wer die Völkerwanderung auslöste (Hunnen, Attila).', g: [0] },
    { t: 'Ich kenne die Westgoten (410) und die Vandalen (455) mit ihren Anführern.', g: [1] },
    { t: 'Ich kenne Ostgoten, Langobarden, Angelsachsen, Bajuwaren und Alemannen.', g: [2] },
    { t: 'Ich kann zeigen, wo die Völker siedelten, und erklären, warum die Franken die Gewinner waren.', g: [3] },
  ],
  mittelalter: [
    { t: 'Ich kann das Mittelalter zeitlich einordnen und das Wort „feudal“ erklären.', g: [0] },
    { t: 'Ich kann die drei Stände nennen und erklären, warum die Gesellschaft starr war.', g: [1] },
    { t: 'Ich kann erklären, was das Mittelalter prägte: Glaube, Einheit der Kirche (Schisma 1054), Universalkaiser.', g: [2] },
    { t: 'Ich kann das Mittelalter in Abschnitte und Dynastien einteilen.', g: [3] },
  ],
  franken: [
    { t: 'Ich weiß, wer die Franken waren und was aus ihrem Reich entstand.', g: [0] },
    { t: 'Ich kann die Merowinger und Chlodwig I. beschreiben.', g: [1] },
    { t: 'Ich kann erklären, wie die Karolinger an die Macht kamen (Hausmeier, 732, 751).', g: [2] },
  ],
  karl: [
    { t: 'Ich kenne Karl den Großen als Eroberer und Kaiser (768–814, Weihnachten 800).', g: [0] },
    { t: 'Ich kann erklären, wie Karl sein Reich verwaltete (Schrift, Handel, Hofämter, Hofkapelle).', g: [1] },
    { t: 'Ich kann das Reisekönigtum mit Tross und Pfalz erklären.', g: [2] },
  ],
  teilung: [
    { t: 'Ich kann die Teilung von Verdun 843 erklären: wer welches Reich bekam und was daraus wurde.', g: [0] },
    { t: 'Ich weiß, was aus dem Mittelreich wurde.', g: [1] },
  ],
  ottonen: [
    { t: 'Ich kenne die Stammesherzogtümer und weiß, was eine Mark ist (Ostarrîchi).', g: [0] },
    { t: 'Ich kann das Wahlkönigtum erklären.', g: [1] },
    { t: 'Ich kann den Weg von Konrad über Heinrich I. zu Otto dem Großen erklären (955, 962).', g: [2] },
    { t: 'Ich kann die wichtigsten Jahreszahlen von 375 bis 1054 ordnen.', g: [3] },
  ],
};

/* ---------- flatten questions, attach ids and sources ---------- */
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
