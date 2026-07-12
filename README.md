# Easy-Relax-Cordova-App

Vollständiges Apache-Cordova-Projekt mit:

- getrennten HTML-Dateien für jede Seite
- eigener JavaScript-Datei für jede Seite
- Login über den EasyRelax-Server
- Übungen vom Server laden
- Übungen lokal und auf dem Server speichern
- Home-Seite mit ausgewählten Übungen
- AppBar und Sidebar
- Übungsdetails
- Atemübung mit Timer, Runden und Vibration
- beim Beenden wird lokal nur die Atemübung entfernt

## Projektstruktur

- `www/Anmelden.html` + `www/js/Anmelden.js`
- `www/Home.html` + `www/js/Home.js`
- `www/Uebungsliste.html` + `www/js/Uebungsliste.js`
- `www/Uebungsdetails.html` + `www/js/Uebungsdetails.js`
- `www/Atemuebung.html` + `www/js/Atemuebung.js`
- `www/js/common.js` für gemeinsame Funktionen und Serveradresse
- `www/css/style.css` für das gesamte Design

## Installation

Im Projektordner:

```bash
npm install
npx cordova platform add android
```

Android-Emulator starten, Tomcat starten und danach:

```bash
adb reverse tcp:8080 tcp:8080
npx cordova run android
```

## Serveradresse

In `www/js/common.js`:

```javascript
const API_BASE_URL = "http://127.0.0.1:8080/EasyRelax";
```

## Wichtiger Server-Hinweis

Der vorhandene Server-Endpunkt `ServiceHeutigeUebungenLoeschen` löscht alle heutigen Übungen.
Deshalb wird er beim Abschluss der Atemübung nicht aufgerufen.
Lokal wird nur die Atemübung entfernt.
# Easy-Relax-Cordova-App
