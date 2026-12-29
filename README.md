# Trainingstracker

Eine kleine Web-App, um ein physiotherapeutisches Krafttraining am Handy zu begleiten und zu dokumentieren. Die ganze App steckt in einer Datei (`index.html`), ohne eigenen Server, ohne Anmeldung und ohne externe Abhängigkeiten. Dazu kommen ein kleines Skript für den Offline-Start (`sw.js`) und kurze Übungsclips (`videos/`).

**App öffnen:** https://gabolonius.github.io/Trainingstracker/

## Was die App kann

### Trainingsplan
- **Zwei Einheiten im Wechsel (A und B):** Die App schlägt jeweils die nächste Einheit vor.
- **Ort wählbar (Daheim oder Studio):** Geräteübungen erscheinen nur im Studio. Gewichte und Werte werden pro Ort getrennt geführt.
- **Plan bearbeiten:** Über *Plan bearbeiten* auf der Startseite lassen sich Übungen in Einheit A und B umsortieren, verschieben, entfernen und hinzufügen, aus der ganzen Übungsliste oder als eigene Übung. Änderungen gelten ab der nächsten Einheit, der ursprüngliche Plan lässt sich jederzeit wiederherstellen.
- **Notiz und eigenes Video je Übung:** Die Notiz (z. B. Sitzeinstellung) steht bei jeder Einheit wieder da. Ein eigener Video-Link erscheint in der Anleitung ganz oben.
- **Figuren:** Jede Übung hat eine gezeichnete Figur, die Start- und Endposition zeigt.
- **Seitenansicht:** Jede Übung hat eine eigene Seite zum Durchblättern. Über den Punkte-Knopf oben rechts lassen sich Listenansicht und Rundenzahl umstellen, der Verlauf öffnen oder die Einheit verwerfen.
- **Eingabe:** Wiederholungen und Gewicht stellst du mit +/− ein, dazu das Gerät (Kurzhantel, Kettlebell, Langhantel) und die Variante.
- **Übernahme:** Gewicht, Gerät und Variante werden aus der letzten Einheit übernommen.
- **Steigerung:** Wer in allen Runden 12 Wiederholungen schafft, bekommt einen Hinweis zum Steigern. Danach geht es wieder bei 6 los.
- **Timer:** Es gibt Timer fürs Aufwärmen, für Übungen auf Zeit (z. B. Einbeinstand, links und rechts) und für die Pausen. Das Signal am Ende mischt sich mit laufender Musik, statt sie zu pausieren. Ist das iPhone auf lautlos gestellt, bleibt es stumm.
- **Infos zu jeder Übung** (Knopf *Anleitung*): Ausführung, worauf zu achten ist, welche Muskeln arbeiten, sowie Videos direkt in der App und eine YouTube-Suche.
- **Bestwerte und Rückblick:** Ein neuer Bestwert wird sofort gemeldet. Nach dem Speichern gibt es einen Rückblick mit Dauer, Übungen, Sätzen und Bestwerten. Verglichen werden nur gleiche Varianten.
- **Schmerz-Vermerk während des Trainings** und eine Bewertung am Ende auf 5-stufigen Skalen.

### Freies Training
- **Training ohne Plan:** Geräte und Übungen frei auswählen und dokumentieren. Zählt nicht für den A/B-Wechsel.
- **Geräteliste:** Sortiert nach Muskelgruppen, mit Suche. Als Vorlage dienen die gängigen Technogym-Geräte (Selection-Linie), dazu Kabelzug, Freihantel-Übungen und Cardio-Geräte.
- **Calisthenics:** Eigene Gruppe mit den gängigsten Körpergewichtsübungen: Klimmzüge in mehreren Varianten (Ober-, Unter-, neutraler und breiter Griff, negativ, mit Band, Australian Pull-ups), Liegestütz-Varianten, Dips, Plank- und Hängeübungen, L-Sit sowie Beinübungen wie Pistol und Bulgarian Split Squat. Statt Gewicht wird optional Zusatzgewicht eingetragen.
- **Miniband:** Eigene Gruppe mit 14 Oberkörperübungen für kurze Widerstandsbänder, z. B. Pull-Aparts, Rudern, Latzug, Außenrotation, Seitheben, Bizeps, Trizeps und Plank-Varianten. Statt Gewicht wird die Bandstärke bzw. -farbe eingetragen. Fehlende Übungen lassen sich als eigene Übung anlegen und bleiben gespeichert.
- **Übersichtliche Auswahl:** Die Gruppen in der Übungsauswahl sind eingeklappt und lassen sich einzeln aufklappen. Bei einer Suche werden alle Treffer direkt angezeigt.
- **Eigene Übungen bearbeiten:** Eine eigene Übung nach links wischen, dann *Bearbeiten* (Name, Art) oder *Löschen*. Bereits gespeicherte Einheiten mit der Übung bleiben erhalten.
- **QR-Codes an den Geräten:** Mit *QR-Code am Gerät scannen* in der Übungsauswahl oder *QR scannen* auf der Startseite öffnet sich die Kamera. Ein neuer Code wird mit der Übung gekoppelt, die du danach auswählst. Ein bereits gekoppelter Code öffnet die Übung direkt, mit Sätzen und Gewicht vom letzten Mal. Koppeln geht auch aus einer Übung heraus (*Mit QR-Code am Gerät koppeln*), dort lässt sich die Kopplung auch wieder lösen. Klappt die Live-Kamera nicht, kann man stattdessen ein Foto vom Code aufnehmen. Kopplungen, eigene Übungen, Notizen und Planänderungen sind im Backup enthalten und werden beim Wiederherstellen ergänzt. Die QR-Erkennung nutzt die eingebettete Bibliothek [jsQR](https://github.com/cozmo/jsQR) (Apache-2.0).
- **Seitenansicht:** Wie im Trainingsplan hat jede Übung eine eigene Seite mit Figur oder Video oben. Über die Leiste mit allen Übungen springt man direkt zu einer anderen, etwa bei Supersätzen. Frühere Übungen lassen sich jederzeit nachträglich ändern. Die Listenansicht gibt es weiterhin über den Punkte-Knopf, die Wahl gilt auch für den Trainingsplan.
- **Eingabe:** Pro Satz Wiederholungen und Gewicht in einer Zeile, Sätze hinzufügen oder entfernen. Bei Cardio Dauer und Strecke, beim Rad auch durchschnittliche Watt und RPM.
- **Vom letzten Mal:** Satzanzahl, Wiederholungen und Gewicht werden beim nächsten Mal übernommen.
- **Anleitung und Video** zu jedem Gerät, wie im Trainingsplan.

### Dehnen
- **Eigenes Programm:** 5 Dehnungen (Pancake, Figure Four, Hüftbeuger, Brust, Lat), dazu freiwillig *Wall Angels* für die Haltung. Je 2 × 30 Sekunden, einseitige Übungen pro Seite. Grundlage ist das Video [Literally 5 Stretches is all you Need](https://www.youtube.com/watch?v=QaKuVOhikaY) von MovementbyDavid.
- **Schwierigkeitsstufen:** Jede Dehnung hat 2 bis 4 Stufen von *Leicht* bis *Schwer* bzw. *Profi*, jeweils mit eigener Figur und Beschreibung. Die Stufe vom letzten Mal ist vorausgewählt.
- **Geführter Timer:** Ein Tippen startet eine Übung. Einrichten, Halten, Seitenwechsel und Pause laufen mit Ton durch und lassen sich anhalten. Zur nächsten Übung geht es per Hand weiter.
- **Video:** Der Knopf *Video* spielt genau den Abschnitt zur Übung bzw. zur gewählten Stufe. Der Player bleibt während der Einheit im Hintergrund offen, damit YouTube-Werbung höchstens beim ersten Öffnen läuft.
- **Eigenes Wochenziel:** 5 Tage pro Woche. Dehnen zählt nicht für den A/B-Wechsel, das Kraftziel und die Wochenserie, steht aber im Kalender, im Verlauf und als Zahl im PDF-Bericht.

### Allgemein
- **Fortschritt:** Kurve und aktueller Wert je Übung (höchstes Gewicht, sonst Wiederholungen oder Dauer). Verglichen wird nur, was am selben Ort und in derselben Maßeinheit erfasst wurde.
- **Kalender:** Trainingstage pro Monat und Wochen in Folge mit mindestens zwei Einheiten. Wochen, in denen wegen Schmerzen abgebrochen wurde, unterbrechen die Serie nicht.
- **Schmerzen und Training:** Schmerzen (Sprunggelenk, Knie), Einheiten pro Woche und das Gewicht einer Übung auf einer gemeinsamen Zeitachse, für 4 Wochen, 12 Wochen oder alles.
- **PDF-Bericht für die Physiotherapie:** Kennzahlen, Schmerzverlauf, Fortschritt je Übung, Notizen und aktueller Plan für den gewählten Zeitraum. Er entsteht direkt am Gerät und wird nur über das Teilen-Menü weitergegeben.
- **Verlauf:** Alle Einheiten mit Details.
- **Hell und Dunkel:** folgt der Einstellung des iPhones oder lässt sich unter *Verlauf → Darstellung* fest wählen.
- **Offline:** Nach dem ersten Öffnen mit Internet startet die App auch ohne Verbindung. Ob das eingerichtet ist, steht unter *Verlauf → Sicherung*. Übungsclips laufen offline, sobald man sie einmal angesehen hat. YouTube und Updates brauchen Internet.
- **Bildschirm bleibt an,** solange eine Einheit offen ist (sofern das Gerät es unterstützt).
- **Aufgeklappte Anleitungen und Scrollposition bleiben erhalten,** auch wenn man die App kurz verlässt und zurückkehrt.

## Am iPhone einrichten

1. Die Adresse oben in **Safari** öffnen.
2. Teilen → **Zum Home-Bildschirm** → Hinzufügen.
3. Die App ab dann **immer über das Icon** öffnen.

Das ist wichtig, weil Safari Daten normaler Websites nach 7 Tagen ohne Besuch löschen kann. Web-Apps am Home-Bildschirm sind davon ausgenommen.

## Wo die Daten liegen

Alle Einträge werden **nur lokal auf dem Gerät** gespeichert, im Browser-Speicher der Web-App. Es wird nichts an GitHub oder einen anderen Server geschickt. Wer die Adresse öffnet, sieht einen leeren Tracker.

Das bedeutet:
- Kein Abgleich zwischen Geräten.
- Die Home-Bildschirm-App und die Seite in Safari haben getrennte Speicher.
- Die Daten gehen verloren, wenn das Icon gelöscht oder die Safari-Websitedaten gelöscht werden.

### Backup

Unter **Verlauf → Sicherung**:
- **Backup erstellen:** speichert alle Einheiten als JSON-Datei, z. B. in iCloud Drive.
- **Backup wiederherstellen:** ergänzt fehlende Einheiten aus einer solchen Datei. Bestehende Einträge werden nicht überschrieben.

Empfehlung: etwa alle ein bis zwei Wochen ein Backup machen, und auf jeden Fall vor größeren Änderungen.

## Updates

Neue Versionen ersetzen `index.html` (und bei Bedarf `sw.js`) in diesem Repository. GitHub Pages veröffentlicht sie automatisch nach ein bis zwei Minuten. Die gespeicherten Daten bleiben erhalten, solange die Adresse gleich bleibt.

Die App prüft beim Öffnen selbst, ob es eine neuere Version gibt, und zeigt dann auf der Startseite **„Jetzt aktualisieren“**. Unter **Verlauf → Sicherung** stehen außerdem die aktuelle Versionsnummer und der Knopf **„Nach Update suchen“**. Beim Start zeigt die App sofort ihre gespeicherte Kopie und lädt im Hintergrund die neueste Version. Auch ohne Tippen auf den Knopf ist sie also spätestens beim nächsten Öffnen aktuell, sofern Internet da war.

Worauf man achten sollte:
- Vor dem Update eine offene Einheit abschließen.
- Das Icon **nicht** ohne Backup löschen, sonst sind die Daten weg.
- Ein neues App-Icon erscheint bei bereits hinzugefügten Apps meist nicht von selbst. Wer es haben möchte: Backup erstellen, die Seite in Safari zusätzlich zum Home-Bildschirm hinzufügen, das Backup dort einspielen und prüfen. Erst danach das alte Icon löschen.
- Falls eine sehr alte Version (vor der Update-Prüfung) hängen bleibt: Backup erstellen, Backup in Safari testweise wiederherstellen, erst dann das Icon löschen, neu hinzufügen und das Backup einspielen.

## Videos

**Clips in der App:** Für 25 Übungen liegen kurze, stumme Clips im Ordner `videos/`. Auf der Übungsseite schaltet man oben zwischen *Figur* und *Video* um, die Wahl bleibt gespeichert. In der Listenansicht steht der Clip in der Anleitung. Die Clips laufen in Schleife, ein Tippen hält sie an, *Zeitlupe* halbiert das Tempo. Geladen wird ein Clip erst beim Ansehen. Danach bleibt er am Gerät und läuft auch offline. Wo ein Clip von der Übung abweicht, steht das darunter.

Die Clips stammen von Goulart und wurden über [wger.de](https://wger.de) veröffentlicht. Sie wurden gekürzt, verkleinert und vom Ton befreit und stehen unter [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de). Quellen je Clip: [`videos/quellen.json`](videos/quellen.json), Lizenzhinweis: [`videos/LIZENZ.md`](videos/LIZENZ.md).

**YouTube:** Zu jeder Übung des freien Trainings und fast jeder Übung des Trainingsplans gibt es ausgesuchte, anhand von Standbildern geprüfte YouTube-Videos, überwiegend auf Deutsch. Für viele Geräte zeigen sie genau das jeweilige Technogym-Modell. Sie spielen im erweiterten Datenschutzmodus (`youtube-nocookie.com`) direkt in der App und brauchen Internet. Bei Wadenheben, Bridges und Einbeinstand passt sich das Video an die gewählte Variante an. Die Videos gehören den jeweiligen Anbietern.

## Gestaltung

Die Figuren sind eigens für die App gezeichnet und liegen als Koordinaten im Code (`FIG`). Übungen im freien Training ohne eigene Figur nutzen eine ähnliche Haltung (`FIG_MAP`) oder ein Hantel-Symbol. Die Schriften [Bricolage Grotesque](https://github.com/ateliertriay/bricolage) und [Figtree](https://github.com/erikdkennedy/figtree) sind eingebettet (SIL Open Font License 1.1).

## Hinweis

Die Hinweise zur Ausführung in der App sind allgemein gehalten. Sie ersetzen keine Anleitung durch Physiotherapie oder ärztliche Beratung. Wenn die Therapeutin etwas anderes vorgibt, gilt ihre Anleitung.
