/**
 * Logik der Vorschau „Und jetzt deine.“ (Schritt 7).
 * Branche wird am Namen erkannt, eine eigene Auswahl hat Vorrang.
 */

export type Branche = 'cafe' | 'salon' | 'handwerk' | 'praxis';

export const BRANCHEN: Branche[] = ['cafe', 'salon', 'handwerk', 'praxis'];

/** Stichwörter je Branche, aus dem Prototyp übernommen */
const STICHWORTE: Record<Branche, RegExp> = {
  salon: /fris|salon|haar|hair|barber|beauty|kosmet|nail|nagel/i,
  handwerk: /elektr|tischler|schrein|maler|dach|bau|sanit|heiz|install|klemp|garten|fliesen|werkstatt|handwerk|kfz|auto|metall|holz/i,
  praxis: /praxis|physio|\bdr\b|arzt|zahn|therap|ergo|logo|heil/i,
  cafe: /caf|kaffee|b.cker|konditor|bistro|restaurant|bar\b|eis|imbiss|pizz/i,
};

/** Liefert die erkannte Branche oder null, wenn nichts passt. Reihenfolge wie im Prototyp. */
export function brancheAusName(name: string): Branche | null {
  for (const b of ['salon', 'handwerk', 'praxis', 'cafe'] as Branche[]) {
    if (STICHWORTE[b].test(name)) return b;
  }
  return null;
}

/**
 * Schriftgröße des Namens in cqw, damit er in die Vorlage passt.
 * max: Obergrenze je Design, k: Breitenfaktor je Design (Werte aus dem Prototyp).
 */
export function schriftgroesse(name: string, max: number, k: number): number {
  const laengstesWort = Math.max(...name.split(/\s+/).map((w) => w.length));
  return Math.min(max, k / Math.max(laengstesWort * 1.18, name.length * 0.72));
}
