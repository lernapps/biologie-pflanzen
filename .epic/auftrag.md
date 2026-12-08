# Auftrag: lernapps/apps#407

> Abschrift des Issues vom 2026-12-08. Bei Abweichung gilt das Issue; die gemeinsamen Regeln in .epic/regeln.md gehen dem Issue vor.

## Explainer Biologie: Blütenpflanzen: vom Samen zum Samen

> Bauauftrag für einen Explainer im Fach Biologie. Er ist fertig entworfen und kann ohne Rückfrage umgesetzt werden.

**Leitidee:** Ich verstehe, wie eine Blütenpflanze gebaut ist, wie aus Blüte, Bestäubung und Befruchtung Früchte und Samen werden, wie diese sich verbreiten und keimen und wie sich Pflanzen auch ohne Samen vermehren.

| | |
|---|---|
| Explainer | Strang-App `biologie/vielfalt` (Strang „Vielfalt und Veränderung von Lebewesen“) |
| Stufen | 5-6 |
| Kapitel · Bausteine | 2 · 5 |

## Didaktik
Ein **Lebenskreis** der Blütenpflanze, der mit jedem Kapitel ein Stück wächst: Pflanze → Blüte → Bestäubung → Frucht und Samen → Verbreitung → Keimung → neue Pflanze. Dazu eine **virtuelle Pflanze zum Zerlegen** (Organe, Blütenlegebild) und ein **Keimungsversuch**, den die Kinder selbst planen.

## Abgrenzung
Hier geht es um Bau, Fortpflanzung und Entwicklung der Blütenpflanzen. Nicht hier: Fotosynthese (#405), Pflanzenzellen (#403), Pflanzen bestimmen und ihre Rolle im Ökosystem (#415).

## Kapitel

### 1 · Bau der Pflanze und der Blüte (5-6)
Ich kann die Organe einer Blütenpflanze und die Teile der Blüte benennen und erklären, wie Bestäubung geschieht.

*Führt den Lebenskreis und die virtuelle Pflanze ein: Wurzel, Sprossachse, Blatt, Blüte mit Aufgaben. Die Blüte wird zu einem Legebild zerlegt. Bestäubung durch Insekt und Wind wird als Weg des Pollens verfolgt.*

Bausteine: [Pflanzenorgane](https://lernapps.net/apps/map/biologie/c/pflanzenorgane/) · [Blüte und Bestäubung](https://lernapps.net/apps/map/biologie/c/bluete-und-bestaeubung/)

### 2 · Vom Samen zur neuen Pflanze (5-6)
Ich kann erklären, wie Früchte und Samen verbreitet werden, unter welchen Bedingungen Samen keimen und wie Pflanzen sich ungeschlechtlich vermehren.

*Greift den Lebenskreis auf und schließt ihn: Flugfrüchte im virtuellen Windkanal, Klettfrüchte am Fell. Der Keimungsversuch wird geplant (eine Bedingung ändern, die anderen gleich lassen) und über Tage ausgewertet. Ableger und Ausläufer zeigen eine Abkürzung im Kreis.*

Bausteine: [Verbreitung von Früchten und Samen](https://lernapps.net/apps/map/biologie/c/fruechte-und-samen/) · [Ungeschlechtliche Vermehrung](https://lernapps.net/apps/map/biologie/c/ungeschlechtliche-vermehrung/) · [Experiment zur Keimung](https://lernapps.net/apps/map/biologie/c/keimung-experiment/)

## So gehst du vor
1. **Karte lesen:** [Lernlandkarte für Biologie](https://lernapps.net/apps/map/biologie/) und die Seiten der Bausteine oben. Die Karte sagt, worauf jeder Baustein aufbaut. Was ein Kapitel von außerhalb dieses Explainers braucht, wiederholst du am Anfang dieses Kapitels auf einer kompakten Sammel-Wiederholung (`recap` mit einer Liste von Bausteinen).
2. **Bauen:** ein Explainer im Format 2 mit `strand: biologie/vielfalt`, die Kapitel wie oben, jede Seite nennt ihre Bausteine. Folge den Skills von lernapps/tooling (`lernapps-app`, `lernapps-explainer`, `lernapps-explainer-design`). Wo und mit welchen Werkzeugen du baust, entscheidest du. Die Didaktik oben ist die Richtung; Kapitel darfst du anders schneiden, wenn es didaktisch besser wird, solange alle Bausteine geübt werden.
3. **Prüfen:** `lernapps check` ohne Fehler.
4. **Eintragen:** im Katalog von lernapps.net (Skill `lernapps-listing`), dann dieses Issue mit einem Link auf den Eintrag schließen.

Ändere die Lernlandkarte nicht. Fällt dir an ihr etwas auf, notiere es im Issue „Lernlandkarte: offene Prüfpunkte“ (Label `map-review`).

## Fertig, wenn
- Der Explainer ist gebaut und im Katalog eingetragen; seine Seiten üben alle 5 Bausteine.
- `lernapps check` meldet keine Fehler.
