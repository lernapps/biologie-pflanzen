# Zeichnungen 2 (SVG-Schema) – Markerpositionen und Alt-Text

`viewBox="0 0 800 600"`, kein Text im SVG, Hintergrund `#FFFDF5` (rx 24), Konturen `#2B2B2B` 3 px.
Unten rechts (x 670–800, y 565–600) ist frei für das Lizenz-Abzeichen.
Markerpositionen in Prozent (x von links, y von oben), Mittelpunkt des Markers liegt auf dem Teil.

## src/images/erdbeere-auslaeufer.svg

```yaml
- { marker: 1, x: 14.8, y: 32.7, teil: Mutterpflanze }                 # Blattrosette, Mitte des oberen linken Blatts
- { marker: 2, x: 37.1, y: 61.3, teil: Ausläufer }                     # Mitte des Stücks zwischen Mutter- und erster Tochterpflanze
- { marker: 3, x: 59.0, y: 47.7, teil: Tochterpflanze }                # erste Tochterpflanze, mittleres Blatt
- { marker: 4, x: 58.5, y: 73.3, teil: Wurzeln der Tochterpflanze }    # mittlere Wurzel der ersten Tochterpflanze
```

Alt: Eine Erdbeerpflanze, im Boden aufgeschnitten gezeigt. Links steht die große Mutterpflanze (1) mit dreiteiligen grünen Blättern, einer weißen Blüte und braunen Wurzeln; von ihr läuft ein langer, dünner, rötlich-brauner Ausläufer (2) flach über den Boden nach rechts. Am Ausläufer sitzt eine kleine Tochterpflanze (3), die eigene Wurzeln (4) in den Boden geschlagen hat, und weiter rechts eine zweite, noch kleinere Tochterpflanze.

## Prüfung

- Gerendert mit Playwright-Chromium bei 360 und 1280 px Breite nach `/tmp/zeichnung2/`, zusätzlich mit Probe-Markern (22 px).
- XML wohlgeformt (xmllint), kein `<text>`, kein `width`/`height` am `<svg>`.
- Ausläufer und Wurzeln unterscheiden sich nicht nur durch Farbe: Ausläufer liegt als flacher Bogen über der Erdlinie,
  Wurzeln verzweigen sich darunter; alle Teile haben dunkle Konturen.
- Bekannte Grenzen: Die Pfade sind mit einem Skript erzeugt (feste Koordinaten, kein `<use>`), Blattzähne daher von Hand
  nur mühsam zu ändern. Marker 3 und 4 liegen bei 360 px ca. 70 px untereinander (kein Überlappen).
  Füllfarbe der Steinchen `#CDB893` wie in `pflanze-organe.svg` (nicht in der Palettenliste genannt).
