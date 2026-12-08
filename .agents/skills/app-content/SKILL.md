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

- Jede Seite hat die Abschnitte `einstieg` (etwas sehen oder vermuten), `erklaerung`, `uebung`, `rueckblick`
  (Lebenskreis, was jetzt geklärt ist). Höchstens zwei Ebenen. Seiten, die ein Foto brauchen, zeigen es im `einstieg`.
- Roter Faden (Geschichte, einfach): ein Kresse-Töpfchen auf dem Fensterbrett. Keine Figuren mit Namen.
- Eine Seite hat 1-3 Übungen, die jede falsche Antwort mit typischem Fehler eigens begründen. Beispiele im Lesetext
  verraten keine Lösung. Übungen sind allein verständlich (kein „oben“, kein „drück Prüfen“).
- Versuche zum Mitmachen (Keimung mit Kresse auf Watte) stehen als Anleitung für Klasse oder Zuhause auf der Seite;
  die Prüfung ist trotzdem eine Übung der Seite.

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

- Teile und Aufgaben: `labelled-figure` + `matching` Teil ↔ Aufgabe; Daten `src/data/pflanzenteile.yaml`.
- Ordnen: `ordering` (Pollenweg, Lebenskreis, Keimstadien); `ordering+` später (Bilder, Kreislauf, Tastatur).
- Beurteilen: `true-false` mit Grund im Feedback; `single-choice` mit typischem Fehler je Option.
- Vergleichen: eingebauter `table`-Block; Zeilen = Merkmale, Spalten = Arten/Fälle, erste Spalte als Kopf, Symbole nur
  zusätzlich zu Wörtern (Form für den Steckbrief-Vergleich, festgelegt in #407).
- Erklären aus dem Bau: Fruchtbild als `material`, Frage nach der Verbreitung.
- Versuch planen: Komponente `Keimungsplaner`. Daten lesen: Tabelle `src/data/keimung.yaml`.

## Figures

- Fotos aus Wikimedia Commons (CC BY, CC BY-SA, CC0, gemeinfrei) in `src/images/`, mit Quelle, Urheber, Lizenz, Link
  und genannter Bearbeitung auf der Seite „Medienübersicht“. Dateiseite vor Einbau öffnen, Bild ansehen,
  mindestens 1200 px, unter etwa 300 kB, WebP oder JPEG. Alternativtext sagt, was man sehen soll.
- Zeichnungen (Fable-Agent): Autor Oliver Jägle, CC BY-SA 4.0, ohne Text im SVG, Beschriftung über `labelled-figure`
  mit Legende, unten rechts etwa 35 Einheiten frei für das Lizenz-Abzeichen, Kontrast mindestens 4,5:1, Farbe nie
  allein als Unterschied.
- Wiederkehrendes Bild: Lebenskreis (Komponente `Lebenskreis`, Prop `stufe`): Pflanze → Blüte → Bestäubung → Frucht und
  Samen → Verbreitung → Keimung → neue Pflanze.
- 3D nur für die Blüte: GLB in `assets/3d/`, vorgerenderte Ansichten in `src/images/`.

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
5. `npx --no -- lernapps check`, Seiten bei 360 und 1280 px ansehen, Commit auf `work` bzw. `increment/<stufe>`.

## Rules learned from mistakes

None yet.
