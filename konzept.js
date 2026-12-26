// Erzeugt KONZEPT.md aus quelle.html, damit das Konzept immer genau dem Spiel entspricht. Aufruf: node konzept.js
const fs = require('fs'), h = fs.readFileSync(__dirname + '/quelle.html', 'utf8');
const sc = [...h.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m => m[1]).find(s => s.includes('RAUM_L='));
const D = new Function(sc + ';return{RAUM_N,RAUM_L,LEXIKON_N,LEXIKON_L,WORTE_L,ANALOGIEN,BLATT,RANG,FIG}')();
const version = (fs.readFileSync(__dirname + '/index.html', 'utf8').match(/const VERSION='([^']+)'/) || [])[1];
const aus = [], z = (...t) => aus.push(...t), roh = t => String(t).replace(/\[\[|\]\]/g, '').replace(/\n/g, ' '), ohne = t => roh(t).replace(/\*\*/g, '');
const antworten = a => a.map(x => `- ${x[2] ? '**RICHTIG:**' : 'falsch:'} ${ohne(x[0])}  \n  Rückmeldung: ${ohne(x[1])}`);
const AUFGABEN = {
  keller: ['Regler für 2 bis 12 PCs. Die Zeichnung zeigt „Jeder mit jedem“ oder „Mit Switch“, daneben stehen beide Kabelzahlen.', ['Wie viele Kabel spart der Switch, wenn 12 PCs kommen? Antworten: 12, 54, 66', '54. Ohne Switch 12 · 11 / 2 = 66 Kabel, mit Switch 12 Kabel, 66 − 12 = 54.']],
  buero: ['Netz mit PC 1 (192.168.0.11), PC 2 (192.168.0.12), Konsole (192.168.0.13), Drucker (192.168.0.14) und Switch. Man klickt auf Geräte.', ['Paket: An 192.168.0.13, Von 192.168.0.11. Wohin soll es?', 'Konsole'], ['Paket: An 192.168.0.12, Von 192.168.0.14. Wohin soll es?', 'PC 2'], ['Paket An 192.168.0.13, Von 192.168.0.12 ist bei der Konsole angekommen. Wer bekommt die Antwort?', 'PC 2, denn der Absender war 192.168.0.12'], ['PC 2 hat fälschlich 192.168.0.14. Welche Geräte haben dieselbe Adresse?', 'PC 2 oder Drucker anklicken, beide Antworten gelten']],
  eingang: ['Netzwerkplan zeichnen. Router und Internet liegen schon da, die anderen Geräte holt man dazu und verbindet sie.', ['Welche Verbindungen braucht der fertige Plan?', 'Internet–Router, Router–Switch, Switch–PC 1, Switch–PC 2, Switch–Drucker, Switch–Access Point (alle per Kabel), Access Point–Handy (per Funk)'], ['Was lehnt das Spiel ab?', 'Internet mit einem anderen Gerät als dem Router; Handy mit einem anderen Gerät als dem Access Point; PC oder Drucker direkt miteinander'], ['Was erlaubt es, zählt aber nicht als Ziel?', 'PC oder Drucker direkt am Router oder am Access Point; Access Point direkt am Router. Es kommt ein Hinweis auf den Switch.']],
  cafe: ['Sechs Schritte in die richtige Reihenfolge bringen.', ['Richtige Reihenfolge', '1. Ich tippe die URL ein und drücke Enter. 2. Der Browser fragt den DNS-Server nach der IP-Adresse. 3. Der DNS-Server schickt die IP-Adresse. 4. Der Browser schickt dem Webserver eine Anfrage. 5. Der Webserver schickt die Antwort: die Webseite. 6. Der Browser zeigt die Webseite an.']],
  tresor: ['Vier Adresszeilen beurteilen: „Das ist in Ordnung“ oder „Lieber nicht“.', ['http://www.dock.example, Passwort eingeben', 'Lieber nicht, das s fehlt'], ['https://www.dock.example, Passwort eingeben', 'In Ordnung'], ['https://www.d0ck.example, Passwort eingeben', 'Lieber nicht, Null statt o'], ['http://www.dock.example, nur lesen, wann der LAN-Abend beginnt', 'Beide Antworten gelten. „In Ordnung“, weil nichts Geheimes eingegeben wird. „Lieber nicht“ wird als Vorsicht gelobt.']],
  studio: ['Simulator mit drei Schaltern: HTTPS, Inkognito-Fenster, mit Konto eingeloggt. Er zeigt, was das eigene Handy, das Netz im Dock, der Provider und die Webseite wissen.', ['HTTPS an', 'Netz im Dock und Provider sehen das Ziel www.dock.example, aber nicht den Inhalt'], ['HTTPS aus', 'Netz im Dock und Provider können den Inhalt lesen'], ['Inkognito an', 'Nur der Verlauf auf dem eigenen Handy fehlt, sonst ändert sich nichts'], ['Eingeloggt', 'Die Webseite kennt das Konto. Sonst sieht sie nur die IP-Adresse vom Haus.'], ['Alle Spuren so klein wie möglich: Bist du jetzt unsichtbar?', 'Nein, es bleiben Spuren']],
};
z('# Das Dock: Konzept zum Gegenprüfen', '', `Stand: Version vom ${version}. Lernspiel zu Netzwerken für Informatik 9, Mittelschule Bayern, Regelklasse, Lernbereich 1 „Digitaler Informationsaustausch“. Zum Ausprobieren: https://sebastianwoitsch-afk.github.io/das-dock/`, '');
z('## 1. Auftrag an die prüfende KI', '',
  'Du prüfst dieses Konzept für eine Lehrkraft. Die Schülerinnen und Schüler sind etwa 15 Jahre alt, viele lesen nicht gern, manche lernen noch Deutsch. Bitte prüfe:', '',
  '1. **Fachlich:** Stimmen alle Aussagen, Fragen und Rückmeldungen? Ist jeweils genau die richtige Antwort mit RICHTIG markiert? Ist eine als falsch markierte Antwort vielleicht doch richtig?',
  '2. **Lehrplan:** Passt alles zu Lernbereich 1 der 9. Regelklasse (siehe Abschnitt 2)? Fehlt etwas, oder geht etwas zu weit?',
  '3. **Verständlichkeit:** Ist etwas zu schwer, zweideutig oder unnötig lang?',
  '4. **Leichte Sprache:** Sagt die Fassung in Leichter Sprache dasselbe wie die normale Fassung? Hält sie die üblichen Regeln ein?',
  '5. **Roter Faden:** Bauen die Räume aufeinander auf? Wird ein Fachwort benutzt, bevor es erklärt ist?', '',
  'Bei Schätzfragen im Dialog dürfen mehrere Antworten richtig sein, sie geben keine Punkte. Im Check ist immer genau eine Antwort richtig.', '',
  'Bewusste Vereinfachungen stehen in Abschnitt 4. Bitte melde sie nur, wenn sie zu einem falschen Verständnis führen.', '',
  '**So soll deine Antwort aussehen:** Eine Tabelle mit den Spalten *Nummer*, *Art des Fehlers* (fachlich, Lehrplan, Sprache, Leichte Sprache), *Wichtigkeit* (hoch, mittel, niedrig), *Was ist falsch*, *Neuer Text*. Nutze die Nummern aus diesem Dokument, zum Beispiel `keller-F3` oder `cafe-05-L`. Nenne nur Stellen, die geändert werden sollten. Erfinde keine Fehler. Wenn du unsicher bist, schreib das dazu.', '');
z('## 2. Was der Lehrplan verlangt', '', 'Zusammengefasst nach LehrplanPLUS, Mittelschule, Informatik 9, Regelklasse:', '',
  '- Lokale Netzwerke angeleitet grafisch darstellen, mit gängigen Komponenten wie Router, Access Point und Switch.',
  '- Die Verbindung lokaler Netzwerke zum Internet mit einem Simulationsprogramm abbilden und erkennen, dass Anonymität im Netz nur scheinbar besteht.',
  '- Angeleitet beschreiben, was von der Eingabe einer URL bis zur Anzeige der Webseite passiert.',
  '- Inhalte: IP-Adresse (ohne Subnetz), HTTP mit Request und Response, HTTPS mit Verschlüsselung und Authentifizierung, Namensauflösung (DNS).', '',
  'Nicht im Lehrplan genannt, aber zum Verstehen dabei: Provider, Webserver, Inkognito-Modus.', '');
z('## 3. Aufbau', '', '**Geschichte:** Im Jugendzentrum „Das Dock“ ist das Netz tot, am Freitag ist LAN-Abend. Mila und Deniz machen Praktikum bei der Auszubildenden Juna. Das Datenpaket Pako lernt in jedem Raum eine Sache dazu. Geschaffte Räume bekommen Licht.', '',
  '| Raum | Thema | Leitfrage | Pako danach | Vorschlag |', '|---|---|---|---|---|', ...D.RAUM_N.map(r => `| ${r.ort} | ${r.thema} | ${r.frage} | ${r.kann || 'kennt den ganzen Weg'} | ${r.zeit} |`), '',
  '**Ablauf in jedem Raum:** Dialog mit Zeichnung und Schätzfrage, Ausprobieren, Check, Hefteintrag. Der Dachboden hat statt Ausprobieren und Check sieben Störungen und eine kurze Schlussszene.', '',
  '**Check:** Aus zehn Fragen kommen jedes Mal vier. Früher falsch beantwortete kommen zuerst. Bis zu zwei falsche Fragen aus anderen Räumen kommen als Wiederholung dazu und zählen nicht für die Sterne. Die Antworten werden gemischt.', '',
  `**Punkte:** Dialog 10, Ausprobieren 20, jede beim ersten Versuch richtige Frage 5, im Dachboden 10. Zusammen 380. Sterne: 3 bei allen richtig, 2 ab der Hälfte, sonst 1. Ränge: ${D.RANG.map(a => `${a[1]} ab ${a[0]}`).join('; ')}.`, '',
  '**Hilfen:** Leichte Sprache auf Knopfdruck, Lexikon, große Schrift, Tipp-Knopf, Einstieg beim ersten Start, Weitermachen an derselben Stelle, Speicherdatei, Spielen ohne Internet. Kein Zeitlimit, keine Rangliste, keine Anmeldung.', '');
z('## 4. Vergleiche und bewusste Vereinfachungen', '', '| Begriff | Bild im Spiel | Wo das Bild hinkt |', '|---|---|---|', ...D.ANALOGIEN.map(a => `| ${a.join(' | ')} |`), '',
  '- Bewusst weggelassen: MAC-Adresse, Subnetzmaske, DHCP, Schichtenmodell, IPv6, VPN, Fehlercode 404.', '- Router, die Pako nach draußen zum Provider weitergeben, werden stark vereinfacht. DNS-Zwischenspeicher kommen nicht vor.', '- Die Endung .example und die öffentlichen IP-Adressen 203.0.113.80 und 198.51.100.23 sind für Beispiele reserviert.', '');
D.RAUM_N.forEach((r, n) => {
  const l = D.RAUM_L[n], nr = i => String(i + 1).padStart(2, '0');
  z(`## ${n + 5}. ${r.ort}: ${r.thema}`, '', `Leitfrage: ${r.frage}  \nLeichte Sprache: ${l.frage}  \nLehrplan: ${r.lp}`, '', '### Dialog', '');
  const d = x => [...x.dialog, ...(x.ende || [])];
  d(r).forEach((s, i) => { const m = d(l)[i]; if (i === r.dialog.length) z('*Schlussszene nach den Störungen:*', '');
    z(`**${r.id}-${nr(i)}** ${D.FIG[s[0]]}: ${ohne(s[1])}`, ...(s[3] ? ['', ...antworten(s[3])] : []), '', `**${r.id}-${nr(i)}-L** (Leichte Sprache): ${ohne(m[1])}`, ...(m[3] ? ['', ...antworten(m[3])] : []), ''); });
  if (AUFGABEN[r.id]) { const [t, ...a] = AUFGABEN[r.id]; z('### Ausprobieren', '', t, '', ...a.map(([f, x], i) => `- **${r.id}-A${i + 1}** ${f}  \n  **RICHTIG:** ${x}`), ''); }
  z(r.check ? '### Check: zehn Fragen' : '### Sieben Störungen', '');
  (r.check || r.tickets).forEach((q, i) => { const m = (l.check || l.tickets)[i]; z(`**${r.id}-F${i + 1}** ${ohne(q[0])}`, '', ...antworten(q[q.length - 1]), '', `**${r.id}-F${i + 1}-L** (Leichte Sprache) ${ohne(m[0])}`, '', ...antworten(m[m.length - 1]), ''); });
  z('### Hefteintrag', '', `**${r.id}-H**`, '', ...r.heft.map(t => `- ${roh(t)}`), '', `**${r.id}-H-L** (Leichte Sprache)`, '', ...l.heft.map(t => `- ${roh(t)}`), '');
  const b = D.BLATT[r.id], bl = (x, y, k) => [`**${r.id}-B${k}** ${k ? '(Leichte Sprache) ' : ''}${ohne(x.auf)}`, '', ...(x.zeilen || []).map(([p, q]) => `- ${p}  \n  **RICHTIG:** ${q}`), ...(x.nach ? [`- ${x.nach[0]}  \n  **RICHTIG:** ${x.nach[1]}`] : []), ...(x.nach2 ? [`- ${ohne(x.nach2[0])}  \n  **RICHTIG:** ${x.nach2[1].map(a => a.join(' ')).join(', ')}`] : []), ...(b.bild ? ['- Lösung als Zeichnung: ' + (b.bild === 'keller' ? 'jeder PC mit einem Kabel am Switch' : 'wie im Netzwerkplan bei „Ausprobieren“')] : []), `- Schreibaufgabe: ${ohne(y.schreib)}  \n  Satzanfänge: ${y.satz.join(' / ')}  \n  **Musterlösung:** ${x.muster}`, ''];
  z('### Arbeitsblatt', '', ...bl(b.n, r, ''), ...bl(b.l, l, '-L'));
  if (r.bruecke) z(`**Überleitung:** ${ohne(r.bruecke)}  \n**Leichte Sprache:** ${ohne(l.bruecke)}`, '');
});
z('## 12. Lexikon', '', '| Wort | Alltagssprache |', '|---|---|', ...Object.entries(D.LEXIKON_N).map(([a, b]) => `| ${a} | ${ohne(b)} |`), '', '| Wort | Leichte Sprache |', '|---|---|', ...Object.entries(D.LEXIKON_L).map(([a, b]) => `| ${a} | ${ohne(b)} |`), '');
z('## 13. Kurze Texte in den Aufgaben', '', 'Hinweise und Rückmeldungen beim Ausprobieren in beiden Fassungen. Manche sind Bausteine, die das Spiel mit einem Gerätenamen oder einer Zahl ergänzt. Texte, die in beiden Fassungen gleich sind, stehen nicht in der Tabelle.', '', '| Nummer | Alltagssprache | Leichte Sprache |', '|---|---|---|', ...Object.entries(D.WORTE_L).map(([a, b], i) => `| T${i + 1} | ${ohne(a).trim()} | ${ohne(b).trim()} |`), '');
fs.writeFileSync(__dirname + '/KONZEPT.md', aus.join('\n'));
console.log('KONZEPT.md', aus.join('\n').length, 'Zeichen');
