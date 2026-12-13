# 3D-Modell Blüte – `src/models/bluete.glb`

Eigenes Modell (kein freies, passendes Modell gefunden), erzeugt per Skript aus Geometrie (three.js 0.187 für die
Grundformen, GLB selbst geschrieben). Nachweis: `src/models/bluete.yaml` (CC BY-SA 4.0, Oliver Jägle).

- glTF 2.0 binär, 86 372 Bytes, 8 924 Dreiecke, 39 Nodes, 7 Materialien, keine Texturen, keine Erweiterungen,
  keine externen Verweise.
- Einfache zwittrige Blüte (kirschblütenartig), etwa 1,2 Einheiten breit, Y nach oben, Mitte der Blüte im Ursprung.
- Der Fruchtknoten ist die hintere halbe Schale (Schnitt quer, offen nach vorn), darin 2 Samenanlagen.
  Die zwei vorderen Staubblätter fehlen (8 statt 10), damit der Blick in den Fruchtknoten frei ist.

## Nodes (für `node` der Marker)

```
Blüte                      (Wurzel, 25° zum Betrachter geneigt, 12° gedreht)
  Blütenstiel
  Blütenboden
  Kelchblatt               (Gruppe) Kelchblatt_1 … Kelchblatt_5
  Kronblatt                (Gruppe) Kronblatt_1 … Kronblatt_5
  Staubfaden               (Gruppe) Staubfaden_1 … Staubfaden_8
  Staubbeutel              (Gruppe) Staubbeutel_1 … Staubbeutel_8
  Fruchtknoten
  Samenanlage              (Gruppe) Samenanlage_1, Samenanlage_2
  Griffel
  Narbe
```

Die Namen übersteht der GLTFLoader unverändert (geprüft; die Szene heißt `Szene`, damit `Blüte` eindeutig bleibt).

## Farben

Kelchblatt `#4F8F3A`, Kronblatt `#E58FB2`, Staubfaden `#F2D95C`, Staubbeutel `#E8903A`,
Griffel/Narbe/Fruchtknoten `#A9CF7A`, Samenanlage `#8A5A2B`, Blütenboden/Blütenstiel `#6FA354`.

## Blickrichtung für das 2D-Poster

Die Neigung steckt im Modell: Die erste Ansicht der App (von vorn aus +Z, Kamera 0,2 rad ≈ 11,5° über der Waagerechten,
Öffnungswinkel 40°, Blick auf die Mitte der Hülle) zeigt die Blüte von schräg oben, etwa 36° über der Blütenebene.
Das Poster aus genau dieser Ansicht rendern (yaw 0, pitch 0,2), Seitenverhältnis 4:3.

## Prüfung

- JSON-Chunk zurückgelesen (Node-Namen, Dreiecke, Größe), mit GLTFLoader in Chromium geladen und mit dem Licht und
  der Kamera der App (`viewer.ts`) gerendert: Ansicht der App, links, rechts, oben, hinten, nah.
- Bauen: `node build.mjs <ziel.glb>`, prüfen: `node check.mjs <datei.glb>`, rendern: `node render.mjs <datei.glb>`
  (Skripte liegen nicht im Repo).

## Bekannte Grenzen

- Griffel, Narbe und Fruchtknoten haben dieselbe Farbe; man unterscheidet sie nur an der Form.
- In der ersten Ansicht sieht man 2 der 5 Kelchblätter gut (vorn unten), die anderen liegen unter den Kronblättern.
- Von hinten ist das Modell dunkel (das Licht der App kommt von vorn) und der Fruchtknoten geschlossen.
- Schematisch: Fruchtknoten sitzt auf dem Blütenboden (nicht im Blütenbecher wie bei der echten Kirsche), 8 statt
  vieler Staubblätter, Samenanlagen ohne Stielchen.
- Die erste Ansicht der App lässt um das Modell viel Rand (Abstand rechnet die App aus der Hülle samt Tiefe).
