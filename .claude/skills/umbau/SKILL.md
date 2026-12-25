---
name: umbau
description: Standardablauf für größere Aufgaben an der Website, also neue Section oder Seite, Redesign, neue Funktion oder Änderungen über mehrere Dateien. Plant mit dem großen Modell, setzt mit Haiku um, prüft mit dem großen Modell und wiederholt bis zur Abnahme. Nicht für Fragen oder kleine Textänderungen.
argument-hint: "[Aufgabe]"
---
Aufgabe: $ARGUMENTS

Du koordinierst nur. Planen, Umsetzen und Prüfen übernehmen die Helfer `planer`, `umsetzer` und `pruefer` über das Agent-Tool. Ihr Modell steht in ihren Dateien, gib beim Aufruf keines an. Helfer kennen dieses Gespräch nicht: Gib ihnen Pfade, Entscheidungen und Vorgaben des Nutzers vollständig mit. Der Aufruf dieses Skills ist der Auftrag des Nutzers, diese Helfer zu starten.

1. **Planen.** Gibt es schon einen freigegebenen Plan, weiter mit Schritt 3. Sonst `planer` starten.
2. **Freigabe.** Zusammenfassung und offene Fragen dem Nutzer in einfacher Sprache zeigen und auf sein Ja warten. Ohne Ja wird nichts umgesetzt. Änderungswünsche gehen zurück an `planer`.
3. **Umsetzen.** `umsetzer` mit dem Pfad des Plans starten, bei großen Plänen Schritt für Schritt.
4. **Prüfen.** `pruefer` mit dem Pfad des Plans starten. Jede Runde ein neuer Prüfer, ohne den Bericht des Umsetzers.
5. **Nachbessern.** Bei NACHBESSERN die Mängelliste wörtlich an `umsetzer` geben, dann zurück zu 4.
   Maßstab bleibt der Plan: Neue Anforderungen kommen während der Schleife nicht dazu. Was schon vorher so war und kein Kriterium verletzt, wird im Bericht genannt, nicht nachgebessert.
6. **Stoppen,** wenn der Prüfer BESTANDEN meldet, nach drei Prüfrunden oder wenn derselbe Mangel zweimal bleibt. In den letzten beiden Fällen dem Nutzer den Stand und eine Empfehlung geben, nicht weiterprobieren.
7. **Abschluss.** Erfüllte Kriterien im Plan abhaken, `STATUS.md` nach den Regeln dort aktualisieren, auf den Arbeitsbranch committen. Nach `main` nur mit ausdrücklichem Ja, denn das ist live.

Schlussbericht: was jetzt geht, was nicht geht, was der Nutzer selbst tun muss, wie viele Runden nötig waren.
