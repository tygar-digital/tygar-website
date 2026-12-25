# Plan: Restpunkte nach dem Umbau

**Ziel:** Handy-Ladezeit und Ladegewicht unter die Grenzen aus `docs/umbau/UMBAUPLAN.md` bringen, das Foto wie im Prototyp zuschneiden und den Rückweg dokumentieren.
**Status:** abgenommen am 25.12.2026 nach zwei Prüfrunden. Bekannt und akzeptiert: Ohne JavaScript zeigt der Rechner nur das erste Beispielbild.
**Nicht Teil davon:** Formulardienst, Friseur-Demo (Bilder liegen auf einem hier gesperrten Server), Löschliste, Aussehen der Seite.

## Schritte

1. **Foto** (`src/components/About.astro`, `src/assets/jan.webp` bleibt unverändert). Auf den Ausschnitt 2 % bis 92 % der Bildhöhe beschneiden, volle Breite: Seitenverhältnis 800 / 1081, `object-fit: cover`, `object-position: 50% 20%`. Referenz: `docs/umbau/referenz/6-jan-rechner.jpg`.
2. **Ladegewicht.** Zuerst messen, was beim ersten Aufruf am Handy lädt, ohne zu scrollen. Danach nur das Nötige ändern, in dieser Reihenfolge:
   - alle Bilder unterhalb des Starts mit `loading="lazy"`, `width` und `height`
   - unsichtbare Bilder in Vorschau und Beispielen erst laden, wenn die Section näher kommt
   - Bilder in passenden Breiten für das Handy ausliefern
   - Zusatzschriften (Gloock, Familjen Grotesk, Sofia Sans) nicht vorab laden
3. **LCP.** Nur Host Grotesk per `preload` laden. Startbild bleibt `eager` mit hoher Priorität. `sizes` so setzen, dass das Handy nicht die 1800er-Fassung lädt. Bildqualität nicht unter 65.
4. **Ungenutztes Paket** `tailwindcss-animate` aus `package.json` und Lockfile entfernen.
5. **`docs/umbau/messwerte.md`** anlegen: Werte vorher und nachher, Messmethode, Datum. Alter Live-Stand für den Rückweg ist Commit `ba81e45` auf `main`.

## Messmethode

`npm run build`, dann `dist/` lokal ausliefern. Lighthouse 13 mobil, Standardeinstellungen, dreimal nacheinander, Median:
`CHROME_PATH=/opt/pw-browsers/chromium npx lighthouse@13.9.1 <URL> --chrome-flags="--headless --no-sandbox" --output=json`
Der lokale Server muss gzip oder brotli liefern, sonst sind die Werte nicht vergleichbar. Lighthouse nicht ins Projekt installieren.

## Erfolgskriterien

- [x] Lighthouse mobil, Median: Tempo ab 90, LCP unter 2,5 s, CLS unter 0,1, übertragene Daten unter 600 KB
- [x] Barrierefreiheit, Best Practices und SEO ab 95
- [x] Zeichen unten rechts im Foto ist bei 390 und 1440 px nicht sichtbar, Kopf nicht angeschnitten
- [x] `node docs/umbau/quellen/pruefen.cjs <URL>` ohne Fehler, Skript unverändert
- [x] Alle vier Vorschau-Designs und alle vier Beispiele zeigen nach dem Scrollen ihre Bilder und Schriften, bei 390 und 1440 px
- [x] Startbild am Handy (390 px, dreifache Pixeldichte) sichtbar scharf
- [x] `grep tailwindcss-animate package.json package-lock.json` findet nichts, Build läuft
- [x] `docs/umbau/messwerte.md` enthält Vorher- und Nachher-Werte
- [x] Keine anderen sichtbaren Änderungen gegenüber `docs/umbau/referenz/`
