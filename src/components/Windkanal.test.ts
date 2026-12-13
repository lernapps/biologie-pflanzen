import { expect, test } from "vite-plus/test";
import { balken, groessteWeite, nachWeite, weiteText, type Frucht } from "./Windkanal.ts";

const fruechte: Frucht[] = [
  { name: "Ahorn", weite: 30, bau: "Flügel" },
  { name: "Löwenzahn", weite: 50, bau: "Schirm" },
  { name: "Haselnuss", weite: 2, bau: "schwer" },
];

test("the longest distance gets the full bar and a short one still shows", () => {
  expect(groessteWeite(fruechte)).toBe(50);
  expect(balken(50, 50)).toBe(100);
  expect(balken(25, 50)).toBe(50);
  expect(balken(0.1, 50)).toBe(2);
  expect(balken(0, 0)).toBe(2);
});

test("the fruits sort by distance, longest first, without changing the list", () => {
  expect(nachWeite(fruechte).map((f) => f.name)).toEqual(["Löwenzahn", "Ahorn", "Haselnuss"]);
  expect(fruechte.map((f) => f.name)).toEqual(["Ahorn", "Löwenzahn", "Haselnuss"]);
});

test("the distance text uses a decimal comma", () => {
  expect(weiteText("{w} m weit", 30)).toBe("30 m weit");
  expect(weiteText("{w} m", 2.5)).toBe("2,5 m");
});
