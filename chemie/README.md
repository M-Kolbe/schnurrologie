# ChemieCoach (Schnurrologie Chemie)

Lern-App für den Chemie-Test am 10.12.2026 (Klasse 6AC). Gleiche Technik wie die Bio-App im Hauptordner:
statische Seite, ES-Module, kein Build, Fortschritt nur im Browser (`localStorage`-Schlüssel `schnurrologie.chemie.v1`).

Live (nach dem Merge): https://m-kolbe.github.io/schnurrologie/chemie/

## Inhalt (aus der Mappe)
1. Materie, Stoffe, Elemente, Verbindungen
2. Aggregatzustände und ihre Änderungen (Arbeitsblatt Schneemann, Aufgaben 1–4)
3. Teilchenmodell, Temperatur und Druck (Text „Der wundersame Wechsel …“)
4. Die Atommodelle (Demokrit, Dalton, Thomson, Rutherford, Bohr, Orbitalmodell)
5. Atomkern: Elementarteilchen, Massenzahl/Ordnungszahl, Ionen, Isotope, Atommasse
6. Elektronenhülle: Schalen, Orbitale, Aufbauprinzip (Minimum der Energie, Pauli, Hund)
7. Periodensystem (Gruppen, Perioden, Hauptgruppen, Elementfamilien, Blöcke)
8. Tendenzen (Atomradius, Ionisierungsenergie, Elektronenaffinität, Metalle/Nichtmetalle)

Jede Frage trägt ihre Quelle (`js/sources.js`). Stellen, an denen eine handschriftliche Eintragung auf den Fotos
falsch ist oder die Mappe ungenau ist, sind im Lerntext als ⚠️-Kasten markiert.

## Dateien
- `js/content.js` – Kapitel, Lerntexte, Filme, Fragen, Karten, Lernplan, Teilchen-Tabelle
- `js/diagrams.js` – alle Abbildungen als SVG
- `js/sources.js` – Quellenangaben
- `js/glossary.js` – Fachbegriffe
