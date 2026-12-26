# Das Dock

Lernspiel zu Netzwerken für Informatik 9, Mittelschule Bayern (Regelklasse), Lernbereich 1 „Digitaler Informationsaustausch“.

Mila, Deniz, Juna und das Datenpaket Pako reparieren das Netz eines Jugendzentrums. Roter Faden ist Pakos Weg: In sechs Räumen geht es um Switch und Access Point, IP-Adresse, Router, den Weg von der URL zur Webseite, HTTP und HTTPS sowie scheinbare Anonymität. Im Dachboden kommt alles zusammen.

## Starten

`index.html` im Browser öffnen. Es braucht keine Installation und keine Internetverbindung. Der Spielstand liegt nur im jeweiligen Browser. Unter „Spielstand“ lässt er sich als Datei speichern und an einem anderen Computer laden.

## Dateien

- `index.html`: das fertige Spiel, eine einzige Datei
- `quelle.html`: die Datei zum Bearbeiten
- `bau.py`: baut aus `quelle.html` die `index.html`, bettet die Schrift ein und trägt die Version ein
- `schrift/`: Schrift Lexend mit Lizenz
- `sw.js`, `manifest.webmanifest`, `bilder/`: machen das Spiel ohne Internet und als App nutzbar
- `KONZEPT.md`: Konzept mit allen Fragen, Antworten und Lösungen zum Gegenprüfen
- `konzept.js`: erzeugt `KONZEPT.md` aus `quelle.html`, Aufruf `node konzept.js`

## Leichte Sprache

Das Spiel gibt es in zwei Fassungen. Die Texte in Leichter Sprache stehen in `quelle.html` unter „LEICHTE SPRACHE“ und haben dieselbe Reihenfolge wie die normalen Texte. Wer einen Dialogsatz ergänzt, ergänzt ihn in beiden Fassungen. Die Leichte Sprache ist noch nicht von einer Prüfgruppe getestet.

## Für Lehrkräfte

Auf der Lehrkräfte-Seite gibt es Arbeitsblätter mit Lösung zum Drucken. Die Seite ist mit einem Passwort versteckt. Das ist kein echter Schutz, denn Passwort und Lösungen stehen im Quelltext. Ändern lässt es sich in `quelle.html` unter `PASSWORT`.

## Texte ändern

Alle Dialoge, Fragen, Hefteinträge und das Lexikon stehen in `quelle.html` unter „INHALTE“. Danach `python3 bau.py` ausführen.

Jede Dialogzeile hat auf der Seite „Für Lehrkräfte“ eine feste Nummer, zum Beispiel `keller-01`. Darunter können später Tonaufnahmen abgelegt werden.
