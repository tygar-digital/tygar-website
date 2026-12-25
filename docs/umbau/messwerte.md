# Messwerte Umbau

## Aktuell: 25.12.2026, zusammengeführter Stand

Gleiche Methode wie unten, lokaler Server mit gzip, drei Läufe, Median.

| Kennzahl | Wert | Grenze |
|---|---|---|
| Tempo, Barrierefreiheit, Best Practices, SEO | je 100 | ab 90 / 95 |
| LCP | 0,75 s | unter 2,5 s |
| CLS | 0 | unter 0,1 |
| Übertragene Daten | 587 KB | unter 600 KB |

- LCP ist besser als unten, weil der Start seit `d43f425` drei kleine Screenshots und einen Vektor-Tiger statt eines großen 3D-Bilds zeigt. Das größte Element ist jetzt Text.
- Vor der Verkleinerung der Startbilder (Qualität 80 auf 70) waren es 615 KB.
- Linkprüfung über alle 18 Seiten samt Demos: kein toter Link, keine Cookies, beim Laden keine fremden Server.

Die Werte unten gelten für den alten Start und sind nur noch Verlauf.


**Datum:** 25.12.2026
**Vorher:** Stand von `main`-Vorläufer `8ca79bc` (Branch `claude/exciting-gates-kzblrk`, vor den Restpunkten). Alter Live-Stand für den Rückweg: Commit `ba81e45` auf `main`.
**Nachher:** Restpunkte nach `docs/plaene/restpunkte.md` (Foto, Ladegewicht, LCP, `tailwindcss-animate` entfernt).

## Messmethode

**Lighthouse mobil** (Median aus drei Läufen, nicht ins Projekt installiert):

```
npm run build, dist/ über lokalen Server mit gzip/brotli ausliefern
CHROME_PATH=/opt/pw-browsers/chromium npx lighthouse@13.9.1 <URL> --chrome-flags="--headless --no-sandbox" --output=json
```

**Ladegewicht ohne Scrollen:** Playwright, Chromium, Handy 390 × 844 px mit 3facher Pixeldichte bzw. Rechner 1440 × 900 px. Seite laden, 2,5 s warten, alle Anfragen zählen (übertragene Bytes aus der Resource-Timing-API). Nicht gescrollt.

**Ladegewicht ganz gescrollt:** dieselbe Messung, aber die Seite in 400-px-Schritten bis zum Ende scrollen. Zeigt, was ein Besucher insgesamt herunterlädt.

**Vorschau- und Beispielbilder:** nach dem Scrollen prüfen, ob jedes der vier Vorschau-Designs und jedes Beispiel sein Bild geladen hat, und ob die Zusatzschriften geladen sind (390 und 1440 px).

## Ergebnisse

### Lighthouse mobil (Median aus 3 Läufen)

| Kennzahl | Vorher | Nachher | Grenze |
|---|---|---|---|
| Tempo (Performance) | 98 | 99 | ab 90 |
| Barrierefreiheit | 100 | 100 | ab 95 |
| Best Practices | 100 | 100 | ab 95 |
| SEO | 100 | 100 | ab 95 |
| LCP (größtes Element) | 2,40 s | 2,27 s | unter 2,5 s |
| CLS | 0,000 | 0,000 | unter 0,1 |
| Übertragene Daten (Lighthouse) | 667 KiB | 498 KiB | unter 600 KB |
| FCP | 0,75 s | 0,77 s | – |
| Gesamtblockierzeit (Einzelwerte) | 14 ms (94 / 0 / 14) | 0 ms (0 / 0 / 0) | – |

Hinweis: Lighthouse lädt zusätzlich die Beispielbilder, die Chrome bei seiner Ladegrenze schon vor dem Blickfeld holt. Der Wert liegt deshalb höher als die reine Ansicht ohne Scrollen (siehe unten). Die Werte oben sind die Ergebnisse der Messung vom 25.12.2026 mit dem Stand nach dem zweiten Durchgang (Foto, Beispiele und Tiger mit echtem `src`).

### Ladegewicht (Playwright)

| Messung | Vorher | Nachher |
|---|---|---|
| Handy 390 px, ohne Scrollen | 336 KiB, 10 Anfragen | 174 KiB, 5 Anfragen |
| Rechner 1440 px, ohne Scrollen | 660 KiB, 13 Anfragen | 491 KiB, 8 Anfragen |
| Handy 390 px, ganz gescrollt | 755 KiB, 15 Anfragen | 874 KiB, 19 Anfragen |

Die Messung ohne Scrollen zeigt jetzt mehr als im ersten Durchgang (104 KiB). Grund: Foto, Beispiele und Tiger haben jetzt ein echtes `src` mit `loading="lazy"`, damit die Seite auch ohne JavaScript Bilder zeigt. Chrome lädt diese Bilder dann schon etwas vor dem Blickfeld, auf dem Handy zum Beispiel das Café-Beispiel (70 KiB). Die Vorschau-Bilder und Schriften laden weiterhin erst kurz vor der Vorschau.

Die ganz gescrollte Menge steigt, weil nach dem Umbau alle vier Vorschau-Designs und alle Beispielbilder tatsächlich geladen werden, sobald man zu ihnen scrollt. Vorher fehlten bei der Prüfung die Bilder von Salon, Handwerk und Praxis (siehe unten).

### Was geladen wird, Handy ohne Scrollen (nachher)

| Datei | Größe |
|---|---|
| Startbild Tiger (1800 px, WebP) | 77,5 KiB |
| Café-Beispiel (Handy-Bild, 900 px) | 70,4 KiB |
| Schrift Host Grotesk (vorab geladen) | 20,1 KiB |
| Stylesheet | 4,6 KiB |
| HTML | 8 KiB |

## Umgesetzte Punkte

1. **Foto** (`About.astro`): Ausschnitt 2 % bis 92 % der Höhe, Seitenverhältnis 800 / 1081, `object-position: 50% 20%`. `jan.webp` unverändert. Abgleich mit `referenz/6-jan-handy.jpg` und `6-jan-rechner.jpg`: stimmt überein.
2. **Ladegewicht:**
   - Foto, Beispiele und Tiger im Ablauf haben echtes `src` (bei Beispielen `srcset`) mit `loading="lazy"`, `width` und `height`. Geprüft mit `javaScriptEnabled: false`: Foto und Tiger sind bei 390 und 1440 px sichtbar, am Handy auch alle vier Beispiele. Am Rechner ist ohne JavaScript nur das erste Beispielbild sichtbar, wie schon vor dieser Änderung. Die vier Links funktionieren.
   - Nur die Vorschau unter „Deine“ nutzt `data-nah` (`src/layouts/Base.astro`): Die Bilder starten ohne `src` und laden kurz vor dem Blickfeld, die vier Designs gemeinsam über den Rahmen `.scr`. Nötig, weil verborgene Designs per `clip-path` nicht als sichtbar gelten. Ohne JavaScript zeigt die Vorschau keine Bilder.
   - Zusatzschriften Gloock, Familjen Grotesk und Sofia Sans stehen in `public/fonts/zusatz.css` und laden erst, wenn die Vorschau-Grafik nahe ist.
3. **Bildbreiten:** Beispielbilder mit `srcset` 480 / 720 / 900 px, Vorschau-Bilder je nach Anzeigegröße 480 bis 1200 px (`src/lib/bilder.ts`).
4. **Zusatzschriften:** siehe Punkt 2.
5. **`tailwindcss-animate`:** aus `package.json` und `package-lock.json` entfernt (`npm uninstall`, 19 Zeilen Lockfile). Build läuft.

## Bekannte Abweichungen

- **Startbild, Handy scharf:** Das Startbild liegt in 800 / 1200 / 1800 px. Auf dem Handy wird es 741 CSS-px breit dargestellt, bei 3facher Pixeldichte wären 2223 Pixel nötig. Die Angabe `sizes` bleibt deshalb ehrlich (190 vw), und der Browser nimmt die 1800-px-Fassung. Eine kleinere Angabe würde das Bild bei 3facher Dichte unscharf machen.
- **Vorher fehlende Vorschau-Bilder:** Bei der Prüfung ohne Abwarten der Vorführung fehlten im Stand vor dem Umbau die Bilder von Salon, Handwerk und Praxis. Nachher sind alle vier Designs nach dem Scrollen geladen.
- **Ohne JavaScript:** Die Vorschau unter „Deine“ bleibt ohne Bilder, weil sie nur mit Skript geladen wird. Am Rechner wechselt das Beispielbild nicht, die Links funktionieren. Das Formular braucht ebenfalls JavaScript.
- **Demo-Bilder auf dem Handy:** Die Beispielbilder sind 900 × 2700 px groß und auf dem Handy nur oben sichtbar. Die 900-px-Fassung bleibt bei 3facher Dichte die größte, sie wiegt rund 110 KiB pro Beispiel.
