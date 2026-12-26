# Status Tygar-Website

**Stand:** 26.12.2026 · Einzige Stelle für den aktuellen Stand, gilt für alle Chats.

**In einem Satz:** Die neue Website ist fertig gebaut und geprüft. Live ist noch die alte. Bis zum Go-Live fehlen vor allem Entscheidungen von Jan.

## Wo liegt was?

| | |
|---|---|
| Live | `main`, altes Design in Teal und Creme. Nichts mehr daran bauen |
| Arbeitsbranch | `claude/nifty-bohr-nc3oj0`, enthält den neuesten Stand |
| Rückweg | Commit `ba81e45`, alte Website vor dem Umbau |

## Gerade in Arbeit

Nichts. Wer etwas beginnt, trägt hier Aufgabe, Branch und Datum ein.

## Offen: braucht Jan

Einzelheiten und Empfehlungen zu O4 bis O10 stehen in [ENTSCHEIDUNGEN.md](docs/umbau/ENTSCHEIDUNGEN.md).

| Nr. | Punkt | Blockiert Go-Live |
|---|---|---|
| – | „Und jetzt deine.“ auf echtem iPhone und Android testen: Bleibt die Vorschau bei offener Tastatur sichtbar? | ja |
| – | Neuen Start (drei Websites im Bogen) in der Vorschau ansehen und bestätigen. Der laufende Tiger ist bestätigt | ja |
| O4 | Hosting: Cloudflare Pages oder Vercel Pro | ja |
| O5 | Formspree-Konto anlegen. Bis dahin verschickt das Formular nichts | ja |
| O8 | Anschrift im Impressum. Dort steht außerdem „Einzelgewerbe“ und zugleich § 18 EStG (freiberuflich), nur eines kann stimmen | ja |
| O9 | Schriftliches Okay von Physiotherapie Nebel | ja |
| – | Rechtstexte per Generator oder Anwalt prüfen | ja |
| – | [Löschliste](docs/umbau/loeschliste.md) freigeben: 14 ungenutzte Bilder, rund 100 MB | nein |
| – | Alte Branches löschen, siehe unten | nein |
| O10 | Was nach einer Kündigung mit Website und Domain passiert | nein |
| O6, O7 | Statistikdienst, Mailadresse mit eigener Domain | nein |

## Offen: macht Claude

| Punkt | Wartet auf |
|---|---|
| Formular anbinden, drei Testanfragen senden | O5 |
| Datenschutz an Hosting und Statistik anpassen | O4, O6 |
| Go-Live nach Schritt 13 im [Umbauplan](docs/umbau/UMBAUPLAN.md) | alle Punkte mit „ja“ |
| Elektriker-Demo: erfundene Adresse `elektro-schuster.de` ersetzen, die Domain könnte jemandem gehören | nichts |
| Bilder und Demo-Sitemaps der Löschliste entfernen | Jans Ja |

## Verlauf (Neuestes oben)

| Datum | Was |
|---|---|
| 26.12.2026 | Jan hat Preise und Zusagen bestätigt (O2, O3). Späterer Preis von 490 € steht jetzt auf der Website |
| 26.12.2026 | Jan hat den laufenden Tiger freigegeben |
| 26.12.2026 | Laufender Tiger neu gezeichnet: weicher Körper statt Logo-Flächen, Streifen und Muskeln bewegen sich mit. Start-Tiger bleibt im Logo-Stil |
| 25.12.2026 | Gang verfeinert: Hinterbeine aufrechter, Oberschenkel und Schulter bewegen sich mit, ferne Beine dunkler |
| 25.12.2026 | Gang des Tigers nach Jans Rückmeldung neu gebaut: Skelett einer Großkatze, lange langsame Schritte, keine Löcher mehr |
| 25.12.2026 | Start wie im Originalvorschlag: drei Websites im Bogen, Tiger steht. Tiger im Ablauf läuft mit neuer Gehbewegung |
| 25.12.2026 | Jan hat das neue Design freigegeben (O1) |
| 25.12.2026 | Diese Datei angelegt. Zusammengeführten Stand geprüft und neu gemessen. Datenschutz: Schriften und Formularfelder berichtigt. Neun tote Sprunglinks in den Demos behoben. Startbilder verkleinert, Ladegewicht wieder unter der Grenze |
| 25.12.2026 | Beide Umbau-Branches zusammengeführt. Friseur-Demo ohne fremde Server, doppelte Rechtsseiten entfernt |
| 25.12.2026 | Ladezeit und Foto verbessert, Start mit scharfen Bildschirmen und laufendem Tiger |
| 25.12.2026 | Neue Website nach Plan gebaut, Ablauf `/umbau` eingerichtet |

## Alte Branches

Nichts davon wird noch gebraucht:

- `claude/umbau-umsetzung`, `claude/exciting-gates-kzblrk`, `claude/kind-dijkstra-cdap2a`: vollständig im Arbeitsbranch enthalten
- `claude/sleepy-maxwell-b84my9`, `claude/remove-who-we-work-for-Dmk4N`: je eine Änderung am alten Design, überholt

## Regeln für jeden Chat

1. Zu Beginn: `git fetch`, diese Datei auf dem Arbeitsbranch lesen, prüfen, ob ein anderer Branch neuer ist.
2. Vor der Arbeit: unter „Gerade in Arbeit“ eintragen, committen und pushen. Steht dort schon jemand am selben Thema, erst Jan fragen.
3. Am Ende: Eintrag entfernen, „Offen“ und „Verlauf“ aktualisieren, im selben Commit wie die Arbeit.
4. Entscheidungen von Jan sofort in `ENTSCHEIDUNGEN.md` festhalten und hier als offen streichen.
5. Nur eintragen, was geprüft ist. Nach `main` nur mit Jans ausdrücklichem Ja, das ist live.
