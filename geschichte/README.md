# GeschichtsCoach (Schnurrologie Geschichte)

Lern-App für den Geschichte-Test. Gleiche Technik wie BioCoach und ChemieCoach:
statische Seite, ES-Module, kein Build, Fortschritt nur im Browser (`localStorage`-Schlüssel `schnurrologie.geschichte.v1`).

Live (nach dem Merge): https://m-kolbe.github.io/schnurrologie/geschichte/

## Inhalt (aus dem Heft)
1. Die griechisch-römische Antike: Patrizier, Plebejer, Proletarier, Patron und Klient
2. Der Untergang Westroms: 476 (Odoaker), Ostgoten, Ostrom, 568 (Langobarden), Byzanz bis 1453
3. Die Völkerwanderung: Hunnen, Westgoten, Vandalen, Ostgoten, Langobarden, Angelsachsen, Bajuwaren, Alemannen, Franken
4. Das Mittelalter: Zeit, „feudal“, Stände, Glaube, Einheit der Kirche (Schisma 1054), Universalkaiser, Einteilung und Dynastien
5. Das Reich der Franken: Merowinger (Chlodwig I.), Hausmeier, Karl Martell 732, Pippin 751
6. Karl der Große: Eroberer, Kaiser 800, Verwaltung, Reisekönigtum (Tross und Pfalz)
7. Das Ende des Frankenreichs: Vertrag von Verdun 843
8. Ottonen und Salier: Stammesherzogtümer, Marken (Ostarrîchi), Wahlkönigtum, 911, 919, 955, 962, 1024

Jede Frage trägt ihre Quelle (`js/sources.js`). Rechtschreibfehler und eine falsche Aussage in den Heftnotizen
(z. B. „Heinrich und Otto wurden beide Kaiser“) sind im Lerntext als ⚠️-Kasten „Rotstift“ markiert.

## Dateien
- `js/content.js` – Kapitel, Lerntexte, Filme, Fragen, Karten, Lernplan (6 Tage bis zum Testdatum aus den Einstellungen)
- `js/diagrams.js` – alle Abbildungen als SVG (Pyramide, Patron–Klient, Herrscherketten, Schema-Karten, Zeitleiste)
- `js/sources.js` – Quellenangaben
- `js/glossary.js` – Fachbegriffe
- `js/brand.js`, `js/icons.js`, `js/store.js` – Aussehen, Abzeichen, Ränge, Speicher
- übrige Module wie in der Chemie-App
