/**
 * Gang des Tigers im Ablauf, nach dem Skelett einer Großkatze.
 * Rumpf und Kopf sind die Flächen aus dem Logo. Die Beine entstehen je Bild aus ihren Knochen:
 * hinten Hüfte, Knie, Ferse, Ballen; vorn Schulter, Ellbogen, Handgelenk, Ballen.
 * Schrittfolge: hinten, vorn auf derselben Seite, dann die andere Seite. Pfoten am Boden rutschen nicht.
 */
type Punkt = [number, number];
type Flaeche = Punkt[];
/** Stützwerte über einen Schrittzyklus: [Phase, Wert] */
type Kurve = [number, number][];

const RUMPF = [
  // Lücke hinter dem Ohr, im Logo offen
  '52.75,10.42 53.82,11.19 55.11,9.57 53.26,9.57 52.49,8.14 52.15,8.10 52.29,10.34 53.02,9.91',
  '2.18,25.33 4.83,26.33 4.95,25.21 3.42,24.8',
  '7.6,24.27 7.42,24.21 5.65,25.03 5.54,26.21 7.78,25.39',
  '2.18,22.62 2.0,22.91 1.53,24.8 2.65,24.44 2.65,24.15',
  '0.94,21.2 1.06,23.97 1.71,21.56',
  '14.78,20.97 14.43,22.56 18.73,24.8 16.85,19.67',
  '11.01,18.67 9.9,21.32 10.54,22.91 11.6,20.73',
  '29.22,18.5 26.15,20.79 29.63,22.03',
  '59.31,17.44 58.43,17.38 57.31,17.91 57.61,18.26 58.78,18.26',
  '18.55,16.9 17.38,19.2 19.44,24.5 20.56,23.15',
  '40.05,15.43 38.35,21.15 43.06,26.74 43.41,23.62 40.23,17.26',
  '33.16,15.37 31.75,17.97 32.4,20.85 33.28,18.44',
  '46.24,15.2 46.0,20.79 47.42,19.44 47.06,16.9',
  '12.78,14.84 11.49,17.67 12.02,19.67 13.49,16.2',
  '50.42,14.49 47.71,16.67 48.06,18.73 49.71,17.08',
  '28.04,13.19 24.09,16.73 23.44,20.85 25.5,20.44 26.09,19.91 26.86,15.61',
  '18.2,12.78 14.9,17.67 14.84,20.09 16.73,18.91 18.26,16.02',
  '55.72,12.37 55.01,13.14 54.6,14.9 55.49,15.96 55.84,16.14 57.25,15.02 56.43,14.25 55.9,12.49',
  '56.49,12.19 56.9,13.67 57.08,13.96 57.84,14.61 58.02,14.31 58.14,13.67 56.84,12.37',
  '15.37,12.13 13.19,14.02 13.9,15.55 14.9,14.61',
  '41.53,10.9 40.58,13.78 40.88,16.96 43.88,23.03 45.3,21.44 43.29,18.67',
  '53.01,10.84 51.3,13.9 50.36,17.2 51.42,17.73 53.54,17.2 52.07,16.02 53.42,11.19',
  '52.36,10.6 46.41,14.08 47.42,16.02 50.89,13.37',
  '57.08,10.19 56.49,11.43 57.72,11.9 58.84,13.67 58.55,14.84 56.25,16.67 56.84,17.32 58.25,16.73 59.61,16.79 60.08,16.08 59.55,14.96 60.26,14.9 58.73,12.96 58.37,11.43',
  '34.34,10.19 32.81,10.07 30.45,13.43 29.86,18.44 30.57,22.38 32.28,22.62 31.04,17.73 33.28,13.61',
  '55.07,10.01 54.13,11.07 52.78,15.61 54.13,16.85 55.19,16.55 53.9,15.2 54.37,12.84 55.43,11.72',
  '31.98,9.95 30.51,9.84 27.57,15.67 26.92,19.32 29.16,17.73 29.86,13.02',
  '36.34,9.78 35.05,10.25 33.81,14.02 33.99,18.38 32.81,21.68 33.28,22.74 36.52,22.85 35.11,16.49',
  '20.85,9.78 16.2,11.43 15.26,16.02 18.02,11.9',
  '29.69,9.78 27.04,9.54 24.8,12.96 24.33,15.55 28.63,11.78',
  '26.15,9.42 23.97,9.25 22.74,12.13 21.85,16.37 22.91,19.5 24.09,12.78',
  '23.21,9.25 18.85,12.02 18.97,16.08 21.15,22.74 22.74,21.15 21.15,16.02',
  '55.49,9.13 55.96,11.01 56.61,9.54',
  '39.11,8.66 37.05,9.54 35.81,15.96 37.17,22.74 37.7,22.91 38.05,11.31',
  '51.89,8.13 48.18,7.78 46.41,13.31 52.01,10.07',
  '52.72,8.01 53.42,9.31 54.84,9.31 54.54,8.84 53.42,7.72 53.19,7.66',
  '42.41,7.3 39.99,8.31 38.88,10.96 38.4,18.55 41.17,9.66',
  '43.23,7.19 42.0,9.66 43.94,18.44 45.35,20.44 45.53,14.02 47.06,9.01 44.0,12.37 43.53,11.96 47.3,7.66',
  '9.42,21.97 8.13,23.68 8.42,24.92 10.07,23.56',
];

/** Geschlossener Umriss des Rumpfs. Liegt gelb unter den Flächen, damit beim Gehen nichts durchscheint */
const UMRISS = '0.89,21.12 0.95,22.69 1.02,24.27 1.60,24.33 1.46,24.88 1.87,24.74 1.88,25.27 3.45,25.86 5.02,26.45 6.47,25.92 7.93,25.39 9.03,24.48 10.13,23.58 9.97,23.19 10.45,23.21 11.05,21.97 11.65,20.73 11.42,19.93 11.95,19.97 12.75,18.08 13.55,16.20 13.46,16.03 15.17,14.42 15.50,14.60 15.15,16.30 15.63,16.50 14.85,17.65 14.85,19.05 14.85,20.44 14.37,22.59 15.91,23.39 17.44,24.18 18.98,24.98 19.28,24.78 20.78,22.96 20.96,23.00 21.88,22.08 22.80,21.16 22.39,19.84 23.56,19.75 23.38,20.91 25.79,20.43 25.84,20.73 27.88,21.46 29.92,22.19 30.41,21.79 30.53,22.42 32.60,22.72 33.01,22.25 33.25,22.79 34.91,22.85 36.58,22.90 36.52,22.58 37.75,22.98 37.81,20.98 38.07,20.89 39.33,22.39 40.58,23.88 41.84,25.37 43.10,26.86 43.28,25.21 43.47,23.57 44.61,22.29 45.75,21.01 47.47,19.46 47.38,18.83 47.87,18.99 48.87,18.00 49.86,17.00 51.41,17.78 52.63,17.48 53.85,17.17 53.90,16.97 55.93,16.39 56.76,17.35 57.59,18.31 58.81,18.31 59.47,17.20 60.14,16.08 59.63,15.00 60.36,14.94 59.57,13.94 58.78,12.94 58.42,11.40 57.51,10.54 56.61,9.67 56.68,9.51 55.21,8.98 54.88,9.28 54.58,8.81 53.45,7.68 53.18,7.61 52.52,8.09 50.33,7.91 48.14,7.73 47.72,9.04 46.68,8.45 47.40,7.62 45.30,7.38 43.20,7.14 43.01,7.51 42.67,7.14 41.31,7.70 39.95,8.27 39.72,8.83 39.37,8.49 38.01,9.07 36.66,9.65 34.78,10.30 34.69,10.17 32.77,10.00 30.85,9.83 28.93,9.66 27.01,9.49 26.74,9.91 26.47,9.40 25.04,9.28 23.60,9.17 23.44,9.05 21.47,10.30 21.11,9.63 19.46,10.22 17.81,10.81 16.16,11.39 16.00,12.15 15.56,11.90 14.35,12.95 13.13,14.01 13.37,14.52 12.86,14.54 12.15,16.10 11.44,17.67 11.63,18.41 11.08,18.37 10.38,20.04 9.69,21.70 9.57,21.69 8.08,23.67 8.23,24.43 7.42,24.16 5.60,25.00 5.57,25.32 3.42,24.75 2.70,25.05 2.70,24.14 2.14,22.31 1.58,22.24 1.77,21.53';

const lies = (s: string): Flaeche => s.split(' ').map((p) => p.split(',').map(Number) as Punkt);
const rumpf = RUMPF.map(lies), umriss = lies(UMRISS);

const BODEN = 34.3;  // Höhe des Ballens in der Standphase, darunter liegt die Pfotendicke
const WEITE = 8.8;   // halber Weg der Pfote am Boden
const STAND = 0.64;  // Anteil des Schritts mit Bodenkontakt
/** Weg eines ganzen Schrittzyklus in Einheiten der Grafik */
export const SCHRITT = (2 * WEITE) / STAND;
/** Breite des Bildausschnitts (viewBox) */
export const BREITE = 60.4;

const T = 2 * Math.PI, G = Math.PI / 180;
const klemm = (a: number, b: number, x: number) => Math.max(a, Math.min(b, x));
const weich = (a: number, b: number, x: number) => { const t = klemm(0, 1, (x - a) / (b - a)); return t * t * (3 - 2 * t); };
const rest1 = (x: number) => ((x % 1) + 1) % 1;

/** Glatte, geschlossene Kurve durch die Stützwerte (kubisch, ohne Überschwingen) */
function kurve(k: Kurve, phase: number) {
  const f = rest1(phase), n = k.length;
  let i = n - 1;
  while (i > 0 && k[i][0] > f) i--;
  const at = (j: number): [number, number] => { const m = ((j % n) + n) % n; return [k[m][0] + Math.floor(j / n), k[m][1]]; };
  const [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
  const steig = (p: [number, number], q: [number, number], r: [number, number]) => {
    const l = (q[1] - p[1]) / (q[0] - p[0]), m = (r[1] - q[1]) / (r[0] - q[0]);
    return l * m <= 0 ? 0 : (2 * l * m) / (l + m);
  };
  const h = c[0] - b[0], t = (f - b[0]) / h, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * b[1] + (t3 - 2 * t2 + t) * h * steig(a, b, c) + (-2 * t3 + 3 * t2) * c[1] + (t3 - t2) * h * steig(b, c, d);
}

interface Bein {
  oben: Punkt; l1: number; l2: number; fuss: number; zehen: number;
  knick: 1 | -1;          // Knie zeigt nach vorn (-1), Ellbogen nach hinten (1)
  mitte: number;          // Lage der Pfote in der Mitte der Standphase, relativ zum oberen Gelenk
  mit: number;            // wie weit das obere Gelenk dem Bein folgt (Schulterblatt gleitet)
  neigung: Kurve;         // Mittelfuß gegen die Senkrechte in Grad, plus = Ferse hinter dem Ballen
  zeh: Kurve;             // Zehen gegen den Boden in Grad, plus = hängen nach unten
  hub: Kurve;             // Höhe des Ballens über dem Boden
  dicke: [number, number, number][]; // Knochen 0 bis 3 plus Anteil, Dicke vorn, Dicke hinten
  schnitte: [number, number][];      // Streifen: Lage auf dem Bein, Schräge
}

const HINTEN: Bein = {
  oben: [18.6, 16.6], l1: 7.2, l2: 7.5, fuss: 5.4, zehen: 2.7, knick: -1, mitte: -1, mit: 0.7,
  neigung: [[0, 34], [0.12, 27], [0.32, 20], [0.5, 2], [0.64, -36], [0.74, -48], [0.87, 0], [0.95, 30]],
  zeh: [[0, 0], [0.48, 0], [0.64, 34], [0.74, 58], [0.87, 16], [0.94, -3]],
  hub: [[0, 0], [0.6, 0], [0.64, 0.15], [0.76, 2.3], [0.86, 1.8], [0.93, 0.7], [0.97, 0.15]],
  dicke: [[0, 4.4, 1.6], [0.5, 4.2, 3.4], [1, 2.7, 3], [1.45, 1.9, 2.1], [2, 1.2, 1.4], [2.5, 1.15, 1.1], [3, 1.5, 0.95], [3.5, 1.35, 0.8], [4, 0.6, 0.7]],
  schnitte: [[1.02, 0.1], [1.36, 0.13], [1.7, 0.12], [2.1, 0.08]],
};
const VORN: Bein = {
  oben: [45.8, 16.8], l1: 6.6, l2: 8.6, fuss: 3.6, zehen: 2.7, knick: 1, mitte: -1.6, mit: 2.3,
  neigung: [[0, 24], [0.1, 17], [0.32, 10], [0.5, -8], [0.64, -44], [0.73, -74], [0.81, -58], [0.9, -8], [0.96, 18]],
  zeh: [[0, 0], [0.48, 0], [0.64, 38], [0.74, 78], [0.83, 52], [0.92, 4]],
  hub: [[0, 0], [0.6, 0], [0.64, 0.15], [0.75, 2.4], [0.84, 2.9], [0.91, 1.6], [0.97, 0.25]],
  dicke: [[0, 3.6, 3.8], [0.5, 3.4, 3.5], [1, 2.4, 2.4], [1.5, 1.8, 1.9], [2, 1.4, 1.45], [2.5, 1.5, 1.25], [3, 1.7, 1.05], [3.5, 1.5, 0.8], [4, 0.65, 0.7]],
  schnitte: [[1.02, 0.12], [1.34, 0.12], [1.66, 0.11], [2.1, 0.08]],
};

/** Lage der Pfote vor oder hinter ihrer Mitte. Am Boden gleichmäßig, in der Luft ohne Ruck nach vorn */
function weg(phase: number) {
  const f = rest1(phase);
  if (f < STAND) return WEITE * (1 - (2 * f) / STAND);
  const t = (f - STAND) / (1 - STAND), v = (-2 * WEITE * (1 - STAND)) / STAND, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * -WEITE + (t3 - 2 * t2 + t) * v + (-2 * t3 + 3 * t2) * WEITE + (t3 - t2) * v;
}

/** Gelenke des Beins: oben, Knie/Ellbogen, Ferse/Handgelenk, Ballen, Zehenspitze */
export function gelenke(b: Bein, phase: number, versatz: number, dy: number): Punkt[] {
  const x = weg(phase), n = kurve(b.neigung, phase) * G, z = kurve(b.zeh, phase) * G;
  const oben: Punkt = [b.oben[0] + versatz + (x / WEITE) * b.mit, b.oben[1] + dy];
  const ballen: Punkt = [
    b.oben[0] + versatz + b.mitte + x + (1 - Math.cos(z)) * b.zehen,
    // Beim Abrollen bleibt die Zehenspitze am Boden, der Ballen hebt sich
    BODEN - Math.max(kurve(b.hub, phase), Math.sin(z) * b.zehen),
  ];
  const ferse: Punkt = [ballen[0] - Math.sin(n) * b.fuss, ballen[1] - Math.cos(n) * b.fuss];
  const spitze: Punkt = [ballen[0] + Math.cos(z) * b.zehen, ballen[1] + Math.sin(z) * b.zehen];
  const roh = Math.hypot(ferse[0] - oben[0], ferse[1] - oben[1]);
  const d = klemm(Math.abs(b.l1 - b.l2) + 0.1, (b.l1 + b.l2) * 0.995, roh);
  const w = Math.atan2(ferse[1] - oben[1], ferse[0] - oben[0]) + b.knick * Math.acos(klemm(-1, 1, (b.l1 ** 2 + d * d - b.l2 ** 2) / (2 * b.l1 * d)));
  return [oben, [oben[0] + Math.cos(w) * b.l1, oben[1] + Math.sin(w) * b.l1], ferse, ballen, spitze];
}

/** Legt die Beinform um die Knochen und teilt sie in Streifen wie im Logo */
function beinflaechen(b: Bein, g: Punkt[]): { umriss: Flaeche; streifen: Flaeche[] } {
  const richtung = (i: number): Punkt => { const l = Math.hypot(g[i + 1][0] - g[i][0], g[i + 1][1] - g[i][1]) || 1; return [(g[i + 1][0] - g[i][0]) / l, (g[i + 1][1] - g[i][1]) / l]; };
  const rand = (s: number, vorn: boolean): Punkt => {
    const i = Math.min(3, Math.floor(s)), t = s - i;
    // Um die Gelenke herum weich zwischen den Knochenrichtungen drehen
    let r = richtung(i);
    const mische = (q: Punkt, a: number) => { r = [r[0] * (1 - a) + q[0] * a, r[1] * (1 - a) + q[1] * a]; };
    if (t < 0.3 && i > 0) mische(richtung(i - 1), 0.5 * (1 - t / 0.3)); else if (t > 0.7 && i < 3) mische(richtung(i + 1), (0.5 * (t - 0.7)) / 0.3);
    const l = Math.hypot(r[0], r[1]) || 1;
    let k = 0; while (k < b.dicke.length - 2 && b.dicke[k + 1][0] <= s) k++;
    const u = klemm(0, 1, (s - b.dicke[k][0]) / (b.dicke[k + 1][0] - b.dicke[k][0])), j = vorn ? 1 : 2;
    const d = (b.dicke[k][j] + (b.dicke[k + 1][j] - b.dicke[k][j]) * u) * (vorn ? 1 : -1);
    return [g[i][0] + (g[i + 1][0] - g[i][0]) * t + (r[1] / l) * d, g[i][1] + (g[i + 1][1] - g[i][1]) * t - (r[0] / l) * d];
  };
  const luft = 0.035, marken = [0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.3, 2.6, 3, 3.5];
  const kanten: [number, number][] = [[0, 0], ...b.schnitte, [4, 0]];
  const ganz = (vorn: boolean) => [0, ...marken, 4].map((s) => rand(s, vorn));
  const streifen = kanten.slice(1).map((ende, i) => {
    const an = kanten[i], l0 = i ? luft : 0, l1 = i < kanten.length - 2 ? luft : 0;
    const seite = (vorn: boolean) => {
      const v = vorn ? 1 : -1, a = Math.max(0, an[0] + v * an[1] + l0), e = Math.min(4, ende[0] + v * ende[1] - l1);
      return [a, ...marken.filter((m) => m > a + 0.08 && m < e - 0.08), e].map((s) => rand(s, vorn));
    };
    return [...seite(true), ...seite(false).reverse()];
  });
  return { umriss: [...ganz(true), ...ganz(false).reverse()], streifen };
}

const pfad = (fl: Flaeche[]) => fl.map((q) => 'M' + q.map((r) => r[0].toFixed(2) + ' ' + r[1].toFixed(2)).join('L') + 'Z').join('');

/**
 * Pfade für eine Stelle im Schrittzyklus, 1 = ein ganzer Zyklus. Von hinten nach vorn je Ebene erst die
 * gelbe Unterlage, dann die Streifen: ferne Beine, nahe Beine, Rumpf.
 */
export function gang(phase: number): string[] {
  // Phase 0 = Pfote setzt auf
  const hF = phase, vF = phase - 0.24, hN = phase - 0.5, vN = phase - 0.74;
  const senken = (p: number) => 0.45 * Math.cos(T * (p - 0.32)); // im Stand trägt das Bein, Hüfte und Schulter steigen
  const hinten = 0.25 * Math.cos(2 * T * (phase - 0.3)), vorn = 0.3 * Math.cos(2 * T * (phase - 0.55));
  const nahV = senken(vN), fernV = senken(vF), nahH = senken(hN);

  const gN = gelenke(HINTEN, hN, 0, -hinten - nahH * 0.4), aN = gelenke(VORN, vN, 0, -vorn - nahV * 0.6);
  // Ausschlag von Oberschenkel und Vorderbein gegen die Haltung im Logo
  const schenkelN = Math.atan2(gN[1][1] - gN[0][1], gN[1][0] - gN[0][0]) - 62 * G;
  const armN = 0.55 * (Math.atan2(aN[2][1] - aN[0][1], aN[2][0] - aN[0][0]) - 97 * G);

  const kopfWinkel = (13 + 1.8 * Math.cos(2 * T * (phase - 0.6))) * G;
  const um: Punkt = [43, 15];
  const koerper = (p: Punkt): Punkt => {
    let [x, y] = p;
    // Kopf und Hals tief und nach vorn getragen
    const k = weich(42, 51, x) * (1 - weich(17, 22, y) * (1 - weich(50, 53, x)));
    if (k) {
      const c = Math.cos(kopfWinkel * k), s = Math.sin(kopfWinkel * k), dx = x - um[0], dy = y - um[1];
      x = um[0] + dx * c - dy * s; y = um[1] + dx * s + dy * c;
    }
    const t = weich(18, 44, p[0]);
    y -= hinten * (1 - t) + vorn * t;
    // Schulter und Oberschenkel ziehen die Flächen darüber mit
    const zug = (m: Punkt, breite: number, w: number) => {
      const a = w * weich(m[1], m[1] + 8, p[1]) * Math.exp(-(((p[0] - m[0]) / breite) ** 2));
      const dx = x - m[0], dy = y - m[1];
      x = m[0] + dx * Math.cos(a) - dy * Math.sin(a); y = m[1] + dx * Math.sin(a) + dy * Math.cos(a);
    };
    zug([43.5, 12.5], 5, 0.75 * armN);
    zug([18.6, 13], 6, 0.7 * schenkelN * weich(12.5, 19, p[0]));
    // Schulterblätter heben sich abwechselnd über die Rückenlinie, die Kruppe rollt mit
    const oberseite = 1 - weich(8, 17, p[1]);
    y -= 1.5 * Math.max(nahV, fernV * 0.7) * oberseite * Math.exp(-(((p[0] - 43) / 4) ** 2));
    y -= 0.9 * nahH * oberseite * Math.exp(-(((p[0] - 20) / 5) ** 2));
    // Der Bauch schwingt leicht nach
    y += 0.35 * Math.cos(2 * T * (phase - 0.42)) * weich(17, 23, p[1]) * Math.exp(-(((p[0] - 31) / 6) ** 2));
    // Der Schwanz pendelt langsam, zur Spitze hin stärker
    const s = weich(14, 1, p[0]);
    y += 1.5 * s * Math.sin(T * phase - s * 2.4) + 0.8 * s;
    x += 0.8 * s * Math.cos(T * phase - s * 2.4);
    return [x, y];
  };

  const ebene = (...beine: ReturnType<typeof beinflaechen>[]) => [pfad(beine.map((b) => b.umriss)), pfad(beine.flatMap((b) => b.streifen))];
  const bein = (b: Bein, ph: number, v: number, dy: number) => beinflaechen(b, gelenke(b, ph, v, dy));
  return [
    ...ebene(bein(HINTEN, hF, 1.6, -hinten), bein(VORN, vF, 1.4, -vorn)),
    ...ebene(beinflaechen(HINTEN, gN), beinflaechen(VORN, aN)),
    pfad([umriss.map(koerper)]),
    pfad(rumpf.map((q) => q.map(koerper))),
  ];
}
