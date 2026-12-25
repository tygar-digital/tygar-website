# Umbauplan

Ziel: eine ruhige, eigenständige Website mit zwei starken Momenten. Der Tiger läuft über die Beispiele, danach sieht der Besucher seine eigene Website. Alles führt zur Anfrage für einen kostenlosen Entwurf.

Ein Schritt gilt erst als fertig, wenn **alle** seine Erfolgskriterien erfüllt sind.

| Schritt | Phase | Status |
|---|---|---|
| 1 Offene Punkte klären | Entscheiden | teilweise, siehe [ENTSCHEIDUNGEN.md](ENTSCHEIDUNGEN.md) |
| 2 Prototyp der ganzen Seite | Entscheiden | erledigt, Design am 25.12.2026 freigegeben |
| 3 Absichern und messen | Fundament | gemessen, Rückweg ist Commit `ba81e45` statt Markierung `v1-alt` |
| 4 Designsystem und Inhalte | Fundament | umgesetzt |
| 5 Bilder | Fundament | umgesetzt, Bildlizenzen nicht geprüft |
| 6 Navigation und Start | Bauen | umgesetzt und freigegeben |
| 7 „Und jetzt deine.“ | Bauen | umgesetzt, Test auf echten Handys offen |
| 8 Übrige Sections | Bauen | umgesetzt und freigegeben, Preise offen (O2, O3) |
| 9 Anfrageformular | Bauen | umgesetzt, Formulardienst fehlt (O5) |
| 10 Demos bereinigen | Aufräumen | umgesetzt, Löschliste wartet auf Jan |
| 11 Recht, Google, Statistik | Aufräumen | teilweise, wartet auf O4, O6, O8 und Rechtsprüfung |
| 12 Abnahme | Live gehen | automatische Prüfungen bestanden, Design freigegeben, echte Geräte offen |
| 13 Go-Live | Live gehen | offen |
| 14 Auswertung | Live gehen | offen |

**Reihenfolge:** Schritte 3 bis 9 brauchen die Freigabe aus Schritt 2. Schritte 10 und 11 können parallel dazu laufen. Go-Live wartet auf O2, O3, O4, O8 und O9.

Der Status hier ist ein Überblick, der laufende Stand steht in [STATUS.md](../../STATUS.md). Die Kästchen unten sind noch nicht einzeln abgehakt.

## Ausgangslage

| Befund | Schritt |
|---|---|
| `main` ist das alte Live-Design, dieser Branch enthält einen verworfenen Entwurf | 4 bis 8 |
| Elektriker-Demo wiegt 101 MB, davon 14 ungenutzte PNG mit je rund 7 MB | 10 |
| Vier Links in der Elektriker-Demo führen ins Leere (`/leistungen#…`) | 10 |
| 11 von 15 Demo-Seiten sind für Google freigegeben | 10 |
| Friseur-Demo lädt Bilder von Unsplash, Physio-Seite Schriften von Google | 10 |
| Preise stehen „zzgl. MwSt.“, trotz Kleinunternehmer | 8 |
| Impressum nennt das TMG, seit Mai 2024 gilt das DDG | 11 |
| Datenschutz nennt Formspree und Cal.com, beides ist nicht eingebaut | 9, 11 |
| `public/impressum.html` und `public/datenschutz.html` sind veraltete Doppel | 10 |

---

## Phase 1: Entscheiden

### Schritt 1: Offene Punkte klären
**Aufgabe:** O1 bis O9 in [ENTSCHEIDUNGEN.md](ENTSCHEIDUNGEN.md) beantworten.

**Erfolgskriterien**
- [ ] O1 und O5 sind vor Schritt 3 beziehungsweise 9 entschieden
- [ ] Jede Antwort steht in `ENTSCHEIDUNGEN.md`

### Schritt 2: Prototyp der ganzen Seite
**Referenz:** [referenz/prototyp.html](referenz/prototyp.html)

**Erfolgskriterien**
- [x] Alle acht Sections entworfen, für Rechner und Handy
- [x] `pruefen.cjs` läuft ohne Fehler (25.12.2026)
- [x] Jan hat die ganze Seite freigegeben (25.12.2026)

---

## Phase 2: Fundament

### Schritt 3: Absichern und messen
**Aufgaben**
- Heutigen Stand von `main` als `v1-alt` markieren
- Lighthouse mobil dreimal messen, mittleren Wert notieren, dazu Ladegewicht und Screenshots

**Ergebnis:** `docs/umbau/messwerte.md`

**Erfolgskriterien**
- [ ] `v1-alt` lässt sich auschecken und fehlerfrei bauen
- [ ] Ausgangswerte sind dokumentiert

### Schritt 4: Designsystem und Inhalte
**Dateien:** `tailwind.config.mjs`, `src/styles/globals.css`, `src/layouts/Base.astro`, `src/data/content.json`, `package.json`, `DESIGN.md`, `README.md`
**Referenz:** [DESIGN.md](DESIGN.md), [content-entwurf.json](content-entwurf.json)

**Aufgaben**
- Farben, Schriftgrößen, Abstände übertragen
- `@fontsource-variable/host-grotesk` einbauen, Gabarito entfernen
- `theme-color` und Favicon auf Beere setzen
- Texte aus dem Entwurf übernehmen, `DESIGN.md` und `README.md` im Hauptordner ersetzen

**Erfolgskriterien**
- [ ] Suche nach `FF5B1F`, `F6C6D6`, `08261F` und `Gabarito` in `src/` findet nichts
- [ ] `npm run build` läuft ohne Fehler
- [ ] Kein sichtbarer Text steht fest in Komponenten, ausgenommen Impressum und Datenschutz
- [ ] Keine Anfrage an Google-Server

### Schritt 5: Bilder
**Dateien:** `src/assets/hero/`, `src/assets/vorschau/`, `src/assets/demos/`, `public/images/og-image.png`
**Quelle:** `quellen/szene/`, `quellen/screens/`

**Aufgaben**
- 3D-Szene in drei Größen ausgeben, Handy mit engerem Ausschnitt
- Fotos der vier Vorschau-Designs verkleinern
- Bild für „Praxis“ beschaffen
- Neues Vorschaubild für WhatsApp und Social Media, 1200 × 630

**Erfolgskriterien**
- [ ] 3D-Szene: höchstens 100 KB am Handy, 250 KB am Rechner
- [ ] Überschriften in den gezeigten Websites sind auf scharfen Displays lesbar
- [ ] Quelle und Lizenz jedes Fotos sind notiert
- [ ] Kein Layoutsprung beim Laden, Bildmaße sind gesetzt

---

## Phase 3: Bauen

Nach jedem Schritt: bauen, Screenshots bei 320, 390, 820, 1280, 1440 und 1920 px, Vergleich mit der Referenz, Rückmeldung von Jan.

### Schritt 6: Navigation und Start
**Dateien:** `Nav.astro`, `Hero.astro`
**Referenz:** [Rechner](referenz/1-start-rechner.jpg), [Handy](referenz/1-start-handy.jpg)

**Aufgaben**
- Navigation mit Handymenü, Escape schließt es
- Überschrift, ein Satz, ein Button, 3D-Szene
- `Tiger.astro` entfällt

**Erfolgskriterien**
- [ ] Bei 1440 × 900 sind Überschrift, Button, Tiger und die Startbereiche der Beispiele ohne Scrollen sichtbar
- [ ] Bei 390 × 844 ist der Button ohne Scrollen sichtbar
- [ ] Menü funktioniert per Finger und Tastatur, der Zustand wird Screenreadern gemeldet
- [ ] Genau ein Button im Start
- [ ] Kein seitliches Scrollen in allen sechs Breiten

### Schritt 7: „Und jetzt deine.“
**Dateien:** neu `Preview.astro`, `src/components/preview/{Cafe,Salon,Handwerk,Praxis}.astro`, `src/lib/preview.ts`
**Referenz:** [Rechner](referenz/2-deine-rechner.jpg), [Handy](referenz/2-deine-handy.jpg), Verhalten im Prototyp

**Aufgaben**
- Eingabe, Branchenwahl und vier Designs aus dem Prototyp übertragen
- Branche am Namen erkennen, eigene Auswahl hat Vorrang
- Schriftgröße passt sich der Namenslänge an
- Zusatzschriften erst kurz vor der Section laden

**Erfolgskriterien**
- [ ] Name erscheint unter 100 ms nach dem Tippen
- [ ] Alle 20 Testnamen aus `pruefen.cjs` passen in alle vier Designs, bei 390 und 1440 px
- [ ] Eingegebener Code wird nur als Text angezeigt
- [ ] Beim Tippen geht keine Anfrage an einen Server
- [ ] Vorführung startet erst sichtbar, stoppt bei Eingabe und entfällt bei reduzierter Bewegung
- [ ] Auf echtem iPhone und Android ist die Vorschau trotz offener Tastatur mindestens zur Hälfte sichtbar
- [ ] Der Hinweis „Beispielansicht“ ist sichtbar
- [ ] 4 von 5 Testpersonen verstehen ohne Erklärung, was sie tun sollen

### Schritt 8: Übrige Sections
**Dateien:** `Demos.astro`, `Pricing.astro`, `About.astro`, `FAQ.astro`, `Footer.astro`, neu `Process.astro`, `index.astro`, `impressum.astro`, `datenschutz.astro`. `Services.astro` entfällt

| Section | Referenz |
|---|---|
| Beispiele | [Rechner](referenz/3-beispiele-rechner.jpg), [Handy](referenz/3-beispiele-handy.jpg) |
| Ablauf | [Rechner](referenz/4-ablauf-rechner.jpg), [Handy](referenz/4-ablauf-handy.jpg) |
| Preise | [Rechner](referenz/5-preise-rechner.jpg), [Handy](referenz/5-preise-handy.jpg) |
| Über Jan | [Rechner](referenz/6-jan-rechner.jpg), [Handy](referenz/6-jan-handy.jpg) |
| Fragen | [Rechner](referenz/7-fragen-rechner.jpg), [Handy](referenz/7-fragen-handy.jpg) |

**Erfolgskriterien**
- [ ] Jan bestätigt, dass jede Section der Referenz entspricht
- [ ] Alle vier Beispiele öffnen sich, erfundene Betriebe sind als solche benannt
- [ ] Preise stimmen in `content.json`, Meta-Beschreibung und Text überein, mit Hinweis auf § 19 UStG und ohne „zzgl. MwSt.“
- [ ] Keine erfundenen Bewertungen, Zahlen oder Streichpreise
- [ ] Genau eine H1, keine übersprungene Überschriftenebene
- [ ] Alle Inhalte sind ohne Maus erreichbar

### Schritt 9: Anfrageformular
**Dateien:** neu `Contact.astro`, `src/lib/mail.ts` nur noch als Alternative
**Referenz:** [Rechner](referenz/8-anfrage-rechner.jpg), [Handy](referenz/8-anfrage-handy.jpg)

**Aufgaben**
- Felder: Betrieb, Mail oder Telefon, optionale Nachricht. Die Branche läuft unsichtbar mit
- Formulardienst anbinden, Spamschutz ohne Cookies
- E-Mail-Adresse als Alternative zeigen

**Erfolgskriterien**
- [ ] Drei Testanfragen kommen vollständig an, je eine vom Rechner, iPhone und Android
- [ ] Name aus der Vorschau steht bereits im Formular
- [ ] Fehlende Angaben werden verständlich gemeldet, Eingaben bleiben erhalten
- [ ] Bei Ausfall des Dienstes erscheint ein Fehler mit E-Mail-Alternative, keine falsche Erfolgsmeldung
- [ ] Datenschutzhinweis steht direkt am Formular

---

## Phase 4: Aufräumen

### Schritt 10: Demos bereinigen
**Dateien:** `public/showcase/`, `public/impressum.html`, `public/datenschutz.html`, Hosting-Konfiguration

**Aufgaben**
- Liste der zu löschenden Dateien vorlegen, erst nach Jans Ja löschen
- Vier Links der Elektriker-Demo auf `/showcase/elektriker/leistungen#…` korrigieren
- Bilder der Friseur-Demo und Schriften der Physio-Seite lokal ablegen
- `X-Robots-Tag: noindex` für `/showcase/*` setzen. Nicht zusätzlich in `robots.txt` sperren, sonst sieht Google den Hinweis nicht
- Demo-Sitemaps entfernen

**Erfolgskriterien**
- [ ] `public/showcase` wiegt unter 10 MB (heute 104 MB)
- [ ] Linkprüfung über alle Demo-Seiten findet keinen toten internen Link
- [ ] Jede Demo-Seite liefert `noindex`
- [ ] Kein Aufruf einer Demo lädt Bilder oder Schriften von fremden Servern

Die gelöschten Dateien bleiben in der Git-Historie. Das Repo selbst wird dadurch nicht kleiner.

### Schritt 11: Recht, Google, Statistik
**Dateien:** `impressum.astro`, `datenschutz.astro`, `Base.astro`, `content.json`, `robots.txt`

**Aufgaben**
- Impressum auf § 5 DDG umstellen, Anschrift bestätigen
- Datenschutz auf Hosting, Formular und Statistik abstimmen, Cal.com streichen
- Titel, Beschreibung, Vorschaubild und strukturierte Daten aktualisieren
- Statistik ohne Cookies einbauen, Ereignisse: Vorschau benutzt, Anfrage begonnen, Anfrage gesendet. Den getippten Namen nie mitsenden

**Erfolgskriterien**
- [ ] Jeder eingebundene Dienst steht im Datenschutz und umgekehrt
- [ ] Kein Cookie wird gesetzt, kein Banner nötig
- [ ] Prüfung der strukturierten Daten zeigt keinen Fehler
- [ ] Sitemap enthält nur Start und gegebenenfalls Rechtsseiten, keine Demos
- [ ] Rechtstexte sind per Generator oder Anwalt geprüft

---

## Phase 5: Live gehen

### Schritt 12: Abnahme

| Bereich | Erfolgskriterium |
|---|---|
| Lighthouse mobil, Mittelwert aus drei Läufen | Tempo ab 90, Barrierefreiheit, Best Practices und SEO ab 95 |
| Größtes Element sichtbar (LCP) | unter 2,5 s |
| Layoutsprünge (CLS) | unter 0,1 |
| Ladegewicht beim ersten Aufruf am Handy | unter 600 KB |
| Kontrast | mindestens 4,5:1 bei Text |
| Bedienung | komplett per Tastatur, Fokus sichtbar, Klickflächen ab 44 px |
| Browser | Chrome, Safari, Firefox, echtes iPhone, echtes Android-Gerät |
| Automatische Prüfung | `node docs/umbau/quellen/pruefen.cjs <Vorschau-URL>` ohne Fehler, IDs dafür wie im Prototyp |
| Checkliste | Abschnitt 12 in `CLAUDE.md` vollständig |
| Freigabe | Jan hat die Vorschau auf eigenem Handy und Rechner bestätigt |

### Schritt 13: Go-Live
**Aufgaben**
- Bei Cloudflare Pages: `vercel.json` durch `public/_headers` ersetzen, Vorschau dort prüfen
- Rückweg zu `v1-alt` in der Vorschau proben
- MX-Einträge sichern, bevor DNS geändert wird
- Nach ausdrücklicher Freigabe in `main` übernehmen, Sitemap in der Search Console einreichen

**Erfolgskriterien**
- [ ] Startseite, Rechtsseiten, vier Beispiele und Formular funktionieren auf der echten Domain mit HTTPS
- [ ] Bestehende Adressen führen weiter zum richtigen Ziel
- [ ] E-Mail-Empfang ist nach einer DNS-Änderung getestet
- [ ] Rückkehr zum alten Stand dauert unter 5 Minuten

### Schritt 14: Auswertung nach vier Wochen
**Erfolgskriterien**
- [ ] Zahlen liegen vor: Besucher, Vorschau benutzt, Anfragen gesendet
- [ ] Orientierung, keine Branchenwerte: 25 % nutzen die Vorschau, 2 % fragen an
- [ ] Unter 200 Besuchern zählen stattdessen Gespräche mit Anfragenden
- [ ] Eine Entscheidung ist notiert: behalten, vereinfachen oder ausbauen

---

## Risiken

| Risiko | Gegenmittel |
|---|---|
| Vorschau weckt mehr Erwartung, als der Entwurf hält | Hinweis „Beispielansicht“, Entwürfe klar über Vorschau-Niveau |
| Seite wird beim Bauen wieder voll | Eine Aussage pro Section, Abnahme nur gegen die Referenz |
| 3D-Szene bremst am Handy | Gewichtslimit aus Schritt 5 |
| Beispiele sind überwiegend erfunden | Offen benennen, echte Kunden schnell nachziehen |
| Neue Beispiele brauchen ein neues 3D-Bild | `quellen/szene.py` |
| Wechsel des Hostings stört E-Mail oder Domain | MX-Einträge sichern, erst in der Vorschau testen |
