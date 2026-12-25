# Tygar Website – Astro + Tailwind

Stand des Umbaus: siehe [docs/umbau/README.md](docs/umbau/README.md) (Plan, Entscheidungen, Referenz).
Gestaltung: [DESIGN.md](DESIGN.md). Inhalte: `src/data/content.json`.

## Setup

```bash
npm install
npm run dev        # → http://localhost:4321
npm run build      # erzeugt dist/
```

## Was wo bearbeiten

| Was                        | Datei                          |
|----------------------------|-------------------------------|
| Texte, Preise, Links       | `src/data/content.json`        |
| Farben, Schriften, Größen  | `src/styles/globals.css`, `DESIGN.md` |
| Vorschau-Designs           | `src/components/preview/*.astro`, Logik in `src/lib/preview.ts` |
| Anfrageformular            | `src/components/Contact.astro`, Endpunkt in `content.json` → `contact.endpoint` |
| Impressum, Datenschutz     | `src/pages/impressum.astro`, `src/pages/datenschutz.astro` |
| Demo-Websites (statisch)   | `public/showcase/`, Liste in `vercel.json` |

## Offen vor dem Go-Live

- Formular: Formspree-Endpunkt eintragen (`contact.endpoint`), erst danach werden Anfragen zugestellt
- Preise, Zusagen, Hosting, Statistik: siehe `docs/umbau/ENTSCHEIDUNGEN.md` (O2 bis O9)
- Rechtstexte prüfen lassen
