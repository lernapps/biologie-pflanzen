import { expect, test } from "vite-plus/test";
import { about, check, describe, generate, mistakes, reason, solution, unterschiede, wrong } from "./Keimungsplaner.ts";

const props = {
  aufgaben: ["Plane: Wasser. {gefragt}", "Plane: Licht. {gefragt}", "Plane: Temperatur. {gefragt}"],
  faktoren: ["Wasser", "Licht", "Temperatur"],
  werte: [
    ["feucht", "trocken"],
    ["hell", "dunkel"],
    ["warm", "kühl"],
  ],
  meldungen: [
    "Gleich.",
    "Mehrere: {geaendert}.",
    "Gefragt war {gefragt}, du hast {geaendert} geändert.",
    "Beide trocken: {geaendert}.",
  ],
};

test("every factor comes up, and the solution is right while the typical mistakes are wrong", () => {
  const asked = new Set<number>();
  for (let seed = 1; seed <= 50; seed++) {
    const task = generate(seed, props);
    asked.add(task.gefragt);
    expect(check(task, solution(task))).toBe(true);
    expect(check(task, wrong(task))).toBe(false);
    for (const answer of mistakes(task)) if (answer) expect(check(task, answer)).toBe(false);
    expect(unterschiede(solution(task))).toEqual([task.gefragt]);
  }
  expect([...asked].sort((x, y) => x - y)).toEqual([0, 1, 2]);
});

test("another correct plan: the dishes swapped, but both dishes keep the other factors good", () => {
  const task = generate(2, props);
  expect(check(task, { a: [0, 1, 0], b: [0, 0, 0] })).toBe(true);
  expect(check(task, { a: [1, 0, 0], b: [1, 1, 0] })).toBe(false);
  expect(check(task, { a: [0, 0, 1], b: [0, 1, 1] })).toBe(true);
});

test("each typical mistake gets its own message, the right plan none", () => {
  const task = generate(2, props);
  const [same, two, other, bothBad] = mistakes(task);
  expect(reason(task, same!, props)).toBe("Gleich.");
  expect(reason(task, two!, props)).toBe("Mehrere: Licht, Temperatur.");
  expect(reason(task, other!, props)).toBe("Gefragt war Licht, du hast Wasser geändert.");
  expect(reason(task, bothBad!, props)).toBe("Beide trocken: Wasser.");
  expect(reason(task, solution(task), props)).toBeUndefined();
  const all = [same, two, other, bothBad].map((answer) => reason(task, answer!, props));
  expect(new Set(all).size).toBe(4);
  expect(mistakes(generate(1, props))[3]).toBeUndefined();
});

test("describe states the task and the solution", () => {
  const task = generate(1, props);
  expect(describe(task, props, "de")).toEqual({
    task: "Plane: Wasser. Wasser",
    solution:
      "Schale 1 (Wasser: feucht, Licht: hell, Temperatur: warm); Schale 2 (Wasser: trocken, Licht: hell, Temperatur: warm)",
  });
  expect(about.mistakes).toHaveLength(4);
});

test("of all 64 possible plans exactly 8, 4 and 4 are right for the factors", () => {
  for (let gefragt = 0; gefragt < 3; gefragt++) {
    const task = generate(gefragt + 1, props);
    let right = 0;
    for (let bits = 0; bits < 64; bits++) {
      const v = Array.from({ length: 6 }, (_, i) => (bits >> i) & 1);
      const answer = { a: v.slice(0, 3), b: v.slice(3) };
      const ok = check(task, answer);
      if (ok) {
        right++;
        expect(unterschiede(answer)).toEqual([gefragt]);
        expect(reason(task, answer, props)).toBeUndefined();
      } else {
        expect(reason(task, answer, props)).toBeTruthy();
      }
    }
    expect(right).toBe(gefragt === 0 ? 8 : 4);
  }
});
