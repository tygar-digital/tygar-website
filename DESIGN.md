# Designvorgaben

Maßgeblich ist [referenz/prototyp.html](referenz/prototyp.html). Hier stehen die Werte zum Übertragen.

## Farben

| Name | Wert | Einsatz |
|---|---|---|
| Weiß | `#FFFFFF` | Hintergrund, überall |
| Beere | `#7A0F45` | Text, Linien, Buttons, Logo |
| Lemon | `#F1F53F` | Auswahl, Fokus, Hover, Preis-Markierung, Streifen im Tiger |

Lemon nie als Text oder Linie auf Weiß, der Kontrast reicht nicht. Der Rahmen der Bildschirme ist `#1B1719`.
Farben innerhalb der Beispiel-Websites sind frei, sie gehören zum gezeigten Betrieb.

## Schrift

**Host Grotesk** für die gesamte Seite, lokal eingebunden (`@fontsource-variable/host-grotesk`).
Nur in der Vorschau: Gloock (Café), Familjen Grotesk (Café, Handwerk, Praxis), Sofia Sans Extra Condensed (Handwerk).

| Element | Größe | Schnitt | Laufweite | Zeilenhöhe |
|---|---|---|---|---|
| H1 Rechner | `clamp(2.6rem, 5.1vw, 6rem)` | 600 | -0.045em | 1.02 |
| H2 | `clamp(2.4rem, 4vw, 4.6rem)` | 600 | -0.045em | 1.02 |
| H3 | 24px | 600 | -0.025em | 1.2 |
| Preis | `clamp(5rem, 12.5vw, 14rem)`, Handy 30vw | 600 | -0.065em | 0.95 |
| Fließtext | 19px | 400 | 0 | 1.5 |
| Hinweis | 16px | 400 | 0 | 1.5 |

## Raum und Form

- Seitenrand `clamp(20px, 4.45vw, 72px)`, größte Breite 1800px
- Abstand der Sections `clamp(70px, 8.5vw, 140px)` oben und unten
- Linien und Feldrahmen 2px in Beere, Radius 8px
- Umbruch zur Handyansicht bei 900px
- Schatten nur unter Bildschirmen

## Bewegung

| Moment | Verhalten |
|---|---|
| Vorschau wechselt Design | Neues Design schiebt sich in 0,6 s von oben auf |
| Vorführung | Tippt vier Beispielnamen, startet erst sichtbar, stoppt bei Klick ins Feld |
| Tiger im Start | Steht still |
| Tiger im Ablauf | Geht beim Scrollen die Linie entlang, nur von links nach rechts, in eigenem Tempo. Pfoten rutschen nicht. Weiche Form statt Logo-Facetten, damit sich der ganze Körper mitbewegt (Vorgabe Jan, 26.12.2026). Die fernen Beine sind ein dunklerer Beere-Ton (`#560A31`), nur für die Tiefe |
| Beispiele | Gewählte Website scrollt langsam |

Bei `prefers-reduced-motion` entfällt alles davon, der Endzustand ist sofort da.

## Sections

| Nr. | ID | Aussage | Hauptaktion | Bild |
|---|---|---|---|---|
| 1 | – | Du kümmerst dich um deine Kunden. Wir uns um deine Website. | „Sieh, wie deine aussähe“ führt zu 2 | `1-start` |
| 2 | `#deine` | Und jetzt deine. | „Kostenlosen Entwurf anfragen“ führt zu 8, Name geht mit | `2-deine` |
| 3 | `#beispiele` | Schau dich um. | Beispiel öffnen | `3-beispiele` |
| 4 | `#ablauf` | In drei Wochen online. | keine | `4-ablauf` |
| 5 | `#preise` | Klein anfangen, klein zahlen. | keine | `5-preise` |
| 6 | `#jan` | Hallo, ich bin Jan. | keine | `6-jan` |
| 7 | `#fragen` | Noch Fragen? | Frage aufklappen | `7-fragen` |
| 8 | `#anfrage` | Zeig mir deinen Betrieb. | Formular absenden | `8-anfrage` |

## Sprache

Du-Form, kurze Sätze, konkrete Angaben. „Ich“, wenn Jan handelt. Keine erfundenen Zahlen, Bewertungen oder Streichpreise.

## Bilder

Die Bildschirme im Start stehen per CSS-Perspektive im Bogen, der Tiger ist eine Vektorgrafik. Fotos zeigen möglichst echte Betriebe. Für die Vorschau „Praxis“ fehlt noch ein passendes Bild, der Prototyp zeigt dort einen Raum aus der Café-Demo.
