# Hinweise für Claude

- Die App ist eine einzige Datei: `index.html` (HTML, CSS und JavaScript inline, keine Abhängigkeiten).
- Ausnahme: `sw.js` (Service Worker für den Offline-Start) muss eine eigene Datei im selben Ordner bleiben. Er speichert nur Seiten, die `const APP_VERSION = '` enthalten.
- Übungsclips liegen in `videos/` (CC BY-SA 4.0, Quellen in `videos/quellen.json`). Die Liste `CLIPS` in `index.html` muss dazu passen. `b` ist die Dateigröße und dient als Version im Gerätespeicher. Die Quellenangabe unter dem Clip ist Pflicht.
- Gespeicherte Daten liegen im localStorage unter dem Schlüssel `physio-tracker-v1`. Das Datenformat muss abwärtskompatibel bleiben, damit bestehende Einheiten weiter gelesen werden.
- Der Standardplan steht in `UNITS`, Änderungen des Nutzers in `prefs.plan`, eigene Planübungen in `prefs.planEx`. Jede Einheit speichert ihren Plan als Kopie (`s.plan`), deshalb immer `planOf(s)` bzw. `unitDef(u)` statt `UNITS` verwenden.
- Bei jeder Änderung `APP_VERSION` in `index.html` erhöhen, sonst erkennt die App das Update nicht.
- Bei jedem größeren Update auch die `README.md` anpassen.
- Das Repository ist öffentlich: keine persönlichen Daten in Code, Commits oder README.
