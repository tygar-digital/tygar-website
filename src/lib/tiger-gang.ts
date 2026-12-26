/**
 * Der laufende Tiger im Ablauf. Körper, Beine, Kopf und Schwanz sind weiche Formen um ein Skelett,
 * nahtlos in einer Fläche. Die Streifen haften auf der Form und biegen sich mit.
 * Schrittfolge wie bei Großkatzen: hinten, vorn auf derselben Seite, dann die andere Seite.
 */
type Punkt = [number, number];
/** Stützwerte: [Lage, Wert] */
type Kurve = [number, number][];

const BODEN = 34.3;  // Höhe des Ballens in der Standphase, darunter liegt die Pfotendicke
const WEITE = 8.8;   // halber Weg der Pfote am Boden
const STAND = 0.64;  // Anteil des Schritts mit Bodenkontakt
/** Weg eines ganzen Schrittzyklus in Einheiten der Grafik */
export const SCHRITT = (2 * WEITE) / STAND;
/** Breite des Bildausschnitts (viewBox) */
export const BREITE = 62.4;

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
  mit: number;            // wie weit das obere Gelenk dem Bein folgt
  neigung: Kurve;         // Mittelfuß gegen die Senkrechte in Grad, plus = Ferse hinter dem Ballen
  zeh: Kurve;             // Zehen gegen den Boden in Grad, plus = hängen nach unten
  hub: Kurve;             // Höhe des Ballens über dem Boden
}

const HINTEN: Bein = {
  oben: [18.6, 16.6], l1: 7.2, l2: 7.5, fuss: 5.4, zehen: 2.7, knick: -1, mitte: -1, mit: 0.7,
  neigung: [[0, 34], [0.12, 27], [0.32, 20], [0.5, 2], [0.64, -36], [0.74, -48], [0.87, 0], [0.95, 30]],
  zeh: [[0, 0], [0.48, 0], [0.64, 34], [0.74, 58], [0.87, 16], [0.94, -3]],
  hub: [[0, 0], [0.6, 0], [0.64, 0.15], [0.76, 2.3], [0.86, 1.8], [0.93, 0.7], [0.97, 0.15]],
};
const VORN: Bein = {
  oben: [45.8, 16.8], l1: 6.6, l2: 8.6, fuss: 3.6, zehen: 2.7, knick: 1, mitte: -1.6, mit: 2.3,
  neigung: [[0, 24], [0.1, 17], [0.32, 10], [0.5, -8], [0.64, -44], [0.73, -74], [0.81, -58], [0.9, -8], [0.96, 18]],
  zeh: [[0, 0], [0.48, 0], [0.64, 38], [0.74, 78], [0.83, 52], [0.92, 4]],
  hub: [[0, 0], [0.6, 0], [0.64, 0.15], [0.75, 2.4], [0.84, 2.9], [0.91, 1.6], [0.97, 0.25]],
};

/** Lage der Pfote vor oder hinter ihrer Mitte. Am Boden gleichmäßig, in der Luft ohne Ruck nach vorn */
function weg(phase: number) {
  const f = rest1(phase);
  if (f < STAND) return WEITE * (1 - (2 * f) / STAND);
  const t = (f - STAND) / (1 - STAND), v = (-2 * WEITE * (1 - STAND)) / STAND, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * -WEITE + (t3 - 2 * t2 + t) * v + (-2 * t3 + 3 * t2) * WEITE + (t3 - t2) * v;
}

/** Gelenke des Beins: oben, Knie/Ellbogen, Ferse/Handgelenk, Ballen, Zehenspitze */
function gelenke(b: Bein, phase: number, versatz: number, dy: number): Punkt[] {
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

/** Weiche Röhre um eine Mittellinie mit eigener Dicke auf beiden Seiten. a = Oberseite bzw. vorn, b = Unterseite bzw. hinten */
interface Form { ort: (s: number, quer: number) => Punkt; ende: number; umriss: Punkt[] }

const zwischen = (k: Kurve, s: number) => {
  if (s <= k[0][0]) return k[0][1];
  for (let i = 1; i < k.length; i++) if (s <= k[i][0]) return k[i - 1][1] + (k[i][1] - k[i - 1][1]) * weich(k[i - 1][0], k[i][0], s);
  return k[k.length - 1][1];
};

function form(g: Punkt[], a: Kurve, b: Kurve, dichte = 5): Form {
  const n = g.length - 1;
  const tangente = (i: number): Punkt => {
    if (i === 0) return [g[1][0] - g[0][0], g[1][1] - g[0][1]];
    if (i === n) return [g[n][0] - g[n - 1][0], g[n][1] - g[n - 1][1]];
    // Kurze Knochen dürfen lange nicht verziehen: Richtung nach Länge gewichten
    const u: Punkt = [g[i][0] - g[i - 1][0], g[i][1] - g[i - 1][1]], v: Punkt = [g[i + 1][0] - g[i][0], g[i + 1][1] - g[i][1]];
    const lu = Math.hypot(...u) || 1, lv = Math.hypot(...v) || 1;
    return [u[0] / lu + v[0] / lv, u[1] / lu + v[1] / lv];
  };
  const mitte = (s: number): [Punkt, Punkt] => {
    const i = klemm(0, n - 1, Math.floor(s)), t = s - i, p = g[i], q = g[i + 1], l = Math.hypot(q[0] - p[0], q[1] - p[1]);
    const norm = (v: Punkt): Punkt => { const m = Math.hypot(...v) || 1; return [(v[0] / m) * l, (v[1] / m) * l]; };
    const m0 = norm(tangente(i)), m1 = norm(tangente(i + 1)), t2 = t * t, t3 = t2 * t;
    const o = [0, 1].map((k) => (2 * t3 - 3 * t2 + 1) * p[k] + (t3 - 2 * t2 + t) * m0[k] + (3 * t2 - 2 * t3) * q[k] + (t3 - t2) * m1[k]) as Punkt;
    const d = [0, 1].map((k) => (6 * t2 - 6 * t) * p[k] + (3 * t2 - 4 * t + 1) * m0[k] + (6 * t - 6 * t2) * q[k] + (3 * t2 - 2 * t) * m1[k]) as Punkt;
    const m = Math.hypot(...d) || 1;
    return [o, [d[0] / m, d[1] / m]];
  };
  const ort = (s: number, quer: number): Punkt => {
    const [o, d] = mitte(klemm(0, n, s)), r = quer * zwischen(quer > 0 ? a : b, s);
    return [o[0] + d[1] * r, o[1] - d[0] * r];
  };
  const lagen = Array.from({ length: n * dichte + 1 }, (_, i) => i / dichte);
  const kappe = (s: number, richtung: number): Punkt => {
    const [o, d] = mitte(s), r = ((zwischen(a, s) + zwischen(b, s)) / 2) * 0.9 * richtung;
    return [o[0] + d[0] * r, o[1] + d[1] * r];
  };
  return { ort, ende: n, umriss: [...lagen.map((s) => ort(s, 1)), kappe(n, 1), ...lagen.reverse().map((s) => ort(s, -1)), kappe(0, -1)] };
}

const z2 = (p: Punkt) => p[0].toFixed(2) + ' ' + p[1].toFixed(2);

/** Geschlossene weiche Linie durch alle Punkte, immer im selben Drehsinn, damit sich Formen nahtlos vereinen */
function glatt(p: Punkt[]) {
  const n = p.length;
  if (p.reduce((f, q, i) => f + q[0] * p[(i + 1) % n][1] - p[(i + 1) % n][0] * q[1], 0) < 0) p = [...p].reverse();
  let d = 'M' + z2(p[0]);
  for (let i = 0; i < n; i++) {
    const [o, a, b, c] = [p[(i + n - 1) % n], p[i], p[(i + 1) % n], p[(i + 2) % n]];
    d += 'C' + z2([a[0] + (b[0] - o[0]) / 6, a[1] + (b[1] - o[1]) / 6]) + ' ' + z2([b[0] - (c[0] - a[0]) / 6, b[1] - (c[1] - a[1]) / 6]) + ' ' + z2(b);
  }
  return d + 'Z';
}

/** Streifen auf einer Form: [Lage am Rand, Rand (1 oben/vorn, -1 unten/hinten), wie weit quer, Breite, Schräge] */
type Streifen = [number, 1 | -1, number, number, number];
const streifen = (f: Form, l: Streifen[]) => l.map(([s, rand, weit, breite, schraeg]) => {
  const quer = (t: number) => rand * (1 - 2 * weit * t);
  const kante = (t: number, v: number) => f.ort(s + schraeg * t * t + v * (breite / 2) * (1 - t ** 1.6), quer(t));
  const t = [0, 0.25, 0.5, 0.75];
  const hin = t.map((x) => kante(x, 1)), her = t.map((x) => kante(x, -1)).reverse();
  return 'M' + [...hin, kante(1, 0), ...her].map(z2).join('L') + 'Z';
}).join('');

const RUMPF_OBEN: Kurve = [[0, 2.6], [1, 4.9], [2, 4.7], [3, 4.8], [4, 5.8], [5, 4.6], [6, 3.4]];
const RUMPF_UNTEN: Kurve = [[0, 2.2], [1, 5.8], [2, 6.6], [3, 7.1], [4, 7.6], [5, 6.2], [6, 4.6]];
const HINTEN_VORN: Kurve = [[0, 4.2], [0.5, 4.4], [1, 2.8], [1.4, 2], [1.8, 1.3], [2, 1.2], [2.5, 1.05], [3, 1.35], [3.6, 1.3], [4, 0.75]];
const HINTEN_HINTEN: Kurve = [[0, 3.6], [0.5, 4.2], [1, 3.2], [1.4, 2.1], [1.8, 1.3], [2, 1.5], [2.4, 1.15], [3, 0.95], [4, 0.75]];
const VORN_VORN: Kurve = [[0, 1.5], [0.5, 3], [1, 3.4], [1.5, 3], [2, 2.4], [2.5, 1.85], [3, 1.45], [3.5, 1.4], [4, 1.65], [4.6, 1.45], [5, 0.75]];
const VORN_HINTEN: Kurve = [[0, 1.5], [0.5, 3], [1, 3.3], [1.5, 3.3], [2, 2.5], [2.5, 1.75], [3, 1.45], [3.5, 1.25], [4, 0.95], [5, 0.75]];
const SCHWANZ: Kurve = [[0, 2.4], [1, 1.25], [3, 0.95], [4.5, 0.95], [5, 0.8]];

const KOPF: Punkt[] = [[-3.6, -3.4], [-1.6, -4.4], [-1.5, -5.6], [-0.6, -6.5], [0.5, -6.3], [1.2, -5.3], [1.5, -4.5], [3.2, -4], [4.9, -2.9], [6.7, -2.1], [8.1, -1.5], [8.7, -0.6], [8.4, 0.5], [8.2, 1.7], [7.6, 3], [6.2, 3.7], [4.4, 3.7], [2.6, 4.7], [0.2, 5.4], [-2.8, 4.6]];
const GESICHT: Punkt[][] = [
  [[3.5, -1.9], [4.4, -2.3], [5.3, -1.6], [4.4, -1.4]],            // Auge
  [[8.2, 1.2], [6.8, 1.5], [5.4, 2.4], [6.8, 2]],                  // Maul
  [[-0.7, -5.5], [0, -5.7], [0.4, -4.9], [-0.4, -4.6]],            // Ohr
  [[2.2, -4.2], [2.8, -3.3], [2.8, -2.2], [2, -3.2]],              // Stirn
  [[0.6, -3.6], [1.6, -2.6], [1.9, -1.1], [0.8, -2.2]],
  [[3.7, 3.9], [3.1, 2.2], [3.3, 0.4], [2.3, 2.2]],                // Wange
  [[1.3, 5], [0.9, 2.8], [1.4, 0.8], [0.2, 2.8]],
  [[-1.2, 5.1], [-1.4, 3], [-0.8, 1], [-2.1, 3]],
];

const RUMPF_STREIFEN: Streifen[] = [
  [0.62, 1, 0.3, 0.2, -0.25], [1.05, 1, 0.24, 0.17, -0.12], [1.5, 1, 0.4, 0.18, -0.15], [1.86, 1, 0.68, 0.17, -0.12], [2.2, 1, 0.5, 0.15, 0.05],
  [2.5, 1, 0.78, 0.17, -0.05], [2.86, 1, 0.55, 0.15, 0.08], [3.18, 1, 0.76, 0.16, 0.04], [3.56, 1, 0.42, 0.15, 0.05],
  [2.7, -1, 0.3, 0.14, 0.12], [3.02, -1, 0.26, 0.12, 0.08],
  [4.62, 1, 0.5, 0.16, 0.2], [5.05, 1, 0.5, 0.18, 0.15],
];
const HINTEN_STREIFEN: Streifen[] = [
  [0.42, -1, 0.42, 0.15, 0.15], [0.82, -1, 0.6, 0.14, 0.12], [1.18, -1, 0.7, 0.13, 0.06], [1.5, -1, 0.75, 0.12, 0.04], [1.02, 1, 0.3, 0.12, 0.1], [1.78, 1, 0.6, 0.09, 0.04], [2.4, 1, 0.6, 0.12, 0.05],
];
const VORN_STREIFEN: Streifen[] = [
  [0.75, -1, 0.5, 0.17, 0.15], [1.2, -1, 0.55, 0.16, 0.12], [1.62, -1, 0.6, 0.14, 0.06], [1.45, 1, 0.34, 0.14, 0.1], [2.1, 1, 0.62, 0.12, 0.05], [2.38, -1, 0.65, 0.11, 0.02], [2.66, 1, 0.65, 0.1, 0.03],
];
const SCHWANZ_STREIFEN: Streifen[] = [0.7, 1.35, 1.95, 2.5, 3.05, 3.6, 4.15].map((s) => [s, 1, 0.92, 0.26, 0.05]);

/**
 * Pfade für eine Stelle im Schrittzyklus, 1 = ein ganzer Zyklus.
 * Reihenfolge: ferne Beine, ihre Streifen, Körper mit nahen Beinen, seine Streifen.
 */
export function gang(phase: number): string[] {
  // Phase 0 = ferne Hinterpfote setzt auf
  const hF = phase, vF = phase - 0.24, hN = phase - 0.5, vN = phase - 0.74;
  const stuetzt = (p: number) => Math.cos(T * (p - 0.32)); // 1 = Bein trägt, -1 = Bein schwingt
  const w2 = (v: number) => Math.cos(2 * T * (phase - v));

  // Wirbelsäule: Hüfte und Schulter heben und senken sich versetzt, dazwischen läuft die Bewegung als Welle durch
  const kruppe = 0.38 * w2(0.3), brust = 0.42 * w2(0.55);
  const ruecken: Punkt[] = [
    [12.8, 13.6 - kruppe * 0.8], [18.4, 14.4 - kruppe], [26, 15 - 0.3 * w2(0.38)], [34, 15.4 - 0.32 * w2(0.47)],
    [42, 15 - brust], [48, 13.9 - 0.3 * w2(0.6)], [52, 13.8 - 0.22 * w2(0.66)],
  ];
  const rumpf = form(ruecken, RUMPF_OBEN, RUMPF_UNTEN);

  const hinterbein = (p: number, v: number) => form(gelenke(HINTEN, p, v, -kruppe - 0.35 * stuetzt(p)), HINTEN_VORN, HINTEN_HINTEN);
  const vorderbein = (p: number, v: number) => {
    const g = gelenke(VORN, p, v, -brust - 0.35 * stuetzt(p));
    // Das Schulterblatt kippt gegen das Bein und schiebt sich im Stand über die Rückenlinie
    const blatt: Punkt = [43.4 + v - (0.9 * weg(p)) / WEITE, (v ? 12.6 : 11.4) - brust - 0.6 * stuetzt(p)];
    return form([blatt, ...g], VORN_VORN, VORN_HINTEN);
  };
  const [hf, vf, hn, vn] = [hinterbein(hF, 1.6), vorderbein(vF, 1.4), hinterbein(hN, 0), vorderbein(vN, 0)];

  // Weiche Übergänge: Gesäß und Flankenfalte spannen sich zwischen Rumpf und Oberschenkel
  const uebergang = (f: Form): Punkt[][] => {
    const m = (a: Punkt, b: Punkt, dx: number, dy: number): Punkt => [(a[0] + b[0]) / 2 + dx, (a[1] + b[1]) / 2 + dy];
    const po = rumpf.ort(0.15, 0.1), hinten = f.ort(0.95, -0.92), bauch = rumpf.ort(2.85, -0.97), knie = f.ort(0.9, 0.93), kern = f.ort(0.4, 0);
    return [[po, m(po, hinten, -0.9, 0.2), hinten, kern], [kern, knie, m(knie, bauch, -0.7, -0.5), bauch, rumpf.ort(2.3, 0)]];
  };

  // Der Schwanz schwingt als Welle nach, zur Spitze hin stärker
  const schwanz = form(([[15.6, 12.6], [10, 15], [7.9, 20], [6, 24], [3.4, 25.6], [1.6, 23.8]] as Punkt[]).map(([x, y], i) => {
    const k = i / 5, a = T * phase - k * 2.6;
    return [x + 1.1 * k * Math.cos(a), y - kruppe * (1 - k) + 1.3 * k * Math.sin(a)];
  }), SCHWANZ, SCHWANZ);

  // Der Kopf gleicht die Bewegung aus und nickt nur leicht
  const nick = (13 + 1.6 * w2(0.72)) * G, c = Math.cos(nick), sn = Math.sin(nick);
  const kopf = ([x, y]: Punkt): Punkt => [52 + x * c - y * sn, 15 - 0.16 * w2(0.7) + x * sn + y * c];

  return [
    [hf.umriss, vf.umriss, uebergang(hf)[0]].map(glatt).join(''),
    streifen(hf, HINTEN_STREIFEN.slice(1)) + streifen(vf, VORN_STREIFEN),
    [schwanz.umriss, rumpf.umriss, hn.umriss, vn.umriss, ...uebergang(hn), KOPF.map(kopf)].map(glatt).join(''),
    streifen(schwanz, SCHWANZ_STREIFEN) + streifen(rumpf, RUMPF_STREIFEN) + streifen(hn, HINTEN_STREIFEN) + streifen(vn, VORN_STREIFEN) + GESICHT.map((f) => glatt(f.map(kopf))).join(''),
  ];
}
