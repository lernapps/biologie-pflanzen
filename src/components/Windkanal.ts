// Logic of the Windkanal: the length of a bar for a distance, and the order of the fruits by distance. Pure.

export interface Frucht {
  name: string;
  /** The distance in the model, in metres. */
  weite: number;
  bau: string;
}

/** The width of the bar in percent of the longest distance, at least 2 % so that a short distance still shows. */
export function balken(weite: number, groesste: number): number {
  if (groesste <= 0 || weite <= 0) return 2;
  return Math.max(2, Math.round((weite / groesste) * 100));
}

/** The largest distance of all fruits. */
export function groessteWeite(fruechte: readonly Frucht[]): number {
  return fruechte.reduce((max, f) => Math.max(max, f.weite), 0);
}

/** The fruits sorted by distance, longest first; the original list stays as it is. */
export function nachWeite(fruechte: readonly Frucht[]): Frucht[] {
  return [...fruechte].sort((a, b) => b.weite - a.weite);
}

/** Fills {w} in a text with a distance written with a decimal comma. */
export function weiteText(text: string, weite: number): string {
  return text.replaceAll("{w}", String(weite).replace(".", ","));
}
