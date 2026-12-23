# Lern-App

Lern-App im Stil einer Führerschein-Theorie-App: Fächer, Kategorien, Fragen mit Status (rot/gelb/grün, „sicher“ nach 2× richtig in Folge), Wiederholungsmodus und Prüfungssimulation. Die Fragen kommen aus Wissenspaketen (JSON), die in der App geladen werden.

Die App ist eine einzige HTML-Seite ohne Build-Schritt und läuft als installierbare Web-App (PWA) auf Android, iPhone und am Rechner, auch offline.

## Funktionen

- **Lernen:** Fächer, Kategorien, Lernen, Wiederholen, Prüfungssimulation, Fragensuche, Schwachstellen-Training, Prüfungstermin pro Fach mit Tagesempfehlung, Wiederholung nach Zeitplan (sichere Fragen werden nach 3, 7, 21 und 60 Tagen wieder fällig).
- **Lern-Timer:** oben links auf der Startseite Dauer wählen und starten. Die Restzeit steht nur dort, nicht in den Übungen; am Ende kommt ein Hinweis in der App. Bei gesperrtem Handy oder geschlossener App erscheint er erst beim nächsten Öffnen.
- **Statistik:** Fragen heute und Tagesziel, Serie, Verlauf über 7/14/30 Tage, Lernkalender, Stand pro Fach, Prüfungsverlauf.
- **Einstellungen:** Tagesziel, Rundengröße, „sicher“ ab 2× oder 3×, automatisch weiter, Prüfungs-Standardwerte, Design, Schriftgröße, wöchentliche Sicherung (`lernapp-sicherung.json`), Geräte-Abgleich.
- **Neues Paket mit Claude:** „+ Wissenspaket laden → Claude öffnen“ öffnet Claude mit dem fertigen Auftrag.

## Geräte-Abgleich (optional)

Jeder Nutzer legt ein eigenes **privates** Repository an (z. B. `lernapp-daten`) und einen Fine-grained-Token, der nur darauf Zugriff hat (Contents: Read and write). Beides unter „Einstellungen → Geräte-Abgleich“ eintragen. Der Stand liegt dann in `lernapp-stand.json` in diesem privaten Repository. Der Token bleibt auf dem Gerät und wird nie exportiert.

## Dateien

| Datei | Zweck |
|---|---|
| `index.html` | die komplette App |
| `sw.js` | Service Worker (Offline-Speicher) |
| `manifest.webmanifest` | App-Name, Farben, Icons für „Zum Startbildschirm“ |
| `icon-192.png`, `icon-512.png` | App-Icons |

## Auf dem Handy installieren

Adresse: https://kihauke.github.io/lernapp/

- **iPhone:** in **Safari** öffnen → Teilen-Symbol → „Zum Home-Bildschirm“.
- **Android:** in **Chrome** öffnen → Menü ⋮ → „App installieren“ bzw. „Zum Startbildschirm hinzufügen“.

## Wichtig zum Speicher

Lernfortschritt und geladene Pakete liegen nur lokal auf dem jeweiligen Gerät (localStorage `lernapp.v1`). Zwischen Geräten überträgst du sie über „⋯ → Daten & Sicherung“ (Export/Import, optional mit Paketen).

## Updates

Neue Version von `index.html` in dieses Repository hochladen. Die App holt sich beim nächsten Öffnen mit Internet automatisch die neue Version.
