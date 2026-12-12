---
name: app-content
description: Use for any content work in this app - researching, writing, extending, correcting or reviewing its competencies, chapters, pages, rounds, questions, exercises, figures, terms or sources. This app's own content decisions; they take precedence over the generic lernapps content skills. Load it before you change any content.
---

# Content guide of this app

Explainer „Blütenpflanzen: vom Samen zum Samen“ (Biologie, Klasse 5-6), Strang `biologie/vielfalt`, nur Deutsch. Die
gemeinsamen Regeln des Epics stehen in `.epic/regeln.md` (Quelle: lernapps/apps#417) und gehen dem Issue vor.

## Curriculum

- Deutschland, Sekundarstufe I, Klasse 5-6. Orientierung: KMK-Bildungsstandards Biologie MSA (2024),
  <https://www.iqb.hu-berlin.de/bista/subject/2024_06_13WeBiS_.pdf>; die Karte `map/biologie.yaml` (lernapps/apps) nennt
  je Baustein die Fundstellen (KMK, HE, BY, NW). Quellen sind nur als Suchtreffer gesehen (siehe Sources).
- Der Explainer folgt der Karte, nicht einem Lehrbuch. Es gibt kein Material des Auftraggebers.

## Competencies

Kapitel `bau` (Bau der Pflanze und der Blüte):
- `pflanzenorgane` „Ich kann Wurzel, Sprossachse und Blatt einer Samenpflanze benennen und ihre Aufgaben erklären.“
  Seite `bau/pflanzenorgane`.
- `bluete-und-bestaeubung` „Ich kann den Aufbau einer Blüte beschreiben und erklären, wie es durch Bestäubung zur
  Befruchtung kommt.“ Seite `bau/bluete-und-bestaeubung` (Muster-Seite).

Kapitel `samen` (Vom Samen zur neuen Pflanze):
- `fruechte-und-samen` „Ich kann erklären, wie Früchte und Samen durch Wind, Wasser oder Tiere verbreitet werden.“
  Seite `samen/fruechte-und-samen`.
- `ungeschlechtliche-vermehrung` „Ich kann geschlechtliche Fortpflanzung und ungeschlechtliche Vermehrung bei
  Pflanzen, zum Beispiel durch Ausläufer, unterscheiden.“ Seite `samen/ungeschlechtliche-vermehrung`.
- `keimung-experiment` „Ich kann ein Experiment zur Keimung planen, bei dem ich nur einen Faktor wie Wasser, Licht
  oder Temperatur verändere.“ Seite `samen/keimung-experiment`.

Die Ids der Übungen stehen in den Seitendateien. Keine Voraussetzung von außerhalb des Explainers, darum keine
Wiederholungsseite.

## Content structure

- Jede Seite: Abschnitte `einstieg` (etwas sehen oder vermuten, mit einer ersten Aufgabe oder einem Foto), `erklaerung`
  (Unterabschnitte mit eigenen ids, z. B. `bau`, `bestaeubung`, `befruchtung`), `uebung` und `rueckblick` (Lebenskreis).
  Höchstens zwei Ebenen, höchstens 350 Wörter Text, nie mehr als vier Textblöcke hintereinander (`definition` zählt mit).
- Kapitel `bau` (Seiten `pflanzenorgane`, `bluete-bau`, `bestaeubung-befruchtung`) und `samen` (`fruechte-und-samen`,
  `ungeschlechtliche-vermehrung`, `keimung-experiment`). Muster-Seite: `bau/bestaeubung-befruchtung`.
- Anspruch (Nachtrag 4 der Regeln): keine triviale Übung; mindestens die Hälfte je Seite verlangt Anwenden, Erklären oder
  Deuten (Fall, Beobachtung deuten, Vorhersage begründen), falsche Antworten sind echte Fehlvorstellungen.
- Roter Faden: ein Kresse-Töpfchen (nur im `intro` in `src/app.yaml`), keine Figuren mit Namen.
- Eine Seite hat 4-7 Übungen, die jede falsche Antwort mit typischem Fehler eigens begründen (`info` je Option).
  Beispiele im Lesetext verraten keine Lösung. Übungen sind allein verständlich: ein Bild oder eine Tabelle zur Übung
  steht als `material` in der Frage, nie als Nachbarblock.
- Selbsteinschätzung je Kapitel in `chapter.yaml` (`selfAssessment`), drei Übungen je Seite, nur solche, die allein
  verständlich sind.
- Versuche zum Mitmachen (Keimung mit Kresse auf Watte) stehen als Anleitung im Kasten `note` der Seite; die Prüfung ist
  trotzdem eine Übung der Seite.

## Terminology

- Samenpflanze, Blütenpflanze, Wurzel, Sprossachse, Blatt, Blüte; Kelchblatt, Kronblatt, Staubblatt, Fruchtblatt
  (Narbe, Griffel, Fruchtknoten), Samenanlage; Pollen; Bestäubung (Pollen kommt zur Narbe) und Befruchtung
  (Pollenzelle und Eizelle verschmelzen) strikt getrennt; Frucht, Samen, Keimling, Keimung; ungeschlechtliche
  Vermehrung (Ausläufer, Ableger, Brutknospe, Knolle). „Angepasstheit“ für ein Merkmal, nicht „Anpassung“.
- Versuch: Vermutung, Variable, Kontrolle, Ergebnis (diese vier Wörter in allen Explainern gleich).
- Einheiten mit Leerzeichen und SI-Zeichen (5 cm, 20 °C), Dezimalkomma. Anrede „du“, einfache Sprache.
- Fachwörter beim ersten Vorkommen auf jeder Seite kurz erklärt und als `definition` im Glossar.
- Keine Sprachausgabe, keine Audiodateien.

## Exercise patterns

- Teile und Aufgaben: `matching` mit `pairsFrom: material` (Zeichnung mit Nummern, `legend: false`) und `matching` mit
  `pairs` Teil ↔ Aufgabe. Beispiel: `bau/bluete-bau.yaml`, ids `blueten-teile-benennen` und
  `blueten-teile-aufgaben`.
- Ordnen: `ordering` (`weg-des-pollens`, `bis-zur-verbreitung`, `auslaeufer-schritte`, `keimstadien`), jeweils mit dem
  Kommentar `# ordering+` darüber. Sobald der neue Block in app-templates da ist, werden diese umgestellt.
- Beurteilen: `true-false` und `single-choice` mit typischem Fehler je Option, `multiple-choice` für Aussagen.
- Vergleichen: eingebauter `table`-Block, `header` + `rowHeaders: true`, Zeilen = Merkmale, Spalten = Fälle, höchstens
  drei Spalten, kurze Zellen, kein Symbol ohne Wort (Form festgelegt in #407 für den Steckbrief-Vergleich).
- Erklären aus dem Bau: Foto als `material`, Frage nach der Verbreitung (`klette-weg`).
- Samenbau: `labelled-figure` `images/samen-aufbau.svg` (Ausschnitt aus Commons „Monocot dicot seed.svg“, CC BY-SA 3.0,
  Cbenson1919; Buchstaben und Pfeile entfernt, eigene Marker 1–4) auf der Keimungsseite nach der Tabelle zum Samen.
- Versuch planen: Übungskomponente `Keimungsplaner` (zwei Schalen, drei Faktoren; richtig, wenn sich die Schalen in
  genau dem gefragten Faktor unterscheiden; drei typische Fehler mit eigener Meldung). Seed 1, 2, 3 = Wasser, Licht,
  Temperatur. Daten lesen: Tabelle als `material` (`ergebnis-auswerten`, Werte erfunden und so gekennzeichnet).
- Komponenten (alle in `src/components/`, je mit `.ts` und Test): `Lebenskreis` (Anzeige; Props `stufe`, `namen`,
  `ohneNeu`, `abkuerzung`), `Windkanal` (Anzeige; Früchte aus `src/data/fruechte.yaml`, Weiten sind Modellwerte),
  `Keimungsplaner` (Übung). In der Vorschau mit `npm run dev` laufen die Komponenten hier nicht an (Inseln werden nicht
  hydratisiert); zum Prüfen `npx vp build` und `npx vp preview`.

## Figures

- Fotos aus Wikimedia Commons (CC BY, CC BY-SA, CC0, gemeinfrei) in `src/images/`; im Block `source` die Commons-Seite und
  `licence` kurz: „Lizenz, Urheber“ (lange Texte machen die Medienübersicht bei 360 px zu breit). Jedes Foto angesehen:
  `honigbiene-pollen`, `haselkaetzchen`, `ahorn-fluegelfruechte`, `loewenzahn-pusteblume`, `klette-haken`,
  `brutblatt-kalanchoe`, `kresse-keimlinge`. Mindestens 1000 px, unter etwa 300 kB.
- Zeichnungen (Fable-Agent, CC BY-SA 4.0, Oliver Jägle) als SVG ohne Text: `blueten-laengsschnitt`, `pollenschlauch`,
  `pflanze-organe`, `erdbeere-auslaeufer`. Palette: Kelchblatt #4F8F3A, Kronblatt #E58FB2, Staubfaden #F2D95C, Staubbeutel
  #E8903A, Pollen #F2C400, Fruchtblatt #A9CF7A, Samenanlage #8A5A2B, Wurzel #9C6B3C, Boden #E8D9BE, Hintergrund #FFFDF5.
  Beschriftung nur über `labelled-figure` mit Legende; Markerpositionen in Prozent stehen im YAML der Seite.
- Wiederkehrendes Bild: `Lebenskreis` mit sieben Stationen (Pflanze, Blüte, Bestäubung und Befruchtung, Frucht und Samen,
  Verbreitung, Keimung, Neue Pflanze); `stufe` ist die neue Station, `ohneNeu` für Seiten ohne neue Station.
- Nicht gefunden: Kokosnuss, Springkraut, Kartoffelknolle (Foto gesehen, aber unübersichtlich), Pollen-REM (Download
  scheiterte). Fotos der Wikimedia-Dateien prüfen: Der Titel kann täuschen (eine „Strawberry Runners“-Datei war ein
  Konzertfoto).
- 3D: `src/models/bluete.glb` (eigenes Modell, Nachweis `src/models/bluete.yaml`) auf `bau/bluete-bau` als `labelled-figure` mit `model`. Poster ist ein Rendering der ersten Ansicht (`images/bluete-3d.jpg`), die Marker-Positionen x, y gelten dafür und bestimmen im Betrachter, an welchem Punkt des Teils der Marker sitzt. Legendentexte kurz halten (nur der Name des Teils); die Zeichnung des Längsschnitts steht als zweite Abbildung darunter. Die Namen der Teile (`node`) sind die Gruppen im Modell: Kelchblatt, Kronblatt, Staubbeutel, Staubfaden, Narbe, Griffel, Fruchtknoten, Samenanlage.

## Sources

- Karte `biologie.yaml` (lernapps/apps); KMK Bildungsstandards Biologie MSA 2024; Klexikon (CC BY-SA 4.0): Blüte,
  Samen, Frucht, Pflanze (nur Anfang gelesen). Suchtreffer: Lernhelfer „Blütenstände, Blüte und Frucht“, Spektrum
  Lexikon der Biologie „Keimung“, Lehrerfortbildung BW „Keimung und Wachstum“. Fakten übernommen, keine Sätze;
  Fachprüfer Biologie prüft vor dem Veröffentlichen. Was nicht geöffnet wurde, ist „ungeprüft“.
- Das Material der Kinder bleibt lokal, es gibt keine Daten von Lernenden.

## Adding a chapter or round

1. Kompetenzen aus `map/biologie.yaml` nehmen (Ids unverändert), neuen Ordner `src/<kapitel>/` mit `chapter.yaml`
   anlegen, in `src/app.yaml` unter `chapters` eintragen.
2. Pro Kompetenz eine Seite mit den vier Abschnitten, `competencies: [<id>]`, Übungen nach den Mustern oben.
3. Daten in `src/data/`, Bilder mit Nachweis in `src/images/` und `medien/`, Komponenten mit Test in `src/components/`.
4. Die Lebenskreis-Stufe der neuen Seite eintragen; Glossar durch `definition` ergänzen.
4a. 1 bis 3 ihrer Übungen in `selfAssessment` aufnehmen, wie Skill `lernapps-explainer-self-assessment` sagt.
5. `npx --no -- lernapps check`, Seiten bei 360 und 1280 px ansehen, Commit auf `work` bzw. `increment/<stufe>`.

## Rules learned from mistakes

None yet.
