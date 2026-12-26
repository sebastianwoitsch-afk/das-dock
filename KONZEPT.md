# Das Dock: Konzept zum Gegenprüfen

Stand: Version vom 26.12.2026, 01:39:18. Lernspiel zu Netzwerken für Informatik 9, Mittelschule Bayern, Regelklasse, Lernbereich 1 „Digitaler Informationsaustausch“. Zum Ausprobieren: https://sebastianwoitsch-afk.github.io/das-dock/

## 1. Auftrag an die prüfende KI

Du prüfst dieses Konzept für eine Lehrkraft. Die Schülerinnen und Schüler sind etwa 15 Jahre alt, viele lesen nicht gern, manche lernen noch Deutsch. Bitte prüfe:

1. **Fachlich:** Stimmen alle Aussagen, Fragen und Rückmeldungen? Ist jeweils genau die richtige Antwort mit RICHTIG markiert? Ist eine als falsch markierte Antwort vielleicht doch richtig?
2. **Lehrplan:** Passt alles zu Lernbereich 1 der 9. Regelklasse (siehe Abschnitt 2)? Fehlt etwas, oder geht etwas zu weit?
3. **Verständlichkeit:** Ist etwas zu schwer, zweideutig oder unnötig lang?
4. **Leichte Sprache:** Sagt die Fassung in Leichter Sprache dasselbe wie die normale Fassung? Hält sie die üblichen Regeln ein?
5. **Roter Faden:** Bauen die Räume aufeinander auf? Wird ein Fachwort benutzt, bevor es erklärt ist?

Bei Schätzfragen im Dialog dürfen mehrere Antworten richtig sein, sie geben keine Punkte. Im Check ist immer genau eine Antwort richtig.

Bewusste Vereinfachungen stehen in Abschnitt 4. Bitte melde sie nur, wenn sie zu einem falschen Verständnis führen.

**So soll deine Antwort aussehen:** Eine Tabelle mit den Spalten *Nummer*, *Art des Fehlers* (fachlich, Lehrplan, Sprache, Leichte Sprache), *Wichtigkeit* (hoch, mittel, niedrig), *Was ist falsch*, *Neuer Text*. Nutze die Nummern aus diesem Dokument, zum Beispiel `keller-F3` oder `cafe-05-L`. Nenne nur Stellen, die geändert werden sollten. Erfinde keine Fehler. Wenn du unsicher bist, schreib das dazu.

## 2. Was der Lehrplan verlangt

Zusammengefasst nach LehrplanPLUS, Mittelschule, Informatik 9, Regelklasse:

- Lokale Netzwerke angeleitet grafisch darstellen, mit gängigen Komponenten wie Router, Access Point und Switch.
- Die Verbindung lokaler Netzwerke zum Internet mit einem Simulationsprogramm abbilden und erkennen, dass Anonymität im Netz nur scheinbar besteht.
- Angeleitet beschreiben, was von der Eingabe einer URL bis zur Anzeige der Webseite passiert.
- Inhalte: IP-Adresse (ohne Subnetz), HTTP mit Request und Response, HTTPS mit Verschlüsselung und Authentifizierung, Namensauflösung (DNS).

Nicht im Lehrplan genannt, aber zum Verstehen dabei: Provider, Webserver, Inkognito-Modus.

## 3. Aufbau

**Geschichte:** Im Jugendzentrum „Das Dock“ ist das Netz tot, am Freitag ist LAN-Abend. Mila und Deniz machen Praktikum bei der Auszubildenden Juna. Das Datenpaket Pako lernt in jedem Raum eine Sache dazu. Geschaffte Räume bekommen Licht.

| Raum | Thema | Leitfrage | Pako danach | Vorschlag |
|---|---|---|---|---|
| Kabelraum | Switch und Access Point | Wie viele Kabel braucht ein Netzwerk? | ist verbunden | 1. Stunde |
| Büro | IP-Adresse | Woher weiß Pako, wohin er soll? | hat eine Adresse | 2. Stunde |
| Eingang | Router und Netzwerkplan | Wie kommt Pako ins Internet? | kommt nach draußen | 3. und 4. Stunde |
| Café | Von der URL zur Webseite | Wie kommt eine Webseite auf deinen Bildschirm? | holt Webseiten | 5. Stunde |
| Tresorraum | HTTP und HTTPS | Kann unterwegs jemand mitlesen? | reist geschützt | 6. Stunde |
| Studio | Spuren im Netz | Bist du im Internet unsichtbar? | kennt seine Spuren | 7. Stunde |
| Dachboden | LAN-Abend | Sieben Störungen. Wo kommt Pako nicht weiter? | kennt den ganzen Weg | 8. Stunde |

**Ablauf in jedem Raum:** Dialog mit Zeichnung und Schätzfrage, Ausprobieren, Check, Hefteintrag. Der Dachboden hat statt Ausprobieren und Check sieben Störungen und eine kurze Schlussszene.

**Check:** Aus zehn Fragen kommen jedes Mal vier. Früher falsch beantwortete kommen zuerst. Bis zu zwei falsche Fragen aus anderen Räumen kommen als Wiederholung dazu und zählen nicht für die Sterne. Die Antworten werden gemischt.

**Punkte:** Dialog 10, Ausprobieren 20, jede beim ersten Versuch richtige Frage 5, im Dachboden 10. Zusammen 380. Sterne: 3 bei allen richtig, 2 ab der Hälfte, sonst 1. Ränge: Praktikum ab 0; Ausbildung, 1. Jahr ab 100; Ausbildung, 3. Jahr ab 220; Fachkraft für Netzwerke ab 340.

**Hilfen:** Leichte Sprache auf Knopfdruck, Lexikon, große Schrift, Tipp-Knopf, Einstieg beim ersten Start, Weitermachen an derselben Stelle, Speicherdatei, Spielen ohne Internet. Kein Zeitlimit, keine Rangliste, keine Anmeldung.

## 4. Vergleiche und bewusste Vereinfachungen

| Begriff | Bild im Spiel | Wo das Bild hinkt |
|---|---|---|
| Datenpaket | Pako, ein Paket mit der Post | Eine Webseite besteht aus sehr vielen Paketen. Im Spiel trägt Pako alles allein. |
| Switch | Sekretariat mit Fächern | Ein Switch liest keine Namen. Er merkt sich, an welcher Buchse welches Gerät hängt. |
| IP-Adresse | Adresse auf dem Paket | Eine Wohnadresse bleibt lange gleich. Eine IP-Adresse kann wechseln. |
| Router | Haustür vom Netz | Durch eine Haustür geht man selbst. Ein Router entscheidet, wohin er das Paket weitergibt. |
| Provider | Die Post | Die Post kennt nur Adressen. Der Provider hat auch den Vertrag zum Anschluss. |
| DNS-Server | Kontakte im Handy | Deine Kontakte liegen nur bei dir. DNS ist auf viele Server verteilt. |
| HTTP | Postkarte | Eine Postkarte liest kaum jemand. Offene Daten kann ein Computer automatisch auswerten. |
| HTTPS | Verschlossener Umschlag und Ausweis | Einen Umschlag kann man aufreißen, gute Verschlüsselung praktisch nicht. Der Ausweis bestätigt die Adresse, nicht die Ehrlichkeit. |

- Bewusst weggelassen: MAC-Adresse, Subnetzmaske, DHCP, Schichtenmodell, IPv6, VPN, Fehlercode 404.
- Router, die Pako nach draußen zum Provider weitergeben, werden stark vereinfacht. DNS-Zwischenspeicher kommen nicht vor.
- Die Endung .example und die öffentlichen IP-Adressen 203.0.113.80 und 198.51.100.23 sind für Beispiele reserviert.

## 5. Kabelraum: Switch und Access Point

Leitfrage: Wie viele Kabel braucht ein Netzwerk?  
Leichte Sprache: Wie viele Kabel braucht ein Netzwerk?  
Lehrplan: Lokale Netzwerke mit gängigen Komponenten darstellen: Switch und Access Point

### Dialog

**keller-01** Juna: Hi, ich bin Juna. Ich lerne Fachinformatikerin. Ihr macht hier euer Praktikum. Das Netz ist tot, und am Freitag ist LAN-Abend.

**keller-01-L** (Leichte Sprache): Hallo, ich bin Juna. Ihr macht hier ein Praktikum. Das Netzwerk ist kaputt. Am Freitag ist LAN-Abend. Da spielen alle zusammen am Computer.

**keller-02** Pako: Und ich bin Pako, ein Datenpaket. Alles, was ihr verschickt, reist mit mir. Aber hier komme ich nirgendwohin!

**keller-02-L** (Leichte Sprache): Ich bin Pako. Ich bin ein Daten-Paket. Ich bringe eure Nachrichten ans Ziel. Aber hier ist kein Kabel. Ich komme nicht weiter.

**keller-03** Deniz: Kein Problem. Zwei PCs, ein Kabel dazwischen, fertig.

**keller-03-L** (Leichte Sprache): Das ist einfach. Wir nehmen 2 PCs. Wir verbinden sie mit 1 Kabel.

**keller-04** Juna: Stimmt. Das ist schon ein Netzwerk: Geräte sind verbunden und tauschen Daten aus.

**keller-04-L** (Leichte Sprache): Richtig. Das ist ein Netzwerk. Netzwerk bedeutet: Geräte sind verbunden. Sie schicken sich Daten.

**keller-05** Juna: Jetzt sind es fünf PCs. Jeder soll direkt mit jedem verbunden sein. Schätz mal: Wie viele Kabel sind das?

- falsch: 5 Kabel  
  Rückmeldung: Das denken viele. Es sind aber mehr. Wir zählen gleich zusammen nach.
- **RICHTIG:** 10 Kabel  
  Rückmeldung: Genau, es sind 10. Wir zählen gleich zusammen nach.
- falsch: 20 Kabel  
  Rückmeldung: Es sind weniger, nämlich 10. Wir zählen gleich zusammen nach.

**keller-05-L** (Leichte Sprache): Jetzt haben wir 5 PCs. Jeder PC soll mit jedem PC verbunden sein. Wie viele Kabel brauchen wir? Du darfst raten.

- falsch: 5 Kabel  
  Rückmeldung: Es sind mehr Kabel. Wir zählen jetzt zusammen.
- **RICHTIG:** 10 Kabel  
  Rückmeldung: Richtig. Es sind 10 Kabel. Wir zählen jetzt zusammen.
- falsch: 20 Kabel  
  Rückmeldung: Es sind weniger Kabel. Es sind 10 Kabel. Wir zählen jetzt zusammen.

**keller-06** Juna: Der erste PC braucht 4 Kabel. Zu jedem anderen PC eins.

**keller-06-L** (Leichte Sprache): Wir fangen mit 1 PC an. Der PC braucht 4 Kabel. Denn es gibt 4 andere PCs.

**keller-07** Juna: Der zweite braucht noch 3 neue. Der dritte 2. Der vierte 1. Zusammen sind das 10 Kabel.

**keller-07-L** (Leichte Sprache): Der nächste PC braucht 3 neue Kabel. Dann kommen 2 Kabel. Dann kommt 1 Kabel. Zusammen sind es 10 Kabel.

**keller-08** Deniz: Und am Freitag kommen zwölf PCs. Das wären ja 66 Kabel!

**keller-08-L** (Leichte Sprache): Am Freitag haben wir 12 PCs. Dann brauchen wir 66 Kabel. Das ist zu viel!

**keller-09** Mila: In der Schule läuft auch nicht jeder zu jedem. Man gibt die Post im Sekretariat ab. Dort kommt sie ins richtige Fach.

**keller-09-L** (Leichte Sprache): In der Schule gibt es ein Sekretariat. Dort gibst du einen Brief ab. Das Sekretariat gibt den Brief weiter. So etwas brauchen wir auch.

**keller-10** Juna: So arbeitet ein Switch. Jeder PC hat nur ein Kabel zu ihm. Er gibt Pako an das richtige Gerät weiter.

**keller-10-L** (Leichte Sprache): Das gibt es. Es heißt Switch. Jeder PC hat 1 Kabel zum Switch. Der Switch gibt Pako weiter.

**keller-11** Deniz: Und mein Handy? Da passt kein Netzwerkkabel rein.

**keller-11-L** (Leichte Sprache): Und mein Handy? In mein Handy passt kein Netzwerk-Kabel.

**keller-12** Juna: Dafür gibt es den Access Point. Er hängt mit einem Kabel am Switch. Für Handys macht er Funk, also WLAN.

**keller-12-L** (Leichte Sprache): Dafür gibt es den Access Point. Ein Kabel verbindet ihn mit dem Switch. Er macht WLAN. WLAN ist eine Verbindung ohne Kabel. So kommt dein Handy ins Netzwerk.

**keller-13** Juna: Alles zusammen ist unser Netz im Haus. Es heißt lokales Netzwerk, kurz LAN. Daher kommt der Name LAN-Abend.

**keller-13-L** (Leichte Sprache): Jetzt ist alles im Haus verbunden. So ein Netzwerk heißt LAN. Daher kommt der Name LAN-Abend.

### Ausprobieren

Regler für 2 bis 12 PCs. Die Zeichnung zeigt „Jeder mit jedem“ oder „Mit Switch“, daneben stehen beide Kabelzahlen.

- **keller-A1** Wie viele Kabel spart der Switch, wenn 12 PCs kommen? Antworten: 12, 54, 66  
  **RICHTIG:** 54. Ohne Switch 12 · 11 / 2 = 66 Kabel, mit Switch 12 Kabel, 66 − 12 = 54.

### Check: zehn Fragen

**keller-F1** Was macht ein Switch?

- **RICHTIG:** Er verbindet Geräte mit Kabeln.  
  Rückmeldung: Richtig. Und er gibt Daten an das richtige Gerät weiter.
- falsch: Er macht WLAN.  
  Rückmeldung: Das macht der Access Point.
- falsch: Er speichert Webseiten.  
  Rückmeldung: Nein. Er gibt Daten nur weiter.

**keller-F1-L** (Leichte Sprache) Was macht der Switch?

- **RICHTIG:** Er verbindet Geräte mit Kabeln.  
  Rückmeldung: Richtig. Er gibt auch die Daten weiter.
- falsch: Er macht WLAN.  
  Rückmeldung: Nein. Der Access Point macht WLAN.
- falsch: Er speichert Webseiten.  
  Rückmeldung: Nein. Der Switch gibt Daten nur weiter.

**keller-F2** Vier PCs sollen an einen Switch. Wie viele Kabel brauchst du?

- **RICHTIG:** 4  
  Rückmeldung: Richtig. Jeder PC braucht nur ein Kabel zum Switch.
- falsch: 6  
  Rückmeldung: So viele wären es ohne Switch: 3 plus 2 plus 1.
- falsch: 8  
  Rückmeldung: Das ist doppelt so viel wie nötig. Jeder PC braucht nur ein Kabel.

**keller-F2-L** (Leichte Sprache) Du hast 4 PCs und 1 Switch. Wie viele Kabel brauchst du?

- **RICHTIG:** 4  
  Rückmeldung: Richtig. Jeder PC braucht 1 Kabel.
- falsch: 6  
  Rückmeldung: Nein. Jeder PC braucht nur 1 Kabel.
- falsch: 8  
  Rückmeldung: Nein. Jeder PC braucht nur 1 Kabel.

**keller-F3** Im Garten soll das Handy ins Netz. Was hilft?

- **RICHTIG:** Ein Access Point  
  Rückmeldung: Richtig. Er verbindet das Handy per Funk.
- falsch: Ein längeres Netzwerkkabel  
  Rückmeldung: Ein Handy hat keine Buchse für ein Netzwerkkabel.
- falsch: Ein zweiter Switch  
  Rückmeldung: Ein Switch verbindet nur mit Kabel.

**keller-F3-L** (Leichte Sprache) Du bist im Garten. Dein Handy hat keine Verbindung. Was hilft?

- **RICHTIG:** Ein Access Point  
  Rückmeldung: Richtig. Er macht WLAN im Garten.
- falsch: Ein langes Netzwerk-Kabel  
  Rückmeldung: Nein. Das Kabel passt nicht ins Handy.
- falsch: Noch ein Switch  
  Rückmeldung: Nein. Der Switch verbindet nur mit Kabeln.

**keller-F4** Was ist ein LAN?

- **RICHTIG:** Ein Netzwerk an einem Ort, zum Beispiel im Haus  
  Rückmeldung: Richtig. LAN heißt lokales Netzwerk.
- falsch: Ein anderes Wort für Internet  
  Rückmeldung: Das Internet ist weltweit. Ein LAN bleibt an einem Ort.
- falsch: Ein besonders langes Kabel  
  Rückmeldung: Viele sagen LAN-Kabel. LAN meint aber das ganze Netz im Haus.

**keller-F4-L** (Leichte Sprache) Was ist ein LAN?

- **RICHTIG:** Ein Netzwerk in einem Haus  
  Rückmeldung: Richtig.
- falsch: Das ganze Internet  
  Rückmeldung: Nein. Das Internet ist auf der ganzen Welt.
- falsch: Ein langes Kabel  
  Rückmeldung: Nein. Ein LAN ist das ganze Netzwerk im Haus.

**keller-F5** Fünf PCs hängen am Switch. Ein Drucker kommt dazu. Wie viele Kabel sind es jetzt?

- **RICHTIG:** 6  
  Rückmeldung: Richtig. Fünf für die PCs und eins für den Drucker.
- falsch: 5  
  Rückmeldung: Der Drucker braucht auch ein Kabel.
- falsch: 10  
  Rückmeldung: So viele wären es ohne Switch bei fünf PCs. Mit Switch braucht jedes Gerät nur eins.

**keller-F5-L** (Leichte Sprache) 5 PCs sind mit dem Switch verbunden. Dann kommt 1 Drucker dazu. Wie viele Kabel sind es jetzt?

- **RICHTIG:** 6  
  Rückmeldung: Richtig. Jedes Gerät braucht 1 Kabel.
- falsch: 5  
  Rückmeldung: Nein. Der Drucker braucht auch 1 Kabel.
- falsch: 10  
  Rückmeldung: Nein. Jedes Gerät braucht nur 1 Kabel.

**keller-F6** Welches Gerät braucht einen Access Point?

- **RICHTIG:** Ein Handy  
  Rückmeldung: Richtig. Es hat keine Buchse für ein Netzwerkkabel.
- falsch: Ein PC mit Netzwerkkabel  
  Rückmeldung: Der ist schon per Kabel verbunden.
- falsch: Der Switch  
  Rückmeldung: Der Switch arbeitet mit Kabeln.

**keller-F6-L** (Leichte Sprache) Welches Gerät braucht einen Access Point?

- **RICHTIG:** Ein Handy  
  Rückmeldung: Richtig. Ein Handy braucht WLAN.
- falsch: Ein PC mit Kabel  
  Rückmeldung: Nein. Der PC ist schon verbunden.
- falsch: Der Switch  
  Rückmeldung: Nein. Der Switch braucht Kabel.

**keller-F7** Was ist Pako?

- **RICHTIG:** Ein Datenpaket  
  Rückmeldung: Richtig. Er bringt Daten von einem Gerät zum anderen.
- falsch: Ein Gerät mit vielen Buchsen  
  Rückmeldung: Das ist der Switch.
- falsch: Ein Programm für Webseiten  
  Rückmeldung: Nein. Pako ist ein kleines Stück Daten auf Reisen.

**keller-F7-L** (Leichte Sprache) Was ist Pako?

- **RICHTIG:** Ein Daten-Paket  
  Rückmeldung: Richtig. Pako bringt Daten ans Ziel.
- falsch: Ein Switch  
  Rückmeldung: Nein. Pako ist ein Daten-Paket.
- falsch: Ein Drucker  
  Rückmeldung: Nein. Pako ist ein Daten-Paket.

**keller-F8** Warum verbindet man zwölf PCs nicht jeden mit jedem?

- **RICHTIG:** Man braucht zu viele Kabel.  
  Rückmeldung: Richtig. Es wären 66 Stück.
- falsch: Die PCs werden zu langsam.  
  Rückmeldung: Darum geht es nicht. Es wären einfach viel zu viele Kabel.
- falsch: Das WLAN geht dann aus.  
  Rückmeldung: Mit dem WLAN hat das nichts zu tun. Es wären viel zu viele Kabel.

**keller-F8-L** (Leichte Sprache) Es gibt 12 PCs. Warum brauchen wir einen Switch?

- **RICHTIG:** Sonst brauchen wir zu viele Kabel.  
  Rückmeldung: Richtig. Ohne Switch sind es 66 Kabel.
- falsch: Sonst sind die PCs langsam.  
  Rückmeldung: Nein. Sonst brauchen wir zu viele Kabel.
- falsch: Sonst geht das WLAN nicht.  
  Rückmeldung: Nein. Sonst brauchen wir zu viele Kabel.

**keller-F9** Zwei PCs sind mit einem Kabel verbunden. Ist das schon ein Netzwerk?

- **RICHTIG:** Ja, sie können Daten austauschen.  
  Rückmeldung: Richtig. Mehr braucht es dafür nicht.
- falsch: Nein, erst ab fünf PCs.  
  Rückmeldung: Doch. Zwei verbundene Geräte reichen.
- falsch: Nein, dafür braucht man Internet.  
  Rückmeldung: Doch. Ein Netzwerk geht auch ohne Internet.

**keller-F9-L** (Leichte Sprache) 2 PCs sind mit 1 Kabel verbunden. Ist das ein Netzwerk?

- **RICHTIG:** Ja. Sie schicken sich Daten.  
  Rückmeldung: Richtig.
- falsch: Nein. Es müssen 5 PCs sein.  
  Rückmeldung: Doch. 2 PCs sind genug.
- falsch: Nein. Das Internet fehlt.  
  Rückmeldung: Doch. Ein Netzwerk geht auch ohne Internet.

**keller-F10** Was ist WLAN?

- **RICHTIG:** Ein Netzwerk per Funk  
  Rückmeldung: Richtig. Es geht ohne Kabel.
- falsch: Ein langes Netzwerkkabel  
  Rückmeldung: Bei WLAN braucht das Gerät gerade kein Kabel.
- falsch: Ein anderes Wort für Switch  
  Rückmeldung: Der Switch verbindet mit Kabeln. WLAN geht per Funk.

**keller-F10-L** (Leichte Sprache) Was ist WLAN?

- **RICHTIG:** Eine Verbindung ohne Kabel  
  Rückmeldung: Richtig.
- falsch: Ein langes Kabel  
  Rückmeldung: Nein. WLAN braucht kein Kabel.
- falsch: Ein Switch  
  Rückmeldung: Nein. Der Switch verbindet mit Kabeln.

### Hefteintrag

**keller-H**

- Ein **lokales Netzwerk (LAN)** verbindet Geräte an einem Ort.
- Der **Switch** verbindet Geräte mit Kabel.
- Der **Access Point** verbindet Geräte per Funk (WLAN).

**keller-H-L** (Leichte Sprache)

- Ein **LAN** ist ein Netzwerk in einem Haus.
- Der **Switch** verbindet Geräte mit Kabeln.
- Der **Access Point** macht WLAN.

### Arbeitsblatt

**keller-B** Verbinde alle PCs mit dem Switch. Zeichne die Kabel ein.

- Wie viele Kabel sind es?  
  **RICHTIG:** 5
- Lösung als Zeichnung: jeder PC mit einem Kabel am Switch
- Schreibaufgabe: Erkläre Deniz: Warum nimmt man einen Switch?  
  Satzanfänge: Ohne Switch braucht man … / Mit Switch hat jeder PC nur …  
  **Musterlösung:** Ohne Switch braucht man sehr viele Kabel, bei zwölf PCs sind es 66. Mit Switch hat jeder PC nur ein Kabel.

**keller-B-L** (Leichte Sprache) Verbinde alle PCs mit dem Switch. Zeichne die Kabel.

- Wie viele Kabel sind es?  
  **RICHTIG:** 5
- Lösung als Zeichnung: jeder PC mit einem Kabel am Switch
- Schreibaufgabe: Was macht der Switch? Schreibe 2 Sätze.  
  Satzanfänge: Der Switch verbindet … / Jeder PC hat …  
  **Musterlösung:** Der Switch verbindet Geräte mit Kabeln. Jeder PC hat 1 Kabel zum Switch.

**Überleitung:** Die Kabel liegen. Aber woher weiß Pako, zu welchem Gerät er soll?  
**Leichte Sprache:** Die Kabel sind fertig. Aber wohin soll Pako gehen? Das lernst du im Büro.

## 6. Büro: IP-Adresse

Leitfrage: Woher weiß Pako, wohin er soll?  
Leichte Sprache: Woher kennt Pako den Weg?  
Lehrplan: Inhalt IP-Adresse (ohne Subnetz)

### Dialog

**buero-01** Juna: Weißt du noch? Welches Gerät verbindet unsere PCs mit Kabeln?

- falsch: Der Access Point  
  Rückmeldung: Der macht das WLAN. Mit Kabeln verbindet der Switch.
- **RICHTIG:** Der Switch  
  Rückmeldung: Genau. Und der Access Point macht das WLAN.
- falsch: Der Drucker  
  Rückmeldung: Der Drucker hängt selbst an einem Kabel. Verbunden wird alles vom Switch.

**buero-01-L** (Leichte Sprache): Weißt du es noch? Welches Gerät verbindet die PCs mit Kabeln?

- falsch: Der Access Point  
  Rückmeldung: Nein. Der Access Point macht WLAN. Der Switch verbindet mit Kabeln.
- **RICHTIG:** Der Switch  
  Rückmeldung: Richtig. Der Switch verbindet mit Kabeln.
- falsch: Der Drucker  
  Rückmeldung: Nein. Der Drucker druckt nur. Der Switch verbindet mit Kabeln.

**buero-02** Pako: Ich soll zum Drucker. Aber welcher Anschluss ist das? Für mich sehen alle gleich aus.

**buero-02-L** (Leichte Sprache): Ich soll zum Drucker. Aber wo ist der Drucker? Ich weiß es nicht.

**buero-03** Mila: Pako braucht eine Adresse. Wie ein echtes Paket: Ohne Adresse kommt es nicht an.

**buero-03-L** (Leichte Sprache): Pako braucht eine Adresse. Ein Brief braucht auch eine Adresse. Sonst kommt der Brief nicht an.

**buero-04** Juna: Genau. Im Netzwerk ist die Adresse eine Nummer. Sie heißt IP-Adresse. Jede Nummer gibt es bei uns nur einmal.

**buero-04-L** (Leichte Sprache): Genau. Jedes Gerät hat eine Nummer. Die Nummer ist die Adresse. Sie heißt IP-Adresse. Jede Nummer gibt es hier nur 1 Mal.

**buero-05** Pako: Der Drucker hat 192.168.0.14. Jetzt finde ich hin!

**buero-05-L** (Leichte Sprache): Der Drucker hat die Nummer 192.168.0.14. Jetzt finde ich den Drucker!

**buero-06** Juna: Eine IP-Adresse hat vier Zahlen mit Punkten dazwischen. Jede Zahl geht von 0 bis 255.

**buero-06-L** (Leichte Sprache): Eine IP-Adresse hat 4 Zahlen. Dazwischen sind Punkte. Die kleinste Zahl ist 0. Die größte Zahl ist 255.

**buero-07** Juna: Bei uns im Haus sind die ersten drei Zahlen immer gleich. Schau also nur auf die letzte Zahl.

**buero-07-L** (Leichte Sprache): Die ersten 3 Zahlen sind hier immer gleich. Achte nur auf die letzte Zahl.

**buero-08** Deniz: Auf meinem Zettel stehen drei IP-Adressen. Eine kann nicht stimmen. Welche?

- falsch: 192.168.0.20  
  Rückmeldung: Die ist in Ordnung. 20 liegt zwischen 0 und 255. Falsch ist die mit 300.
- **RICHTIG:** 192.168.0.300  
  Rückmeldung: Genau. 300 ist zu groß. Bei 255 ist Schluss.
- falsch: 192.168.0.200  
  Rückmeldung: Die ist in Ordnung. 200 liegt zwischen 0 und 255. Falsch ist die mit 300.

**buero-08-L** (Leichte Sprache): Ich habe 3 IP-Adressen. Eine Adresse ist falsch. Welche ist falsch?

- falsch: 192.168.0.20  
  Rückmeldung: Nein. Diese Adresse ist in Ordnung. Schau auf die Adresse mit 300. 300 ist zu groß.
- **RICHTIG:** 192.168.0.300  
  Rückmeldung: Genau. 300 ist zu groß. Die größte Zahl ist 255.
- falsch: 192.168.0.200  
  Rückmeldung: Nein. Diese Adresse ist in Ordnung. Schau auf die Adresse mit 300. 300 ist zu groß.

**buero-09** Pako: Auf mir stehen immer zwei Adressen. Beim Empfänger soll ich hin. Vom Absender komme ich.

**buero-09-L** (Leichte Sprache): Auf mir stehen 2 Adressen. Zum Empfänger soll ich gehen. Vom Absender komme ich.

**buero-10** Mila: Wozu braucht man den Absender?

**buero-10-L** (Leichte Sprache): Warum brauchst du den Absender?

**buero-11** Juna: Damit die Antwort zurückfindet. Merk dir das. Im Studio wird es noch einmal wichtig.

**buero-11-L** (Leichte Sprache): Der Drucker will antworten. Dafür braucht er den Absender. So findet die Antwort zurück.

### Ausprobieren

Netz mit PC 1 (192.168.0.11), PC 2 (192.168.0.12), Konsole (192.168.0.13), Drucker (192.168.0.14) und Switch. Man klickt auf Geräte.

- **buero-A1** Paket: An 192.168.0.13, Von 192.168.0.11. Wohin soll es?  
  **RICHTIG:** Konsole
- **buero-A2** Paket: An 192.168.0.12, Von 192.168.0.14. Wohin soll es?  
  **RICHTIG:** PC 2
- **buero-A3** Paket An 192.168.0.13, Von 192.168.0.12 ist bei der Konsole angekommen. Wer bekommt die Antwort?  
  **RICHTIG:** PC 2, denn der Absender war 192.168.0.12
- **buero-A4** PC 2 hat fälschlich 192.168.0.14. Welche Geräte haben dieselbe Adresse?  
  **RICHTIG:** PC 2 oder Drucker anklicken, beide Antworten gelten

### Check: zehn Fragen

**buero-F1** Wozu braucht ein Gerät eine IP-Adresse?

- **RICHTIG:** Damit Daten das richtige Gerät finden  
  Rückmeldung: Richtig. Sie ist wie die Adresse auf einem Paket.
- falsch: Damit es schneller läuft  
  Rückmeldung: Mit der Geschwindigkeit hat die Adresse nichts zu tun.
- falsch: Damit niemand hineinkommt  
  Rückmeldung: Zum Schützen gibt es Passwörter. Die IP-Adresse sagt nur, wohin Daten sollen.

**buero-F1-L** (Leichte Sprache) Warum braucht ein Gerät eine IP-Adresse?

- **RICHTIG:** Damit Pako das Gerät findet  
  Rückmeldung: Richtig. Die IP-Adresse ist die Nummer vom Gerät.
- falsch: Damit das Gerät schneller ist  
  Rückmeldung: Nein. Die Adresse macht das Gerät nicht schneller.
- falsch: Damit das Gerät sicher ist  
  Rückmeldung: Nein. Dafür gibt es Passwörter.

**buero-F2** Welche IP-Adresse ist richtig geschrieben?

- **RICHTIG:** 192.168.0.45  
  Rückmeldung: Richtig. Vier Zahlen, alle zwischen 0 und 255.
- falsch: 192.168.0.450  
  Rückmeldung: 450 ist zu groß. Jede Zahl geht nur bis 255.
- falsch: 192.168.45  
  Rückmeldung: Hier fehlt eine Zahl. Es müssen vier sein.

**buero-F2-L** (Leichte Sprache) Welche IP-Adresse ist richtig?

- **RICHTIG:** 192.168.0.45  
  Rückmeldung: Richtig. Es sind 4 Zahlen. Keine Zahl ist zu groß.
- falsch: 192.168.0.450  
  Rückmeldung: Nein. 450 ist zu groß. Die größte Zahl ist 255.
- falsch: 192.168.45  
  Rückmeldung: Nein. Es fehlt 1 Zahl.

**buero-F3** Zwei Geräte im Haus haben dieselbe IP-Adresse. Was passiert?

- **RICHTIG:** Es gibt Störungen.  
  Rückmeldung: Richtig. Pako weiß dann nicht, wohin er soll.
- falsch: Beide werden schneller.  
  Rückmeldung: Nein. Pako weiß dann nicht mehr, wohin er soll.
- falsch: Nichts, das ist normal.  
  Rückmeldung: Doch, das stört. Denk an zwei Häuser mit derselben Hausnummer.

**buero-F3-L** (Leichte Sprache) 2 Geräte haben die gleiche IP-Adresse. Was passiert?

- **RICHTIG:** Es gibt Probleme.  
  Rückmeldung: Richtig. Pako kennt dann den Weg nicht.
- falsch: Die Geräte sind schneller.  
  Rückmeldung: Nein. Es gibt Probleme. Pako kennt den Weg nicht.
- falsch: Nichts passiert.  
  Rückmeldung: Doch. Es gibt Probleme. Pako kennt den Weg nicht.

**buero-F4** Welche zwei Adressen stehen auf Pako?

- **RICHTIG:** Empfänger und Absender  
  Rückmeldung: Richtig. So findet auch die Antwort zurück.
- falsch: Zweimal der Empfänger  
  Rückmeldung: Eine davon ist der Absender. Sonst findet die Antwort nicht zurück.
- falsch: Switch und Drucker  
  Rückmeldung: Der Switch gibt Pako nur weiter. Auf Pako stehen Empfänger und Absender.

**buero-F4-L** (Leichte Sprache) Welche 2 Adressen stehen auf Pako?

- **RICHTIG:** Empfänger und Absender  
  Rückmeldung: Richtig.
- falsch: Empfänger und Empfänger  
  Rückmeldung: Nein. Es gibt 1 Empfänger und 1 Absender.
- falsch: Switch und Drucker  
  Rückmeldung: Nein. Dort stehen Empfänger und Absender.

**buero-F5** Woran unterscheiden sich die Geräte bei uns im Haus?

- **RICHTIG:** An der letzten Zahl der IP-Adresse  
  Rückmeldung: Richtig. Die ersten drei Zahlen sind bei uns gleich.
- falsch: An der ersten Zahl der IP-Adresse  
  Rückmeldung: Die ist bei uns überall 192. Schau auf die letzte Zahl.
- falsch: Gar nicht, alle haben dieselbe  
  Rückmeldung: Dann wüsste Pako nicht, wohin. Die letzte Zahl ist verschieden.

**buero-F5-L** (Leichte Sprache) Alle Geräte haben eine IP-Adresse. Welche Zahl ist bei uns immer anders?

- **RICHTIG:** Die letzte Zahl  
  Rückmeldung: Richtig. Die ersten 3 Zahlen sind gleich.
- falsch: Die erste Zahl  
  Rückmeldung: Nein. Die erste Zahl ist immer 192.
- falsch: Keine Zahl  
  Rückmeldung: Doch. Die letzte Zahl ist immer anders.

**buero-F6** Pako hat den Absender 192.168.0.11. Was bedeutet das?

- **RICHTIG:** Er kommt vom Gerät mit der 11.  
  Rückmeldung: Richtig. Der Absender sagt, woher er kommt.
- falsch: Er soll zum Gerät mit der 11.  
  Rückmeldung: Das wäre der Empfänger.
- falsch: Er ist das elfte Paket.  
  Rückmeldung: Nein. Die Zahl gehört zu einem Gerät.

**buero-F6-L** (Leichte Sprache) Auf Pako steht: Absender 192.168.0.11. Was bedeutet das?

- **RICHTIG:** Pako kommt von der Nummer 11.  
  Rückmeldung: Richtig.
- falsch: Pako soll zur Nummer 11.  
  Rückmeldung: Nein. Das ist der Empfänger.
- falsch: Es gibt 11 Pakete.  
  Rückmeldung: Nein. Die 11 gehört zu einem Gerät.

**buero-F7** Was ist die größte Zahl, die in einer IP-Adresse stehen kann?

- **RICHTIG:** 255  
  Rückmeldung: Richtig. Jede Zahl geht von 0 bis 255.
- falsch: 100  
  Rückmeldung: Es geht weiter, nämlich bis 255.
- falsch: 999  
  Rückmeldung: Das ist zu groß. Bei 255 ist Schluss.

**buero-F7-L** (Leichte Sprache) Was ist die größte Zahl in einer IP-Adresse?

- **RICHTIG:** 255  
  Rückmeldung: Richtig.
- falsch: 100  
  Rückmeldung: Nein. Die größte Zahl ist 255.
- falsch: 999  
  Rückmeldung: Nein. Die größte Zahl ist 255.

**buero-F8** Wie viele Zahlen hat eine IP-Adresse wie im Dock?

- **RICHTIG:** Vier  
  Rückmeldung: Richtig. Dazwischen stehen Punkte.
- falsch: Drei  
  Rückmeldung: Eine fehlt noch. Es sind vier.
- falsch: Zehn  
  Rückmeldung: So viele sind es nicht. Es sind vier.

**buero-F8-L** (Leichte Sprache) Wie viele Zahlen hat eine IP-Adresse?

- **RICHTIG:** 4 Zahlen  
  Rückmeldung: Richtig. Dazwischen sind Punkte.
- falsch: 3 Zahlen  
  Rückmeldung: Nein. Es sind 4 Zahlen.
- falsch: 10 Zahlen  
  Rückmeldung: Nein. Es sind 4 Zahlen.

**buero-F9** PC 1 schickt etwas an den Drucker. Wer ist der Empfänger?

- **RICHTIG:** Der Drucker  
  Rückmeldung: Richtig. Dort soll Pako hin.
- falsch: PC 1  
  Rückmeldung: Das ist der Absender.
- falsch: Der Switch  
  Rückmeldung: Der gibt Pako nur weiter.

**buero-F9-L** (Leichte Sprache) PC 1 schickt etwas an den Drucker. Wer ist der Empfänger?

- **RICHTIG:** Der Drucker  
  Rückmeldung: Richtig. Pako soll zum Drucker.
- falsch: PC 1  
  Rückmeldung: Nein. PC 1 ist der Absender.
- falsch: Der Switch  
  Rückmeldung: Nein. Der Switch gibt nur weiter.

**buero-F10** Welche IP-Adresse kann es nicht geben?

- **RICHTIG:** 192.168.0.256  
  Rückmeldung: Richtig. 256 ist zu groß.
- falsch: 192.168.0.1  
  Rückmeldung: Die ist in Ordnung. Auch kleine Zahlen sind erlaubt.
- falsch: 192.168.0.99  
  Rückmeldung: Die ist in Ordnung. 99 liegt zwischen 0 und 255.

**buero-F10-L** (Leichte Sprache) Welche IP-Adresse kann es nicht geben?

- **RICHTIG:** 192.168.0.256  
  Rückmeldung: Richtig. 256 ist zu groß.
- falsch: 192.168.0.1  
  Rückmeldung: Nein. Diese Adresse ist in Ordnung.
- falsch: 192.168.0.99  
  Rückmeldung: Nein. Diese Adresse ist in Ordnung.

### Hefteintrag

**buero-H**

- Jedes Gerät im Netzwerk hat eine eigene **IP-Adresse**. Beispiel: 192.168.0.14
- Sie hat **vier Zahlen von 0 bis 255**.
- Auf jedem Datenpaket stehen **Empfänger und Absender**.

**buero-H-L** (Leichte Sprache)

- Jedes Gerät hat eine **IP-Adresse**. Zum Beispiel: 192.168.0.14
- Eine IP-Adresse hat **4 Zahlen**. Die größte Zahl ist 255.
- Auf Pako stehen **Empfänger** und **Absender**.

### Arbeitsblatt

**buero-B** Kann es diese IP-Adresse geben? Schreib ja oder nein.

- 192.168.0.25  
  **RICHTIG:** ja
- 192.168.0.280  
  **RICHTIG:** nein, 280 ist zu groß
- 192.168.7  
  **RICHTIG:** nein, eine Zahl fehlt
- 192.168.0.200  
  **RICHTIG:** ja
- PC 1 (192.168.0.11) schickt Pako zum Drucker (192.168.0.14). Beschrifte das Paket.  
  **RICHTIG:** An: 192.168.0.14, Von: 192.168.0.11
- Schreibaufgabe: Beschreibe, wie Pako vom PC zum Drucker findet.  
  Satzanfänge: Auf Pako steht … / Der Switch gibt ihn …  
  **Musterlösung:** Auf Pako steht als Empfänger die IP-Adresse vom Drucker. Der Switch gibt ihn an dieses Gerät weiter.

**buero-B-L** (Leichte Sprache) Ist die IP-Adresse richtig? Schreibe: ja oder nein.

- 192.168.0.25  
  **RICHTIG:** ja
- 192.168.0.280  
  **RICHTIG:** nein, 280 ist zu groß
- 192.168.7  
  **RICHTIG:** nein, 1 Zahl fehlt
- 192.168.0.200  
  **RICHTIG:** ja
- PC 1 hat die Nummer 192.168.0.11. Der Drucker hat die Nummer 192.168.0.14. PC 1 schickt Pako zum Drucker. Was steht auf Pako?  
  **RICHTIG:** Empfänger: 192.168.0.14, Absender: 192.168.0.11
- Schreibaufgabe: Wie findet Pako den Drucker? Schreibe 2 Sätze.  
  Satzanfänge: Der Drucker hat … / Auf Pako steht …  
  **Musterlösung:** Der Drucker hat eine IP-Adresse. Auf Pako steht der Empfänger.

**Überleitung:** Im Haus findet Pako jetzt jedes Gerät. Aber kommt er auch nach draußen?  
**Leichte Sprache:** Pako findet jetzt jedes Gerät im Haus. Aber kommt Pako auch nach draußen? Das lernst du im Eingang.

## 7. Eingang: Router und Netzwerkplan

Leitfrage: Wie kommt Pako ins Internet?  
Leichte Sprache: Wie kommt Pako ins Internet?  
Lehrplan: Lokale Netzwerke angeleitet grafisch darstellen; ihre Verbindung zum Internet

### Dialog

**eingang-01** Mila: Weißt du noch? Woran erkennt Pako das richtige Gerät?

- **RICHTIG:** An der IP-Adresse  
  Rückmeldung: Genau. Die gibt es im Haus nur einmal.
- falsch: An der Farbe vom Kabel  
  Rückmeldung: Die Farbe ist egal. Er erkennt es an der IP-Adresse.
- falsch: Am Ort im Haus  
  Rückmeldung: Den kennt Pako nicht. Er erkennt es an der IP-Adresse.

**eingang-01-L** (Leichte Sprache): Weißt du es noch? Wie erkennt Pako das richtige Gerät?

- **RICHTIG:** An der IP-Adresse  
  Rückmeldung: Richtig. Jedes Gerät hat eine eigene IP-Adresse.
- falsch: An der Farbe vom Kabel  
  Rückmeldung: Nein. Pako achtet auf die IP-Adresse.
- falsch: Am Ort im Haus  
  Rückmeldung: Nein. Pako achtet auf die IP-Adresse.

**eingang-02** Deniz: Drucken geht jetzt. Aber Videos laden immer noch nicht.

**eingang-02-L** (Leichte Sprache): Das Drucken geht jetzt. Aber ich kann keine Videos sehen.

**eingang-03** Juna: Klar. Unser LAN ist wie eine Insel. Es gibt noch keinen Weg nach draußen.

**eingang-03-L** (Leichte Sprache): Ja. Unser Netzwerk ist nur im Haus. Es gibt noch keinen Weg nach draußen.

**eingang-04** Deniz: Und draußen ist das Internet, diese Wolke.

**eingang-04-L** (Leichte Sprache): Draußen ist das Internet. Viele Leute malen es als Wolke.

**eingang-05** Juna: Die Wolke ist nur ein Zeichen. In echt ist das Internet ein Netz aus Netzen. Sehr viele Netzwerke sind miteinander verbunden.

**eingang-05-L** (Leichte Sprache): Das Internet ist keine Wolke. Das Internet besteht aus vielen Netzwerken. Diese Netzwerke sind verbunden.

**eingang-06** Mila: Was brauchen wir, damit Pako rauskommt?

- falsch: Noch einen Switch  
  Rückmeldung: Ein Switch verbindet nur Geräte im Haus. Wir brauchen etwas, das zwei Netze verbindet.
- falsch: Stärkeres WLAN  
  Rückmeldung: Dann reicht der Funk weiter. Aber es bleibt eine Insel. Wir brauchen etwas, das zwei Netze verbindet.
- **RICHTIG:** Ein Gerät, das zwei Netze verbindet  
  Rückmeldung: Genau. Auf der einen Seite unser Haus, auf der anderen das Internet.

**eingang-06-L** (Leichte Sprache): Pako will nach draußen. Was brauchen wir?

- falsch: Noch einen Switch  
  Rückmeldung: Nein. Der Switch verbindet nur Geräte im Haus. Wir brauchen eine Verbindung zum Internet.
- falsch: Mehr WLAN  
  Rückmeldung: Nein. Das WLAN ist nur im Haus. Wir brauchen eine Verbindung zum Internet.
- **RICHTIG:** Ein Gerät für 2 Netzwerke  
  Rückmeldung: Richtig. Es verbindet unser Haus mit dem Internet.

**eingang-07** Juna: Das ist der Router. Er ist die Haustür von unserem Netz. Alles, was nach draußen soll, geht durch ihn.

**eingang-07-L** (Leichte Sprache): Das Gerät heißt Router. Der Router verbindet unser Haus mit dem Internet. Pako muss durch den Router gehen.

**eingang-08** Pako: Draußen komme ich zuerst zum Provider. Das ist die Firma, bei der man das Internet bezahlt. Für mich ist er wie die Post.

**eingang-08-L** (Leichte Sprache): Draußen komme ich zuerst zum Provider. Das ist eine Firma. Sie gibt uns das Internet. Dafür bezahlen wir Geld.

**eingang-09** Pako: Danach geben mich viele Router weiter, einer nach dem anderen. So komme ich ans Ziel.

**eingang-09-L** (Leichte Sprache): Dann gehe ich durch viele andere Router. Am Ende bin ich am Ziel.

**eingang-10** Deniz: Daheim haben wir aber nur einen einzigen Kasten.

**eingang-10-L** (Leichte Sprache): Zu Hause haben wir nur 1 Kasten. Wo sind die anderen Geräte?

**eingang-11** Juna: Da steckt alles drin: Router, Switch und Access Point. In deinem Handy stecken ja auch Kamera und Taschenlampe.

**eingang-11-L** (Leichte Sprache): In dem Kasten sind alle 3 Geräte. Dort sind Router, Switch und Access Point.

**eingang-12** Mila: Also: Switch ist drinnen mit Kabel. Access Point ist drinnen per Funk. Router ist der Weg nach draußen.

**eingang-12-L** (Leichte Sprache): Ich sage es noch einmal. Switch: im Haus mit Kabel. Access Point: im Haus ohne Kabel. Router: der Weg ins Internet.

### Ausprobieren

Netzwerkplan zeichnen. Router und Internet liegen schon da, die anderen Geräte holt man dazu und verbindet sie.

- **eingang-A1** Welche Verbindungen braucht der fertige Plan?  
  **RICHTIG:** Internet–Router, Router–Switch, Switch–PC 1, Switch–PC 2, Switch–Drucker, Switch–Access Point (alle per Kabel), Access Point–Handy (per Funk)
- **eingang-A2** Was lehnt das Spiel ab?  
  **RICHTIG:** Internet mit einem anderen Gerät als dem Router; Handy mit einem anderen Gerät als dem Access Point; PC oder Drucker direkt miteinander
- **eingang-A3** Was erlaubt es, zählt aber nicht als Ziel?  
  **RICHTIG:** PC oder Drucker direkt am Router oder am Access Point; Access Point direkt am Router. Es kommt ein Hinweis auf den Switch.

### Check: zehn Fragen

**eingang-F1** Was macht der Router?

- **RICHTIG:** Er verbindet unser Haus mit dem Internet.  
  Rückmeldung: Richtig. Er ist die Haustür von unserem Netz.
- falsch: Er druckt Dokumente.  
  Rückmeldung: Das macht der Drucker.
- falsch: Er macht aus Kabel Funk.  
  Rückmeldung: Das macht der Access Point.

**eingang-F1-L** (Leichte Sprache) Was macht der Router?

- **RICHTIG:** Er verbindet das Haus mit dem Internet.  
  Rückmeldung: Richtig.
- falsch: Er druckt.  
  Rückmeldung: Nein. Der Drucker druckt.
- falsch: Er macht aus Kabel WLAN.  
  Rückmeldung: Nein. Das macht der Access Point.

**eingang-F2** Was ist das Internet?

- **RICHTIG:** Viele Netzwerke, die miteinander verbunden sind  
  Rückmeldung: Richtig. Ein Netz aus Netzen.
- falsch: Eine große Wolke  
  Rückmeldung: Die Wolke ist nur ein Zeichen. In echt sind es Kabel, Funk und Computer.
- falsch: Ein einziger riesiger Computer  
  Rückmeldung: Es sind sehr viele Computer in sehr vielen Netzen.

**eingang-F2-L** (Leichte Sprache) Was ist das Internet?

- **RICHTIG:** Viele Netzwerke. Sie sind verbunden.  
  Rückmeldung: Richtig.
- falsch: Eine Wolke  
  Rückmeldung: Nein. Die Wolke ist nur ein Zeichen.
- falsch: 1 großer Computer  
  Rückmeldung: Nein. Es sind sehr viele Computer.

**eingang-F3** Das Internet ist ausgefallen. Du willst im Haus etwas drucken. Geht das?

- **RICHTIG:** Ja, denn die Daten bleiben im Haus.  
  Rückmeldung: Richtig. Vom PC über den Switch zum Drucker. Dafür braucht Pako kein Internet.
- falsch: Nein, ohne Internet geht nichts.  
  Rückmeldung: Doch. Unser Netz im Haus funktioniert auch ohne Internet.
- falsch: Nur mit dem Handy  
  Rückmeldung: Es geht mit jedem Gerät, das im Haus verbunden ist.

**eingang-F3-L** (Leichte Sprache) Das Internet ist kaputt. Kannst du im Haus drucken?

- **RICHTIG:** Ja. Drucken geht ohne Internet.  
  Rückmeldung: Richtig. Pako bleibt dann im Haus.
- falsch: Nein. Drucken geht nicht.  
  Rückmeldung: Doch. Drucken im Haus geht ohne Internet.
- falsch: Ja, aber nur mit dem Handy.  
  Rückmeldung: Nein. Es geht auch mit dem PC.

**eingang-F4** Was steckt meistens in dem Kasten daheim?

- **RICHTIG:** Router, Switch und Access Point  
  Rückmeldung: Richtig. Drei Geräte in einem Gehäuse.
- falsch: Nur ein Router  
  Rückmeldung: Er macht auch WLAN und hat Buchsen für Kabel. Da steckt also mehr drin.
- falsch: Das ganze Internet  
  Rückmeldung: Der Kasten ist nur deine Tür dorthin.

**eingang-F4-L** (Leichte Sprache) Was ist in dem Kasten zu Hause?

- **RICHTIG:** Router, Switch und Access Point  
  Rückmeldung: Richtig. Es sind 3 Geräte in 1 Kasten.
- falsch: Nur ein Router  
  Rückmeldung: Nein. Dort sind auch Switch und Access Point.
- falsch: Das ganze Internet  
  Rückmeldung: Nein. Der Kasten verbindet dich nur mit dem Internet.

**eingang-F5** Welches Gerät ist wie die Haustür von unserem Netz?

- **RICHTIG:** Der Router  
  Rückmeldung: Richtig. Alles, was nach draußen soll, geht durch ihn.
- falsch: Der Switch  
  Rückmeldung: Der verbindet nur drinnen.
- falsch: Der Access Point  
  Rückmeldung: Der macht drinnen das WLAN.

**eingang-F5-L** (Leichte Sprache) Welches Gerät ist der Weg ins Internet?

- **RICHTIG:** Der Router  
  Rückmeldung: Richtig.
- falsch: Der Switch  
  Rückmeldung: Nein. Der Switch verbindet nur im Haus.
- falsch: Der Access Point  
  Rückmeldung: Nein. Der Access Point macht WLAN im Haus.

**eingang-F6** Du schaust ein Video aus dem Internet. Durch welches Gerät kommt es ins Haus?

- **RICHTIG:** Durch den Router  
  Rückmeldung: Richtig. Er ist die Verbindung nach draußen.
- falsch: Durch den Drucker  
  Rückmeldung: Der druckt nur.
- falsch: Durch die Konsole  
  Rückmeldung: Die ist selbst nur ein Gerät im Netz.

**eingang-F6-L** (Leichte Sprache) Du siehst ein Video aus dem Internet. Durch welches Gerät kommt das Video ins Haus?

- **RICHTIG:** Durch den Router  
  Rückmeldung: Richtig.
- falsch: Durch den Drucker  
  Rückmeldung: Nein. Der Drucker druckt nur.
- falsch: Durch die Konsole  
  Rückmeldung: Nein. Das Video kommt durch den Router.

**eingang-F7** Wer ist der Provider?

- **RICHTIG:** Die Firma, bei der man das Internet bezahlt  
  Rückmeldung: Richtig. Zu ihr kommt Pako draußen zuerst.
- falsch: Das Gerät, das WLAN macht  
  Rückmeldung: Das ist der Access Point.
- falsch: Die Person, die den PC repariert  
  Rückmeldung: Nein. Der Provider ist die Firma für den Internetanschluss.

**eingang-F7-L** (Leichte Sprache) Was ist der Provider?

- **RICHTIG:** Eine Firma. Sie gibt dir das Internet.  
  Rückmeldung: Richtig.
- falsch: Ein Gerät. Es macht WLAN.  
  Rückmeldung: Nein. Das ist der Access Point.
- falsch: Eine Person. Sie repariert PCs.  
  Rückmeldung: Nein. Der Provider ist eine Firma.

**eingang-F8** Wie kommt Pako zu einem Ziel, das weit weg ist?

- **RICHTIG:** Viele Router geben ihn weiter.  
  Rückmeldung: Richtig. Einer nach dem anderen.
- falsch: Ein einziges Kabel führt direkt hin.  
  Rückmeldung: So viele Kabel gibt es nicht. Viele Router geben ihn weiter.
- falsch: Unser Switch schickt ihn direkt hin.  
  Rückmeldung: Der Switch arbeitet nur im Haus.

**eingang-F8-L** (Leichte Sprache) Das Ziel ist weit weg. Wie kommt Pako dorthin?

- **RICHTIG:** Viele Router geben Pako weiter.  
  Rückmeldung: Richtig.
- falsch: Es gibt 1 langes Kabel.  
  Rückmeldung: Nein. Viele Router geben Pako weiter.
- falsch: Unser Switch schickt Pako dorthin.  
  Rückmeldung: Nein. Der Switch ist nur für das Haus.

**eingang-F9** Du bist mit dem Handy im WLAN. Zu welchem Gerät kommt Pako zuerst?

- **RICHTIG:** Zum Access Point  
  Rückmeldung: Richtig. Dann geht es weiter zum Switch und zum Router.
- falsch: Zum Provider  
  Rückmeldung: Der kommt erst draußen, nach dem Router.
- falsch: Zum Router  
  Rückmeldung: Der kommt später. Zuerst geht es per Funk zum Access Point.

**eingang-F9-L** (Leichte Sprache) Dein Handy hat WLAN. Pako startet beim Handy. Wohin geht Pako zuerst?

- **RICHTIG:** Zum Access Point  
  Rückmeldung: Richtig. Der Access Point macht das WLAN.
- falsch: Zum Provider  
  Rückmeldung: Nein. Der Provider kommt später.
- falsch: Zum Router  
  Rückmeldung: Nein. Der Router kommt später.

**eingang-F10** Im Haus läuft alles, nur das Internet fehlt. Was prüfst du?

- **RICHTIG:** Die Verbindung vom Router nach draußen  
  Rückmeldung: Richtig. Drinnen ist ja alles in Ordnung.
- falsch: Das Kabel vom PC zum Switch  
  Rückmeldung: Drinnen läuft doch alles. Schau beim Weg nach draußen.
- falsch: Das Papier im Drucker  
  Rückmeldung: Das hat mit dem Internet nichts zu tun.

**eingang-F10-L** (Leichte Sprache) Im Haus geht alles. Aber das Internet geht nicht. Was prüfst du?

- **RICHTIG:** Den Router und den Weg nach draußen  
  Rückmeldung: Richtig.
- falsch: Das Kabel vom PC  
  Rückmeldung: Nein. Im Haus geht alles. Prüfe den Router.
- falsch: Das Papier im Drucker  
  Rückmeldung: Nein. Das ist nicht wichtig für das Internet.

### Hefteintrag

**eingang-H**

- Der **Router** verbindet das Netz im Haus mit dem Internet.
- Das **Internet** ist ein Netz aus vielen Netzwerken.
- Daheim stecken Router, Switch und Access Point oft **in einem Gerät**.

**eingang-H-L** (Leichte Sprache)

- Der **Router** verbindet das Haus mit dem Internet.
- Das **Internet** besteht aus vielen Netzwerken. Diese Netzwerke sind verbunden.
- Zu Hause sind oft **3 Geräte in 1 Kasten**.

### Arbeitsblatt

**eingang-B** Verbinde die Geräte zu einem Netzwerkplan. Kabel ist eine gerade Linie, WLAN eine gepunktete.

- Lösung als Zeichnung: wie im Netzwerkplan bei „Ausprobieren“
- Schreibaufgabe: Zeichne den Netzwerkplan ins Heft. Beschreibe dann Pakos Weg vom Handy ins Internet.  
  Satzanfänge: Zuerst geht Pako vom Handy zum … / Dann kommt er zum … / Durch den Router …  
  **Musterlösung:** Zuerst geht Pako vom Handy zum Access Point. Dann kommt er zum Switch und zum Router. Durch den Router kommt er ins Internet.

**eingang-B-L** (Leichte Sprache) Verbinde die Geräte. Male für Kabel eine Linie. Male für WLAN Punkte.

- Lösung als Zeichnung: wie im Netzwerkplan bei „Ausprobieren“
- Schreibaufgabe: Male den Plan vom Netzwerk in dein Heft. Schreibe die Namen von den Geräten dazu.  
  Satzanfänge: Das Handy ist verbunden mit … / Der Router ist verbunden mit …  
  **Musterlösung:** Das Handy ist verbunden mit dem Access Point. Der Router ist verbunden mit dem Internet.

**Überleitung:** Der Weg nach draußen ist frei. Jetzt soll Pako eine Webseite holen. Aber wie findet er sie?  
**Leichte Sprache:** Pako kommt jetzt ins Internet. Jetzt soll Pako eine Webseite holen. Das lernst du im Café.

## 8. Café: Von der URL zur Webseite

Leitfrage: Wie kommt eine Webseite auf deinen Bildschirm?  
Leichte Sprache: Wie kommt eine Webseite zu dir?  
Lehrplan: Angeleitet beschreiben, was von der Eingabe der URL bis zur Webseite passiert: Browser, DNS, Request und Response

### Dialog

**cafe-01** Juna: Weißt du noch? Durch welches Gerät kommt Pako ins Internet?

- falsch: Durch den Switch  
  Rückmeldung: Der verbindet nur im Haus. Nach draußen geht es durch den Router.
- **RICHTIG:** Durch den Router  
  Rückmeldung: Genau. Er ist die Haustür von unserem Netz.
- falsch: Durch den Access Point  
  Rückmeldung: Der macht das WLAN im Haus. Nach draußen geht es durch den Router.

**cafe-01-L** (Leichte Sprache): Weißt du es noch? Durch welches Gerät kommt Pako ins Internet?

- falsch: Durch den Switch  
  Rückmeldung: Nein. Der Switch verbindet nur im Haus. Pako geht durch den Router.
- **RICHTIG:** Durch den Router  
  Rückmeldung: Richtig.
- falsch: Durch den Access Point  
  Rückmeldung: Nein. Der Access Point macht WLAN im Haus. Pako geht durch den Router.

**cafe-02** Deniz: Der Router läuft! Ich öffne jetzt die Webseite vom Dock. Da steht das Programm für Freitag.

**cafe-02-L** (Leichte Sprache): Der Router geht wieder! Ich will die Webseite vom Dock sehen. Dort steht das Programm für Freitag.

**cafe-03** Juna: Dafür brauchst du einen Browser. So heißt das Programm für Webseiten, zum Beispiel Chrome, Firefox oder Safari.

**cafe-03-L** (Leichte Sprache): Dafür brauchst du einen Browser. Das ist ein Programm. Es zeigt Webseiten. Zum Beispiel: Chrome, Firefox oder Safari.

**cafe-04** Juna: Dort tippst du die Adresse der Webseite ein. Sie heißt URL. Dann drückst du Enter.

**cafe-04-L** (Leichte Sprache): Tippe dort die Adresse von der Webseite. Diese Adresse heißt URL. Dann drückst du Enter.

**cafe-05** Pako: Stopp! Mit dem Namen www.dock.example finde ich nicht hin. Ich brauche eine IP-Adresse.

**cafe-05-L** (Leichte Sprache): Stopp! Dort steht ein Name. Ich brauche aber eine Nummer. Ich brauche die IP-Adresse.

**cafe-06** Mila: Das ist wie am Handy. Du willst jemanden anrufen, kennst aber die Nummer nicht. Was machst du?

- **RICHTIG:** Ich suche den Namen in den Kontakten.  
  Rückmeldung: Genau. Zum Namen gibt es dort die Nummer. So etwas gibt es auch im Internet.
- falsch: Ich probiere Nummern durch.  
  Rückmeldung: Das dauert viel zu lange. Einfacher ist es in den Kontakten: Zum Namen gibt es dort die Nummer.
- **RICHTIG:** Ich frage jemanden, der sie kennt.  
  Rückmeldung: Gute Idee. Genau so macht es der Browser auch.

**cafe-06-L** (Leichte Sprache): Du willst einen Freund anrufen. Du weißt seine Nummer nicht. Was machst du?

- **RICHTIG:** Ich suche seinen Namen im Handy.  
  Rückmeldung: Richtig. Im Handy steht die Nummer beim Namen. Im Internet geht es so ähnlich.
- falsch: Ich probiere viele Nummern.  
  Rückmeldung: Das dauert sehr lange. Suche lieber den Namen im Handy. Dort steht die Nummer.
- **RICHTIG:** Ich frage eine andere Person.  
  Rückmeldung: Gute Idee. Der Browser fragt auch.

**cafe-07** Juna: Der Browser fragt den DNS-Server. Er ist wie die Kontakte im Handy. Der Name geht rein, die IP-Adresse kommt raus. Das nennt man Namensauflösung.

**cafe-07-L** (Leichte Sprache): Der Browser fragt den DNS-Server. Das ist ein Computer im Internet. Er kennt zum Namen die IP-Adresse. Das heißt Namens-Auflösung.

**cafe-08** Pako: 203.0.113.80! Jetzt weiß ich, wohin.

**cafe-08-L** (Leichte Sprache): Die IP-Adresse ist 203.0.113.80. Jetzt kenne ich mein Ziel!

**cafe-09** Juna: Dort steht der Webserver. Das ist ein Computer, auf dem die Webseite liegt.

**cafe-09-L** (Leichte Sprache): Dort ist der Webserver. Das ist auch ein Computer. Auf ihm ist die Webseite gespeichert.

**cafe-10** Pako: Ich bringe ihm eine Anfrage: Schick mir bitte die Seite! Auf Englisch heißt das Request.

**cafe-10-L** (Leichte Sprache): Ich gehe zum Webserver. Ich bringe eine Anfrage. Sie bedeutet: Bitte schick mir die Webseite. Auf Englisch heißt sie Request.

**cafe-11** Pako: Dann reise ich mit der Antwort zurück. Darin ist die Webseite. Auf Englisch heißt das Response.

**cafe-11-L** (Leichte Sprache): Der Webserver gibt mir die Antwort. Die Antwort ist die Webseite. Ich bringe sie zu dir. Auf Englisch heißt sie Response.

**cafe-12** Juna: Der Browser baut daraus die Seite mit Text und Bildern. Das alles dauert oft nicht einmal eine Sekunde.

**cafe-12-L** (Leichte Sprache): Der Browser zeigt dir die Webseite. Du siehst Texte und Bilder. Das alles geht sehr schnell.

### Ausprobieren

Sechs Schritte in die richtige Reihenfolge bringen.

- **cafe-A1** Richtige Reihenfolge  
  **RICHTIG:** 1. Ich tippe die URL ein und drücke Enter. 2. Der Browser fragt den DNS-Server nach der IP-Adresse. 3. Der DNS-Server schickt die IP-Adresse. 4. Der Browser schickt dem Webserver eine Anfrage. 5. Der Webserver schickt die Antwort: die Webseite. 6. Der Browser zeigt die Webseite an.

### Check: zehn Fragen

**cafe-F1** Was macht der DNS-Server?

- **RICHTIG:** Er kennt zum Namen die IP-Adresse.  
  Rückmeldung: Richtig. Wie die Kontakte im Handy.
- falsch: Er zeigt die Webseite an.  
  Rückmeldung: Das macht der Browser.
- falsch: Er macht das WLAN.  
  Rückmeldung: Das macht der Access Point.

**cafe-F1-L** (Leichte Sprache) Was macht der DNS-Server?

- **RICHTIG:** Er kennt die IP-Adresse von einer Webseite.  
  Rückmeldung: Richtig.
- falsch: Er zeigt die Webseite.  
  Rückmeldung: Nein. Der Browser zeigt die Webseite.
- falsch: Er macht WLAN.  
  Rückmeldung: Nein. Der Access Point macht WLAN.

**cafe-F2** Wo liegt die Webseite?

- **RICHTIG:** Auf dem Webserver  
  Rückmeldung: Richtig. Das ist ein Computer im Internet.
- falsch: Auf dem Switch  
  Rückmeldung: Der Switch gibt Daten nur weiter.
- falsch: Auf dem DNS-Server  
  Rückmeldung: Der kennt nur Namen und IP-Adressen.

**cafe-F2-L** (Leichte Sprache) Wo ist die Webseite gespeichert?

- **RICHTIG:** Auf dem Webserver  
  Rückmeldung: Richtig.
- falsch: Auf dem Switch  
  Rückmeldung: Nein. Der Switch gibt Daten nur weiter.
- falsch: Auf dem DNS-Server  
  Rückmeldung: Nein. Der DNS-Server kennt nur die IP-Adresse.

**cafe-F3** Du drückst Enter. Was passiert als Erstes?

- **RICHTIG:** Der Browser fragt nach der IP-Adresse.  
  Rückmeldung: Richtig. Ohne IP-Adresse findet Pako nicht hin.
- falsch: Der Webserver schickt die Seite.  
  Rückmeldung: Der weiß noch gar nichts von dir. Zuerst braucht der Browser die IP-Adresse.
- falsch: Die Seite ist fertig zu sehen.  
  Rückmeldung: Das ist der letzte Schritt.

**cafe-F3-L** (Leichte Sprache) Du drückst Enter. Was passiert zuerst?

- **RICHTIG:** Der Browser fragt nach der IP-Adresse.  
  Rückmeldung: Richtig. Pako braucht zuerst die IP-Adresse.
- falsch: Der Webserver schickt die Webseite.  
  Rückmeldung: Nein. Das passiert später. Pako braucht zuerst die IP-Adresse.
- falsch: Du siehst die Webseite.  
  Rückmeldung: Nein. Das passiert am Ende.

**cafe-F4** Was ist die Antwort (Response) vom Webserver?

- **RICHTIG:** Die Webseite  
  Rückmeldung: Richtig. Der Browser zeigt sie dann an.
- falsch: Die Bitte um eine Seite  
  Rückmeldung: Das ist die Anfrage, auf Englisch Request.
- falsch: Die IP-Adresse  
  Rückmeldung: Die kommt vom DNS-Server.

**cafe-F4-L** (Leichte Sprache) Was ist die Antwort vom Webserver?

- **RICHTIG:** Die Webseite  
  Rückmeldung: Richtig.
- falsch: Die Bitte um eine Webseite  
  Rückmeldung: Nein. Das ist die Anfrage.
- falsch: Die IP-Adresse  
  Rückmeldung: Nein. Die IP-Adresse kommt vom DNS-Server.

**cafe-F5** Was ist eine URL?

- **RICHTIG:** Die Adresse einer Webseite  
  Rückmeldung: Richtig. Zum Beispiel https://www.dock.example
- falsch: Ein Gerät mit Kabelbuchsen  
  Rückmeldung: Das ist ein Switch.
- falsch: Ein geheimes Passwort  
  Rückmeldung: Nein. Die URL tippst du in den Browser, und jeder darf sie kennen.

**cafe-F5-L** (Leichte Sprache) Was ist eine URL?

- **RICHTIG:** Die Adresse von einer Webseite  
  Rückmeldung: Richtig.
- falsch: Ein Gerät  
  Rückmeldung: Nein. Es ist die Adresse von einer Webseite.
- falsch: Ein Passwort  
  Rückmeldung: Nein. Es ist die Adresse von einer Webseite.

**cafe-F6** Welches Programm zeigt dir Webseiten?

- **RICHTIG:** Der Browser  
  Rückmeldung: Richtig. Zum Beispiel Firefox oder Chrome.
- falsch: Der DNS-Server  
  Rückmeldung: Der kennt nur Namen und IP-Adressen.
- falsch: Der Router  
  Rückmeldung: Das ist ein Gerät. Er gibt Daten weiter.

**cafe-F6-L** (Leichte Sprache) Welches Programm zeigt dir Webseiten?

- **RICHTIG:** Der Browser  
  Rückmeldung: Richtig. Zum Beispiel Firefox oder Chrome.
- falsch: Der DNS-Server  
  Rückmeldung: Nein. Der DNS-Server kennt nur die IP-Adressen.
- falsch: Der Router  
  Rückmeldung: Nein. Der Router ist ein Gerät.

**cafe-F7** Womit kann man den DNS-Server vergleichen?

- **RICHTIG:** Mit den Kontakten im Handy  
  Rückmeldung: Richtig. Zum Namen gibt es die Nummer.
- falsch: Mit der Kamera im Handy  
  Rückmeldung: Nein. Es geht um Namen und Nummern, wie bei den Kontakten.
- falsch: Mit dem Akku im Handy  
  Rückmeldung: Nein. Es geht um Namen und Nummern, wie bei den Kontakten.

**cafe-F7-L** (Leichte Sprache) Im Handy findest du die Nummer beim Namen. Wer macht das im Internet?

- **RICHTIG:** Der DNS-Server  
  Rückmeldung: Richtig. Er kennt die Namen und die IP-Adressen.
- falsch: Der Drucker  
  Rückmeldung: Nein. Der Drucker druckt nur.
- falsch: Der Switch  
  Rückmeldung: Nein. Der Switch verbindet nur mit Kabeln.

**cafe-F8** Was bringt Pako zum Webserver?

- **RICHTIG:** Die Anfrage  
  Rückmeldung: Richtig. Auf Englisch heißt sie Request.
- falsch: Die fertige Webseite  
  Rückmeldung: Die bringt er auf dem Rückweg mit.
- falsch: Das WLAN  
  Rückmeldung: Das macht der Access Point.

**cafe-F8-L** (Leichte Sprache) Pako geht zum Webserver. Was bringt Pako mit?

- **RICHTIG:** Die Anfrage  
  Rückmeldung: Richtig. Auf Englisch heißt sie Request.
- falsch: Die Webseite  
  Rückmeldung: Nein. Die Webseite kommt danach.
- falsch: Das WLAN  
  Rückmeldung: Nein. Der Access Point macht WLAN.

**cafe-F9** Der Browser kennt nur den Namen der Webseite. Was macht er?

- **RICHTIG:** Er fragt den DNS-Server.  
  Rückmeldung: Richtig. Der kennt die IP-Adresse dazu.
- falsch: Er fragt den Drucker.  
  Rückmeldung: Der kennt keine Webseiten.
- falsch: Er rät eine Nummer.  
  Rückmeldung: Das würde nie klappen. Er fragt den DNS-Server.

**cafe-F9-L** (Leichte Sprache) Der Browser kennt den Namen von der Webseite. Er kennt die IP-Adresse nicht. Was macht der Browser?

- **RICHTIG:** Er fragt den DNS-Server.  
  Rückmeldung: Richtig.
- falsch: Er fragt den Drucker.  
  Rückmeldung: Nein. Er fragt den DNS-Server.
- falsch: Er rät eine Nummer.  
  Rückmeldung: Nein. Er fragt den DNS-Server.

**cafe-F10** Was passiert ganz am Ende?

- **RICHTIG:** Der Browser zeigt die Webseite an.  
  Rückmeldung: Richtig. Dann ist alles geschafft.
- falsch: Der Browser fragt den DNS-Server.  
  Rückmeldung: Das passiert ziemlich am Anfang.
- falsch: Du tippst die URL ein.  
  Rückmeldung: Damit fängt alles an.

**cafe-F10-L** (Leichte Sprache) Was passiert am Ende?

- **RICHTIG:** Der Browser zeigt die Webseite.  
  Rückmeldung: Richtig.
- falsch: Der Browser fragt den DNS-Server.  
  Rückmeldung: Nein. Das passiert am Anfang.
- falsch: Du tippst die URL.  
  Rückmeldung: Nein. Das passiert zuerst.

### Hefteintrag

**cafe-H**

- Der **DNS-Server** kennt zum Namen die IP-Adresse. Das nennt man **Namensauflösung**.
- Der Browser schickt eine **Anfrage (Request)** an den Webserver.
- Der **Webserver** schickt die **Antwort (Response)**. Das ist die Webseite.

**cafe-H-L** (Leichte Sprache)

- Der **DNS-Server** kennt die IP-Adresse von einer Webseite. Das heißt **Namens-Auflösung**.
- Der Browser schickt eine **Anfrage** an den Webserver. Anfrage heißt auf Englisch Request.
- Der Webserver schickt die **Antwort**. Das ist die Webseite. Antwort heißt auf Englisch Response.

### Arbeitsblatt

**cafe-B** Was passiert zuerst, was danach? Schreib die Zahlen 1 bis 6 dazu.

- Der Webserver schickt die Antwort: die Webseite.  
  **RICHTIG:** 5
- Ich tippe die URL ein und drücke Enter.  
  **RICHTIG:** 1
- Der DNS-Server schickt die IP-Adresse.  
  **RICHTIG:** 3
- Der Browser zeigt die Webseite an.  
  **RICHTIG:** 6
- Der Browser fragt den DNS-Server nach der IP-Adresse.  
  **RICHTIG:** 2
- Der Browser schickt dem Webserver eine Anfrage.  
  **RICHTIG:** 4
- Schreibaufgabe: Beschreibe den Weg von der URL bis zur fertigen Webseite.  
  Satzanfänge: Zuerst tippe ich … / Dann fragt der Browser … / Danach schickt er … / Am Ende …  
  **Musterlösung:** Zuerst tippe ich die URL ein. Dann fragt der Browser den DNS-Server nach der IP-Adresse. Danach schickt er eine Anfrage an den Webserver. Am Ende kommt die Antwort, und der Browser zeigt die Webseite an.

**cafe-B-L** (Leichte Sprache) Was passiert zuerst? Was passiert dann? Schreibe die Zahlen 1 bis 6.

- Der Webserver schickt die Webseite.  
  **RICHTIG:** 5
- Ich tippe die URL. Ich drücke Enter.  
  **RICHTIG:** 1
- Der DNS-Server schickt die IP-Adresse.  
  **RICHTIG:** 3
- Der Browser zeigt die Webseite.  
  **RICHTIG:** 6
- Der Browser fragt den DNS-Server.  
  **RICHTIG:** 2
- Der Browser schickt eine Anfrage an den Webserver.  
  **RICHTIG:** 4
- Schreibaufgabe: Wie kommt die Webseite zu dir? Schreibe 4 Sätze.  
  Satzanfänge: Zuerst tippe ich … / Dann fragt der Browser … / Dann schickt der Browser eine Anfrage an … / Am Ende sehe ich …  
  **Musterlösung:** Zuerst tippe ich die URL. Dann fragt der Browser den DNS-Server. Dann schickt der Browser eine Anfrage an den Webserver. Am Ende sehe ich die Webseite.

**Überleitung:** Die Webseite ist da. Mila will sich dort mit Passwort anmelden. Kann unterwegs jemand mitlesen?  
**Leichte Sprache:** Pako kann jetzt Webseiten holen. Mila braucht ein Passwort für eine Webseite. Ist das sicher? Das lernst du im Tresor-Raum.

## 9. Tresorraum: HTTP und HTTPS

Leitfrage: Kann unterwegs jemand mitlesen?  
Leichte Sprache: Kann unterwegs jemand mitlesen?  
Lehrplan: Kommunikation über den Browser mit HTTP und HTTPS: Verschlüsselung und Authentifizierung

### Dialog

**tresor-01** Juna: Weißt du noch? Pako war beim Webserver. Was hat er hingebracht und was zurück?

- **RICHTIG:** Hin die Anfrage, zurück die Antwort  
  Rückmeldung: Genau. Und die Antwort war die Webseite.
- falsch: Hin die Webseite, zurück die Anfrage  
  Rückmeldung: Andersherum. Hin geht die Anfrage. Zurück kommt die Webseite als Antwort.
- falsch: Beide Male die IP-Adresse  
  Rückmeldung: Die kam vom DNS-Server. Zum Webserver ging die Anfrage. Zurück kam die Antwort.

**tresor-01-L** (Leichte Sprache): Weißt du es noch? Pako war beim Webserver. Was hat Pako zuerst gebracht? Was hat Pako danach gebracht?

- **RICHTIG:** Zuerst die Anfrage. Dann die Antwort.  
  Rückmeldung: Richtig. Die Antwort war die Webseite.
- falsch: Zuerst die Webseite. Dann die Anfrage.  
  Rückmeldung: Nein. Zuerst kommt die Anfrage. Dann kommt die Antwort.
- falsch: Immer nur die IP-Adresse  
  Rückmeldung: Nein. Zuerst kommt die Anfrage. Dann kommt die Antwort.

**tresor-02** Mila: Ich melde mich für den LAN-Abend an. Dafür brauche ich ein Passwort. Ist das sicher?

**tresor-02-L** (Leichte Sprache): Ich melde mich für den LAN-Abend an. Dafür brauche ich ein Passwort. Ist das sicher?

**tresor-03** Juna: Schau ganz vorne in die Adresse. Steht da http oder https? So heißen die Regeln für Anfrage und Antwort.

**tresor-03-L** (Leichte Sprache): Lies den Anfang von der Adresse. Steht dort http? Oder steht dort https? Das sind Regeln für Anfrage und Antwort.

**tresor-04** Juna: HTTP ist wie eine Postkarte. Wer sie unterwegs in die Hand bekommt, kann alles lesen.

**tresor-04-L** (Leichte Sprache): HTTP ist nicht sicher. Du kennst Post-Karten. Jeder kann eine Post-Karte lesen. So ist es auch bei HTTP.

**tresor-05** Deniz: Auch mein Passwort?

**tresor-05-L** (Leichte Sprache): Kann jemand auch mein Passwort lesen?

**tresor-06** Juna: Ja, auch das Passwort. HTTPS macht es besser, und zwar gleich doppelt.

**tresor-06-L** (Leichte Sprache): Ja. Bei HTTP kann jemand dein Passwort lesen. Nimm lieber HTTPS. HTTPS macht 2 Dinge.

**tresor-07** Juna: Erstens steckt der Inhalt in einem verschlossenen Umschlag. Man sagt: Er ist verschlüsselt.

**tresor-07-L** (Leichte Sprache): Nummer 1: Der Text ist verschlüsselt. Das bedeutet: Der Text ist in Geheim-Schrift. Unterwegs kann ihn niemand lesen.

**tresor-08** Juna: Zweitens zeigt der Webserver seinen Ausweis. Der Browser prüft: Gehört der wirklich zu dieser Adresse? Das heißt Authentifizierung.

**tresor-08-L** (Leichte Sprache): Nummer 2: Der Webserver zeigt einen Ausweis. Der Browser prüft den Ausweis. Das Prüfen heißt Authentifizierung. So erkennt er echte Webserver.

**tresor-09** Mila: Ist dann jede Seite mit https ehrlich?

- falsch: Ja, der Ausweis stimmt ja.  
  Rückmeldung: Vorsicht. Der Ausweis sagt nur: Der Webserver gehört wirklich zu dieser Adresse. Auch Betrüger können eine eigene Adresse mit Ausweis haben.
- **RICHTIG:** Nein, auch Betrüger können https haben.  
  Rückmeldung: Genau. Der Ausweis sagt nur: Der Webserver gehört wirklich zu dieser Adresse. Ob die Leute dahinter ehrlich sind, sagt er nicht.

**tresor-09-L** (Leichte Sprache): Ist jede Webseite mit https ehrlich?

- falsch: Ja. Der Ausweis ist echt.  
  Rückmeldung: Nein. Auch Betrüger haben eigene Webseiten mit https. Der Ausweis sagt nur: Der Webserver gehört zu dieser Adresse.
- **RICHTIG:** Nein. Auch Betrüger haben https.  
  Rückmeldung: Richtig. Der Ausweis sagt nur: Der Webserver gehört zu dieser Adresse.

**tresor-10** Juna: Prüfe deshalb zwei Dinge. Steht da https? Und ist der Name genau richtig geschrieben?

**tresor-10-L** (Leichte Sprache): Prüfe immer 2 Dinge. Steht dort https? Ist der Name richtig geschrieben?

### Ausprobieren

Vier Adresszeilen beurteilen: „Das ist in Ordnung“ oder „Lieber nicht“.

- **tresor-A1** http://www.dock.example, Passwort eingeben  
  **RICHTIG:** Lieber nicht, das s fehlt
- **tresor-A2** https://www.dock.example, Passwort eingeben  
  **RICHTIG:** In Ordnung
- **tresor-A3** https://www.d0ck.example, Passwort eingeben  
  **RICHTIG:** Lieber nicht, Null statt o
- **tresor-A4** http://www.dock.example, nur lesen, wann der LAN-Abend beginnt  
  **RICHTIG:** Beide Antworten gelten. „In Ordnung“, weil nichts Geheimes eingegeben wird. „Lieber nicht“ wird als Vorsicht gelobt.

### Check: zehn Fragen

**tresor-F1** HTTP ist wie …

- **RICHTIG:** … eine Postkarte.  
  Rückmeldung: Richtig. Unterwegs kann man alles lesen.
- falsch: … ein verschlossener Umschlag.  
  Rückmeldung: Das ist HTTPS. Das S steht für sicher.
- falsch: … ein Tresor.  
  Rückmeldung: Nein. Bei HTTP ist nichts geschützt.

**tresor-F1-L** (Leichte Sprache) Was stimmt bei HTTP?

- **RICHTIG:** Unterwegs kann jemand mitlesen.  
  Rückmeldung: Richtig. HTTP ist nicht sicher.
- falsch: Niemand kann mitlesen.  
  Rückmeldung: Nein. Das stimmt nur bei HTTPS.
- falsch: Das Passwort ist sicher.  
  Rückmeldung: Nein. Bei HTTP kann jemand das Passwort lesen.

**tresor-F2** Welche zwei Dinge macht HTTPS?

- **RICHTIG:** Inhalt verschlüsseln und Ausweis prüfen  
  Rückmeldung: Richtig. Umschlag und Ausweis.
- falsch: Schneller laden und Strom sparen  
  Rückmeldung: Es geht um Sicherheit: Umschlag und Ausweis.
- falsch: WLAN machen und Kabel sparen  
  Rückmeldung: Das passt zum Access Point. Bei HTTPS geht es um Sicherheit.

**tresor-F2-L** (Leichte Sprache) Welche 2 Dinge macht HTTPS?

- **RICHTIG:** Text verschlüsseln und Ausweis prüfen  
  Rückmeldung: Richtig.
- falsch: Schneller laden und Strom sparen  
  Rückmeldung: Nein. HTTPS verschlüsselt den Text. Und der Browser prüft den Ausweis.
- falsch: WLAN machen und Kabel sparen  
  Rückmeldung: Nein. Das macht der Access Point.

**tresor-F3** Auf einer Seite mit http:// sollst du dein Passwort eingeben. Was machst du?

- **RICHTIG:** Ich gebe es nicht ein.  
  Rückmeldung: Richtig. Unterwegs könnte jemand mitlesen.
- falsch: Ich gebe es schnell ein.  
  Rückmeldung: Schnell sein hilft nicht. Computer lesen schneller als du tippst.
- falsch: Ich gebe es ein, denn das S ist egal.  
  Rückmeldung: Das S ist wichtig. Ohne S ist nichts verschlüsselt.

**tresor-F3-L** (Leichte Sprache) Auf einer Webseite steht http. Du sollst dein Passwort tippen. Was machst du?

- **RICHTIG:** Ich tippe das Passwort nicht.  
  Rückmeldung: Richtig. HTTP ist nicht sicher.
- falsch: Ich tippe es ganz schnell.  
  Rückmeldung: Nein. Auch dann kann jemand mitlesen.
- falsch: Ich tippe es. Das s ist egal.  
  Rückmeldung: Nein. Das s ist wichtig. Ohne s kann jemand mitlesen.

**tresor-F4** Die echte Seite heißt www.dock.example. Wo gibst du dein Passwort ein?

- **RICHTIG:** https://www.dock.example  
  Rückmeldung: Richtig. https ist da, und der Name stimmt genau.
- falsch: https://www.d0ck.example  
  Rückmeldung: Schau genau hin: Da steht eine Null statt eines o.
- falsch: https://www.dock-login.example  
  Rückmeldung: Vorsicht. Der Name ist anders. Das kann eine fremde Seite sein.

**tresor-F4-L** (Leichte Sprache) Die richtige Webseite heißt www.dock.example. Wo tippst du dein Passwort?

- **RICHTIG:** https://www.dock.example  
  Rückmeldung: Richtig. Dort steht https. Der Name ist auch richtig.
- falsch: https://www.d0ck.example  
  Rückmeldung: Nein. Im Namen ist eine Null. Dort muss ein o stehen.
- falsch: https://www.dock-login.example  
  Rückmeldung: Nein. Der Name ist anders. Das ist vielleicht eine fremde Webseite.

**tresor-F5** Wofür steht das S bei HTTPS?

- **RICHTIG:** Für sicher  
  Rückmeldung: Richtig. Auf Englisch heißt es secure.
- falsch: Für schnell  
  Rückmeldung: Es geht nicht um Geschwindigkeit. S steht für sicher.
- falsch: Für Switch  
  Rückmeldung: Mit dem Switch hat es nichts zu tun. S steht für sicher.

**tresor-F5-L** (Leichte Sprache) Was bedeutet das S bei HTTPS?

- **RICHTIG:** Sicher  
  Rückmeldung: Richtig.
- falsch: Schnell  
  Rückmeldung: Nein. S bedeutet: sicher.
- falsch: Switch  
  Rückmeldung: Nein. S bedeutet: sicher.

**tresor-F6** Was bedeutet „verschlüsselt“?

- **RICHTIG:** Unterwegs kann es niemand lesen.  
  Rückmeldung: Richtig. Nur der Empfänger kann es lesen.
- falsch: Es wurde gelöscht.  
  Rückmeldung: Nein, es ist noch da. Aber nur der Empfänger kann es lesen.
- falsch: Es wurde ausgedruckt.  
  Rückmeldung: Nein. Verschlüsselt heißt: Nur der Empfänger kann es lesen.

**tresor-F6-L** (Leichte Sprache) Ein Text ist verschlüsselt. Was bedeutet das?

- **RICHTIG:** Nur der Empfänger kann den Text lesen.  
  Rückmeldung: Richtig.
- falsch: Der Text ist weg.  
  Rückmeldung: Nein. Der Text ist da. Er ist in Geheim-Schrift.
- falsch: Der Text ist gedruckt.  
  Rückmeldung: Nein. Der Text ist in Geheim-Schrift.

**tresor-F7** Was prüft der Browser beim Ausweis?

- **RICHTIG:** Ob der Webserver zu dieser Adresse gehört  
  Rückmeldung: Richtig. Mehr sagt der Ausweis nicht.
- falsch: Ob die Leute dahinter ehrlich sind  
  Rückmeldung: Das kann der Browser nicht wissen.
- falsch: Ob du alt genug bist  
  Rückmeldung: Es geht um den Ausweis vom Webserver, nicht um deinen.

**tresor-F7-L** (Leichte Sprache) Der Browser prüft den Ausweis vom Webserver. Was weiß der Browser dann?

- **RICHTIG:** Der Webserver gehört zu dieser Adresse.  
  Rückmeldung: Richtig. Mehr weiß der Browser nicht.
- falsch: Die Menschen dort sind ehrlich.  
  Rückmeldung: Nein. Das weiß der Browser nicht.
- falsch: Du bist 18 Jahre alt.  
  Rückmeldung: Nein. Es ist der Ausweis vom Webserver.

**tresor-F8** Ein Shop hat https, aber einen seltsamen Namen und viel zu billige Handys. Was machst du?

- **RICHTIG:** Ich kaufe dort nicht.  
  Rückmeldung: Richtig. Auch Betrüger können https haben.
- falsch: Ich kaufe, denn da steht ja https.  
  Rückmeldung: Vorsicht. https sagt nichts darüber, ob der Shop ehrlich ist.
- falsch: Ich melde mich mal mit meinem Passwort an.  
  Rückmeldung: Lieber nicht. Dann haben Betrüger vielleicht dein Passwort.

**tresor-F8-L** (Leichte Sprache) Ein Shop hat https. Aber der Name ist komisch. Die Handys sind viel zu billig. Was machst du?

- **RICHTIG:** Ich kaufe dort nichts.  
  Rückmeldung: Richtig. Auch Betrüger haben https.
- falsch: Ich kaufe dort. Dort steht https.  
  Rückmeldung: Nein. Auch Betrüger haben https.
- falsch: Ich tippe dort mein Passwort.  
  Rückmeldung: Nein. Betrüger bekommen dann dein Passwort.

**tresor-F9** Du bist auf einer Seite mit http. Was gilt dort?

- **RICHTIG:** Lesen geht, aber ich gebe nichts Geheimes ein.  
  Rückmeldung: Richtig. Besser ist trotzdem immer eine Seite mit https.
- falsch: Ich kann ruhig mein Passwort eingeben.  
  Rückmeldung: Lieber nicht. Unterwegs könnte jemand mitlesen.
- falsch: Schon das Lesen ist verboten.  
  Rückmeldung: Nein, verboten ist es nicht. Gib dort nur nichts Geheimes ein.

**tresor-F9-L** (Leichte Sprache) Du bist auf einer Webseite mit http. Was ist richtig?

- **RICHTIG:** Ich lese dort nur. Ich tippe nichts Geheimes.  
  Rückmeldung: Richtig. Aber https ist immer besser.
- falsch: Ich tippe dort mein Passwort.  
  Rückmeldung: Nein. Unterwegs kann jemand mitlesen.
- falsch: Lesen ist verboten.  
  Rückmeldung: Nein. Lesen ist erlaubt. Tippe dort aber kein Passwort.

**tresor-F10** Wo siehst du, ob eine Seite HTTPS benutzt?

- **RICHTIG:** Vorne in der Adresse  
  Rückmeldung: Richtig. Manchmal musst du erst in die Adresse klicken.
- falsch: An der Farbe der Seite  
  Rückmeldung: Die Farbe sagt nichts aus. Schau vorne in die Adresse.
- falsch: An der Größe der Bilder  
  Rückmeldung: Die Bilder sagen nichts aus. Schau vorne in die Adresse.

**tresor-F10-L** (Leichte Sprache) Wo steht http oder https?

- **RICHTIG:** Am Anfang von der Adresse  
  Rückmeldung: Richtig. Manchmal musst du zuerst auf die Adresse klicken.
- falsch: Unten auf der Webseite  
  Rückmeldung: Nein. Es steht am Anfang von der Adresse.
- falsch: In den Bildern  
  Rückmeldung: Nein. Es steht am Anfang von der Adresse.

### Hefteintrag

**tresor-H**

- **HTTP** ist wie eine Postkarte: Unterwegs kann man mitlesen.
- **HTTPS** ist wie ein verschlossener Umschlag: Der Inhalt ist **verschlüsselt**.
- Bei HTTPS prüft der Browser auch den Ausweis des Webservers. Das heißt **Authentifizierung**.

**tresor-H-L** (Leichte Sprache)

- **HTTP** ist nicht sicher. Unterwegs kann jemand mitlesen.
- **HTTPS** ist sicher. Der Text ist **verschlüsselt**.
- Bei HTTPS prüft der Browser den Ausweis vom Webserver. Das heißt **Authentifizierung**.

### Arbeitsblatt

**tresor-B** Würdest du hier dein Passwort eingeben? Die echte Seite heißt www.dock.example.

- http://www.dock.example  
  **RICHTIG:** nein, das s fehlt
- https://www.dock.example  
  **RICHTIG:** ja, https und Name stimmen
- https://www.d0ck.example  
  **RICHTIG:** nein, Null statt eines o
- http://www.dock-gewinn.example  
  **RICHTIG:** nein, kein s und falscher Name
- Schreibaufgabe: Dein kleiner Bruder will sich auf einer Seite anmelden. Worauf soll er achten?  
  Satzanfänge: Schau zuerst, ob … / Ohne https … / Prüfe auch …  
  **Musterlösung:** Schau zuerst, ob vorne https steht. Ohne https kann unterwegs jemand dein Passwort lesen. Prüfe auch, ob die Adresse richtig geschrieben ist.

**tresor-B-L** (Leichte Sprache) Die richtige Webseite heißt www.dock.example. Tippst du hier dein Passwort? Schreibe: ja oder nein.

- http://www.dock.example  
  **RICHTIG:** nein, das s fehlt
- https://www.dock.example  
  **RICHTIG:** ja
- https://www.d0ck.example  
  **RICHTIG:** nein, der Name ist falsch
- http://www.dock-gewinn.example  
  **RICHTIG:** nein, das s fehlt und der Name ist falsch
- Schreibaufgabe: Du willst ein Passwort tippen. Was prüfst du vorher? Schreibe 2 Sätze.  
  Satzanfänge: Ich prüfe, ob … / Ohne https …  
  **Musterlösung:** Ich prüfe, ob dort https steht. Ohne https kann jemand mein Passwort lesen.

**Überleitung:** Unterwegs liest jetzt niemand mehr mit. Aber weiß trotzdem jemand, dass du da warst?  
**Leichte Sprache:** Unterwegs kann niemand mehr mitlesen. Aber weiß trotzdem jemand etwas über dich? Das lernst du im Studio.

## 10. Studio: Spuren im Netz

Leitfrage: Bist du im Internet unsichtbar?  
Leichte Sprache: Weiß im Internet jemand, wer du bist?  
Lehrplan: Verbindung zum Internet in einer Simulation nachbilden und erkennen, dass Anonymität nur scheinbar besteht

### Dialog

**studio-01** Juna: Weißt du noch? Pako reist jetzt im verschlossenen Umschlag. Was steht trotzdem außen drauf?

- falsch: Mein Passwort  
  Rückmeldung: Das steckt innen und ist geschützt. Außen stehen Empfänger und Absender.
- falsch: Gar nichts  
  Rückmeldung: Dann käme Pako nie an. Außen stehen Empfänger und Absender.
- **RICHTIG:** Empfänger und Absender  
  Rückmeldung: Genau. Und darum geht es jetzt.

**studio-01-L** (Leichte Sprache): Weißt du es noch? Der Text ist jetzt verschlüsselt. Was können andere noch sehen?

- falsch: Mein Passwort  
  Rückmeldung: Nein. Das Passwort ist verschlüsselt. Andere sehen Empfänger und Absender.
- falsch: Nichts  
  Rückmeldung: Doch. Andere sehen Empfänger und Absender. Pako braucht die Adressen.
- **RICHTIG:** Empfänger und Absender  
  Rückmeldung: Richtig. Pako braucht die Adressen.

**studio-02** Deniz: Na und? Im Internet heiße ich shadow07. Da weiß keiner, wer ich bin.

**studio-02-L** (Leichte Sprache): Das ist mir egal. Im Internet heiße ich shadow07. Niemand weiß, wer ich bin.

**studio-03** Juna: Dein Nickname ist wie eine Maske. Aber auf Pako steht trotzdem der Absender.

**studio-03-L** (Leichte Sprache): shadow07 ist ein falscher Name. Aber auf Pako steht immer der Absender.

**studio-04** Mila: Da steht aber nicht Deniz. Da steht nur eine Nummer.

**studio-04-L** (Leichte Sprache): Dort steht nicht Deniz. Dort steht nur eine Nummer.

**studio-05** Juna: Das ist die IP-Adresse von unserem Router. Nach draußen zeigt das ganze Haus nur diese eine Nummer.

**studio-05-L** (Leichte Sprache): Das ist die IP-Adresse vom Router. Der Router ist für das ganze Haus da. Alle Geräte im Haus zeigen draußen diese Nummer.

**studio-06** Juna: Die Webseite sieht also das Haus. Sie sieht nicht, in welchem Zimmer du sitzt.

**studio-06-L** (Leichte Sprache): Die Webseite kennt nur die Nummer vom Haus. Sie weiß nicht: Welches Gerät ist es?

**studio-07** Mila: Und wer weiß, welches Haus zu der Nummer gehört?

- falsch: Niemand  
  Rückmeldung: Doch. Der Provider hat die Nummer vergeben.
- **RICHTIG:** Der Provider  
  Rückmeldung: Genau. Er hat die Nummer vergeben.
- falsch: Jeder im Internet  
  Rückmeldung: Andere sehen nur die Nummer. Das Haus dazu kennt der Provider.

**studio-07-L** (Leichte Sprache): Wer weiß, welches Haus diese Nummer hat?

- falsch: Niemand  
  Rückmeldung: Doch. Der Provider weiß es. Er hat dem Haus die Nummer gegeben.
- **RICHTIG:** Der Provider  
  Rückmeldung: Richtig. Er hat dem Haus die Nummer gegeben.
- falsch: Alle Menschen im Internet  
  Rückmeldung: Nein. Andere sehen nur die Nummer. Der Provider kennt das Haus.

**studio-08** Juna: Droht jemand zum Beispiel im Chat, ist das eine Straftat. Dann kann die Polizei beim Provider nachfragen.

**studio-08-L** (Leichte Sprache): Manche Menschen drohen anderen im Chat. Das ist verboten. Die Polizei kann dann den Provider fragen.

**studio-09** Juna: Passiert dir das, mach einen Screenshot, also ein Foto vom Bildschirm. Hol dir dann Hilfe bei einer erwachsenen Person.

**studio-09-L** (Leichte Sprache): Passiert dir das? Mach ein Foto vom Chat. Geh dann zu einem Erwachsenen.

**studio-10** Deniz: Dann nehme ich eben den Inkognito-Modus!

**studio-10-L** (Leichte Sprache): Ich nehme den Inkognito-Modus. Dann sieht mich niemand!

**studio-11** Juna: Der räumt nur auf deinem eigenen Gerät auf. Draußen hat man dich trotzdem gesehen.

**studio-11-L** (Leichte Sprache): Nein, das stimmt nicht. Nur dein Gerät merkt sich nichts. Der Provider weiß es trotzdem. Die Webseite weiß es auch.

**studio-12** Juna: Und wenn du dich einloggst, weiß die Webseite sowieso, wer da ist.

**studio-12-L** (Leichte Sprache): Manchmal meldest du dich auf einer Webseite an. Dann weiß die Webseite: Das bist du.

**studio-13** Mila: Man fühlt sich also nur anonym. Ich schreibe nur noch, wozu ich auch mit meinem Namen stehe.

**studio-13-L** (Leichte Sprache): Das Wort anonym bedeutet: Niemand kennt mich. Im Internet stimmt das meistens nicht. Ich bleibe im Internet immer fair.

### Ausprobieren

Simulator mit drei Schaltern: HTTPS, Inkognito-Fenster, mit Konto eingeloggt. Er zeigt, was das eigene Handy, das Netz im Dock, der Provider und die Webseite wissen.

- **studio-A1** HTTPS an  
  **RICHTIG:** Netz im Dock und Provider sehen das Ziel www.dock.example, aber nicht den Inhalt
- **studio-A2** HTTPS aus  
  **RICHTIG:** Netz im Dock und Provider können den Inhalt lesen
- **studio-A3** Inkognito an  
  **RICHTIG:** Nur der Verlauf auf dem eigenen Handy fehlt, sonst ändert sich nichts
- **studio-A4** Eingeloggt  
  **RICHTIG:** Die Webseite kennt das Konto. Sonst sieht sie nur die IP-Adresse vom Haus.
- **studio-A5** Alle Spuren so klein wie möglich: Bist du jetzt unsichtbar?  
  **RICHTIG:** Nein, es bleiben Spuren

### Check: zehn Fragen

**studio-F1** Was macht der Inkognito-Modus?

- **RICHTIG:** Er speichert auf deinem Gerät keinen Verlauf.  
  Rückmeldung: Richtig. Mehr macht er nicht.
- falsch: Er macht dich im Internet unsichtbar.  
  Rückmeldung: Nein. Der Provider und die Webseite sehen weiterhin etwas.
- falsch: Er nimmt dir die IP-Adresse weg.  
  Rückmeldung: Ohne IP-Adresse käme keine Antwort zurück.

**studio-F1-L** (Leichte Sprache) Was macht der Inkognito-Modus?

- **RICHTIG:** Mein Gerät merkt sich keine Webseiten.  
  Rückmeldung: Richtig. Mehr macht der Inkognito-Modus nicht.
- falsch: Niemand sieht mich im Internet.  
  Rückmeldung: Nein. Der Provider sieht trotzdem etwas. Die Webseite auch.
- falsch: Ich habe keine IP-Adresse mehr.  
  Rückmeldung: Nein. Pako braucht die IP-Adresse immer.

**studio-F2** Wer weiß, welches Haus zu einer IP-Adresse gehört?

- **RICHTIG:** Der Provider  
  Rückmeldung: Richtig. Er hat die Nummer vergeben.
- falsch: Der Access Point  
  Rückmeldung: Der macht nur das WLAN im Haus.
- falsch: Niemand  
  Rückmeldung: Doch. Der Provider hat die Nummer vergeben.

**studio-F2-L** (Leichte Sprache) Eine IP-Adresse gehört zu einem Haus. Wer kennt das Haus?

- **RICHTIG:** Der Provider  
  Rückmeldung: Richtig.
- falsch: Der Access Point  
  Rückmeldung: Nein. Der Access Point macht nur WLAN.
- falsch: Niemand  
  Rückmeldung: Doch. Der Provider kennt das Haus.

**studio-F3** Jemand beleidigt andere mit einem Nickname. Er sagt: Mich findet keiner. Stimmt das?

- **RICHTIG:** Nein, er hinterlässt Spuren.  
  Rückmeldung: Richtig. Zum Beispiel die IP-Adresse.
- falsch: Ja, denn keiner kennt seinen Namen.  
  Rückmeldung: Der Nickname ist nur eine Maske. Die Spuren bleiben.
- falsch: Ja, wenn er WLAN benutzt.  
  Rückmeldung: Auch per WLAN geht alles durch den Router und zum Provider.

**studio-F3-L** (Leichte Sprache) Jemand beleidigt andere im Internet. Er benutzt einen falschen Namen. Er sagt: Mich findet niemand. Stimmt das?

- **RICHTIG:** Nein. Es gibt Spuren.  
  Rückmeldung: Richtig. Zum Beispiel die IP-Adresse.
- falsch: Ja. Niemand kennt seinen Namen.  
  Rückmeldung: Nein. Es gibt trotzdem Spuren. Zum Beispiel die IP-Adresse.
- falsch: Ja, wenn er WLAN benutzt.  
  Rückmeldung: Nein. Auch bei WLAN gibt es Spuren.

**studio-F4** Pako reist mit HTTPS. Was kann man unterwegs noch sehen?

- **RICHTIG:** Wohin er geht  
  Rückmeldung: Richtig. Der Empfänger steht außen drauf.
- falsch: Das Passwort  
  Rückmeldung: Das steckt im verschlossenen Umschlag.
- falsch: Die ganze Nachricht  
  Rückmeldung: Die steckt im verschlossenen Umschlag.

**studio-F4-L** (Leichte Sprache) Pako reist mit HTTPS. Was können andere noch sehen?

- **RICHTIG:** Den Empfänger  
  Rückmeldung: Richtig. Pako braucht die Adresse.
- falsch: Das Passwort  
  Rückmeldung: Nein. Das Passwort ist verschlüsselt.
- falsch: Die ganze Nachricht  
  Rückmeldung: Nein. Die Nachricht ist verschlüsselt.

**studio-F5** Du bist auf einer Webseite nicht eingeloggt. Was sieht sie trotzdem?

- **RICHTIG:** Die IP-Adresse vom Haus  
  Rückmeldung: Richtig. Die braucht sie, um zu antworten.
- falsch: Deinen echten Namen  
  Rückmeldung: Den kennt sie nur, wenn du ihn verrätst.
- falsch: Gar nichts  
  Rückmeldung: Doch. Ohne IP-Adresse könnte sie nicht antworten.

**studio-F5-L** (Leichte Sprache) Du bist nicht angemeldet. Was sieht die Webseite trotzdem?

- **RICHTIG:** Die IP-Adresse vom Haus  
  Rückmeldung: Richtig.
- falsch: Meinen echten Namen  
  Rückmeldung: Nein. Die Webseite sieht nur die IP-Adresse.
- falsch: Nichts  
  Rückmeldung: Doch. Die Webseite sieht die IP-Adresse.

**studio-F6** Du loggst dich mit deinem Konto ein. Was weiß die Webseite?

- **RICHTIG:** Welches Konto gerade da ist  
  Rückmeldung: Richtig. Dagegen hilft kein Trick.
- falsch: Nichts, wenn Inkognito an ist  
  Rückmeldung: Doch. Mit dem Einloggen sagst du selbst, wer da ist.
- falsch: Nichts, wenn HTTPS an ist  
  Rückmeldung: Doch. HTTPS schützt nur den Weg, nicht vor der Webseite selbst.

**studio-F6-L** (Leichte Sprache) Du meldest dich auf einer Webseite an. Was weiß die Webseite?

- **RICHTIG:** Sie weiß: Das bin ich.  
  Rückmeldung: Richtig.
- falsch: Nichts. Ich nehme den Inkognito-Modus.  
  Rückmeldung: Doch. Du hast dich angemeldet. Also kennt sie dich.
- falsch: Nichts. Dort steht https.  
  Rückmeldung: Doch. Du hast dich angemeldet. Also kennt sie dich.

**studio-F7** Was bedeutet „anonym“?

- **RICHTIG:** Niemand weiß, wer du bist.  
  Rückmeldung: Richtig. Im Internet fühlt es sich oft nur so an.
- falsch: Du hast schnelles Internet.  
  Rückmeldung: Mit der Geschwindigkeit hat es nichts zu tun.
- falsch: Du hast ein gutes Passwort.  
  Rückmeldung: Ein gutes Passwort ist wichtig, aber anonym bedeutet etwas anderes.

**studio-F7-L** (Leichte Sprache) Was bedeutet anonym?

- **RICHTIG:** Niemand weiß, wer ich bin.  
  Rückmeldung: Richtig.
- falsch: Mein Internet ist schnell.  
  Rückmeldung: Nein. Anonym bedeutet: Niemand weiß, wer du bist.
- falsch: Mein Passwort ist gut.  
  Rückmeldung: Nein. Anonym bedeutet: Niemand weiß, wer du bist.

**studio-F8** Wer hat die IP-Adresse vergeben, die man draußen vom Haus sieht?

- **RICHTIG:** Der Provider  
  Rückmeldung: Richtig. Darum kennt er auch das Haus dazu.
- falsch: Die Webseite  
  Rückmeldung: Die sieht die Nummer nur.
- falsch: Der Browser  
  Rückmeldung: Der benutzt nur IP-Adressen. Vergeben hat sie der Provider.

**studio-F8-L** (Leichte Sprache) Das Haus hat eine IP-Adresse. Von wem kommt diese Nummer?

- **RICHTIG:** Vom Provider  
  Rückmeldung: Richtig.
- falsch: Von der Webseite  
  Rückmeldung: Nein. Die Webseite sieht die Nummer nur.
- falsch: Vom Browser  
  Rückmeldung: Nein. Die Nummer kommt vom Provider.

**studio-F9** Jemand bedroht dich im Chat. Was machst du?

- **RICHTIG:** Screenshot machen und Hilfe holen  
  Rückmeldung: Richtig. Geh zu einer erwachsenen Person, der du vertraust.
- falsch: Zurückdrohen  
  Rückmeldung: Lieber nicht. Damit machst du vielleicht selbst etwas Verbotenes.
- falsch: Sofort alles löschen  
  Rückmeldung: Dann fehlt der Beweis. Mach erst einen Screenshot und hol Hilfe.

**studio-F9-L** (Leichte Sprache) Jemand droht dir im Chat. Was machst du?

- **RICHTIG:** Ich mache ein Foto vom Chat. Ich hole Hilfe.  
  Rückmeldung: Richtig. Geh zu einem Erwachsenen.
- falsch: Ich drohe auch.  
  Rückmeldung: Nein. Drohen ist verboten. Hol Hilfe.
- falsch: Ich lösche alles.  
  Rückmeldung: Nein. Mach zuerst ein Foto vom Chat. Hol dann Hilfe.

**studio-F10** Welche Regel passt am besten?

- **RICHTIG:** Schreib nur, wozu du mit deinem Namen stehst.  
  Rückmeldung: Richtig. Damit liegst du immer gut.
- falsch: Schreib alles, denn keiner kennt dich.  
  Rückmeldung: Es bleiben Spuren. Man ist nur scheinbar anonym.
- falsch: Schreib nur mit Nickname, dann passiert nichts.  
  Rückmeldung: Ein Nickname ist nur eine Maske. Die Spuren bleiben.

**studio-F10-L** (Leichte Sprache) Was ist eine gute Regel für das Internet?

- **RICHTIG:** Ich bleibe immer fair.  
  Rückmeldung: Richtig.
- falsch: Ich schreibe alles. Niemand kennt mich.  
  Rückmeldung: Nein. Es gibt Spuren.
- falsch: Ich nehme einen falschen Namen. Dann ist alles erlaubt.  
  Rückmeldung: Nein. Es gibt trotzdem Spuren.

### Hefteintrag

**studio-H**

- Im Internet ist man nur **scheinbar anonym**.
- Die **IP-Adresse** ist wie ein Absender. Der **Provider** kennt das Haus dazu.
- Der **Inkognito-Modus** räumt nur auf dem eigenen Gerät auf.

**studio-H-L** (Leichte Sprache)

- Im Internet bist du meistens **nicht anonym**.
- Der **Provider** kennt das Haus zu einer IP-Adresse.
- Der **Inkognito-Modus** hilft nur auf deinem Gerät.

### Arbeitsblatt

**studio-B** Richtig oder falsch?

- Der Provider kennt das Haus zu einer IP-Adresse.  
  **RICHTIG:** richtig
- Der Inkognito-Modus macht dich im Internet unsichtbar.  
  **RICHTIG:** falsch
- Wenn ich mich einlogge, weiß die Webseite, wer da ist.  
  **RICHTIG:** richtig
- Mit einem Nickname bin ich ganz anonym.  
  **RICHTIG:** falsch
- HTTPS schützt den Inhalt auf dem Weg.  
  **RICHTIG:** richtig
- Schreibaufgabe: Deniz sagt: Im Internet kennt mich keiner. Was antwortest du ihm?  
  Satzanfänge: Das stimmt nicht ganz, denn … / Der Provider weiß …  
  **Musterlösung:** Das stimmt nicht ganz, denn du hinterlässt Spuren wie die IP-Adresse. Der Provider weiß, zu welchem Haus sie gehört. Du bist also nur scheinbar anonym.

**studio-B-L** (Leichte Sprache) Stimmt das? Schreibe: ja oder nein.

- Der Provider kennt das Haus zu einer IP-Adresse.  
  **RICHTIG:** ja
- Mit dem Inkognito-Modus sieht mich niemand.  
  **RICHTIG:** nein
- Ich melde mich an. Dann kennt mich die Webseite.  
  **RICHTIG:** ja
- Ich habe einen falschen Namen. Dann bin ich anonym.  
  **RICHTIG:** nein
- Mit HTTPS kann unterwegs niemand mitlesen.  
  **RICHTIG:** ja
- Schreibaufgabe: Deniz sagt: Niemand kennt mich im Internet. Stimmt das? Schreibe 2 Sätze.  
  Satzanfänge: Das stimmt nicht. Denn … / Der Provider kennt …  
  **Musterlösung:** Das stimmt nicht. Denn es gibt Spuren. Der Provider kennt das Haus zu der IP-Adresse.

**Überleitung:** Pakos ganzer Weg ist geschafft. Es ist Freitag. Zeit für den LAN-Abend!  
**Leichte Sprache:** Du kennst jetzt den ganzen Weg von Pako. Heute ist Freitag. Der LAN-Abend beginnt!

## 11. Dachboden: LAN-Abend

Leitfrage: Sieben Störungen. Wo kommt Pako nicht weiter?  
Leichte Sprache: Es gibt 7 Probleme. Findest du die Lösung?  
Lehrplan: Alles zusammen anwenden

### Dialog

**dach-01** Juna: Freitag, 19 Uhr. Das Haus ist voll. Jetzt zeigt sich, ob unser Netz hält.

**dach-01-L** (Leichte Sprache): Heute ist Freitag. Es ist 19 Uhr. Viele Leute sind da. Funktioniert unser Netzwerk?

**dach-02** Deniz: Oh nein, da kommen schon die ersten Störungen rein!

**dach-02-L** (Leichte Sprache): Oh nein! Es gibt Probleme.

**dach-03** Pako: Keine Sorge. Ihr kennt meinen ganzen Weg. Überlegt immer: Wo komme ich nicht weiter?

**dach-03-L** (Leichte Sprache): Ihr schafft das. Ihr kennt meinen Weg. Überlegt immer: Wo komme ich nicht weiter?

*Schlussszene nach den Störungen:*

**dach-04** Deniz: Zwölf PCs, alle online, keine Störung mehr. Wir haben es geschafft!

**dach-04-L** (Leichte Sprache): Alle 12 PCs funktionieren! Es gibt keine Probleme mehr. Wir haben es geschafft!

**dach-05** Mila: Und am Anfang wusste ich nicht einmal, was ein Switch ist.

**dach-05-L** (Leichte Sprache): Am Anfang kannte ich keinen Switch. Jetzt weiß ich sehr viel.

**dach-06** Pako: Jetzt komme ich überall hin. Durch das Haus, durch den Router, zum Webserver und wieder zurück.

**dach-06-L** (Leichte Sprache): Ich komme jetzt überall hin. Ich gehe durch das Haus. Ich gehe durch den Router. Ich gehe zum Webserver. Dann komme ich zurück.

**dach-07** Juna: Ihr habt ein echtes Netzwerk aufgebaut. Genau das lerne ich in meiner Ausbildung. Vielleicht ist das ja auch etwas für euch.

**dach-07-L** (Leichte Sprache): Ihr habt ein echtes Netzwerk gebaut. Das lerne ich in meiner Ausbildung. Vielleicht gefällt euch dieser Beruf auch.

### Sieben Störungen

**dach-F1** Zwölf PCs sollen mit Kabel ins Netz. Der Router hat nur vier Buchsen. Was hilft?

- **RICHTIG:** Ein Switch  
  Rückmeldung: Genau. Alle PCs kommen an den Switch. Der Switch kommt an den Router.
- falsch: Ein zweiter Drucker  
  Rückmeldung: Der braucht selbst eine Buchse.
- falsch: Ein DNS-Server  
  Rückmeldung: Der kennt Namen und IP-Adressen. Buchsen hat er für uns keine.

**dach-F1-L** (Leichte Sprache) 12 PCs brauchen ein Kabel. Aber der Router hat nur 4 Anschlüsse. Was hilft?

- **RICHTIG:** Ein Switch  
  Rückmeldung: Richtig. Alle PCs kommen an den Switch. Der Switch kommt an den Router.
- falsch: Ein Drucker  
  Rückmeldung: Nein. Der Drucker braucht auch einen Anschluss.
- falsch: Ein DNS-Server  
  Rückmeldung: Nein. Er hat keine Anschlüsse für uns.

**dach-F2** Alle PCs mit Kabel laufen. Aber kein Handy findet das WLAN. Wo schaust du nach?

- **RICHTIG:** Beim Access Point  
  Rückmeldung: Genau. Er macht das WLAN. Vielleicht fehlt ihm nur der Strom.
- falsch: Beim Webserver  
  Rückmeldung: Der steht im Internet und hat mit unserem WLAN nichts zu tun.
- falsch: Beim Switch  
  Rückmeldung: Der läuft. Sonst gingen die PCs mit Kabel auch nicht.

**dach-F2-L** (Leichte Sprache) Alle PCs mit Kabel funktionieren. Aber kein Handy hat WLAN. Welches Gerät prüfst du?

- **RICHTIG:** Der Access Point  
  Rückmeldung: Richtig. Er macht das WLAN. Vielleicht hat er keinen Strom.
- falsch: Der Webserver  
  Rückmeldung: Nein. Er ist im Internet. Er macht kein WLAN.
- falsch: Der Switch  
  Rückmeldung: Nein. Die PCs funktionieren. Also funktioniert der Switch.

**dach-F3** Der Drucker und eine Konsole haben beide die IP-Adresse 192.168.0.14. Was ist das Problem?

- **RICHTIG:** Die Adresse ist doppelt.  
  Rückmeldung: Genau. Eines der Geräte braucht eine andere Nummer.
- falsch: Die Adresse ist zu lang.  
  Rückmeldung: Vier Zahlen bis 255, das passt.
- falsch: Die Adresse ist zu kurz.  
  Rückmeldung: Es sind vier Zahlen, das passt.

**dach-F3-L** (Leichte Sprache) Der Drucker hat die Nummer 192.168.0.14. Die Konsole hat auch die Nummer 192.168.0.14. Was ist falsch?

- **RICHTIG:** Die Nummer gibt es 2 Mal.  
  Rückmeldung: Richtig. Ein Gerät braucht eine andere Nummer.
- falsch: Die Nummer ist zu lang.  
  Rückmeldung: Nein. 4 Zahlen sind richtig.
- falsch: Die Nummer ist zu kurz.  
  Rückmeldung: Nein. 4 Zahlen sind richtig.

**dach-F4** Drucken im Haus geht. Aber bei niemandem lädt eine Webseite. Wo schaust du zuerst nach?

- **RICHTIG:** Beim Router  
  Rückmeldung: Genau. Drinnen läuft alles. Es fehlt der Weg nach draußen.
- falsch: Beim Switch  
  Rückmeldung: Der läuft. Sonst ginge das Drucken nicht.
- falsch: Beim Drucker  
  Rückmeldung: Der funktioniert ja gerade.

**dach-F4-L** (Leichte Sprache) Das Drucken im Haus geht. Aber niemand sieht Webseiten. Welches Gerät prüfst du zuerst?

- **RICHTIG:** Den Router  
  Rückmeldung: Richtig. Er verbindet das Haus mit dem Internet.
- falsch: Den Switch  
  Rückmeldung: Nein. Das Drucken geht. Also funktioniert der Switch.
- falsch: Den Drucker  
  Rückmeldung: Nein. Der Drucker funktioniert.

**dach-F5** Der Browser meldet: Zu diesem Namen wurde keine IP-Adresse gefunden. Wer ist normalerweise dafür zuständig?

- **RICHTIG:** Der DNS-Server  
  Rückmeldung: Genau. Er kennt zum Namen die IP-Adresse. Vielleicht hat er eine Störung, oder der Name ist falsch getippt.
- falsch: Der Access Point  
  Rückmeldung: Der macht das WLAN. Mit Namen hat er nichts zu tun.
- falsch: Der Drucker  
  Rückmeldung: Der druckt nur.

**dach-F5-L** (Leichte Sprache) Du tippst den Namen von einer Webseite. Der Browser findet keine IP-Adresse dazu. Wer hilft dem Browser sonst?

- **RICHTIG:** Der DNS-Server  
  Rückmeldung: Richtig. Er kennt die IP-Adressen. Prüfe auch den Namen. Vielleicht ist er falsch.
- falsch: Der Access Point  
  Rückmeldung: Nein. Er macht nur WLAN.
- falsch: Der Drucker  
  Rückmeldung: Nein. Er druckt nur.

**dach-F6** Mila soll auf einer Seite mit http:// ihr Passwort eingeben. Was rätst du ihr?

- **RICHTIG:** Lass es lieber.  
  Rückmeldung: Genau. HTTP ist wie eine Postkarte.
- falsch: Nimm den Inkognito-Modus.  
  Rückmeldung: Der räumt nur auf dem eigenen Gerät auf. Unterwegs kann man trotzdem mitlesen.
- falsch: Gib es schnell ein.  
  Rückmeldung: Schnell sein hilft nicht.

**dach-F6-L** (Leichte Sprache) Auf einer Webseite steht http. Mila soll dort ihr Passwort tippen. Was sagst du?

- **RICHTIG:** Mach das nicht.  
  Rückmeldung: Richtig. HTTP ist nicht sicher.
- falsch: Nimm den Inkognito-Modus.  
  Rückmeldung: Nein. Das hilft nur auf deinem Gerät. Unterwegs kann trotzdem jemand mitlesen.
- falsch: Tippe ganz schnell.  
  Rückmeldung: Nein. Auch dann kann jemand mitlesen.

**dach-F7** Ein Gast droht jemandem im Chat. Er lacht: Hier im WLAN bin ich anonym. Stimmt das?

- **RICHTIG:** Nein, er hinterlässt Spuren.  
  Rückmeldung: Genau. Drohen ist strafbar. Mach einen Screenshot und hol eine erwachsene Person dazu.
- falsch: Ja, im fremden WLAN sieht ihn keiner.  
  Rückmeldung: Doch. Das Netz im Haus und der Provider sehen Spuren.
- falsch: Ja, wenn er einen Nickname hat.  
  Rückmeldung: Der Nickname ist nur eine Maske.

**dach-F7-L** (Leichte Sprache) Jemand droht einem anderen im Chat. Er sagt: Ich bin im WLAN. Niemand kennt mich. Stimmt das?

- **RICHTIG:** Nein. Es gibt Spuren.  
  Rückmeldung: Richtig. Drohen ist verboten. Mach ein Foto vom Chat. Hol einen Erwachsenen.
- falsch: Ja. Im WLAN sieht ihn niemand.  
  Rückmeldung: Nein. Auch im WLAN gibt es Spuren.
- falsch: Ja, mit einem falschen Namen.  
  Rückmeldung: Nein. Es gibt trotzdem Spuren.

### Hefteintrag

**dach-H**

- **Drinnen mit Kabel:** Switch
- **Drinnen per Funk:** Access Point
- **Nummer von einem Gerät:** IP-Adresse
- **Nach draußen:** Router
- **Vom Namen zur IP-Adresse:** DNS-Server
- **Sicher unterwegs:** HTTPS
- **Spuren im Netz:** Man ist nur scheinbar anonym.

**dach-H-L** (Leichte Sprache)

- **Im Haus mit Kabel:** Switch
- **Im Haus ohne Kabel:** Access Point
- **Nummer von einem Gerät:** IP-Adresse
- **Ins Internet:** Router
- **IP-Adresse von Webseiten:** DNS-Server
- **Sicher im Internet:** HTTPS
- **Spuren im Internet:** Du bist nicht anonym.

### Arbeitsblatt

**dach-B** Was ist die Ursache der Störung?

- PCs mit Kabel laufen, aber kein Handy hat WLAN.  
  **RICHTIG:** Access Point
- Drucken geht, aber keine Webseite lädt.  
  **RICHTIG:** Router
- Der Router hat nur vier Buchsen für zwölf PCs.  
  **RICHTIG:** Es fehlt ein Switch.
- Der Browser findet zum Namen keine IP-Adresse.  
  **RICHTIG:** DNS-Server
- Zwei Geräte stören sich, beide haben die 14.  
  **RICHTIG:** doppelte IP-Adresse
- Schreibaufgabe: Denk dir selbst eine Störung aus. Jemand aus deiner Klasse soll die Ursache finden.  
  Satzanfänge: Im Dock geht … nicht. / Aber … funktioniert.  
  **Musterlösung:** Zum Beispiel: Im Dock geht das WLAN nicht. Aber der PC mit Kabel funktioniert. Ursache: der Access Point.

**dach-B-L** (Leichte Sprache) Woran liegt das Problem?

- Kein Handy hat WLAN. PCs mit Kabel gehen.  
  **RICHTIG:** Access Point
- Drucken geht. Webseiten gehen nicht.  
  **RICHTIG:** Router
- 12 PCs brauchen ein Kabel. Der Router hat nur 4 Anschlüsse.  
  **RICHTIG:** Es fehlt ein Switch.
- Der Browser findet keine IP-Adresse zu einem Namen.  
  **RICHTIG:** DNS-Server
- 2 Geräte haben Probleme. Beide haben die Nummer 14.  
  **RICHTIG:** Die Nummer ist doppelt.
- Schreibaufgabe: Denk dir ein Problem im Netzwerk aus. Eine andere Person soll die Lösung finden.  
  Satzanfänge: … funktioniert nicht. / … funktioniert.  
  **Musterlösung:** Zum Beispiel: Das WLAN funktioniert nicht. Der PC mit Kabel funktioniert. Lösung: Der Access Point ist kaputt.

## 12. Lexikon

| Wort | Alltagssprache |
|---|---|
| Netzwerk | Geräte, die miteinander verbunden sind und Daten austauschen. |
| LAN | Local Area Network. Ein lokales Netzwerk, also ein Netz an einem Ort. Zum Beispiel in einem Haus. |
| Datenpaket | Ein kleines Stück Daten auf dem Weg durch das Netz. Pako ist eins. |
| Switch | Verbindet Geräte im Haus mit Kabeln. Er gibt Daten an das richtige Gerät weiter. |
| Access Point | Verbindet Geräte im Haus per Funk. Er macht das WLAN. |
| WLAN | Ein Netzwerk per Funk, also ohne Kabel. |
| Router | Verbindet das Netz im Haus mit dem Internet. |
| IP-Adresse | Die Nummer eines Geräts im Netzwerk. Beispiel: 192.168.0.14. Meistens bekommt ein Gerät sie automatisch. |
| Provider | Die Firma, bei der man das Internet bezahlt. |
| Internet | Sehr viele Netzwerke auf der ganzen Welt, die miteinander verbunden sind. |
| Browser | Das Programm, mit dem du Webseiten öffnest. Zum Beispiel Firefox, Chrome oder Safari. |
| URL | Die Adresse einer Webseite, so wie du sie eintippst. Beispiel: https://www.dock.example |
| DNS-Server | Findet zum Namen einer Webseite die IP-Adresse. DNS heißt Domain Name System. |
| Namensauflösung | Aus dem Namen einer Webseite wird ihre IP-Adresse. Das erledigt der DNS-Server. |
| Webserver | Ein Computer, auf dem Webseiten liegen. |
| Anfrage | Der Browser bittet den Webserver um eine Seite. Auf Englisch: Request. |
| Antwort | Der Webserver schickt die Seite zurück. Auf Englisch: Response. |
| HTTP | Die Regeln, nach denen Browser und Webserver miteinander reden. Solche Regeln heißen Protokoll. Bei HTTP ist nichts verschlüsselt. |
| HTTPS | Wie HTTP, aber sicherer. Das S steht für secure, also sicher. Der Inhalt ist verschlüsselt, und der Webserver zeigt seinen Ausweis. |
| verschlüsselt | In eine Geheimschrift verwandelt. Nur der Empfänger kann sie lesen. |
| Ausweis | Der Ausweis eines Webservers heißt Zertifikat. Der Browser prüft ihn. |
| Authentifizierung | Prüfen, ob jemand wirklich der ist, für den er sich ausgibt. Bei HTTPS prüft der Browser den Ausweis des Webservers. |
| Inkognito-Modus | Ein Browserfenster, das nach dem Schließen keinen Verlauf auf deinem Gerät speichert. |
| anonym | Niemand weiß, wer du bist. |

| Wort | Leichte Sprache |
|---|---|
| Netzwerk | Mehrere Geräte sind verbunden. Sie schicken sich Daten. |
| LAN | So spricht man es: Lahn. Ein LAN ist ein Netzwerk in einem Haus. |
| Daten-Paket | Daten sind zum Beispiel Texte und Bilder. Die Daten reisen in kleinen Paketen. Pako ist ein Daten-Paket. |
| Switch | So spricht man es: Switsch. Ein Switch verbindet Geräte mit Kabeln. |
| Access Point | So spricht man es: Äksess Peunt. Ein Access Point macht WLAN. |
| WLAN | So spricht man es: We-Lahn. WLAN ist eine Verbindung ohne Kabel. |
| Router | So spricht man es: Ruter. Ein Router verbindet das Haus mit dem Internet. |
| IP-Adresse | So spricht man es: I-Pe-Adresse. Das ist die Nummer von einem Gerät. Zum Beispiel: 192.168.0.14 |
| Provider | So spricht man es: Prowaider. Das ist eine Firma. Sie gibt dir das Internet. Du bezahlst dafür Geld. |
| Internet | Das Internet verbindet Computer auf der ganzen Welt. |
| Browser | So spricht man es: Brauser. Ein Browser ist ein Programm. Damit siehst du Webseiten. Zum Beispiel: Firefox oder Chrome. |
| URL | So spricht man es: U-Er-El. Das ist die Adresse von einer Webseite. Zum Beispiel: https://www.dock.example |
| DNS-Server | So spricht man es: De-En-Es-Sörwer. Das ist ein Computer im Internet. Er kennt die IP-Adressen von Webseiten. |
| Namens-Auflösung | Der DNS-Server bekommt einen Namen. Er antwortet mit der IP-Adresse. |
| Webserver | So spricht man es: Web-Sörwer. Das ist ein Computer im Internet. Dort sind Webseiten gespeichert. |
| Anfrage | Der Browser fragt nach einer Webseite. Das englische Wort ist: Request. So spricht man es: Ri-kwest. |
| Antwort | Der Webserver schickt die Webseite. Das englische Wort ist: Response. So spricht man es: Ris-pons. |
| HTTP | So spricht man es: Ha-Te-Te-Pe. Das sind Regeln für Computer. So schicken sie sich Webseiten. HTTP ist nicht sicher. |
| HTTPS | So spricht man es: Ha-Te-Te-Pe-Es. Das S bedeutet sicher. Bei HTTPS kann unterwegs niemand mitlesen. Der Browser prüft auch den Ausweis vom Webserver. |
| verschlüsselt | Der Text ist in Geheim-Schrift. Nur der Empfänger kann den Text lesen. |
| Ausweis | Der Webserver hat einen Ausweis. Der Ausweis heißt Zertifikat. Der Browser prüft den Ausweis. |
| Authentifizierung | Das bedeutet: Der Browser prüft den Ausweis vom Webserver. So erkennt er echte Webserver. |
| Inkognito-Modus | Das ist ein besonderes Fenster im Browser. Dein Gerät merkt sich dann nicht deine Webseiten. |
| anonym | Das bedeutet: Niemand weiß, wer du bist. |

## 13. Kurze Texte in den Aufgaben

Hinweise und Rückmeldungen beim Ausprobieren in beiden Fassungen. Manche sind Bausteine, die das Spiel mit einem Gerätenamen oder einer Zahl ergänzt. Texte, die in beiden Fassungen gleich sind, stehen nicht in der Tabelle.

| Nummer | Alltagssprache | Leichte Sprache |
|---|---|---|
| T1 | Wie viele Kabel spart der Switch, wenn 12 PCs kommen? | Es kommen 12 PCs. Wie viele Kabel spart der Switch? |
| T2 | Anzahl der PCs: | So viele PCs: |
| T3 | Jeder mit jedem | Ohne Switch |
| T4 | Gespart bei 12 PCs: | So viele Kabel spart der Switch: |
| T5 | Richtig: 66 minus 12 sind 54 Kabel weniger. | Richtig. 66 minus 12 ist 54. |
| T6 | 66 Kabel braucht man ohne Switch. Zieh die 12 Kabel mit Switch davon ab. | Nein. 66 Kabel brauchst du ohne Switch. Mit Switch brauchst du 12 Kabel. Rechne: 66 minus 12. |
| T7 | 12 Kabel braucht man mit Switch. Schieb den Regler auf 12 und vergleiche. | Nein. 12 Kabel brauchst du mit Switch. Ohne Switch brauchst du 66 Kabel. Rechne: 66 minus 12. |
| T8 | Paketdienst: Auftrag | Aufgabe |
| T9 | Klick auf das Gerät, zu dem das Paket soll. | Wohin soll das Paket? Klick auf das Gerät. |
| T10 | Und dieses Paket? Klick auf das Ziel. | Das ist ein neues Paket. Wohin soll es? Klick auf das Gerät. |
| T11 | Pako ist schon bei der Konsole angekommen. Jetzt will die Konsole antworten. Klick auf das Gerät, das die Antwort bekommt. | Pako ist jetzt bei der Konsole. Die Konsole will antworten. Wer bekommt die Antwort? Klick auf das Gerät. |
| T12 | Störung! Ein Gerät hat eine Adresse, die es schon gibt. Klick auf eines der beiden Geräte. | Es gibt ein Problem. 2 Geräte haben die gleiche Nummer. Klick auf 1 von diesen Geräten. |
| T13 | Auf dem angekommenen Paket steht: | Das steht auf dem Paket: |
| T14 | Auf dem Paket steht: | Das steht auf dem Paket: |
| T15 | Auf dem Antwort-Paket steht: | Das steht auf der Antwort: |
| T16 | Der Switch leitet nur weiter. Das Ziel ist ein anderes Gerät. | Nein. Der Switch gibt nur weiter. Das Ziel ist ein anderes Gerät. |
| T17 | Gefunden! PC 2 und der Drucker haben beide 192.168.0.14. PC 2 bekommt jetzt die 12. | Richtig. PC 2 und der Drucker haben die 14. PC 2 bekommt jetzt die 12. |
| T18 | Richtig. Das Paket kam von 192.168.0.12. Dorthin geht die Antwort. An und Von sind jetzt vertauscht. | Richtig. Das Paket kam von 192.168.0.12. Dorthin geht die Antwort. |
| T19 | Richtig. Die Adresse passt genau. | Richtig. Die Nummer ist gleich. |
| T20 | Nächster Auftrag | Nächste Aufgabe |
| T21 | gibt es nur einmal. Vergleiche die letzten Zahlen. | gibt es nur 1 Mal. Achte auf die letzte Zahl. |
| T22 | Die Konsole hat das Paket schon. Sie schickt jetzt die Antwort. | Nein. Die Konsole schickt die Antwort. |
| T23 | Dieses Gerät ist es nicht. | Nein. Das ist das falsche Gerät. |
| T24 | Woher kam das Paket? Schau bei „Von“ nach. | Woher kam das Paket? Lies die Nummer bei: Von. |
| T25 | Vergleiche die letzte Zahl. | Das ist die falsche Nummer. Achte auf die letzte Zahl. |
| T26 | Zeichne den Netzwerkplan für das Dock | Mach einen Plan vom Netzwerk |
| T27 | Der Switch hängt am Router. | Der Switch ist mit dem Router verbunden. |
| T28 | Beide PCs und der Drucker hängen am Switch. | Die 2 PCs und der Drucker sind mit dem Switch verbunden. |
| T29 | Der Access Point hängt am Switch. | Der Access Point ist mit dem Switch verbunden. |
| T30 | Das Handy ist per Funk am Access Point. | Das Handy ist mit dem Access Point verbunden. |
| T31 | Pako losschicken | Pako starten |
| T32 | Der Plan ist fertig! Pako läuft vom Handy bis ins Internet. | Der Plan ist fertig! Pako kommt ins Internet. |
| T33 | ist gewählt. Klick jetzt auf das zweite Gerät. | ist gewählt. Klick jetzt auf ein anderes Gerät. |
| T34 | Auswahl aufgehoben. | Kein Gerät ist gewählt. |
| T35 | Verbindung entfernt. | Die Verbindung ist weg. |
| T36 | Verbunden. | Die Geräte sind verbunden. |
| T37 | Ins Internet geht es nur über den Router. Er verbindet drinnen mit draußen. | Das geht nicht. Nur der Router verbindet mit dem Internet. |
| T38 | Das Handy hat keine Netzwerkbuchse. Es braucht Funk. Welches Gerät macht WLAN? | Das geht nicht. Das Handy braucht WLAN. Welches Gerät macht WLAN? |
| T39 | So bräuchte jeder ein Kabel zu jedem. Verbinde beide lieber mit dem Switch. | Das geht hier nicht. Verbinde die Geräte mit dem Switch. |
| T40 | Das geht, weil in vielen Routern ein kleiner Switch steckt. Hier üben wir es mit dem eigenen Switch. | Das geht auch. Aber hier brauchen wir den Switch. Verbinde das Gerät mit dem Switch. |
| T41 | Per Funk ginge das. Im Dock sollen diese Geräte aber mit Kabel an den Switch. | Das geht auch. Aber hier brauchen wir ein Kabel. Verbinde das Gerät mit dem Switch. |
| T42 | Das geht auch. Auf unserem Plan soll der Access Point an den Switch. | Das geht auch. Aber hier brauchen wir den Switch. Verbinde den Access Point mit dem Switch. |
| T43 | liegt auf dem Plan. | ist auf dem Plan. |
| T44 | Pako startet am Handy. Hol zuerst das Handy auf den Plan. | Pako startet beim Handy. Das Handy fehlt noch. Klick auf: Handy. |
| T45 | Pako kommt vom Handy bis ins Internet. | Pako kommt ins Internet. |
| T46 | Pako kommt nicht durch. Auf dem Weg vom Handy zum Internet fehlt eine Verbindung. | Pako kommt nicht ins Internet. Es fehlt eine Verbindung. |
| T47 | Bring die sechs Schritte in die richtige Reihenfolge | Was passiert zuerst? Was passiert dann? Klick auf die Sätze. |
| T48 | Ich tippe die URL ein und drücke Enter. | Ich tippe die URL. Ich drücke Enter. |
| T49 | Der Browser fragt den DNS-Server nach der IP-Adresse. | Der Browser fragt den DNS-Server. |
| T50 | Der Browser schickt dem Webserver eine Anfrage. | Der Browser schickt eine Anfrage an den Webserver. |
| T51 | Der Webserver schickt die Antwort: die Webseite. | Der Webserver schickt die Webseite. |
| T52 | Der Browser zeigt die Webseite an. | Der Browser zeigt die Webseite. |
| T53 | Noch ist nichts passiert. Was machst du als Erstes? | Was machst du zuerst? |
| T54 | Der Browser kennt nur den Namen. Wen fragt er? | Der Browser kennt nur den Namen. Er braucht die IP-Adresse. Wen fragt er? |
| T55 | Der DNS-Server wurde gefragt. Was macht er? | Der Browser hat gefragt. Was macht der DNS-Server? |
| T56 | Jetzt kennt der Browser die IP-Adresse. Was macht er damit? | Der Browser kennt jetzt die IP-Adresse. Was macht der Browser? |
| T57 | Der Webserver hat die Anfrage bekommen. Was macht er? | Der Webserver hat die Anfrage. Was macht der Webserver? |
| T58 | Die Webseite ist angekommen. Was fehlt noch? | Die Webseite ist da. Was macht der Browser? |
| T59 | Das kommt noch nicht. | Nein. Das passiert später. |
| T60 | Geschafft. Das alles passiert oft in weniger als einer Sekunde. | Geschafft! Das alles geht sehr schnell. |
| T61 | Adresse prüfen: | Aufgabe |
| T62 | Du sollst dein Passwort eingeben. | Du sollst dein Passwort tippen. |
| T63 | Schau dir die Adresse genau an. | Lies die Adresse genau. Ist das sicher? |
| T64 | Das ist in Ordnung | Ja, das ist gut |
| T65 | Lieber nicht | Nein, das mache ich nicht |
| T66 | Richtig, lieber nicht. HTTP ist wie eine Postkarte. Das Passwort könnte unterwegs jemand lesen. | Richtig. Dort steht nur http. Unterwegs kann jemand dein Passwort lesen. |
| T67 | Schau ganz vorne: Da fehlt das s. Unterwegs könnte jemand dein Passwort lesen. | Nein. Dort steht nur http. Das s fehlt. Jemand kann dein Passwort lesen. |
| T68 | Richtig. Mit https ist der Inhalt verschlüsselt, und der Name stimmt. | Richtig. Dort steht https. Der Name ist auch richtig. |
| T69 | Doch, hier passt alles: Vorne steht https, und der Name ist richtig geschrieben. | Doch, das ist gut. Dort steht https. Der Name ist auch richtig. |
| T70 | Gut aufgepasst. Da steht eine Null statt eines o. Das ist eine fremde Seite. | Richtig. Im Namen ist eine Null. Dort muss ein o stehen. Das ist die falsche Webseite. |
| T71 | Lies den Namen genau. Im Wort dock steht eine Null statt eines o. | Nein. Im Namen ist eine Null. Dort muss ein o stehen. Das ist die falsche Webseite. |
| T72 | Du willst nur lesen, wann der LAN-Abend beginnt. | Du willst nur etwas lesen. |
| T73 | Das geht. Du gibst nichts Geheimes ein. Mit https wäre es trotzdem besser. | Das geht. Du tippst nichts Geheimes. Aber https ist immer besser. |
| T74 | Vorsichtig sein ist immer gut, https ist besser. Weil du hier nur liest, ginge es aber. | Du bist vorsichtig. Das ist gut. https ist immer besser. Aber nur lesen geht hier auch. |
| T75 | Nächste Adresse | Nächste Aufgabe |
| T76 | Spuren-Simulator: Wer sieht was? | Wer weiß etwas über dich? |
| T77 | Du schreibst im WLAN vom Dock auf einer Webseite den Kommentar „Bin am Freitag da“. Probier die Schalter aus. | Du schreibst auf einer Webseite: Bin am Freitag da. Klick auf die Kästchen. Was ändert sich? |
| T78 | HTTPS benutzen | Mit HTTPS |
| T79 | Inkognito-Fenster | Mit Inkognito-Modus |
| T80 | Mit Konto eingeloggt | Ich bin angemeldet |
| T81 | Kein Verlauf gespeichert | Dein Handy merkt sich nichts. |
| T82 | Verlauf: www.dock.example | Dein Handy merkt sich: www.dock.example |
| T83 | Dein Handy war auf www.dock.example. | Es weiß: Dein Handy war bei www.dock.example. |
| T84 | Das Dock war auf www.dock.example. | Er weiß: Jemand im Dock war bei www.dock.example. |
| T85 | Inhalt: verschlossen | Der Text ist in Geheim-Schrift. |
| T86 | Inhalt: lesbar | Der Text ist nicht geschützt. |
| T87 | Besuch von der IP-Adresse vom Dock. | Sie kennt die IP-Adresse vom Dock. |
| T88 | Konto: shadow07 | Sie weiß: Das ist shadow07. |
| T89 | Konto: keins | Sie kennt keinen Namen. |
| T90 | Unterwegs soll niemand den Inhalt lesen. | Unterwegs soll niemand den Text lesen. |
| T91 | Auf dem Handy soll kein Verlauf bleiben. | Das Handy soll sich nichts merken. |
| T92 | Es sollen so wenig Spuren bleiben wie möglich. | Es soll nur wenige Spuren geben. |
| T93 | Weniger geht nicht. Bist du jetzt unsichtbar? | Jetzt gibt es wenige Spuren. Bist du anonym? |
| T94 | Ja, komplett | Ja |
| T95 | Nein, es bleiben Spuren | Nein, es gibt noch Spuren |
| T96 | Richtig. Das Netz im Dock, der Provider und die Webseite wissen immer noch etwas. Du bist nur scheinbar anonym. | Richtig. Der Provider weiß noch etwas. Die Webseite weiß auch etwas. Du bist nicht anonym. |
| T97 | Lies noch einmal, was der Provider und die Webseite sehen. | Nein. Lies noch einmal: Was weiß der Provider? Was weiß die Webseite? |
| T98 | Zum Check | Zu den Fragen |
| T99 | Hol zuerst alle Geräte auf den Plan. Klick dann zwei Geräte nacheinander an, um sie zu verbinden. Du kannst sie auch verschieben. | Klick zuerst auf die Namen. Dann siehst du die Geräte. Klick dann auf 2 Geräte. So verbindest du sie. |
| T100 | Der letzte Schritt ist zurückgenommen. | Der letzte Schritt ist weg. |
| T101 | von 5 geschafft | von 5 sind fertig |
| T102 | Hol dieses Gerät auf den Plan: | Dieses Gerät fehlt: |
| T103 | Verbinde diese beiden: | Verbinde diese 2 Geräte: |
| T104 | Diese beiden Geräte haben dieselbe Adresse. | Diese 2 Geräte haben die gleiche Nummer. |
| T105 | Bei „Von“ steht 192.168.0.12. Dieses Gerät ist es. | Das Paket kam von diesem Gerät. |
| T106 | Diese Adresse passt zum Paket. | Diese Nummer steht auf dem Paket. |
| T107 | Das ganze Haus leuchtet. Pako kommt jetzt überall hin. | Das ganze Haus hat Licht. Pako kommt jetzt überall hin. |
| T108 | Der LAN-Abend läuft! | Der LAN-Abend beginnt! |
| T109 | : Das Licht ist an! | ist fertig! |
| T110 | beim ersten Versuch richtig. | sofort richtig. |
| T111 | Mach es noch einmal, wenn du alle Sterne willst. | Willst du alle Sterne? Dann mach es noch einmal. |
| T112 | Schreib das in dein Heft | Schreibe das in dein Heft |
| T113 | Mit eigenen Worten | Jetzt schreibst du selbst |
| T114 | So kannst du anfangen: | So fängst du an: |
| T115 | Hier kannst du üben. Benutze die Wörter von oben. | Hier kannst du schreiben. |
| T116 | So geht es weiter | Und dann? |
| T117 | Öffnet, wenn alle anderen Räume Licht haben. | Mach zuerst alle anderen Räume. |
