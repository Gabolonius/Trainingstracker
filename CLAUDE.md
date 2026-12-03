# Hinweise für Claude

- Die App ist eine einzige Datei: `index.html` (HTML, CSS und JavaScript inline, keine Abhängigkeiten).
- Gespeicherte Daten liegen im localStorage unter dem Schlüssel `physio-tracker-v1`. Das Datenformat muss abwärtskompatibel bleiben, damit bestehende Einheiten weiter gelesen werden.
- Bei jeder Änderung `APP_VERSION` in `index.html` erhöhen, sonst erkennt die App das Update nicht.
- Bei jedem größeren Update auch die `README.md` anpassen.
- Das Repository ist öffentlich: keine persönlichen Daten in Code, Commits oder README.
