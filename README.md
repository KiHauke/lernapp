# Lern-App

Lern-App im Stil einer Führerschein-Theorie-App: Fächer, Kategorien, Fragen mit Status (rot/gelb/grün, „sicher“ nach 2× richtig in Folge), Wiederholungsmodus und Prüfungssimulation. Die Fragen kommen aus Wissenspaketen (JSON), die in der App geladen werden.

Die App ist eine einzige HTML-Seite ohne Build-Schritt und läuft als installierbare Web-App (PWA) auf Android, iPhone und am Rechner, auch offline.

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
