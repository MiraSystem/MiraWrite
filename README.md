# MiraWrite

MiraWrite ist eine ausschließlich für iOS und iPadOS konzipierte Schreib-Web-App (PWA) für Romane mit Binder, Editor, Korkwand, Gliederung und Word-Export.

## Auf dem iPad installieren

1. [MiraWrite in Safari öffnen](https://mirasystem.github.io/MiraWrite/).
2. **Teilen → Zum Home-Bildschirm** wählen.
3. Falls angeboten, **Als Web-App öffnen** aktivieren und auf **Hinzufügen** tippen.
4. MiraWrite über das Symbol auf dem Home-Bildschirm zunächst einmal mit Internetverbindung starten. Danach funktioniert die App auch offline.

Projekte werden lokal in der Web-App gespeichert. Über **Export → Projekt sichern (.json)** lässt sich eine Sicherung in der Dateien-App ablegen. Mit **Sicherung einspielen** kannst du sie wieder importieren.

## GitHub Pages

Die App liegt direkt im Repository-Stamm. Als Veröffentlichungsquelle in **Settings → Pages** bei **Deploy from a branch** den Branch **main** und den Ordner **/ (root)** auswählen. Bei Änderungen an App-Dateien die Versionsnummer in `sw.js` erhöhen, damit der Offline-Cache beim nächsten Online-Start aktualisiert wird.
