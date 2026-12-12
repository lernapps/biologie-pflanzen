import { expect, test } from "vite-plus/test";
import { beschreibung, punkt, stationen } from "./Lebenskreis.ts";

const namen = ["Pflanze", "Blüte", "Bestäubung", "Frucht und Samen", "Verbreitung", "Keimung", "Neue Pflanze"];
const texte = { erreicht: "geschafft", neu: "neu", offen: "noch offen" };

test("stations before the stage are reached, the stage is new, the rest are open", () => {
  for (let stufe = 1; stufe <= 7; stufe++) {
    const liste = stationen(stufe, namen);
    expect(liste).toHaveLength(7);
    expect(liste.filter((s) => s.zustand === "neu")).toHaveLength(1);
    expect(liste.filter((s) => s.zustand === "erreicht")).toHaveLength(stufe - 1);
    expect(liste.filter((s) => s.zustand === "offen")).toHaveLength(7 - stufe);
    expect(liste[stufe - 1]?.zustand).toBe("neu");
  }
});

test("a stage outside the circle is cut to the first or last station", () => {
  expect(stationen(0, namen)[0]?.zustand).toBe("neu");
  expect(stationen(99, namen)[6]?.zustand).toBe("neu");
});

test("the first station is at the top and the stations run clockwise", () => {
  const oben = punkt(1, 7);
  expect(oben.x).toBeCloseTo(100, 1);
  expect(oben.y).toBeLessThan(100);
  expect(punkt(2, 7).x).toBeGreaterThan(100);
  expect(punkt(7, 7).x).toBeLessThan(100);
});

test("the description names every station with its state and the shortcut sentence", () => {
  const text = beschreibung(3, namen, texte, "Abkürzung: Ausläufer.");
  expect(text).toContain("1. Pflanze: geschafft");
  expect(text).toContain("3. Bestäubung: neu");
  expect(text).toContain("7. Neue Pflanze: noch offen");
  expect(text.endsWith("Abkürzung: Ausläufer.")).toBe(true);
  expect(beschreibung(1, namen, texte, undefined)).not.toContain("Abkürzung");
});

test("without a new station the stations up to the stage are all reached", () => {
  const liste = stationen(5, namen, true);
  expect(liste.filter((s) => s.zustand === "neu")).toHaveLength(0);
  expect(liste.filter((s) => s.zustand === "erreicht")).toHaveLength(5);
  expect(liste.filter((s) => s.zustand === "offen")).toHaveLength(2);
});
