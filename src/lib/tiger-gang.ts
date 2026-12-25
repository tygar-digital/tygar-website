/**
 * Gang des Tigers im Ablauf. Die Flächen stammen aus dem Logo und werden je Bild verformt:
 * Hüfte, Sprunggelenk und Pfote sind Gelenke, die Pfote bleibt in der Standphase am Boden stehen.
 * Schrittfolge wie bei Katzen: hinten, vorn auf derselben Seite, dann die andere Seite.
 */
type Punkt = [number, number];
type Flaeche = Punkt[];
interface Bein { huefte: Punkt; gelenk: Punkt; knoechel: Punkt; zehe: Punkt; knick: 1 | -1; schulter: number; hub: number; flaechen: Flaeche[] }

const lies = (l: string[]): Flaeche[] => l.map((s) => s.split(' ').map((p) => p.split(',').map(Number) as Punkt));

const RUMPF = [
  '2.18,25.33 4.83,26.33 4.95,25.21 3.42,24.8',
  '7.6,24.27 7.42,24.21 5.65,25.03 5.54,26.21 7.78,25.39',
  '2.18,22.62 2.0,22.91 1.53,24.8 2.65,24.44 2.65,24.15',
  '23.8,21.5 25.74,23.33 27.33,24.15 28.21,22.32 25.45,21.2',
  '0.94,21.2 1.06,23.97 1.71,21.56',
  '14.78,20.97 14.43,22.56 18.73,24.8 16.85,19.67',
  '48.42,19.38 45.06,22.8 48.42,21.97',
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
const HINTEN = [
  '12.61,28.04 13.14,30.51 13.55,29.51 13.61,29.04',
  '11.72,27.51 11.07,28.04 10.48,33.34 11.43,35.05 14.08,35.16 14.37,34.81 13.61,33.75 12.19,33.57 12.72,31.45',
  '12.31,26.74 14.08,28.57 15.84,27.33 13.02,25.45',
  '13.25,24.74 16.32,26.86 18.5,25.39 14.25,23.15',
];
const VORN = [
  '38.46,22.32 38.7,24.21 42.12,27.39 41.47,27.74 38.88,25.27 39.35,28.74 41.47,30.28 39.46,29.63 39.88,32.22 41.53,34.99 44.88,34.99 44.41,33.57 42.76,33.34 42.88,27.57',
];

const rumpf = lies(RUMPF);
const hinten: Bein = { huefte: [18, 19.5], gelenk: [12.2, 27.7], knoechel: [11.6, 33.3], zehe: [13.6, 35], knick: 1, schulter: 1, hub: 1.9, flaechen: lies(HINTEN) };
const vorn: Bein = { huefte: [42.8, 19], gelenk: [41, 28.6], knoechel: [41.7, 33.2], zehe: [43.9, 35], knick: -1, schulter: 2, hub: 2.3, flaechen: lies(VORN) };

const WEITE = 5.6;   // halber Weg der Pfote am Boden
const STAND = 0.64;  // Anteil des Schritts mit Bodenkontakt
/** Weg eines ganzen Schrittzyklus in Einheiten der Grafik */
export const SCHRITT = (2 * WEITE) / STAND;
/** Breite des Bildausschnitts (viewBox) */
export const BREITE = 60.4;

const weich = (a: number, b: number, x: number) => { const t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const dreh = (p: Punkt, um: Punkt, w: number, nach: Punkt = um): Punkt => {
  const c = Math.cos(w), s = Math.sin(w), x = p[0] - um[0], y = p[1] - um[1];
  return [nach[0] + x * c - y * s, nach[1] + x * s + y * c];
};
const misch = (a: Punkt, b: Punkt, t: number): Punkt => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const winkel = (a: Punkt, b: Punkt) => Math.atan2(b[1] - a[1], b[0] - a[0]);
const laenge = (a: Punkt, b: Punkt) => Math.hypot(b[0] - a[0], b[1] - a[1]);

/** Pfote im Schrittzyklus: Lage vor/hinter der Mitte, Höhe, Abrollwinkel */
function pfote(phase: number, hub: number) {
  const f = ((phase % 1) + 1) % 1;
  if (f < STAND) {
    const t = f / STAND;
    return { x: WEITE * (1 - 2 * t), y: 0, w: 0.75 * weich(0.62, 1, t) };
  }
  const t = (f - STAND) / (1 - STAND);
  // Start- und Endtempo gleich dem Boden, dadurch kein Ruck beim Abheben und Aufsetzen
  const v = (-2 * WEITE * (1 - STAND)) / STAND, t2 = t * t, t3 = t2 * t;
  const x = (2 * t3 - 3 * t2 + 1) * -WEITE + (t3 - 2 * t2 + t) * v + (-2 * t3 + 3 * t2) * WEITE + (t3 - t2) * v;
  return { x, y: -hub * Math.sin(Math.PI * t) ** 1.5, w: 0.75 * (1 - weich(0.1, 0.8, t)) - 0.18 * Math.sin(Math.PI * t) * t };
}

function stelle(b: Bein, phase: number, versatz: number, dy: number) {
  const mitteX = b.huefte[0] + versatz;
  const f = pfote(phase, b.hub);
  const zehe: Punkt = [mitteX + 0.6 + f.x, b.zehe[1] + f.y];
  const knoechel = dreh(b.knoechel, b.zehe, f.w, zehe);
  const huefte: Punkt = [mitteX + (f.x / WEITE) * b.schulter, b.huefte[1] + dy];
  const l1 = laenge(b.huefte, b.gelenk), l2 = laenge(b.gelenk, b.knoechel);
  const d = Math.min(laenge(huefte, knoechel), (l1 + l2) * 0.997);
  const innen = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const w1 = winkel(huefte, knoechel) + b.knick * innen;
  const gelenk: Punkt = [huefte[0] + Math.cos(w1) * l1, huefte[1] + Math.sin(w1) * l1];
  const d1 = w1 - winkel(b.huefte, b.gelenk);
  const d2 = winkel(gelenk, knoechel) - winkel(b.gelenk, b.knoechel);
  return {
    oben: (p: Punkt) => dreh(p, b.huefte, d1, huefte),
    punkt: (p: Punkt): Punkt => {
      const a = dreh(p, b.huefte, d1, huefte), m = dreh(p, b.gelenk, d2, gelenk), u = dreh(p, b.knoechel, f.w, knoechel);
      return misch(misch(a, m, weich(b.gelenk[1] - 1.4, b.gelenk[1] + 1.4, p[1])), u, weich(b.knoechel[1] - 0.7, b.knoechel[1] + 0.5, p[1]));
    },
  };
}

const pfad = (fl: Flaeche[], f: (p: Punkt) => Punkt) =>
  fl.map((q) => 'M' + q.map((p) => { const r = f(p); return r[0].toFixed(2) + ' ' + r[1].toFixed(2); }).join('L') + 'Z').join('');

/** Drei Pfade (ferne Beine, Rumpf, nahe Beine) für eine Stelle im Schrittzyklus, 1 = ein ganzer Zyklus */
export function gang(phase: number): [string, string, string] {
  const T = 2 * Math.PI;
  const wippen = 0.22 * Math.cos(2 * T * (phase - 0.07));
  const fh = stelle(hinten, phase, 5.2, wippen), fv = stelle(vorn, phase - 0.25, 4, wippen);
  const nh = stelle(hinten, phase - 0.5, 0, wippen), nv = stelle(vorn, phase - 0.75, 0, wippen);
  const koerper = (p: Punkt): Punkt => {
    let q: Punkt = [p[0], p[1] + wippen];
    // Kopf nickt leicht gegen den Rumpf, der Schwanz schwingt zur Spitze hin nach
    q[1] += 0.3 * weich(46, 54, p[0]) * Math.sin(2 * T * phase + 0.6);
    const s = weich(13.5, 1, p[0]);
    q[1] += 1.1 * s * Math.sin(T * phase - s * 2.2);
    q[0] += 0.5 * s * Math.cos(T * phase - s * 2.2);
    // Oberschenkel und Schulter ziehen die Fläche darüber mit
    if (p[0] > 12.6 || p[1] > 40) {
      q = misch(q, nh.oben(p), 0.8 * weich(15.5, 25, p[1]) * (1 - weich(18.5, 25, p[0])));
      q = misch(q, nv.oben(p), 0.7 * weich(14, 26, p[1]) * weich(35, 40, p[0]) * (1 - weich(45, 50, p[0])));
    }
    return q;
  };
  return [pfad(hinten.flaechen, fh.punkt) + pfad(vorn.flaechen, fv.punkt), pfad(rumpf, koerper), pfad(hinten.flaechen, nh.punkt) + pfad(vorn.flaechen, nv.punkt)];
}
