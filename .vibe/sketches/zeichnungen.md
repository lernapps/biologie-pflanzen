# Zeichnungen (SVG-Schemata) – Markerpositionen und Alt-Texte

Alle drei Bilder: `viewBox="0 0 800 600"`, kein Text im SVG, Hintergrund `#FFFDF5` (rx 24),
Konturen `#2B2B2B` 3 px. Unten rechts (x 670–800, y 565–600) ist frei für das Lizenz-Abzeichen.
Markerpositionen in Prozent (x von links, y von oben), Mittelpunkt des Markers liegt auf dem Teil.

## src/images/blueten-laengsschnitt.svg

```yaml
- { marker: 1, x: 32.8, y: 81.7, teil: Kelchblatt }      # linkes Kelchblatt
- { marker: 2, x: 18.8, y: 41.7, teil: Kronblatt }       # linkes Kronblatt
- { marker: 3, x: 29.0, y: 45.3, teil: Staubbeutel }     # linker äußerer Staubbeutel
- { marker: 4, x: 64.6, y: 59.9, teil: Staubfaden }      # rechter äußerer Staubfaden, Mitte
- { marker: 5, x: 50.0, y: 26.7, teil: Narbe }
- { marker: 6, x: 50.0, y: 41.7, teil: Griffel }
- { marker: 7, x: 43.6, y: 65.3, teil: Fruchtknoten }    # linke Wand des Fruchtknotens
- { marker: 8, x: 52.3, y: 65.7, teil: Samenanlage }     # rechte Samenanlage
```

Alt: Längsschnitt durch eine Blüte von der Seite. Außen unten sitzen die grünen Kelchblätter (1), darüber die großen rosa Kronblätter (2); dazwischen stehen Staubblätter mit orangefarbenem Staubbeutel voller Pollen (3) auf einem dünnen gelben Staubfaden (4). In der Mitte steht das Fruchtblatt: oben die Narbe (5), darunter der dünne Griffel (6) und unten der bauchige Fruchtknoten (7), in dem aufgeschnitten zwei braune Samenanlagen (8) mit je einer Eizelle liegen.

## src/images/pollenschlauch.svg

```yaml
- { marker: 1, x: 55.6, y: 18.0, teil: Narbe mit Pollenkorn }      # auf der Narbe, rechts neben dem Schlauch; Pollenkorn liegt bei 45.8/8.3
- { marker: 2, x: 50.0, y: 41.7, teil: Pollenschlauch im Griffel }
- { marker: 3, x: 43.1, y: 80.8, teil: Samenanlage }               # linker unterer Teil der Samenanlage
- { marker: 4, x: 50.0, y: 75.0, teil: Eizelle }
```

Alt: Schema eines aufgeschnittenen Fruchtblatts. Oben liegt ein gelbes Pollenkorn auf der klebrigen Narbe (1); aus ihm wächst der Pollenschlauch als dünne gelbe Röhre durch den hohlen Griffel (2) nach unten. Im Fruchtknoten erreicht der Schlauch die braune Samenanlage (3) und endet mit einem kleinen Punkt, der Pollenzelle, an der hellen runden Eizelle (4).

## src/images/pflanze-organe.svg

```yaml
- { marker: 1, x: 50.0, y: 15.0, teil: Blüte }
- { marker: 2, x: 38.7, y: 53.1, teil: Blatt }          # unteres linkes Blatt
- { marker: 3, x: 50.0, y: 43.7, teil: Sprossachse }    # zwischen zweitem und drittem Blatt
- { marker: 4, x: 50.0, y: 74.2, teil: Hauptwurzel }
- { marker: 5, x: 64.6, y: 75.2, teil: Seitenwurzel }   # obere rechte Seitenwurzel
```

Alt: Eine ganze Blütenpflanze, im Boden aufgeschnitten gezeigt. Über der Erde trägt die grüne Sprossachse (3) oben eine rosa Blüte mit gelber Mitte (1) und an den Seiten vier grüne Blätter (2). Unter der Erdlinie wächst die dicke Hauptwurzel (4) senkrecht nach unten, von ihr zweigen dünnere Seitenwurzeln (5) ab.

## Prüfung

- Gerendert mit Playwright-Chromium bei 360 und 1280 px Breite, zusätzlich mit Probe-Markern (22 px) bei 360 px.
- XML wohlgeformt, kein `<text>`.
- Bekannte Grenzen: Marker 7 und 8 im Blütenbild liegen bei 360 px nur ca. 30 px auseinander;
  Staubbeutel und Pollen (orange/gelb) unterscheiden sich zusätzlich durch Form (Oval mit Mittelnaht / kleine Punkte).
