// The logic of Keimungsplaner.vue: the learner plans a germination experiment with two dishes. A task asks about one
// factor (water, light or temperature). The plan is right when the two dishes differ in exactly that factor and in no
// other. Pure functions, which the build tests over fixed seeds (the exercise contract).

/** The props the logic needs: the task texts, the factors, their two settings and the messages for typical mistakes. */
export interface Props {
  /** One task text per factor, with {gefragt} for the name of the factor asked about. */
  aufgaben: readonly string[];
  /** The names of the factors, in the order of the settings. */
  faktoren: readonly string[];
  /** The two settings of each factor. */
  werte: readonly (readonly string[])[];
  /**
   * The messages: [no difference, more than one difference, another factor, a bad condition in both dishes], with
   * {gefragt} and {geaendert} (the names of the factors changed, or of the bad conditions).
   */
  meldungen?: readonly string[];
}

export interface Task {
  /** The index of the factor the task asks about. */
  gefragt: number;
}

/** The settings of two dishes: one setting (0 or 1) per factor for each dish. */
export interface Answer {
  a: number[];
  b: number[];
}

const FACTORS = 3;

/** The task of `seed`: the factors come in turn, so that every seed is one factor and every factor comes up. */
export function generate(seed: number, _props?: Props): Task {
  return { gefragt: (((Math.round(seed) - 1) % FACTORS) + FACTORS) % FACTORS };
}

/** The indices of the factors in which the two dishes differ. */
export function unterschiede(answer: Answer): number[] {
  const result: number[] = [];
  for (let i = 0; i < FACTORS; i++) if (answer.a[i] !== answer.b[i]) result.push(i);
  return result;
}

/** The factor whose second setting (dry) stops every germination: water, the first factor. */
const WATER = 0;

/**
 * The factors, other than the one asked about, that make the experiment worthless: dry seeds do not germinate in any
 * dish, whatever else changes. Dark and cool are no sure failure: sources differ for cress (it is named a light germinator, but
 * it also germinates in the dark and in the cool), so a plan with both dishes dark is accepted.
 */
export function schlechte(task: Task, answer: Answer): number[] {
  return task.gefragt !== WATER && (answer.a[WATER] === 1 || answer.b[WATER] === 1) ? [WATER] : [];
}

/**
 * Whether the two dishes differ in exactly the factor asked about and the seeds are not dry in both dishes (unless the
 * question is about water): otherwise nothing germinates and the experiment shows nothing.
 */
export function check(task: Task, answer: Answer): boolean {
  const diff = unterschiede(answer);
  return diff.length === 1 && diff[0] === task.gefragt && schlechte(task, answer).length === 0;
}

/** A right answer: dish A in the usual conditions, dish B with the asked factor changed (swapped dishes are right too). */
export function solution(task: Task): Answer {
  const b = [0, 0, 0];
  b[task.gefragt] = 1;
  return { a: [0, 0, 0], b };
}

/** A wrong answer: two identical dishes, no variable. */
export function wrong(_task: Task): Answer {
  return { a: [0, 0, 0], b: [0, 0, 0] };
}

/** The answers of the typical mistakes of about.mistakes: no difference, two differences, another factor. */
export function mistakes(task: Task, _props?: Props): (Answer | undefined)[] {
  const other = (task.gefragt + 1) % FACTORS;
  const third = (task.gefragt + 2) % FACTORS;
  const two = [0, 0, 0];
  two[task.gefragt] = 1;
  two[other] = 1;
  const another = [0, 0, 0];
  another[third] = 1;
  // both dishes dry, only the asked factor changed: possible only when the question is not about water
  const dry = task.gefragt === WATER ? undefined : { a: [1, 0, 0], b: [1, 0, 0] };
  if (dry) dry.b[task.gefragt] = 1;
  return [wrong(task), { a: [0, 0, 0], b: two }, { a: [0, 0, 0], b: another }, dry];
}

const join = (names: string[]): string => names.join(", ");

/** A text with {gefragt} and {geaendert} filled in. */
const fill = (text: string, gefragt: string, geaendert: string) =>
  text.replace(/\{gefragt\}/g, gefragt).replace(/\{geaendert\}/g, geaendert);

/** The app's message for a wrong answer: what does not fit, never the solution. */
export function reason(task: Task, answer: Answer, props: Props, _lang?: string): string | undefined {
  if (check(task, answer)) return undefined;
  const diff = unterschiede(answer);
  const names = diff.map((i) => props.faktoren[i] ?? "");
  const gefragt = props.faktoren[task.gefragt] ?? "";
  if (diff.length === 1 && diff[0] === task.gefragt) {
    const bad = schlechte(task, answer).map((i) => props.faktoren[i] ?? "");
    const message = props.meldungen?.[3];
    return message === undefined ? undefined : fill(message, gefragt, join(bad));
  }
  const index = diff.length === 0 ? 0 : diff.length > 1 ? 1 : 2;
  const message = props.meldungen?.[index];
  return message === undefined ? undefined : fill(message, gefragt, join(names));
}

/** The task as the learner reads it. */
export const aufgabe = (task: Task, props: Props): string =>
  fill(props.aufgaben[task.gefragt] ?? "", props.faktoren[task.gefragt] ?? "", "");

/** An answer as text: the settings of both dishes. */
export function show(answer: Answer, _task: Task | undefined, props: Props, _lang?: string): string {
  const dish = (values: number[]) =>
    props.faktoren.map((name, i) => `${name}: ${props.werte[i]?.[values[i] ?? 0] ?? ""}`).join(", ");
  return `Schale 1 (${dish(answer.a)}); Schale 2 (${dish(answer.b)})`;
}

/** The task as a learner sees it, and its solution. */
export function describe(task: Task, props: Props, lang: string): { task: string; solution: string } {
  return { task: aufgabe(task, props), solution: show(solution(task), task, props, lang) };
}

/** The task once for the tutor: the sentence that changes with the factor is the input {Aufgabe}. */
export function template(_props: Props, _lang: string): string {
  return "{Aufgabe}";
}

/** What sets a task: the task text of the asked factor. */
export function params(task: Task, props: Props, _lang: string): Record<string, string> {
  return { Aufgabe: aufgabe(task, props) };
}

/** What the exercise is, for a tutor. */
export const about = {
  task: "Das Kind plant einen Keimungsversuch mit zwei Schalen. Die Aufgabe nennt einen Faktor: Wasser, Licht oder Temperatur. Für jede Schale wählt das Kind je Faktor eine der beiden Einstellungen (feucht, hell und warm sind die jeweils erste) und drückt „Prüfen“.",
  answer: "Die Einstellungen der beiden Schalen: je Faktor eine von zwei.",
  correct:
    "Richtig, wenn sich die beiden Schalen in genau dem gefragten Faktor unterscheiden, in keinem anderen, und (außer bei der Frage nach dem Wasser) nicht beide Schalen trocken sind.",
  mistakes: [
    "Beide Schalen gleich eingestellt: es gibt keine Variable und keinen Vergleich.",
    "Zwei Faktoren geändert, darunter der gefragte: man weiß nicht, welcher wirkt.",
    "Nur einen anderen als den gefragten Faktor geändert.",
    "Den gefragten Faktor allein geändert, aber beide Schalen trocken gelassen: dann keimt nichts, egal was man ändert (nur bei Licht und Temperatur möglich).",
  ],
};
