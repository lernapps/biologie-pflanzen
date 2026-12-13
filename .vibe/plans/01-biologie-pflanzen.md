---
# Read by the hooks, the review, the evals. Schema: @lernapps/tooling/guidance/plan-front-matter.v1.schema.json
# Written by `lernapps plan` and the hooks. Never change a key or a value by hand.
# Archetype, null until chosen in Explore. Allowed values: explainer, interactive, quiz.
archetype: explainer
# Current phase. Allowed values: explore, plan, code, commit.
phase: commit
# prePushFailures: failed pre-push runs, written by the hook.
prePushFailures: 1
# failedChecks: failed rules and runs, written by lernapps check and the hooks.
failedChecks: { checks-pass: 7, usable-at-360px: 3 }
---

# Plan: biologie-pflanzen, first version

<!--
For you, the assistant. The process is in AGENTS.md; this plan holds the method.
- `npx --no -- lernapps plan next` prints the task to do now, `plan done` ticks it and prints the next one.
- You write only below Goal, Key decisions, Notes, Answers, Entry draft, Content method and Retrospective, in the
  creator's language. Delete the comment of a section once the section is filled.
- Work on the branch `work`, locally: push nothing before Commit.
-->

*Started 2026-12-08. Explore, Plan, Code, Commit.*

## Goal

<!-- 1–2 sentences: what learners do, what they learn. -->

Lernende (Klasse 5-6) bauen den Lebenskreis der Blütenpflanze auf (Pflanze → Blüte → Bestäubung → Frucht und Samen → Verbreitung → Keimung → neue Pflanze). Sie zerlegen eine virtuelle Pflanze und eine Blüte, folgen dem Weg des Pollens, planen einen Keimungsversuch (Vermutung, Variable, Kontrolle, Ergebnis) und unterscheiden geschlechtliche und ungeschlechtliche Vermehrung.


## Key decisions

<!-- One line each: decision and reason. Archetype first. Your own choice without the creator: mark "(guess)". -->

- Archetyp `explainer` (Auftrag #407: Seiten mit Übungen und Komponenten; kein Spiel, kein Timer nötig).
- Strang `biologie/vielfalt`; keine Sammel-Wiederholung nötig: Die fünf Bausteine haben keine Voraussetzung außerhalb des Explainers (Karte: pflanzenorgane ohne `requires`).
- Nur Deutsch, keine Sprachausgabe (Regeln 2).
- Lizenz: Code MIT, Inhalte CC BY-SA 4.0, Oliver Jägle (Regeln 2).
- Kein `scope`: keine `open-task`, kein Material des Auftraggebers; optional laut structure.md.
- Zeichnungen (Nachtrag 3): Vorlage geprüft: `Mature flower diagram.svg` (Commons, gemeinfrei, LadyofHats): gute Zeichnung, aber die englische Beschriftung ist Teil des Bildes, sie zeigt für Klasse 5-6 zu viele Teile (Perianth, Konnektiv, Mikrosporangium, Nektarium) in einem Bild, und die Teile sind in Vergrößerungen ausgelagert. Meine eigene Zeichnung `blueten-laengsschnitt.svg` zeigt nur die acht Begriffe der Seite und trägt Marker an den Teilen. Für `pollenschlauch.svg`, `pflanze-organe.svg` und `erdbeere-auslaeufer.svg` habe ich nur kurz nach Vorlagen gesucht (Commons-Suche lieferte Buchscans und Fotos), keine passende gefunden; ungeprüft bleibt eine gründlichere Suche in BHL und Servier. Das 3D-Modell der Blüte entsteht neu (Fable), weil ich kein freies Modell mit benannten Teilen gefunden habe (Suche ohne Anmeldung auf NIH 3D, Smithsonian, Sketchfab nicht möglich; ungeprüft).
- Musterseite ist `bluete-und-bestaeubung` (Orchestrator, Checkpoint Plan), nicht `pflanzenorgane`; der Plan-Task "Musterseite Pflanzenorgane" wird dafür umgebaut.
- Entscheidung des Menschen (2026-12-12, über den Orchestrator): Die Apps der ersten Runde bleiben vorerst so, wie sie sind. Kein Merge, keine weiteren Änderungen. Der Checkpoint „Veröffentlichen“ bleibt offen, bis der Orchestrator sich meldet.


## Notes

<!-- Strand or subject, competencies by chapter (ids), didactic approach, scope, sources and licences, open questions. -->

**Strang:** `biologie/vielfalt`, Stufe 5-6. Bausteine (Karte, Stand 2026-12-08): `pflanzenorgane` (Schritt 1) → `bluete-und-bestaeubung` (2) → `fruechte-und-samen` (3), `ungeschlechtliche-vermehrung` (3, requires bluete-und-bestaeubung), `keimung-experiment` (4, requires fruechte-und-samen). Keine Lücke in der Karte entdeckt.

**Kapitel 1 · Bau der Pflanze und der Blüte:** `pflanzenorgane` (Ich kann Wurzel, Sprossachse und Blatt einer Samenpflanze benennen und ihre Aufgaben erklären.); `bluete-und-bestaeubung` (Ich kann den Aufbau einer Blüte beschreiben und erklären, wie es durch Bestäubung zur Befruchtung kommt.)
**Kapitel 2 · Vom Samen zur neuen Pflanze:** `fruechte-und-samen` (Ich kann erklären, wie Früchte und Samen durch Wind, Wasser oder Tiere verbreitet werden.); `ungeschlechtliche-vermehrung` (Ich kann geschlechtliche Fortpflanzung und ungeschlechtliche Vermehrung bei Pflanzen, zum Beispiel durch Ausläufer, unterscheiden.); `keimung-experiment` (Ich kann ein Experiment zur Keimung planen, bei dem ich nur einen Faktor wie Wasser, Licht oder Temperatur verändere.)

**Wie Lernende hinkommen (abgeleitet, nicht abgelesen) und Fehlvorstellungen:**
- pflanzenorgane: virtuelle Pflanze, Organ anklicken/zuordnen, Aufgabe ableiten (Wurzel hält und nimmt Wasser auf: Versuch „was passiert ohne“). Fehlvorstellung: „Pflanzen holen ihre Nahrung aus dem Boden“ (Wasser und Mineralstoffe ja, Traubenzucker baut das Blatt; Details Fotosynthese → #405, hier nur Hinweis).
- bluete-und-bestaeubung: Blüte als Legebild zerlegen; Pollenweg ordnen (Staubblatt → Tier/Wind → Narbe → Pollenschlauch → Samenanlage). Fehlvorstellungen: Bestäubung = Befruchtung; Bienen „machen“ Samen; Pollen erreicht die Eizelle direkt; alle Blüten sind bunt (Windbestäuber).
- fruechte-und-samen: Windkanal (Flugdauer vergleichen), Klettfrucht am Fell; Verbreitungsart aus dem Bau der Frucht ableiten. Fehlvorstellung: Frucht = nur Obst (Frucht umschließt Samen: Ahorn, Löwenzahn, Haselnuss).
- ungeschlechtliche-vermehrung: Kreis mit Abkürzung; Tochterpflanze erbgleich vs. Samen (Mischung zweier Eltern, hier nur „ähnlich/ nicht gleich“). Fehlvorstellung: „Ausläufer-Pflanze braucht keine Bestäubung, ist deshalb schlechter“.
- keimung-experiment: Lernende planen: Vermutung, Variable, Kontrolle, Ergebnis; Auswertung von Tagesdaten; Fehler: mehrere Faktoren gleichzeitig ändern, keine Kontrolle. Fakten: Keimung braucht Wasser, Wärme (passende Temperatur), Sauerstoff; Licht je nach Art (Licht-/Dunkelkeimer). Keimling lebt zuerst von den Reservestoffen im Samen. Fehlvorstellung: „Samen brauchen Erde zum Keimen“ (Watte reicht).


**Seiten (eine Kompetenz, eine Seite; Reihenfolge nach `requires`):**
- Kapitel 1 `bau-pflanze-bluete`: (1) `pflanzenorgane` · (2) `bluete-und-bestaeubung` (großer Baustein: Blütenaufbau und Pollenweg; falls zu lang, zwei Seiten: Blütenbau, Bestäubung und Befruchtung).
- Kapitel 2 `vom-samen-zur-pflanze`: (3) `fruechte-und-samen` · (4) `ungeschlechtliche-vermehrung` · (5) `keimung-experiment` (ggf. zwei Seiten: planen, auswerten).
- Voraussetzungen außerhalb des Explainers: keine. Wiederholung am Kapitelanfang: nicht nötig. Der Lebenskreis (wiederkehrendes Bild) wächst von Seite zu Seite und steht als Übersicht am Kapitelende.
- Öffnet-Zahlen: `pflanzenorgane` öffnet 21 Kompetenzen (u. a. Fotosynthese in #405, Ökosystem #415): Seite 1 muss sauber sein.

**Wie Lernende hinkommen:** siehe oben (je Baustein). Einstieg jeder Seite = Tun vor Erklären (Zerlegen, Windkanal, Keimungsplan).

**Umfang:** in: Organe Wurzel/Spross/Blatt/Blüte; Blütenteile Kelch-, Kron-, Staub-, Fruchtblatt, Narbe, Griffel, Fruchtknoten, Samenanlage; Insekten-/Windbestäubung; Befruchtung als Verschmelzen von Pollen- und Eizelle (Pollenschlauch kurz); Frucht aus Fruchtknoten, Samen aus Samenanlage; Verbreitung Wind/Wasser/Tiere (+Selbstausbreitung als Randnotiz); Keimungsbedingungen; Ausläufer, Ableger, Brutknospen/Knolle. Out: Fotosynthese (#405), Pflanzenzellen (#403), Bestimmen, Ökosystem (#415), doppelte Befruchtung, Meiose, Vererbung (#409), Diagramme von Blütenformeln, Moose/Farne. Fachwörter: Samenpflanze, Sprossachse; Kelchblatt, Kronblatt, Staubblatt, Fruchtblatt; Pollen; Bestäubung; Befruchtung; Samenanlage; Keimling.

**Übungsmuster** (lernapps-exercise-patterns, Biologie): Teile und Aufgaben (`labelled-figure`, `matching`); Ordnen (`ordering`, „ordering+“ später bei Pollenweg, Lebenskreis, Keimstadien); Beurteilen (`true-false` mit Grund); Vergleich (Tabelle, Steckbrief-Vergleich aus #406 übernehmen, falls verfügbar); Vue-Komponenten: PflanzeZerlegen, BlueteLegebild, Windkanal, Keimungsplaner; Lebenskreis als wachsendes Bild.


**Bilderliste (Recherche; Lizenz laut Commons-API `extmetadata`, die Dateiseite habe ich nicht einzeln geöffnet und die Bilder nicht angesehen, also vor Übernahme ungeprüft). Hinweis: Commons-API drosselte zwischendurch (429).**
| Seite | Bild (File:…, Commons) | Urheber | Lizenz | Pixel | Grund |
|---|---|---|---|---|---|
| Pollen | Helianthus annuus pollen 1.jpg; Ersatz Misc pollen.jpg | Dartmouth Electron Microscope Facility | gemeinfrei | 1228×960 | REM, Pollenkörner; Maßstab prüfen |
| Windbestäubung | Ehrenbach, hazel catkins.jpg; Ersatz Hazel catkins, Geisenheim.jpg | Gerda Arendt | CC0 | 4000×3000 | Haselkätzchen, hängende Staubblätter |
| Insektenbestäubung | Honey bee collecting nectar.jpg (CC BY-SA 4.0, Prasan Shrestha, 7636×5091); Ersatz European honey bee extracts nectar.jpg (gemeinfrei, John Severns, 1620×1280); Hummel: Bumblebee October 2007-3.jpg (CC BY-SA 3.0, Alvesgaspar) | siehe Klammer | siehe Klammer | groß | Insekt an Blüte, Pollen am Körper (prüfen) |
| Frucht entsteht | Apple-tree blossoms 2017 G3.jpg (gemeinfrei erklärt, George Chernilevsky, 5500×4000) | Chernilevsky | gemeinfrei | 5500×4000 | Apfelblüte; Apfel-Foto fehlt noch |
| Flugfrüchte | Silver Maple Samaras.jpg (gemeinfrei, USFWS Midwest, 4648×3264); Ersatz Maple (Acer sp.) Samara, Saskatoon.jpg (CC BY-SA 4.0, Ryan Hodnett) | siehe Klammer | | groß | Schraubenflieger |
| Klettfrüchte | Arctium lappa 2026 G2.jpg bzw. Arctium lappa BW 2026 G1.jpg (CC BY 4.0, Chernilevsky); ArctiumLappa4.jpg (CC BY-SA 3.0, Christian Fischer) | | | 2853–4800 px | Klette; Frucht am Fell noch nicht gefunden |
| Keimung Bohne | Navy Bean Seed to Seedling Germination.jpg (CC BY-SA 4.0, B. Domangue, 2290×1635); Dicke Bohne (Vicia faba) Keimling, Josef Schlaghecken.jpg (CC BY-SA 4.0); Germinating seeds and seedlings of broad bean and goosegrass Wellcome V0043495.jpg (CC BY 4.0, historische Zeichnung) | | | | Stadien |
| Keimungsversuch | Close-up of garden cress (Lepidium Sativum), 2025-01-19.jpeg (CC0, Nylki, 4032×3024); Kresse (Lepidium sativum) …, Josef Schlaghecken.jpg (CC BY-SA 4.0) | | | | Kresse im Versuch (Schalen mit Licht/Dunkel selbst zeichnen) |
| **Lücken** | ganze Pflanze mit Wurzel; Blütenlängsschnitt; Löwenzahn-Schirmflieger; Gräserblüte; Kokosnuss am Strand; Springkraut-Frucht; Erdbeer-Ausläufer; Brutblatt; Kartoffelknolle; Pollenschlauch | | | | Suchen lieferte nur Buchscans oder nichts Passendes. Vorschlag: Pflanze, Blütenschnitt, Pollenschlauch, Lebenskreis, Ableger als Zeichnung (Fable-Agent); Fotos später mit gezielter Suche nachladen |


**Nachtrag 2 der Regeln (Klexikon):** Klexikon/MiniKlexikon (CC BY-SA 4.0) als Quelle für Fakten, Sprachniveau und Bilder; eigene Sätze schreiben, übernommene Sätze mit Artikel, Link, Lizenz nachweisen; Bildlizenz je Dateiseite (Commons). Gelesen (Anfang, nicht vollständig): https://klexikon.zum.de/wiki/Blüte, /Samen, /Frucht, /Pflanze (Artikel Bestäubung, Keimung, Ausläufer gibt es dort nicht: 404). Bildhinweise aus dem Klexikon, Lizenz noch auf der Dateiseite zu prüfen (Commons antwortete beim Prüfen nicht): Datei:Bluete-Schema.svg (Blütenschema, passt für das Legebild), Datei:Grains of pollen on a pumpkin flower stamen (37554663041).jpg, Datei:Acer pseudoplatanus5 ies.jpg (Ahorn), Datei:Capsicum0.jpg (aufgeschnittene Paprika mit Samen), Datei:Weizenkorn.png (Samenbau), Datei:Prunus avium subsp. duracina Blüten 20150423 03.JPG (Kirschblüte).


**Lernenden-Prüfung der Musterseite (Klasse 5-6, Agent), behoben:** Einstieg erklärt Pollen nicht mehr durch die Antwort selbst; Wörter beim ersten Vorkommen erklärt (Fortpflanzung, weiblich/männlich, Knospe, Kätzchen, Pflanzenart statt „Art“, „der Länge nach“); Legende nennt „Teil des Staubblatts/Fruchtblatts“; Pollenschlauch-Bild: Pollenkorn und Pollenzelle benannt; Tabelle gekürzt (360 px); Hasel-Aufgabe ohne Foto, ohne Jahreszeit-Begründung; Lebenskreis mit Nummern und Pfeil; Station „Bestäubung und Befruchtung“.
**Funde für den Orchestrator (Plattform, nicht von mir behoben):** (1) `matching` und `ordering` geben nur „x von y richtig“, keinen eigenen Grund je Fehler; (2) `true-false` zeigt bei falscher Antwort einen Einheitssatz; (3) `ordering` ist heute eine Auswahlliste „Platz 1-5“, kein Ziehen (ordering+); (4) Tabellen werden bei 360 px seitlich abgeschnitten, ohne Hinweis zum Wischen; (5) Lizenzabzeichen deckt unten rechts etwas ab; (6) `chromium.launch()` ohne Pfad scheitert hier (Build 1255 erwartet, 1243 installiert).


**Gesamtprüfung (Lernende, Fachprüfer, Anspruch der Übungen), was ich behoben habe:** Siehe PR #1. Kurz: Übungen mit Anspruch (Nachtrag 4) statt trivialer Fragen; Fachfehler Klette, Löwenzahn, Hasel, „männliche Zelle“; Keimungsplaner lässt dunkle und kühle Schalen zu (nur Trockenheit ist ein Fehler); Glossar 24 Begriffe; Brückensätze und Kresse-Töpfchen; Blüte auf zwei Seiten geteilt (Textmenge); 3D-Blüte (`labelled-figure` mit `model`); Update auf tooling 0.24.1. Nicht behoben: einzelne Übungen bleiben nah am Alltagswissen; `ordering` ist noch die Auswahl „Platz n“ (`# ordering+` markiert).

**Quellen (nur als Suchtreffer gesehen, nicht vollständig geöffnet, ungeprüft im Detail):** KMK-Bildungsstandards Biologie MSA 2024 (https://www.iqb.hu-berlin.de/bista/subject/2024_06_13WeBiS_.pdf), Karte lernapps.net/apps/map/biologie, Schulmaterial zur Blüte (https://www.lernhelfer.de/schuelerlexikon/biologie/artikel/bluetenstaende-bluete-und), Keimung (https://www.spektrum.de/lexikon/biologie/keimung/35764, https://lehrerfortbildung-bw.de/u_matnatech/bio/gym/bp2004/fb3/5_kenntnis/7_keim/450_keimung_und_wachstum). `.vibe/research-biologie.md` aus lernapps/apps: kein Zugriff in dieser Session (ungeprüft). Fakten übernehme ich, keine Sätze.


## Explore

<!--
- Find out what the app teaches, for whom, how much and how it looks. Ask; write no code, run no `create`.
- An answer counts only in the creator's words under "Answers". At most 2 questions per message, one topic each.
-->

### Tasks

- [x] Check the start: the folder `.agents/skills/lernapps-app` exists (else stop and tell the creator that the folder
      was not started with `init`), and `git branch --show-current` prints `work` (else `git switch -c work`).
- [x] Load skill `lernapps-app`. Tell the creator in two sentences what a lernapps app is and where it will live: at
      their own address, free and public, and once listed as a copy on lernapps.net. Say that the technical part
      (GitHub) comes at the end and that you do it.
- [x] Interview: ask the topics "Goal" and "Learners" of "Answers".
- [x] Load skill `lernapps-map-assignment` and read the learning map of the subject as it says. The creator brings
      the content themselves (material, a word list, the pages): note under "Notes" which competencies of the map it
      covers. Else write the skill's assignment, with its story; the creator's yes answers the topics Content and
      Amount. A subject without a map: skip this task and say so.
- [x] Load skill `lernapps-exercise-patterns` and read its reference for the subject. Note under "Notes" how learners
      will practise what the goal names.
- [x] Choose the archetype as skill `lernapps-app` says: read the README of each archetype in question, then tell the
      creator in plain words what the chosen one can and cannot do. Write the archetype and its reason under "Key
      decisions".
- [x] Run `npx --no -- lernapps skills --archetype <name>` with the chosen archetype. It installs the archetype's
      skills and adds the archetype's tasks to this plan.
- [x] Load skill `lernapps-explainer-design`. An explainer has the look of the runtime: write "fixed by the
      archetype" under the topic "Look and feel" of "Answers".
- [x] Interview: ask every other topic of "Answers", in order. Leave out only a topic that an answer of the creator
      already covers, and note which answer. A topic nobody answered is asked once before you write an assumption
      with "(guess)".
- [x] Load skill `lernapps-content-research` and research as it says. Write under "Notes": the strand or subject, the
      competencies by chapter with their ids, the sources you opened.
- [x] Write under "Notes" which competency goes on which page and which pages form a chapter, as "Map the content" of
      skill `lernapps-explainer-design` says. Per page, name the prerequisites the app does not practise.
- [x] Write under "Notes", one line per competency: how learners get there (they derive it, they do not only read it
      off), and which misconception the feedback catches.
- [x] Write under "Notes" the scope: what is in, what is out and why, the data range (for example "all main-group
      elements", never a silent "1–20"), the languages.
- [x] **Checkpoint:** research. Show in plain words: the strand or why none, the competencies by chapter, the didactic
      approach, the scope, every "(guess)", the sources and what is unchecked, the archetype and its reason. Stop and
      wait. Changes: change them, then ask again.
      Creator: Orchestrator: Schnitt, Lebenskreis, Komponenten passen. Schemata zeichnen lassen (Blütenlängsschnitt, Pollenschlauch, Lebenskreis, Pflanzenorgane); für Arten Fotos suchen (Löwenzahn, Erdbeer-Ausläufer, Kartoffel, Kokosnuss, Springkraut, Brutblatt, Gras), eine Anfrage nach der anderen mit Pause, eigener User-Agent, Dateiseite vor dem Einbau öffnen; ganze Pflanze darf Zeichnung sein. research-biologie.md per raw.githubusercontent.com. Je Fakt mindestens eine geöffnete Quelle, sonst ungeprüft. Stand auf work pushen.

### Answers

<!-- The interview: per topic the creator's answer, in their words. Keep the topics. -->

- Goal: (Auftrag #407, Orchestrator) Lebenskreis der Blütenpflanze verstehen: Bau, Bestäubung, Frucht und Samen, Verbreitung, Keimung, ungeschlechtliche Vermehrung. Lernende zerlegen eine virtuelle Pflanze und planen den Keimungsversuch selbst.
- Learners: Biologie, Klasse 5-6, kein Vorwissen außer Alltag; Fachwörter werden pro Seite erklärt.
- Model and focus: (guess) Katalog-Beispiele nicht geprüft; Fokus auf Beobachten (Fotos, Zerlegen, Windkanal) und Planen des Versuchs.
- Hurdles: Fehlvorstellungen siehe Notes (Pflanzen essen Erde; Bestäubung = Befruchtung; Frucht = Obst; Samen brauchen Erde/Licht). Experimente: Keimungsversuch mit Kresse.
- Content: aus dem Auftrag und Quellen, von mir geschrieben; kein eigenes Material des Orchestrators.
- Amount: 2 Kapitel, 5 Bausteine, je Baustein 1-2 Seiten (guess: 8-9 Seiten), Selbsteinschätzung je Kapitel.
- Languages: nur Deutsch (Regeln 2).
- Look and feel: ruhig wie ein Arbeitsblatt (Runtime), Dunkelmodus der Runtime.
- Terms: Lebenskreis, Blütenpflanze, Sprossachse, Staubblatt, Fruchtblatt, Bestäubung, Befruchtung, Keimung; Versuch: Vermutung, Variable, Kontrolle, Ergebnis.
- Finding the app: (guess) „Blütenpflanzen Klasse 5 6 Bestäubung Keimung Versuch Erklärung“.

## Plan

<!--
- Map the confirmed content onto the archetype. No new content questions: a gap in the content goes back to Explore.
- The creator confirms the plan in one read. After the yes you work on your own.
-->

### Tasks

- [x] Map the content as "Map the content" of skill `lernapps-explainer-design` says, and write the result under
      "Content method".
- [x] Choose a pattern per competency as skill `lernapps-exercise-patterns` says, and add it to "Content method".
- [x] Add to "Content method" one line per page, as "Engagement" of skill `lernapps-explainer-design` says: the
      opening task, the change of activity, the reward, the story.
- [x] Add the tasks of Code, each one a piece of work that ends in a commit. First the pattern: one complete page or
      screen, `npx --no -- lernapps plan add --at pattern "<task>"`. Then the others, one call each:
      `npx --no -- lernapps plan add --at pages "<task>"`. Each task says what it builds and what it shows.
- [x] Draw a sketch of each screen, component or interactive exercise: a static SVG or image, or the steps with what
      learners see after each. Keep the files in `.vibe/sketches/`.
- [x] Show the creator, short: goal, competencies by chapter, the Code tasks, the sketches, and the content method in
      plain words (what learners see and do, what the app cannot do). At most 2 questions.
- [x] **Checkpoint:** confirm the plan and the content method. Stop and wait for an explicit yes. Changes: change
      them, then ask again.
      Creator: Orchestrator: Ja zum Plan. Kresse-Töpfchen als roter Faden gut. Musterseite = bluete-und-bestaeubung (Foto, Schema, labelled-figure, Lebenskreis-Station, Vergleich Wind/Insekt); 3D später, nicht in der Musterseite. Steckbrief-Vergleichstabelle: eingebauter table-Block, Zeilen = Merkmale, Spalten = Arten/Fälle, erste Spalte Kopf, Symbole nur zusätzlich zu Wörtern; Form mit der Musterseite melden. Fotos Springkraut, Brutblatt, Erdbeer-Ausläufer: mit eigenem User-Agent und Pausen weitersuchen.

### Content method

<!-- One line each: the patterns and where; the figures and how they are made; the data files; each component, what it
checks and what it cannot; how a later agent adds a chapter. It becomes the content guide in Code. -->
<!-- An explainer: per figure, model and component its learning action in two to four sentences
(`explainer-representation-explained`); per page its prerequisites the app does not practise, and which get a recap
page, which a link. -->

**Seiten und Kapitel:** 5 Seiten, 2 Kapitel (siehe Notes); Skizzen in `.vibe/sketches/seiten.md`. Abschnitts-IDs auf jeder Seite gleich: `einstieg`, `erklaerung`, `uebung`, `rueckblick`. Voraussetzungen außerhalb: keine, also weder Wiederholungsseite noch Link.

**Muster:**
- Teile und Aufgaben (Organe, Blüte): `labelled-figure` + `matching` Teil ↔ Aufgabe; Daten `src/data/pflanzenteile.yaml` (je Teil einmal).
- Ordnen (Pollenweg, Lebenskreis, Keimstadien): `ordering` heutige Version. **ordering+** bei Pollenweg, Lebenskreis, Keimstadien (Bilder, Kreislauf, Tastatur).
- Beurteilen: `true-false` mit Grund im Feedback (Fehlvorstellungen) und `single-choice` mit typischem Fehler je Option.
- Vergleichen: `table` (Wind- und Insektenblüte; geschlechtlich und ungeschlechtlich), Gestaltung wie Steckbrief aus #406 (offen).
- Erklären aus dem Bau: Fruchtbild als `material` + `single-choice` „Wie wird sie verbreitet?“, Feedback begründet.
- Versuch planen: Komponente `Keimungsplaner`; die Seite hat zusätzlich eine Pflichtfrage.
- Daten lesen: Keimungstabelle über Tage aus `src/data/keimung.yaml`, `single-choice` zum Schluss.

**Komponenten (nur wo kein Block reicht), je Lernhandlung:**
- `Lebenskreis` (Anzeige, Prop `stufe`, Texte als Props, kein Text im SVG, `nojs`): Lernende sehen, wo sie im Kreis stehen und was schon dazukam. Wiederkehrendes Bild.
- `Windkanal`: Lernende wählen eine Frucht, schalten Wind an und lesen die Flugweite als Balken ab. Grenze: Modellwerte aus `src/data/fruechte.yaml`, kein echter Versuch (steht auf der Seite).
- `Keimungsplaner` (Übungskomponente): Lernende planen: Vermutung, eine Variable, Kontrolle; `check` prüft genau einen Faktor und gleiche Bedingungen sonst. Grenze: prüft den Plan, keine echte Keimung.
- Virtuelle Pflanze zum Zerlegen: zuerst `labelled-figure` + `matching`; eine Zerlege-Komponente nur bei Bedarf. Meldung an den Orchestrator: Blüte (Seite 2) wird mit 3D-Betrachter deutlich besser.

**Bilder:** Fotos aus Commons nach `src/images/` (Quelle, Urheber, Lizenz, Link; Dateiseite vor Einbau öffnen, Bild ansehen). Zeichnungen (Fable-Agent, CC BY-SA 4.0, Oliver Jägle): Pflanze mit Organen, Blütenlängsschnitt, Pollenschlauch, Lebenskreis, Ableger-Schema. 3D: Blüte als GLB in `assets/3d/` mit vorgerenderten Ansichten.

**Engagement je Seite (Einstieg · Wechsel · Belohnung · Geschichte):**
- Pflanzenorgane: Vermutung „Wurzel ab?“ · sehen → zuordnen → begründen · Lebenskreis Stufe 1 gewonnen · Geschichte: Kresse-Töpfchen auf dem Fensterbrett begleitet alle Seiten (guess).
- Blüte und Bestäubung: Biene-Foto, „was holt sie, was bringt sie?“ · Legebild → Pollenweg ordnen → Wind vs. Insekt · Lebenskreis Stufe 2-3 · Töpfchen blüht.
- Früchte und Samen: Ahornflügel fliegt · Windkanal ausprobieren → Zuordnen → beurteilen · Stufe 4-5 · Samen des Töpfchens fliegen.
- Ungeschlechtliche Vermehrung: Erdbeer-Ausläufer sehen · Vergleich → zuordnen · Abkürzung im Kreis · Tochterpflanze.
- Keimung: Vermutung wählen · Plan bauen → Tabelle lesen → Schluss · Kreis geschlossen, Rückblick · Das Töpfchen keimt wieder.

**Wie ein späterer Agent weiterbaut:** neues Kapitel = Ordner mit `chapter.yaml`, Eintrag in `src/app.yaml`, Bausteine auf der Seite nennen, Daten in `src/data/`, Komponenten wie oben mit Test.


## Code

<!--
- Build the app, locally on `work`, on your own. After each task: `plan done`, then one commit with the work and this
  plan. The hooks check each commit; a failing check is fixed from its message, as skill `lernapps-cli` says.
- What you cannot decide: choose, write it under "Key decisions" with "(guess)", go on.
- The creator asks for a change: say your reading in one sentence first, then change every place it holds for
  (`feedback-applied-everywhere`).
-->

### Tasks

- [x] Load skill `lernapps-cli`. Create the app as its section "Create" says:
      `npx --no -- lernapps create --archetype explainer`.
- [x] Fill the content guide `.agents/skills/app-content/SKILL.md` from "Notes" and "Content method": every heading,
      no "FILL IN" left. Commit it before any content.
- [x] Load skill `lernapps-explainer`.
- [x] Load skill `lernapps-content-questions`. Read whole, with your file tool:
      `.agents/skills/lernapps-explainer/references/blocks.md` and
      `.agents/skills/lernapps-explainer/references/exercises.md`. A foreign language: also
      `references/language-tasks.md` in the same folder. A component in the plan: also `references/components.md`.
- [x] Decide whether the app needs `scope`, as "`scope`" in
      `.agents/skills/lernapps-explainer/references/structure.md` says. Write the choice under "Key decisions".
- [x] Zeichnungen in Auftrag geben (Fable-Agent, SVG, CC BY-SA 4.0): Pflanze mit Organen, Lebenskreis-Stationen; Foto der ganzen Pflanze oder Zeichnung; Dateiseiten der Fotos öffnen, Bilder ansehen, Nachweis in src/images. Zeigt: Bildbasis für Seite 1.
- [x] Musterseite Pflanzenorgane (Kapitel 1): Einstieg-Vermutung, labelled-figure mit Datenfile pflanzenteile.yaml, matching, true-false mit Grund, Komponente Lebenskreis (Stufe 1). Zeigt die Pflanze zum Zerlegen und den ersten Teil des Lebenskreises.
<!-- tasks: pattern (2 added): the one page or screen that is the pattern for the others -->
- [x] **Checkpoint:** the pattern page. Load skill `lernapps-learner-check` and do its learner check on the page. Fix
      what it finds. Then show the creator the page and ask whether the others may follow it. Stop and wait. A
      change: change the pattern first.
      Creator: Orchestrator: Ja, die anderen Seiten (Verbreitung, Ungeschlechtliche Vermehrung, Keimung samt Windkanal und Keimungsplaner) folgen dem Muster. Vergleichstabelle angenommen (table, header, rowHeaders, Zeilen = Merkmale, höchstens 3 Spalten, kurze Zellen, kein Symbol ohne Wort). ordering bleibt vorerst Auswahl Platz n; Pollenweg, Lebenskreis, Keimstadien im YAML mit Kommentar # ordering+ markieren. Blüte in 3D kommt mit dem Viewer. Pflanzenorgane selbst bei 360 und 1280 px ansehen, bevor weitergebaut wird.
- [x] Seite Blüte und Bestäubung: Zeichnung Blütenlängsschnitt und Pollenschlauch, Fotos Biene, Haselkätzchen, Pollen; Legebild (matching), Pollenweg (ordering, ordering+), Vergleichstabelle Wind und Insekt, Übung Bestäubung ≠ Befruchtung. Eventuell zwei Seiten.
- [x] Seite Verbreitung von Früchten und Samen: Fotos Ahorn, Pusteblume, Klette, Kokosnuss, Springkraut; Komponente Windkanal mit fruechte.yaml; Zuordnung und Begründung; Lebenskreis Stufe 4-5.
- [x] Seite Ungeschlechtliche Vermehrung: Fotos Erdbeer-Ausläufer, Brutblatt, Kartoffelknolle; Zeichnung Ableger; Vergleichstabelle; Übungen; Lebenskreis mit Abkürzung.
- [x] Seite Experiment zur Keimung: Komponente Keimungsplaner (Vermutung, Variable, Kontrolle, Ergebnis), keimung.yaml mit Tagesdaten, Auswertung, Anleitung für Klasse oder zu Hause, Lebenskreis Stufe 6-7 und Rückblick.
- [x] Kapitel-Einstieg, Selbsteinschätzung je Kapitel, Glossar (Fachwörter pro Seite erklärt), Seite Medienübersicht, Lizenzdateien (LICENSE MIT, LICENSE-CONTENT.md CC BY-SA 4.0, README-Satz, Urheber Oliver Jägle statt Claude).
- [x] (skipped: Orchestrator: Blüte in 3D kommt mit dem Viewer; bis dahin reicht der Längsschnitt. Meldung ist erfolgt.) Fremde Bilder und 3D: Blüte als GLB in assets/3d/ plus vorgerenderte Ansichten (Fable-Agent); Meldung an den Orchestrator: Blüte-Seite profitiert vom 3D-Betrachter.
- [x] Eigenschaftsprüfung per Skript: alle Antworten jeder Übung durchprobieren, typische Fehler paarweise unterscheidbar; alle Seiten bei 360 und 1280 px ansehen.
<!-- tasks: pages (7 added): the other pages or screens, after the pattern -->
- [x] Update the content guide so that it describes the app as built (`app-content-matches`).
- [x] Run `npx --no -- lernapps check` until it passes.
- [x] Look at every screen and state, at 360 px and on a desktop, as "Look at the app" of skill `lernapps-cli` says.
      Compare each with its sketch.
- [x] Do the whole-app check of skill `lernapps-learner-check`. Fix what it finds and write under "Notes" what you
      fixed.

## Commit

<!--
- Put the app on GitHub, publish it with the creator's yes, then list it. A push to `main` publishes.
- Open the pull requests (to `main`, to the catalog) without asking: they publish nothing.
- The creator asked to stop before publishing (a trial): stop here and say so.
-->

### Tasks

- [x] Load skill `lernapps-explainer-self-assessment`. Add the self-assessment as it says, or write under "Key
      decisions" why the app has none. Commit.
- [x] Load skill `lernapps-github`. Set up the repository and Pages as it says. Ask for the repository's name and
      every click only the creator can make, in one message.
- [x] Push `work`, open the preview pull request and see its checks to green, as skill `lernapps-github` says.
- [ ] **Checkpoint:** publish. Show what the app does and the preview link from the comment "Vorschau der App". Ask
      whether it may go online. Stop and wait for the yes.
- [ ] Load skill `lernapps-commit`. Publish as skill `lernapps-github` says: `work` into `main` as one squash commit,
      the run of `Pages` watched to its end.
- [ ] Open the address the job `deploy` printed and confirm that the app shows. Never use a derived address.
- [ ] Load skill `lernapps-listing`. Write the entry under "Entry draft" as it says, with the creator's answer to
      "Finding the app".
- [ ] Fill the retrospective.
- [ ] Commit this plan on `main` and push it: the listing check and the review read it there.
- [ ] **Checkpoint:** list. Open the listing pull request as skill `lernapps-listing` says, without asking first: the
      pull request is the review. See it to "bestanden", then show the creator the pull request and its result.
- [ ] If the plan changed since its last push, commit it on `main` and push again.

### Entry draft

<!-- YAML valid against the entry schema the listing skill names. Only known values, never invented. -->

```yaml
```

## Retrospective

<!-- At the end of Commit, before the listing pull request. Facts, short, no names. Read by review and evals. -->

### Phases reached

<!-- Last phase completed, checkpoints passed. E.g. "commit; confirmed, published". -->

### Creator turns after the plan

<!-- Number of creator messages after the confirmation, topic of each. Target: at most 3. -->

### Where I had to guess

<!-- Each gap in plan, skills, messages or answers, and your choice. "None" if none. -->
