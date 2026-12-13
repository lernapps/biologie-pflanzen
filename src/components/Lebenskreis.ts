// Logic of the Lebenskreis figure: which of the seven stations are reached, which one is new, and where each station
// sits on the circle (in a viewBox of 0 to 200). Pure, without the DOM, so that a test can run it.

/** The state of one station: reached before, reached now (the new one) or not yet reached. */
export type Zustand = "erreicht" | "neu" | "offen";

export interface Station {
  /** Position in the circle, 1 to count. */
  nummer: number;
  /** The text of the station. */
  name: string;
  zustand: Zustand;
  x: number;
  y: number;
}

/** The centre of the circle and its radius in the viewBox. */
export const MITTE = 100;
export const RADIUS = 72;

/** The point of station n of count stations, the first at the top, clockwise. */
export function punkt(nummer: number, anzahl: number): { x: number; y: number } {
  const winkel = (2 * Math.PI * (nummer - 1)) / anzahl - Math.PI / 2;
  return {
    x: Math.round((MITTE + RADIUS * Math.cos(winkel)) * 100) / 100,
    y: Math.round((MITTE + RADIUS * Math.sin(winkel)) * 100) / 100,
  };
}

/**
 * The stations for a stage: stations up to stage − 1 are reached, station `stufe` is new, the rest open. With
 * `ohneNeu` no station is new: the stations up to `stufe` are all reached (a page that adds no station).
 */
export function stationen(stufe: number, namen: string[], ohneNeu = false): Station[] {
  const anzahl = namen.length;
  const aktuell = Math.min(Math.max(Math.round(stufe), 1), anzahl);
  return namen.map((name, index) => {
    const nummer = index + 1;
    const zustand: Zustand = ohneNeu
      ? nummer <= aktuell
        ? "erreicht"
        : "offen"
      : nummer < aktuell
        ? "erreicht"
        : nummer === aktuell
          ? "neu"
          : "offen";
    return { nummer, name, zustand, ...punkt(nummer, anzahl) };
  });
}

/** The text for readers without the figure: one line per station with its state. */
export function beschreibung(
  stufe: number,
  namen: string[],
  texte: { erreicht: string; neu: string; offen: string },
  abkuerzung: string | undefined,
  ohneNeu = false,
): string {
  const zeilen = stationen(stufe, namen, ohneNeu).map((s) => `${s.nummer}. ${s.name}: ${texte[s.zustand]}`);
  return abkuerzung ? [...zeilen, abkuerzung].join("\n") : zeilen.join("\n");
}
