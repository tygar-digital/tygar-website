# Umbau der Tygar-Website: hier starten

**Aktueller Stand: [STATUS.md](../../STATUS.md).** Zuerst lesen. Dort steht, was erledigt, in Arbeit und offen ist.

| Datei | Wofür |
|---|---|
| [UMBAUPLAN.md](UMBAUPLAN.md) | 14 Schritte mit Aufgaben, betroffenen Dateien, Referenz und Erfolgskriterien |
| [ENTSCHEIDUNGEN.md](ENTSCHEIDUNGEN.md) | Was entschieden, verworfen und noch offen ist |
| [DESIGN.md](DESIGN.md) | Farben, Schrift, Größen, Bewegung und Regeln je Section |
| [content-entwurf.json](content-entwurf.json) | Alle neuen Texte, Vorlage für `src/data/content.json` |
| [referenz/prototyp.html](referenz/prototyp.html) | Bedienbarer Prototyp. Herunterladen und im Browser öffnen |
| `referenz/*.jpg` | Jede Section als Bild für Rechner und Handy |
| `quellen/` | Skripte und Material für Prototyp, 3D-Szene und Prüfung |

## Was gilt bei Widersprüchen?

1. `ENTSCHEIDUNGEN.md`
2. `referenz/prototyp.html` für Aussehen und Verhalten
3. `DESIGN.md` in diesem Ordner
4. `UMBAUPLAN.md`

Ausnahme: Der Start weicht vom Prototyp ab. Die Anordnung im Bogen ist gleich, wird aber im Browser statt als fertiges 3D-Bild erzeugt, damit die Websites scharf bleiben. Der Tiger ist flach und steht still. Im Ablauf läuft er mit echter Gehbewegung (`src/lib/tiger-gang.ts`).

## Skripte

Prototyp neu bauen (braucht Python mit Pillow):

```bash
python docs/umbau/quellen/prototyp.py
```

Prototyp prüfen und Referenzbilder erneuern (braucht Node mit Playwright):

```bash
node docs/umbau/quellen/pruefen.cjs
```

3D-Szene neu rendern, etwa mit einem neuen Kundenbeispiel (braucht `pip install bpy`):

```bash
python docs/umbau/quellen/szene.py szene 1.7 40
```

Das Skript schreibt eine PNG-Datei. Prototyp und Website nutzen die WebP-Fassung, sie also danach umwandeln.

Die vier Schriften in `quellen/schriften/` stehen unter der SIL Open Font License.
Dieser Ordner wird nicht mit der Website veröffentlicht. Im GitHub-Repo ist er öffentlich lesbar.
