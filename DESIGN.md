# So sieht NyuOS aus

Hier steht immer nur, was gerade gilt. Wird etwas anders entschieden, ändert sich die Regel hier, und überholte Regeln, Entwürfe und Bilder verschwinden im selben Zug. Ältere Fassungen hebt Git auf.

Zum Ausprobieren: [nyuos.de/design](https://nyuos.de/design/)

## Grundsatz

Das System ist ruhig und grau, die Programme bringen die Farbe mit. Bunt wird es nur an kleinen Stellen, vor allem am Logo. Die Regenbogenfarben stehen für die Vielfalt der Systeme, die hier zusammenkommen, und für Pride.

System-Programme heißen nach dem, was sie tun: „Dateien“, „Einstellungen“, „Konsole“. Nyu tritt im System nicht als Figur auf. Einzige Ausnahme sind später versteckte Easter Eggs, die nur findet, wer danach sucht. Wer möchte, stellt sich einen Hintergrund mit Nyu ein.

## Farben

| Name | Wert | Wofür |
| --- | --- | --- |
| canvas | `#f5f5f7` | Hintergrund in Fenstern |
| surface | `#ffffff` | Titelleisten, Listen, Karten |
| elevated | `#efeff2` | Unter dem Mauszeiger |
| ink | `#1b1a1f` | Text |
| muted | `#6b6a72` | Text zweiter Ordnung |
| faint | `#a2a1a9` | Nur für Abgeschaltetes |
| hairline | `#e8e8ec` | Trennlinien |
| border | `#d9d9df` | Rand von Fenstern, Knöpfen, Menüs |
| control | `#86858e` | Rand von allem, was Eingaben annimmt |
| accent | `#5f5d66` | Wichtigste Aktion und Auswahl, Schrift darauf weiß |
| danger | `#d92d44` | Fehler und Löschen, nur auf Weiß |
| desktop | `#eef0f4` nach `#ccd1db` | Schreibtisch ohne Bild |
| terminal | `#16151a` | Konsole, Schrift `#ececf0` |

Regenbogen, in dieser Reihenfolge: `#ff4d8d` `#ff9a3c` `#ffd93b` `#3ddc84` `#38b6ff` `#9b5cff`.

- Der Regenbogen gehört auf kleine gezeichnete Dinge: den Bogen im Logo, den Strich in der Leiste der Webseite, ein Fragezeichen.
- Er kommt nicht auf Flächen, Text oder Knöpfe und trägt nie allein eine Bedeutung. Eine Warnung ist `danger` mit Symbol und Worten.
- Nie bewegen sich zwei bunte Dinge nebeneinander.

### Einfärben

In den Einstellungen lässt sich alles auf eine Farbe stimmen. Ab Werk ist das aus. Sie gilt im ganzen System und in jedem eigenen Programm, auch für Verläufe und Schein. Man wählt sie selbst oder nimmt sie aus dem Hintergrundbild, dann ist es der kräftigste Farbton darin. Die Farbe wird so weit abgedunkelt, bis weiße Schrift darauf 4,5:1 erreicht. Symbole behalten ihre Form. Text, `danger`, die Fensterzeichen, Hintergründe und das Logo bleiben, wie sie sind.

## Logo

Ein offener Ring mit einem Punkt. Ein Stück des Rings trägt den Regenbogen.

- Entwurf auf 64 × 64: Radius 22, Strich 10, Punkt mit Radius 6.
- Rundherum bleibt so viel frei, wie der Punkt breit ist.
- Steht es als Absender mit Namen oder `nyuos.de` auf einem Bild, gilt der größere Abstand aus „Bilder zum Teilen“.
- Zeichen nicht unter 16, Schriftzug nicht unter 80 Punkten Breite.
- Nicht verzerren, kippen oder umfärben. Einfarbig nur mit den Dateien dafür.
- Unter dem bunten Bogen liegt nie Schwarz, sonst scheint es an den Kanten durch.

### Bilder zum Teilen

Gilt für Instagram, Vorschaubilder und alles andere, das NyuOS nach außen zeigt.

- Text, Bild und Fußzeile haben je einen eigenen Bereich. Keiner ragt in einen anderen, auch nicht mit einer Ecke.
- Zwischen Text, Karten und Fußzeile bleiben mindestens 5 % der Bildbreite frei, bei 1080 Punkten also 56.
- Logo, Name und `nyuos.de` stehen immer auf ruhigem Grund. Nichts liegt dahinter: kein großes Logo, keine Karte, kein Foto.
- Zum Rand bleiben links und rechts mindestens 80, oben und unten 72 Punkte, gemessen bei 1080 Breite.
- Wird es eng, wird das Bild kleiner. Der Abstand bleibt.
- Das Hauptmotiv ist immer ganz zu sehen: Ringe, Fenster und Knöpfe enden nie am Rand einer Karte. Ein Ausschnitt ist nur erlaubt, wenn er an einer sauberen Kante endet, etwa an einer Liste (Mini, 1. Januar 2027).
- Vor dem Veröffentlichen nachmessen und das fertige Bild ansehen.
- Was noch nicht gebaut ist, trägt den Hinweis „geplant, noch nicht gebaut“.

### Drücken

- Das Logo gibt nach und bleibt unten, solange man hält. Losgelassen schwingt es einmal nach.
- Ein Druck schickt die Farbe in 600 ms einmal herum.
- Ab drei schnellen Klicks dreht es auf, ab sechs sprühen Funken.
- Feder (Steifigkeit und Dämpfung je Sekunde): 2600 und 95 beim Drücken, 700 und 24 beim Loslassen.

### Warten

Wartet das System wirklich auf etwas, dreht sich das Logo, eine Runde in 1,25 s. Das gilt beim Start, in den Einstellungen und am Mauszeiger. Ist der Fortschritt bekannt, gibt es einen Balken. Nichts dauert länger, nur damit man das Logo sieht.

### Bilder

- Ein Bild verschiebt nie, was drumherum steht. Sein Platz ist von Anfang an in der richtigen Größe da.
- Solange es lädt, schimmert der Platz ganz leicht, in derselben Form und mit denselben Ecken. Kein Balken, kein Kreisel, kein halbes Bild.
- Ist es da, blendet es in 350 ms ein. Liegt es schon im Speicher, steht es sofort da.
- Logos und freigestellte Figuren behalten ihren Platz, aber ohne sichtbare Fläche.
- Bei weniger Bewegung bleibt der Platz eine ruhige Fläche.

## Fenster

- Fremde Programme: Ecken 12, Schatten weich und 8 nach unten versetzt. Eigene Programme haben „Fenster mit Tiefe“.
- Verkleinern, Vergrößern und Schließen stehen rechts, je 31 breit. Das Zeichen selbst ist farbig (`#e59a00`, `#1fae58`, `#ee3f46`), ohne Kreis dahinter.
- Im Hintergrund sind alle drei grau (`#8b8a93`).
- Knöpfe, Felder und Listen haben Ecken von 8.
- Zeichnet ein Programm seine Tabs selbst, kommt der Rahmen vom System: Der aktive steht ringsum 2 vor, Rahmen `control`, innen eine helle Kante, Ecken oben 4. Die anderen haben den Rahmen `border`.
- Hinter runden Ecken liegt immer die Farbe der Fläche dahinter, nie ein weißer Rest.
- Auswahlfelder sind so hoch wie eine Textzeile plus 8. Titel von Rahmen stehen links, mittig oder rechts, so wie das Programm es verlangt.
- Das Menü ist nur blass, wenn das Fenster im Hintergrund liegt.
- Untermenüs bleiben offen, solange die Maus auf sie zuhält: Linien von der Maus zu allen vier Ecken des Untermenüs spannen eine unsichtbare Fläche auf, bei jeder Bewegung neu. Verlässt die Maus sie auf einen anderen Eintrag, wechselt es sofort. Neben dem Menü bleibt es offen, unter 4 Punkten Weg zählt noch keine Richtung.
- Symbole werden beim Verkleinern gemittelt, nie durch Weglassen von Pixeln.

### Einrasten und anheften

- **Vorschau beim Ziehen:** Fläche in der eigenen Farbe mit 28 % Deckkraft, Rand 2 Punkte, Rundung wie ein Fenster, 6 Punkte Abstand zum Platz. Sie wächst in 200 ms aus dem Fenster an ihren Platz und liegt immer unter dem Fenster, das gezogen wird.
- **Plätze:** Seiten sind Hälften, Ecken Viertel, oben ist die ganze Fläche, unten sind Drittel. Hochkant liegen die Drittel übereinander.
- **Lösen:** Weggezogen bekommt das Fenster seine alte Größe, der Zeiger bleibt auf der Titelleiste.
- **Immer vorn:** Ein angeheftetes Fenster hat einen 2 Punkte breiten Rand in der eigenen Farbe, auf Aufnahmen fehlt er.
- **Aufteilungen:** Bleibt der Zeiger 450 ms auf dem Knopf zum Vergrößern, wächst darunter in 160 ms eine Karte mit sechs kleinen Bildschirmen. Das Feld unter dem Zeiger füllt sich mit der eigenen Farbe. Verlässt man sie, bleibt sie noch 350 ms.
- **Eigene Aufteilungen:** Mit gehaltener Umschalttaste leuchten beim Ziehen die Felder auf, 13 % der eigenen Farbe mit feinem Rand, das getroffene 40 % mit 3 Punkten Rand. Zwischen zwei Feldern sind beide gewählt. Schiebt man das Fenster an die obere Bildschirmkante, fährt dort eine Leiste mit allen Aufteilungen herunter (Mini, 31.12.2026): Über einem Feld losgelassen landet es dort, daneben wird es ganz groß, ab 250 Punkten Abstand geht sie wieder zu. In der Karte stehen die eigenen über den fertigen, dazu „Neu“. Bearbeitet wird auf dem ganzen Bildschirm: Klick teilt, Griffe zwischen den Feldern verschieben und halten bei Viertel, Drittel, Hälfte, ein runder Knopf legt zwei zusammen. Die Leiste dafür liegt da, wo die Taskleiste war, nie auf den Feldern. Entwurf: `entwuerfe/2026-12-31/aufteilungen.png`, klickbar `aufteilungen-ausprobieren.html`, noch nicht freigegeben
- **Streamer-Modus:** Violett. Oben in der Mitte schwebt eine Insel mit „Live“, Dauer und dem Wechsel „Du“ und „Zuschauer“. Ein privates Fenster hat bei dir einen violetten Rand und ein geschlossenes Auge in der Titelleiste, Zuschauer sehen es nicht oder nur eine leere Karte mit „Privat“. Entwurf: `entwuerfe/2026-12-31/streamer-modus.png`, klickbar `streamer-modus-ausprobieren.html`, noch nicht freigegeben
- **Anfassen:** Mit gehaltener Starttaste gibt es keine eigene Anzeige, nur das Fenster bewegt sich. Das Startmenü bleibt danach zu.
- **Wach halten:** Tasse aus `grafik::care`, als Kachel und neben der Uhr, solange es an ist.
- **Farbpipette:** Lupe mit 13 mal 13 Punkten und feinem Gitter, der gewählte Punkt hat einen Rahmen, darunter Farbfeld und Code. Oben schwebt eine Leiste mit Schreibweise und den letzten acht Farben.

### Fenster mit Tiefe

Gilt für alle eigenen Programme.

- Die Seitenleiste ist aus Glas und reicht bis an den Fensterrand. Der Inhalt liegt als eigene, fast deckende Fläche darauf, 10 vom Rand, Ecken 14. Das Fenster hat Ecken 20.
- Karten, Suchfeld und Knöpfe schweben: weicher Schatten statt grauem Rahmen, Ecken der Karten 17. Linien gibt es nur zwischen den Zeilen einer Karte.
- Jeder Bereich hat seine Farbe. Sie steht im Symbol, in eingeschalteten Schaltern und im wichtigsten Knopf. Text bekommt sie nur, wo er lesbar bleibt.
- Links hat jede Zeile ein farbiges Feld mit weißem Zeichen. Die gewählte liegt als helle Karte auf dem Glas.
- Dunkel ist der Aufbau derselbe: Flächen heller als der Grund, Schatten tiefer, dazu eine feine helle Kante oben.
- Entwürfe zeigen Programme immer mit ihrem echten Symbol.

#### Schein und Verläufe

Farbe leuchtet nie einfach irgendwo. Jeder Schein hat eine Quelle, die man sieht.

- Die Quelle ist das Symbol neben dem Titel. Der Schein ist ein Kreis um seine Mitte, 220 im Radius, und läuft weich aus: ganz innen 24 % der Farbe, nach 45 % des Wegs noch 9 %, am Rand nichts. Dunkel sind es innen 34 %.
- Er hat genau die Farbe dieses Symbols. Ist etwas schiefgegangen, wechseln Symbol und Schein zusammen: `#e58a2b`, wenn man es noch einmal versuchen kann, `#d92d44`, wenn etwas falsch ist.
- Je Fenster gibt es höchstens einen. Ohne Symbol neben dem Titel gibt es keinen, also nicht über Dateilisten, Mails und Tabellen.
- Er liegt unter allem. Karten, Felder, Listen und Knöpfe decken ihn ganz zu und bleiben einfarbig.
- Rollt der Titel weg, rollt der Schein mit.
- Einen Verlauf auf einer Karte bekommt nur ein Hinweis, der etwas von dir will. Er beginnt links hinter dem Symbol der Karte mit 20 % ihrer Farbe und ist nach drei Vierteln der Breite zu Ende. Je Seite höchstens eine solche Karte.

Zu sehen in `entwuerfe/2026-12-29/tiefe.png`, `dunkel.png` und `entwuerfe/2026-12-30/netzlaufwerk-verbinden.png`.

## Felder, Kalender und Assistenten

- Felder sind 32 hoch, Rahmen `control`. Mit Fokus wird der Rahmen 2 stark und `accent`, der gewählte Teil ist gefüllt mit weißer Schrift.
- **Schreibstelle:** Zwei Tropfen zeigen auf den Schreibstrich, einer von oben und einer von unten, je 8 breit und 11 hoch mit feinem Rand in `surface`. Sie haben die eigene Farbe, ohne eine der obere Rosa und der untere Blau aus dem Regenbogen. Im Hellen sind sie abgedunkelt, im Dunkeln leuchten sie voll. Der Strich bleibt frei. Sie wachsen in 180 ms, stehen beim Tippen still und verschwinden beim Rollen und in Fenstern ohne Tastatur. Eigene Programme zeichnen den Strich 2 breit. Zu sehen in `entwuerfe/2026-12-30/schreibstelle.png`.
- Winkel zum Aufklappen, Blättern und Zählen sind 1,4 stark, haben runde Enden und glatte Kanten. Farbe `muted`, abgeschaltet `faint`.
- Der Kalender ist eine Karte mit Ecken 12, jeder Tag 33 × 28. Gewählt ist gefüllt in `accent`, heute hat einen Rahmen, die Nachbarmonate sind `muted`. Kalenderwochen stehen links hinter einer feinen Linie, unten steht „Heute, 23. Dezember“.
- Aufgeklappt liegt er 4 unter dem Feld.
- Kopfzeilen von Listen lassen sich ziehen und umsortieren. Den Sortierpfeil zeichnet derselbe Winkel wie in Bäumen, Menüs und Feldern. Titel stehen bündig zu ihren Werten, auch rechts.
- Beim Ziehen hängt eine weiße Karte unter der Maus, 14 rechts und 12 unter der Spitze: 30 hoch, Ecken 8, Rahmen `border`, weicher Schatten, zu 92 % deckend. Darauf stehen der Name und das Symbol, falls es eines gibt. Nur das Ziel ist gefüllt, der gezogene Eintrag wird blass. Eigene Bilder von Programmen bleiben unverändert, zu 75 % deckend.
- Ein gewähltes Bild im Text bekommt einen Rahmen in `accent`, 2 breit, und darüber `accent` mit 19 % Deckkraft. Man soll das Bild noch erkennen, darum wird es nie ganz gefüllt.
- Lange Listen werden zur Suche. In der Karte steht nur die Wahl mit „Ändern“ rechts daneben. Ein Druck darauf tauscht sie gegen ein Feld, der Knopf heißt dann „Abbrechen“. Das Feld rückt nach oben, damit darunter Platz ist.
- Höchstens acht Treffer, je 50 hoch, unter einer feinen Linie. Links stehen Name (`ink`) und darunter die Erklärung (`muted`), rechts der Wert und darunter der Unterschied zu jetzt, zum Beispiel „14:39“ und „7 Stunden später“. Ist es dasselbe, steht dort „wie hier“.
- Leer nennt die Liste Beispiele, ohne Treffer sagt sie „Nichts gefunden.“ Eingabe nimmt den ersten Treffer, Pfeil runter geht in die Liste, Esc schließt.
- Ein Assistent hat oben einen weißen Kopf mit Titel (16, halbfett) und einer grauen Zeile dazu, der Inhalt hat 18 Rand. Unten rechts stehen „Zurück“, „Weiter“ (gefüllt) und mit Abstand „Abbrechen“. Auf der letzten Seite steht an der Stelle von „Weiter“ das gefüllte „Fertig“. Programme dürfen es umbenennen.

## Taskleiste und Startmenü

- Die Leiste schwebt: 50 hoch, 10 über dem unteren Rand, 12 von den Seiten, Ecken 16. Nur der Hintergrund scheint durch, keine Fenster.
- Links das Logo, Programme mittig als Symbole, rechts Uhr und Status. Der Name erscheint unter dem Zeiger.
- **Ziffern einer Uhr sind alle gleich breit.** Beim Weiterzählen bewegt sich nichts, auch mit Sekunden nicht. Das gilt überall, wo eine Uhrzeit läuft: Leiste, Dock, Kalender, Sperrbild und Einstellungen.
- Das Startmenü ist 532 breit. Oben steht „Angeheftet“ mit großen Symbolen, darunter „Zuletzt benutzt“ und „Alle Programme“ als Kacheln je Kategorie, mit bis zu vier kleinen Symbolen und der Anzahl.
- Ein Klick auf eine Kategorie führt eine Ebene tiefer, „A bis Z“ zeigt alles in einer Liste.
- Ein Suchfeld hat das Startmenü nicht. Wer lostippt, sieht, wie dieselbe Fläche in die Suche übergeht. Ist der Text gelöscht, ist das Menü wieder da.
- **Suche:** mitten auf dem Bildschirm, über jedem Programm, mit Starttaste+Leertaste oder der Lupe in der Leiste. Sie ist 780 breit, das Feld 66 hoch, jeder Treffer 56. Sie findet Programme, Dateien und Einstellungen, rechnet und stellt Timer. Neben den Treffern steht eine Vorschau.
- Unten im Startmenü stehen links Bild und Name, ein Klick darauf öffnet „Konto“. Rechts stehen Sperren und ganz außen Ausschalten. Hinter Ausschalten liegt ein kleines Menü mit Abmelden, Neustart und Ausschalten. Es fragt nach, wenn noch etwas offen ist.
- Mitteilungen kommen immer in die Pille oben in der Mitte. Wer die Pille abschaltet, bekommt sie als Karten unten rechts. Fragen des Systems stehen in der Mitte, siehe „Fragen und Bestätigen“.

### Symbole in der Leiste

Freigegeben am 2.1.2027, noch nicht gebaut. Bilder: `entwuerfe/2027-01-02/leiste*.png`, zum Ausprobieren: [leiste-ausprobieren.html](entwuerfe/2027-01-02/leiste-ausprobieren.html). Maße bei 1920 × 1080. Bewegungen mit `--ease`. Heute ist die Leiste 50 hoch, mit diesem Entwurf wird „Normal“ 56.

- **Symbol:** Feld 54 × 56, Zeichen 36 groß, 6 von oben. Das Feld reagiert bis zum Bildschirmrand
- **Strich darunter:** 4 hoch. Offen 5 breit, vorn 18, „will etwas“ 18 und orange. Er wird zum Fortschrittsbalken, es gibt keinen zweiten
- **Klick:** Kein Fenster öffnet eins, ein Fenster kommt nach vorn oder wird klein, mehrere zeigen die Vorschau. Mittlere Maustaste öffnet ein neues Fenster
- **Fläche über der Leiste:** Vorschau und Sprungliste liegen auf Glas, 12 über der Leiste, mittig zum Symbol und 12 vom Rand. Immer nur eine davon ist offen

**Sprungliste**

- Rechtsklick, 480 ms halten oder Umschalt+F10. Nach dem Halten zählt das Loslassen nicht als Klick
- 336 breit, Ecken 20, Zeilen 42. Reihenfolge: Angeheftet, Zuletzt geöffnet, Aufgaben, Linie, Programm, „Von der Leiste lösen“, „Alle Fenster schließen“
- Höchstens fünf angeheftete und fünf letzte Einträge. Jede Zeile hat Nadel und Kreuz, Entfernen lässt sich zurücknehmen
- „Zuletzt geöffnet“ lässt sich abschalten, Angeheftetes bleibt

**Fortschritt**

- Balken 36 × 6 unter dem Symbol, dazu ein Zeichen in einem Kreis von 19 unten rechts

| Zustand | Balken | Zeichen |
| --- | --- | --- |
| Läuft | grün, füllt sich | keins |
| Dauer unbekannt | ein Drittel pendelt | keins |
| Angehalten | orange, gestrichelt | Pause |
| Fehler | rot, bleibt stehen | Ausrufezeichen |
| Wartet auf Kennwort | leer | Schloss |
| Fertig | voll, nach 1,7 s weg | Haken |

- Hat ein Programm mehrere Vorgänge, gewinnt der, der auf eine Antwort wartet
- In der Vorschau steht derselbe Vorgang in Worten, mit Anhalten und Abbrechen

**Fenstervorschau**

- Öffnet nach 380 ms, beim Wechsel zum nächsten Symbol nach 70 ms und gleitet dorthin. Verlässt die Maus sie, geht sie nach 300 ms zu
- Je Fenster eine Karte, 256 breit, Bild höchstens 240 × 146 im echten Seitenverhältnis. Die Bilder leben mit. Ab sieben Fenstern wird daraus eine Liste ohne Bilder
- Bleibt die Maus 320 ms auf einem Bild, steht das Fenster groß an seinem Platz, alle anderen blenden aus. Bei den nächsten Bildern nach 60 ms
- **Bildsperre:** Hat ein Fenster sie gesetzt, sind kleines und großes Bild eine neutrale Fläche mit Schloss und „Bild gesperrt“. Eingegebene Kennwörter kommen nie ins kleine Bild, auch nicht mit offenem Auge
- **Tasten:** Pfeil hoch öffnet, links und rechts wählen, Eingabe zeigt, Entf schließt, Esc führt zurück zum Symbol
- **Player:** Darunter Cover 56, Titel, Zeitbalken, Zurück, Wiedergabe, Weiter. Ohne Maus mit Pfeil runter erreichbar

**Zähler**

- Oben rechts am Symbol, 19 hoch, dunkel auf hell und umgekehrt. Nie rot, Rot heißt Fehler. Ab 100 steht „99+“
- Bei „Nicht stören“ wird daraus ein grauer Punkt ohne Zahl, und nichts hüpft
- Für alle und je Programm abschaltbar. Die Zahl steht auch im Namen für Screenreader

**Archive mit Kennwort**

- Die Frage liegt als Karte, 456 breit, im Archivfenster, nicht über dem Bildschirm. Feld mit Auge, darunter eine feste Zeile für Feststelltaste oder Fehler
- Falsch heißt „Das Kennwort stimmt nicht“. Die Eingabe bleibt stehen und ist markiert, nichts wackelt, nichts halb Entpacktes bleibt liegen. Das gilt auch, wenn es sich bei alten ZIPs erst beim Entpacken zeigt
- „Für diesen Vorgang merken“ gibt es nur, wenn noch ein Archiv folgt. „Im Kennwortspeicher merken“ ist ab Werk aus
- Sind auch die Namen verschlüsselt, steht „Inhalt ist verschlüsselt“ statt der Liste
- Ist das Fenster nicht vorn, wartet der Vorgang. Ein Klick auf das Symbol holt die Frage nach vorn
- **Packen:** Kennwort zweimal, Stärke in Worten und „Vergisst du das Kennwort, kann es niemand zurückholen“. „Namen mitverschlüsseln“ gibt es nur bei 7z

**Mehrere Bildschirme**

- Ab Werk hat jeder Bildschirm dieselbe Leiste. Einstellbar: nur auf dem Hauptbildschirm, offene Programme nur beim Fenster, eigene Leiste je Bildschirm
- Ein Fenster gehört dem Bildschirm, auf dem seine Mitte liegt. Überschreitet sie beim Ziehen die Grenze, fliegt das Symbol in 620 ms auf die andere Leiste
- Ein Symbol lässt sich auch selbst hinüberziehen, seine Fenster gehen mit. Nötige Einstellungen schalten sich dabei um, „Rückgängig“ nimmt alles zurück
- Je Bildschirm: Angeheftetes, Ausrichtung, Größe (48, 56, 64 hoch), Infobereich, Uhr. „Wieder überall gleich“ nimmt die Leiste von Bildschirm 1
- **Abgesteckt:** Fenster und Symbole kommen auf den Hauptbildschirm und gehen beim Anstecken an ihren alten Platz zurück. Was man inzwischen selbst verschoben hat, bleibt

### Dock und Glas

Ab Werk bleibt es bei Leiste und Milchglas, beides lässt sich einzeln umstellen.

- **Dock:** nur so breit wie sein Inhalt und mittig: Logo, Programme, Trennlinie, Papierkorb. Uhr und Status schweben daneben in einer eigenen Fläche.
- Im Dock einstellbar: Größe, Vergrößern unter der Maus, Hüpfen beim Öffnen, Fenster ins Programmsymbol verkleinern, zuletzt benutzte Programme (bis zu drei), Papierkorb am Ende.
- **Glas:** klar statt milchig. Fenster und Hintergrund scheinen durch, am Rand bricht sich das Bild mit einem Hauch Farbsaum, eine feine helle Kante läuft außen herum. Eine leichte Tönung hält die Schrift lesbar. Auf dunklem Grund wird das Glas dunkel und die Schrift hell.
- Aus Glas sind Leiste, Dock, Startmenü, Kalender und ihre Menüs, immer alle zusammen. Ecken: Leiste 20, Dock und Startmenü 26, Status 22. Unter dem Sperrbild gibt es kein Glas.
- Die drei Materialien heißen Milchglas, Glas und Fest. „Fest“ hat gar keine Durchsicht.
- Glas gibt es nur für die Bedienung über dem Inhalt, nie im Inhalt selbst und nie Glas auf Glas. Wer weniger Durchsicht will, bekommt dichte Flächen.

### Infobereich „Im Hintergrund“

[Hell](entwuerfe/2027-01-01/infobereich-hell.png), [dunkel](entwuerfe/2027-01-01/infobereich-dunkel.png).

- Neben der Uhr stehen die angehefteten Programme und rechts davon der Pfeil. Läuft nichts im Hintergrund, ist auch der Pfeil weg.
- Der Pfeil öffnet die Karte wie das Kontrollzentrum: vier Kacheln nebeneinander, 94 × 82, Symbol 30, darunter der Name. Unten steht das gewählte Programm mit seinem Zustand und „⋯“.
- Oben rechts schaltet ein Zeichen zwischen Kacheln und Liste um. Es zeigt, wohin es geht. In der Liste ist eine Zeile 48 hoch, das Symbol 24, der Zustand steht unter dem Namen.
- Den Namen bestimmt immer das System, nur der Zustand kommt vom Programm.
- Ein Menü des Programms öffnet neben der Leiste, nie darunter. Solange es offen ist, verschwindet das Schild am Symbol.

### Kalender an der Uhr

- Oben Uhrzeit und Datum, darunter der Monat mit „Heute“ und zwei Pfeilen. Ein Klick auf „Dezember 2026“ zeigt die Monate des Jahres.
- Heute ist ein gefüllter Kreis in `accent`. Tage der Nachbarmonate sind blass. Kalenderwochen stehen links in `muted` und lassen sich ausblenden.

## Schreibtisch

- Der Schreibtisch zeigt den Ordner „Desktop“. Der Papierkorb steht oben links, alles Weitere reiht sich darunter ein und lässt sich frei verschieben.
- Namen haben höchstens zwei Zeilen, gewählt steht der ganze Name da. Auf dunklen Bildern wird die Schrift weiß.
- Zeiger darüber: helle Fläche. Gewählt: Rahmen und Fläche. Gezogen: Das Symbol bleibt blass liegen.
- Beim Umbenennen ist nur der Name markiert, die Endung nicht.
- Der leere Papierkorb ist offen zu sehen, aus dem vollen schauen Blätter heraus.
- Beim Ziehen hängen die Dateien gestapelt am Zeiger: vorn die angefasste mit Namen, dahinter bis zu zwei weitere, dazu die Anzahl. Die zweite Zeile nennt die Größe oder das Ziel, zum Beispiel „Nach „Urlaub 2026““ oder „In den Papierkorb“. Die Karte neigt sich leicht mit der Bewegung.

### Symbole auf dem Schreibtisch

Freigegeben am 2.1.2027, noch nicht gebaut. Bilder: `entwuerfe/2027-01-02/schreibtisch-symbole*.png`, zum Ausprobieren: [schreibtisch-symbole-ausprobieren.html](entwuerfe/2027-01-02/schreibtisch-symbole-ausprobieren.html).

**Grundsatz:** Sortieren, Stapel und Bereiche ändern nur, was man sieht. Keine Datei wandert von selbst in einen anderen Ordner.

- **Rechtsklick:** höchstens zwei Ebenen. Oben „Ansicht“, „Sortieren“, „Immer sortieren“ und „Symbole ausblenden“, darunter „Neuer Bereich“, „Anordnungen …“ und „Aufräumen …“, unten Hintergrundbild und Einstellungen. Zeilen sind 38 hoch, das Menü 258 breit
- **Sortieren:** nach Name, Art, Größe, Geändert oder Zuletzt benutzt, auf Wunsch Ordner zuerst. Der Papierkorb bleibt immer vorn. Einmal sortieren lässt sich zurücknehmen. „Immer sortieren“ merkt sich die alten Plätze und bringt sie beim Ausschalten zurück
- **Bewegung:** Jedes Symbol gleitet in 700 ms an seinen Platz, das nächste startet 9 ms später, alles mit `--ease`
- **Größe:** 24 bis 128, ab Werk 54. Im Menü Sehr klein 28, Klein 42, Mittel 54, Groß 76. Stufenlos mit Regler, Zahl oder Strg und Mausrad. Bis 32 gibt es eigene, einfachere Zeichnungen: volle Farbfläche, weißes Zeichen
- **Raster:** unabhängig von der Größe. Abstand 0 bis 60, ab Werk 10. Im Menü Eng 2, Mittel 10, Weit 30. Unter „Mehr“ waagerecht und senkrecht einzeln. Beim Ändern ist das Raster 1,1 s lang zu sehen
- **Platz für ein Symbol:** bei Größe 54 und Abstand 10 sind es 116 × 110. Er wird nie schmaler als 66 und nie niedriger als 34, und die ganze Fläche lässt sich anklicken
- **Nie übereinander:** Wird es enger, kürzt das System erst den Namen. Der ganze steht unter dem Zeiger und bei Fokus. Was nicht mehr passt, rutscht auf den nächsten freien Platz und kehrt zurück, sobald wieder Platz ist. Reicht auch das nicht, rückt alles enger zusammen, zuletzt werden die Symbole kleiner
- **Name:** unten in zwei Zeilen, unter Größe 36 oder bei sehr engem Abstand in einer. Auf Wunsch rechts daneben wie in einer Liste. Gekürzt wird nur so weit, wie Nachbar, Rand oder Bereich es verlangen, immer mit „…“ und wenn möglich mit Endung: „Mietang….pdf“
- **Lesbar auf jedem Bild:** Schriftfarbe richtet sich nach der Helligkeit genau hinter dem Namen. Ist sie dort unruhig, kommt eine leichte Fläche dahinter. Im Entwurf gemessen: mindestens 5,6 zu 1 auf beiden Fotos, hell und dunkel
- **Ausblenden:** alle, einzelne, beim Teilen oder nach einer Weile. Doppelklick auf eine leere Stelle ist ab Werk aus. Solange alles weg ist, steht neben der Uhr „Symbole zeigen“
- **Stapel:** je Art einer, die obersten drei liegen leicht gedreht (9°) übereinander, oben rechts die Anzahl. Ein Klick öffnet daneben eine Glasfläche mit höchstens vier Spalten
- **Bereiche:** Glas mit Ecken 20, Titelzeile 46 hoch, innen 12 Rand. Ein Bereich kann eine Art von selbst aufnehmen, dann steht das rechts im Titel
- **Einrollen:** Der Rahmen schrumpft in 550 ms auf die Titelzeile und behält seine Breite. Die Symbole werden von seiner Unterkante abgeschnitten, rücken 16 nach oben und blenden aus. Keins ist je außerhalb zu sehen. Rechts im Titel stehen dann bis zu vier kleine Vorschauen, 20 groß. Hält man etwas 260 ms darüber, geht er auf und nach dem Ablegen wieder zu. Eingerollte Symbole erreicht Tab nicht
- **Zwei Bildschirme:** Jedes Symbol hat seinen Platz je Bildschirm. Wird einer abgesteckt, sind seine Symbole auf dem anderen zu Besuch und kehren beim Anstecken genau zurück
- **Anordnungen:** merken Plätze, Bereiche, Größe und Sortierung, nie Dateien. Jede zeigt ein kleines Bild
- **Aufräumen:** zeigt, was seit 3, 6 oder 12 Monaten nicht geöffnet wurde. Auf dem Schreibtisch sind diese Symbole markiert, der Rest ist blass, und der Platz für den Ordner „Aufgeräumt“ ist gestrichelt. Erst nach „Ja“ wird verschoben, danach steht oben „Rückgängig“
- **Farbe:** Blau `#2f8fe0`, gefüllte Knöpfe `#2373bd`

## System-Programme

Einstellungen, Systemmonitor und Dateien sind aus denselben Teilen gebaut.

- Aufbau wie in „Fenster mit Tiefe“: links die Seitenleiste, rechts der Inhalt mit 28 Rand. Unter 640 Breite fällt sie weg.
- Jede Seite hat ein weißes Zeichen auf einem farbigen Quadrat, 24 × 24, Ecken 7. Das Zeichen behält seine Farbe, auch wenn die Seite gewählt ist.
- Farben der Einstellungen: Aussehen `#e8628f`, Konto `#4f6bd8`, Speicher `#2f8fe0`, Netzwerk `#1f9d76`, Datum und Uhrzeit `#e58a2b`, Energie `#1f9d76`, Bedienungshilfen `#8a5ce6`, Standardprogramme `#d9534f`, Datenschutz & Sicherheit `#55555e`, Über dieses System `#8a5ce6`.
- Der Name des Programms steht nur in der Titelleiste, darunter steht groß der Name der Seite, davor ihr Symbol, 36 groß. Knöpfe zur Seite stehen rechts daneben.
- Inhalt liegt in schwebenden Karten. Zeilen sind 44 hoch, mit zweiter Zeile 60.
- Schaltet man zwischen zwei Ansichten um, stehen beide nebeneinander auf `elevated`, die gewählte ist gefüllt in `accent`.
- Kurven sind grau. Farbe steht nur am Zeichen und dort, wo etwas auffällt.
- **Zurück führt immer zu der Seite, die man davor gesehen hat.** Das gilt überall und in jedem Programm, auch wenn ein Knopf, die Suche oder die Seitenleiste in einen anderen Bereich geführt hat. Die Seite steht danach an derselben Stelle wie vorher, mit derselben Auswahl. Was es nicht mehr gibt, wird übersprungen. Nur wer eine Unterseite direkt geöffnet hat, kommt zum übergeordneten Bereich.
- Unterseiten nennen den Weg im Titel: ein Pfeil zurück, die davor gesehene Seite wie „Nach Uhrzeit ›“ in `muted`, dahinter die Seite, auf der man ist. Wer von einer Hauptseite zurück kann, sieht nur den Pfeil.
- Tabs stehen in der Titelleiste, rechts daneben die Fensterknöpfe. Sie sind 42 hoch, der aktive hat die Farbe des Inhalts. Dateien, Konsole und Editor haben sie.
- **Tabs lassen sich überall verschieben:** Der gezogene klebt am Zeiger, die anderen gleiten zur Seite. Getauscht wird, sobald seine vordere Kante die Mitte des Nachbarn erreicht, so kommt er auch bei voller Leiste bis ganz außen. Zieht man ihn aus der Leiste heraus, geht ein neues Fenster mit genau diesem Tab auf, samt allem Ungespeicherten.
- **Fremde Programmnamen stehen nirgends.** Wer nach ihnen sucht, findet unser Programm, darunter steht nur, was es macht.
- Balken haben immer zwei runde Enden, der gefüllte Teil genauso wie der Rest. Sehr kleine Anteile werden zum Punkt, nie zum Strich.
- Wer Aussehen oder Bewegung einstellt, sieht eine kleine Vorschau. Sie läuft nur unter dem Zeiger oder mit Fokus.

### Bereiche mit Liste und Einzelheiten

So sind Firewall und Aufgabenplaner im Admin Center gebaut.

- Die Liste liegt links auf der hellen Fläche. Das Gewählte steht rechts daneben auf dem Rahmen, nicht in einem eigenen Fenster
- Was man rechts ändert, gilt sofort und steht gleich in der Liste. Es gibt keinen Knopf „Speichern“. Ausnahme: Kann ein halb getippter Wert etwas kaputt machen, stehen unten „Verwerfen“ und „Speichern“, wie bei Umgebungsvariablen und Hosts-Datei. Nach dem Löschen steht unten kurz „Rückgängig“
- Ist das Fenster schmal, füllt das Gewählte die Fläche, und der Pfeil führt zurück zur Liste. Ganz schmal entfällt das Symbol neben dem Titel
- Darf man etwas nicht ändern, steht statt des Schalters ein Schloss. Rechts sagt ein Satz warum, darüber steht „Als Administrator öffnen“
- Ist die Liste leer, sagt ein Satz, wie man anfängt

### Einstellungen

- Eine Einstellung ist eine Zeile: links der Name, rechts die Auswahl. 52 hoch, mit einer Erklärung darunter 60. Zusammengehöriges steht in einer Karte, getrennt durch feine Linien.
- Eine Auswahl sagt ohne Erklärung, was sie bewirkt. In „Unerkannt in fremden Netzen“ heißt es „Erkennbar“ und „Unerkannt“, nicht „Echt“ und „Zufällig“.
- Zwei bis vier kurze Möglichkeiten stehen nebeneinander in einer Fläche in `elevated`, 28 hoch, die gewählte gefüllt in `accent`. Alle sind gleich breit und einzeilig, beim Umschalten ändern sich weder Breite noch Höhe. Jede hat höchstens 12 Zeichen und kommt ohne Erklärung aus: „Wenn voll“ statt „Wenn wenig Platz ist“. Geht es wirklich nicht kürzer, steht die Erklärung klein unter dem Namen der Einstellung, nie in der Auswahl. Mehr oder längere kommen in ein Auswahlfeld mit Winkel.
- Passt die Auswahl nicht neben den Namen, rückt sie darunter. Nie breite Kästen für ein einzelnes Wort.
- Vorschaubilder gibt es nur, wenn man die Wirkung sonst nicht sieht. Ändert sich das Echte beim Einstellen sofort mit, wie bei der Taskleiste, braucht es keine.

### Viele Einträge

- Eine Seite zeigt nie eine endlose Liste. Bei mehr als etwa acht Einträgen stehen dort nur die wichtigsten, darunter führt eine Zeile „Alle anzeigen“ mit der Anzahl in eine Unteransicht.
- Was am wichtigsten ist, hängt vom Inhalt ab: das Gewählte immer, dann das Neueste, das meist Benutzte oder das Größte.
- Die Unteransicht hat einen Weg zurück, denselben Titel wie die Zeile und bei vielen Einträgen ein Suchfeld. Dort stehen alle, geordnet in Gruppen.
- Gilt überall: Karten, Raster, Listen, Menüs. Ausgenommen ist nur, wo die Liste selbst der Zweck ist, wie im Dateimanager.

### CPU je Kern

Neben „CPU“ steht der Umschalter „Gesamt“ und „Je Kern“, er merkt sich die Wahl. Bis acht Kerne stehen alle da, sonst die acht, die in der letzten Minute am meisten zu tun hatten, und „Alle Kerne anzeigen“. Kurven bleiben grau, über 90 % wird die Zahl fett.

### Dateien

- Unter der Titelleiste Pfad, Suche und Ansichten (50 hoch). Die Seitenleiste ist 230 breit und liegt auf dem Rahmen, der Inhalt daneben auf `surface`. Die Vorschau ist 328 breit. Unten eine Statuszeile, 32 hoch.
- Die Tabs liegen in der Titelleiste.
- **Zwei Ordner nebeneinander** sind zwei Karten mit runden Ecken und eigenem Rand, dazwischen liegen 12 Punkte Rahmen. Wo man gerade arbeitet, ist der Rand dunkler (`control` statt `border`), der Name steht fett und hat einen Strich in `accent` darunter.
- Das Kontextmenü hat oben Ausschneiden, Kopieren, Einfügen, Umbenennen und Löschen als Zeichen, darunter Einträge mit Text und Untermenüs.
- Links lässt sich ein Ordnerbaum einblenden. Gruppiert wird mit kleinen Überschriften und einer Anzahl, jeder Ordner merkt sich seine Ansicht.
- Die Eigenschaften sind ein eigenes Fenster mit Seiten für Allgemeines und Rechte. Bei den Rechten steht zuerst nur das Wichtigste, der Rest hinter „Erweitert“.
- Zeilen sind 34 hoch. Ordner sind blau, Dateien ein weißes Blatt mit farbigem Zeichen für die Art. Dieselben Symbole stehen in den Dialogen und in fremden Programmen.
- Ein leerer Ordner sagt „Dieser Ordner ist leer.“
- Startseite „Start“: Je Laufwerk eine Karte, 86 hoch, Ecken 12, Abstand 12, in zwei Spalten, unter 560 Breite untereinander. Darauf ein Zeichen von 48 Punkten, der Name fett, ein Balken 8 hoch und „412 GB frei von 640 GB“. Das Laufwerk mit dem System trägt oben links das Logo. Darunter „Zuletzt benutzt“ und „Favoriten“ zum Umschalten, mit Name, Ort und Zeit. Was es nicht gibt, steht nicht da.
- Wird ein Laufwerk knapp, sind Balken und Zeichen der Karte orange und darunter steht „Wird knapp, 19 GB frei von 640 GB“. Fast voll ist rot und zeigt zusätzlich den Knopf „Aufräumen“. In der Seitenleiste bekommt nur ein fast volles Laufwerk ein rotes Zeichen. Farbe steht nie allein, immer mit Text.
- In der Seitenleiste haben bekannte Ordner eine eigene Farbe und ein weißes Zeichen: Desktop `#2f8fe0`, Downloads `#1f9d76`, Dokumente `#5f5d66`, Bilder `#e8628f`, Musik `#e58a2b`, Videos `#8a5ce6`. „Start“ steht ganz oben mit einem Haus.

### Speicher

Je Laufwerk eine Karte mit einem einfarbigen Balken, belegt von gesamt. Darunter „Was Platz braucht“: ein Balken, 22 hoch, für das ganze Laufwerk, und die Arten von groß nach klein. Rechts im Balken steht immer der freie Platz in `border`, und die letzte Zeile heißt „Frei“. Sonst sähe ein fast leeres Laufwerk voll aus. Zwischen den Stücken sind 2 Punkte Luft, nur außen ist er rund. Jede Art ist mindestens 8 breit, so bleibt sie auch auf einem großen, leeren Laufwerk zu erkennen. Anteile zählen immer vom ganzen Laufwerk. Neben jeder Farbe steht Text.

| Was | Farbe |
| --- | --- |
| System | `#257de0` |
| Programme | `#f47230` |
| Eigene Dateien | `#00b894` |
| Downloads | `#f2a600` |
| Papierkorb | `#ee7fac` |
| Anderes, noch nicht Gezähltes | `#a0a0a8` |
| Frei | `border` |

Die Reihenfolge ist auf Farbsehschwächen geprüft und bleibt immer gleich, auch wenn eine Art fehlt.

Darunter „Warnung bei wenig Platz“ mit einem Schalter für alles und einem je Laufwerk, dann „Automatisch aufräumen“ mit „Aus“, „Bei wenig Platz“ und „Jede Woche“. Was weg darf, steht erst da, wenn es nicht aus ist.

Die Mitteilung dazu kommt in die Pille oben in der Mitte: Zeichen eines Laufwerks, Überschrift, eine kurze Zeile und zwei Knöpfe, 34 hoch und ganz rund. Links steht gefüllt, was hilft, daneben, was sie abschaltet, ganz rechts das Kreuz. Mit Knöpfen ist die Pille 640 breit statt 470. Ist es dafür zu eng, fehlt der zweite Knopf. Knöpfe hat nur das System, nie ein Programm.

### Speicherplatz

Ein eigenes Programm für „Was braucht so viel Platz?“. Zwei Hälften, mehr ist nie gleichzeitig zu sehen.

- Oben das Laufwerk und ein geteilter Balken, darunter „701 GB frei von 952 GB“. Links die Ordner von groß nach klein mit Balken, rechts Kacheln, Dateiarten oder größte Dateien.
- Ein Klick markiert auf beiden Seiten dasselbe, ein Doppelklick geht hinein. Die Farbe eines Ordners bleibt links und rechts gleich, Unterordner sind heller.
- Farben der Reihe nach: `#1f9d76`, `#2f8fe0`, `#5f5d66`, `#e8628f`, `#8a5ce6`, `#e58a2b`, `#b07a2a`, der Rest `#86858e`.
- Kleines fasst „Weitere 6“ zusammen. Unten steht, was gewählt ist, daneben „Im Dateimanager zeigen“ und „Löschen …“. Löschen ist endgültig und fragt nach, vorausgewählt ist „Nein“.
- Oben rechts „Ordner“ und „Aufräumen“ zum Umschalten, in schmalen Fenstern steht der Knopf unten.
- „Aufräumen“: Groß steht, wie viel weg kann. Darunter eine Karte mit Zeilen zu 66, je Gruppe ein Kästchen, ein farbiges Zeichen, Name, ein Satz dazu, Größe und Pfeil zum Aufklappen. Angekreuzt ist nur, was sicher weg kann. Unten steht, wie viel gewählt ist und wie viel danach frei ist. Nach dem Löschen ist nichts mehr angekreuzt.

### Standardprogramme

- Eine Zeile je Aufgabe, rechts das Programm, das gerade gilt. Dahinter liegt die Auswahl.
- Dort hat jedes Programm Kreis, Symbol, Namen und Herkunft. Rechts steht „Installiert“ mit Haken oder „Nicht installiert“ mit Pfeil nach unten.
- Wählt man eins, das fehlt, lädt es sofort: Balken, Prozent, „Abbrechen“. Klappt es nicht, bleibt das alte.
- Unter der Auswahl steht immer, dass NyuOS von der offiziellen Seite des Herstellers lädt und dann installiert.

### Systemmonitor

- **Verlauf:** CPU, Arbeitsspeicher, Grafikkarte, Datenträger und Netzwerk der letzten 15 Minuten untereinander auf einer Zeitachse. Ein Klick wählt in allen Kurven denselben Moment, darunter steht, was da lief. Eine Ebene tiefer ist jeder Wert groß zu sehen.
- **Benutzer:** je Konto eine Zeile mit CPU, Arbeitsspeicher, Datenträger und Netzwerk, aufgeklappt die Programme dazu.
- **Dienste:** Suche, Zustand und Starttyp in einer Liste. Starten, Anhalten und Neu starten stehen bei der gewählten Zeile.

### Editor, Rechner, Bildschirmfoto und Malen

Freigegeben am 30.12.2026. Alle vier sind gebaut: `os/schreibblatt`, `os/rechenblatt`, `os/bildblatt` und `os/malblatt` in NyuOS, gemeinsame Teile in `os/blatt`. Zum Ausprobieren: `entwuerfe/2026-12-30/neue-apps-ausprobieren.html`.

| Programm | Symbol | Gefüllte Knöpfe |
| --- | --- | --- |
| Editor | `#2f8fe0` | `#2373bd` |
| Rechner | `#e58a2b` | `#c9731a` |
| Bildschirmfoto | `#1f9d76` | `#17805f` |
| Malen | `#e8628f` | `#c23f6d` |

- Alle vier haben den Aufbau aus „Fenster mit Tiefe“, aber keine Seitenleiste mit Bereichen. Oben in der Fläche liegen die Werkzeuge, unten eine schmale Zeile mit Angaben zum Inhalt. Der Rechner hat statt beidem Anzeige und Tasten.
- Das gewählte Werkzeug liegt als helle Karte in der Farbe des Programms. Jedes Werkzeug ist ein Zeichen mit Namen unter dem Zeiger.
- Einen Schein gibt es in keinem der vier, denn neben dem Symbol steht kein großer Titel.
- **Editor:** Die Dateien sind Tabs in der Titelleiste, ein Punkt statt des Kreuzes heißt „noch nicht gespeichert“. Suchen und Ersetzen klappt als eine Zeile über dem Text auf. Zoom, Zeilenenden und Zeichensatz stehen unten rechts und lassen sich dort anklicken. Der Text steht in UwU Console. Muster setzt man aus Bausteinen mit normalen Wörtern zusammen („Zahl, 4-stellig“), darunter steht als Satz, was gefunden wird. Beim Ersetzen zeigt jede Zeile vorher und nachher. Die Markdown-Vorschau steht rechts neben dem Text.
- **Rechner:** Die Art (Standard, Wissenschaft, Programmierer, Grafik, Umrechnen, Datum, Gehalt) wählt man am Namen in der Titelleiste. Über dem Ergebnis steht die ganze Rechnung. Solange sie nicht abgeschlossen ist, ist das Ergebnis `muted`. Ziffern sind weiß, Rechenzeichen getönt, nur „=“ ist gefüllt. Der Verlauf klappt rechts daneben auf und macht das Fenster breiter. Grafik, Datum, Gehalt und Währung sind eigene Arten am selben Ort. Das kleine Fenster hat nur Anzeige und Tasten und bleibt vorn.
- **Aufnehmen:** Der Bildschirm wird dunkler, oben schwebt eine Leiste mit Bereich, Fenster, Bildschirm, Alles und der Verzögerung. Der gewählte Teil bleibt hell und hat einen weißen Rand, seine Größe in Punkten steht darunter.
- **Danach** kommt unten rechts eine kleine Karte mit dem Bild. Ein Klick führt zum Bearbeiten. Es öffnet sich nie von selbst ein Fenster. Erkannter Text steht rechts neben dem Bild, Verdecktes heißt dort „[verdeckt]“. Angeheftete Bilder zeigen ihr Kreuz erst unter der Maus.
- **Malen:** Werkzeuge stehen links auf dem Glas, Farben und Dicke oben. Die gewählte Farbe steht größer vor den anderen und hat in der Reihe einen Ring. Pfeil, Rahmen, Stift und Text sind dieselben wie beim Bildschirmfoto. Pinsel, Ebenen, Farben und Filter klappen rechts in einer Leiste auf, 290 breit, immer nur eine davon. Das Fenster wird dabei breiter, das Bild bleibt ganz zu sehen. Jeder Pinsel zeigt einen gemalten Strich, jede Ebene ein kleines Bild. Durchsichtiges ist grau-weiß kariert.

### Einstellungen: Grafiktablett

Freigegeben am 30.12.2026, noch nicht gebaut. Bilder: `entwuerfe/2026-12-30/grafiktablett*.png`, zum Anklicken in `neue-apps-ausprobieren.html` hinter dem Zahnrad.

- Oben je Gerät eine Karte, das gewählte hat einen Rahmen in der Farbe der Seite
- Tablett und Bildschirme sind gezeichnet, wie sie wirklich stehen. Das Rechteck auf dem Tablett zeigt seine Größe in Millimetern
- **Rechtecke zum Ziehen:** Griffe nur in den Ecken, ziehen geht auch an jeder Kante. In der Mitte zeigt die Maus vier Pfeile, an Kante und Ecke zwei. Gilt überall, wo man eine Fläche aufzieht
- Ab Werk wählt man einen ganzen Bildschirm. „Nur ein Teil vom Bildschirm“ legt dort ein zweites Rechteck an
- „Absolut“ und „Relativ“ stehen neben der Überschrift. Bei „Relativ“ fällt weg, was dann nichts tut
- Was man einstellt, probiert man direkt daneben aus: die Druckkurve hat ein Feld zum Malen
- Eine Taste am Tablett leuchtet auf, solange die Maus auf ihrer Zeile steht

### Player

Freigegeben am 30.12.2026. Für Musik gebaut am 31.12.2026: `os/klangblatt` in NyuOS. Videos fehlen noch. Bilder: `entwuerfe/2026-12-30/player*.png`, zum Anklicken in `neue-apps-ausprobieren.html`. Die Funktionen folgen der VLC-Studie von [Juxtopposed](https://www.figma.com/community/file/1691465999134370980) (CC BY 4.0), das Aussehen ist unseres.

- Symbol `#8a5ce6`, gefüllte Knöpfe `#7a48dd`. Die Farbe lässt sich im Player ändern
- Unten steht genau eine Zeile. Die Zeitleiste ist dick und an den Kapiteln unterbrochen, Lesezeichen sind orange Punkte darüber. Darunter lassen sich die Untertitel zeigen
- Rechts klappt eine Spalte auf, 352 breit: Ablauf, Bild, Ton und Text, oder Warteschlange und Lesezeichen. Immer nur eine
- Filter, Klangbild und Visualizer zeigen ein kleines Bild von dem, was sie tun
- Fragen wie „Weiter bei 12:35?“ stehen unten über dem Film, die Untertitel rücken darüber
- Im Vollbild schweben beide Leisten auf Glas und gehen nach 2,2 Sekunden weg
- Bei Musik füllt der Visualizer die Fläche. In der Mitte sitzt das Cover oder ein eigenes Logo, die Farben kommen vom Cover, Titel und Name stehen unten links
- **Visualizer als Widget** (freigegeben, `visualizer-widget*.png`): liegt ohne Rahmen auf dem Schreibtisch. Erst unter der Maus erscheinen eine Glasfläche und oben links die Knöpfe für Stil, Kanal, ganze Fläche und Glas

### Widgets auf dem Schreibtisch

Entwurf vom 31.12.2026: `entwuerfe/2026-12-31/widgets*.png`, zum Ausprobieren `entwuerfe/2026-12-30/neue-apps-ausprobieren.html#zuhause`. Freigegeben am 31.12.2026.

- Glaskarten auf einem Raster aus Quadraten: 148 breit, 16 Abstand, Ecken 24. Jede Karte gibt es in festen Größen, der Rest rückt nie von selbst
- Oben links das Symbol, daneben Name und Zustand. Der Schein geht vom Symbol aus. Nur bei einem Licht, das an ist, wird er stärker und nimmt dessen Farbe an
- Regler sind breite Balken in der Farbe des Widgets, mit Wasserkante und Linse wie unter „Regler und Ladebalken“. Man kann sie an jeder Stelle anfassen. Die Wellen bleiben im Balken und blinken nie
- Schalter an Steckdosen gleiten weich hinüber, dabei wechselt die Farbe mit
- Antwortet ein Gerät nicht, springt der Schalter zurück, die Karte wackelt kurz und dort steht „Keine Antwort“
- Beim Ziehen erscheint das Raster, das Ziel leuchtet. Fenster liegen immer darüber
- Rechts klappt „Widgets“ auf: erst die vom PC, dann die aus Home Assistant. Rechtsklick auf eine Karte ändert Größe und Sperrbildschirm
- Verläufe haben eine Farbe und nennen den Wert unter der Maus

### Foto-Widgets

Freigegeben am 2.1.2027, noch nicht gebaut. Bilder: `entwuerfe/2027-01-02/foto-widgets*.png`, zum Ausprobieren: [foto-widgets-ausprobieren.html](entwuerfe/2027-01-02/foto-widgets-ausprobieren.html). Sie gehören zu „Fotos“ und liegen auf demselben Raster wie alle Widgets.

- **Stile:** Ganzes Bild, Sofortbild, Kreis, Collage, Stapel, dazu „Heute vor einem Jahr“. Ecken 24, beim Sofortbild und bei den Karten im Stapel 16
- **Größen** in Feldern, Breite mal Höhe: Klein 1 × 1, Mittel 2 × 2, Groß 3 × 3, Breit 2 × 1, Quer 3 × 2, Hoch 2 × 3. Den Kreis gibt es nur in Klein, Mittel und Groß, das Sofortbild nicht in Breit. Was nicht geht, ist blass und nicht weg
- **Rand:** ohne, 6 oder 12, immer weiß, auch im Dunkeln. Das Sofortbild hat mindestens 14, unten steht Platz für Ort oder Datum
- **Ausschnitt:** Das Hauptmotiv ist von selbst ganz zu sehen. In der Vorschau lässt sich das Bild ziehen und vergrößern, „Automatisch“ stellt es zurück
- **Wechsel:** Das neue Bild blendet in 1,15 s über das alte, nie mit hartem Schnitt. In der Collage wechselt immer nur ein Feld, im Stapel rutscht die vordere Karte zur Seite und nach hinten. Ein Klick blättert den Stapel
- **Inhalt:** Ein Bild, Album oder Alle Bilder. Beim Umschalten ändern Auswahl und Fenster nie ihre Größe
- **„Nur echte Fotos“** ist ab Werk an, bei Alben und bei allen Bildern. Es lässt Screenshots, Dokumente und Bilder mit viel Text weg. „Weggelassen ansehen“ zeigt jedes davon mit Grund, ein Klick lässt es wieder zu
- Bei „Alle Bilder“ steht immer: „Auch Screenshots und Dokumente können auftauchen“, und dass der Schalter hilft, aber nicht ganz sicher ist
- **Sperr- und Anmeldebildschirm** haben eine eigene Auswahl, vorausgewählt ist ein Album. Dort sind die Widgets größer, höchstens 1,5-mal, und es gibt höchstens zwei. Sie stehen rechts, Uhr und PIN links
- „Alle Bilder“ gilt dort erst nach einer roten Karte: „Jeder sieht diese Bilder“, „Auch ohne Anmeldung. Nimm lieber ein Album.“ Der gefüllte Knopf heißt „Album wählen“, der andere „Trotzdem alle“. Die Karte bleibt danach stehen
- **„Heute vor einem Jahr“** zeigt Bilder vom selben Tag aus früheren Jahren, darauf den Ort und die Jahre zum Anklicken. Die Überschrift nennt den echten Abstand, etwa „Heute vor 5 Jahren“. Gibt es vom Tag nichts, steht dort „Aus dieser Woche“. Mindestens Mittel
- **Rechtsklick:** Nächstes Bild, Dieses nicht mehr, In „Fotos“ öffnen, Anpassen, Entfernen. Bei Erinnerungen auch „Nicht mehr erinnern“, für dieses Bild oder für Tag, Woche, Monat oder Jahr. Alles davon lässt sich gleich danach rückgängig machen
- Fehlt das Bild oder ist das Album leer, bleibt das Widget liegen, sagt in einem Satz warum und hat einen Knopf für ein anderes

### Bildschirm teilen

Freigegeben am 2.1.2027, noch nicht gebaut. Bilder: `entwuerfe/2027-01-02/bildschirm-teilen*.png`, zum Anklicken `bildschirm-teilen-ausprobieren.html`.

- Petrol `#1a7f95`. Der Einstieg ist eine breite Kachel im Kontrollzentrum, die Liste öffnet in derselben Fläche. Gesucht wird nur, solange sie offen ist
- Vor dem Teilen zeigt ein gezeichneter Fernseher, was dort zu sehen sein wird: ganzer Bildschirm, ein Fenster oder ein zweiter Bildschirm
- Was privat ist, trägt ein geschlossenes Auge und „Siehst nur du“ und fehlt auch in der Vorschau
- Solange geteilt wird, steht das Gerät als Pille neben der Uhr, ein Klick auf das Kreuz beendet
- Ein unverschlüsseltes Gerät sagt das in der Liste und noch einmal vor dem Teilen
- Reißt die Verbindung ab, kommt oben eine Pille mit Countdown, „Jetzt“ und „Beenden“. Der Fehlercode steht unter „Mehr anzeigen“

### Handy-Bildschirm

Freigegeben am 2.1.2027, noch nicht gebaut. Zum Ausprobieren: [handy-ausprobieren.html](entwuerfe/2027-01-02/handy-ausprobieren.html).

- **Farbe:** Violett `#a03fb2`, im Dunkeln `#dc8fea` für Schrift und Zeichen. Das Zeichen ist ein Handy
- **Nie ab Werk:** Man findet es in der Suche und unter Einstellungen › Zusatzfunktionen. Nach der Installation ist der Empfang aus, bis man ihn einschaltet. In öffentlichen Netzen bleibt er aus, und das steht dabei
- **Nur ansehen und anhören:** Der PC steuert das Handy nie, auch nicht bei Android. Klicks auf das Bild tun nichts
- **Anleitung:** links drei Schritte mit Symbol, rechts ein Bild mit PC und Handy. iPhone und Android sind gleich aufgebaut. Entwickleroptionen kommen nirgends vor
- **Zweiter Weg:** Nur bei Android steht unter den Schritten „Dein Handy findet den PC nicht?“. Erst dort kommen die NyuOS-App und ihr QR-Code, in denselben zwei Flächen
- **Koppeln:** Der Code steht groß auf dem PC und wird am Handy getippt. Nach einem Fehler kommt ein neuer. Gemerkte Handys fragen nicht mehr und lassen sich entfernen
- **Fenster:** Hochkant stehen die Knöpfe rechts neben dem Handy, quer darunter, nie auf dem Bild. Jeder hat Zeichen und Namen, „Beenden“ steht mit Abstand. Dreht man das Handy, dreht sich das Fenster mit der Bewegungskurve mit
- **In der Leiste** steht der Name des Handys, solange etwas zu sehen ist. Das Kreuz daneben beendet es mit einem Klick
- **Pause** macht das Bild unscharf. **Nicht erreichbar** macht es grau und zählt bis zum nächsten Versuch, der Fehlercode steht unter „Mehr anzeigen“

### Updates

Freigegeben am 2.1.2027, noch nicht gebaut. Bilder: `entwuerfe/2027-01-02/updates*.png`, zum Ausprobieren: [updates-ausprobieren.html](entwuerfe/2027-01-02/updates-ausprobieren.html).

- **Farbe:** Petrol `#12868f`, gefüllte Knöpfe `#0f7680`. Sicherheit hat ein Schild, in Meldungen auf Orange `#c9731a`, nie auf Rot
- **Zustand oben:** eine große Karte mit Symbol im Ring, einem Wort („Alles aktuell“, „Lädt“, „Bereit zum Neustart“), einem Satz und einem Knopf. Der Ring zeigt den Fortschritt
- **Einträge** stehen in den Gruppen System, Treiber und Programme: alte und neue Fassung, Größe und ein Schild für die Art (Sicherheit, Fehlerbehebung, Neues). Der Balken steht an der Stelle der zweiten Zeile, die Höhe bleibt gleich. Bei Programmen anderer Hersteller steht keine Art, weil NyuOS sie nicht sicher kennt
- **Fassungen** sind Karten nebeneinander, links die älteste: Weg zurück, Läuft, die neue mit Ring. Alle drei bleiben, solange Platz ist
- **Ankommen:** ein Punkt am Zahnrad. Eine Mitteilung gibt es nur, wenn etwas zu tun ist. Was keinen Neustart braucht, kommt still, offene Programme beim Schließen mit einem Balken unter ihrem Symbol
- **Neustart:** nie ungefragt. Ist etwas nicht gespeichert, fragt NyuOS zuerst
- **Ausschaltmenü:** „Aktualisieren und ausschalten“ mit Restzeit, darunter „Nur ausschalten“. Schlafen, Sperren und Abmelden gehen immer
- **Pause** gilt für Neues und Fehlerbehebungen, bis zu einem Datum oder „Bis ich es wieder einschalte“. In der Zeile darunter steht, dass Sicherheitsupdates trotzdem kommen
- **„Was ist neu“** ist eine Karte unten rechts mit höchstens drei Dingen, der Schalter zum Abstellen ist darauf

**Sicherheitsupdates mit Neustart**

- Die Meldung kommt alle 3 Stunden oben in der Mitte mit drei Karten zur Wahl. Zweimal genügt ein Klick zum Verschieben. Sie sagt ehrlich, wie oft schon verschoben wurde, und immer „Kommt spätestens beim Ausschalten“
- Beim dritten Mal öffnet „Später“ eine Warnkarte: ein konkreter Satz, was passieren kann, seit wann die Lücke bekannt ist und ob sie ausgenutzt wird. Erst der Haken macht „Trotzdem verschieben“ frei, gefüllt bleibt „Jetzt neu starten“. Danach ist bis zum nächsten Morgen Ruhe, am Zahnrad bleibt ein Schild
- Liegt eins bereit, fehlt „Nur ausschalten“, und ein Satz im Menü sagt warum. Ausnahme ist ein fast leerer Akku: Dann steht vorher da, dass der PC ohne Update ausschaltet
- Im Spiel, im Vollbild, beim Vorführen und Teilen wartet die Meldung, bis es vorbei ist

**Beim Neustart und danach**

- Ein Ring um das ruhende Logo, darunter die Restzeit. Kein Knopf zum Abbrechen. Dauert es länger, steht genau das da. Was bei Stromausfall gilt, steht unter „Mehr anzeigen“
- „Siehst du alles?“ zählt 15 Sekunden im Ring herunter, vorausgewählt ist „Nein, zurück“
- Nach zwei Fehlstarts sagt eine Karte, was läuft, warum und was mit den Dateien ist. Der Code steht unter „Mehr anzeigen“

**„Geht etwas nicht?“**

- Zeitleiste mit einer Spalte je Tag: oben die Probleme mit Anzahl, unten alle Änderungen als Zeichen. Ein Strich zeigt, seit wann es nicht geht
- Der Verdacht steht immer in Worten („Starker Verdacht“, „Möglich“, „Kaum Verdacht“) und mit Begründung. „Gefunden“ heißt es erst nach dem Ausprobieren
- Beim Ausprobieren ist jede Änderung eine Kachel: „Aktiv“, „Zurückgesetzt“ mit gestricheltem Rand, „Scheidet aus“ blass mit Haken
- Das Rettungssystem zeigt dieselbe Zeitleiste, immer dunkel und mit den Pfeiltasten bedienbar. Einen einzelnen Treiber nimmt man dort nur nach Fehlstarts ohne Anmeldung zurück

### VPN

Freigegeben am 2.1.2027, noch nicht gebaut. Bilder: `entwuerfe/2027-01-02/vpn*.png`, zum Ausprobieren: [vpn-ausprobieren.html](entwuerfe/2027-01-02/vpn-ausprobieren.html).

- **Farbe:** Grün vom Netzwerk `#1f9d76`, gefüllte Knöpfe `#17805f`. Das Zeichen ist ein Schlüssel. Jede Verbindung hat ihr eigenes Symbol mit eigener Farbe, daneben Name, Art und Server
- **Wegbild:** Links der PC, in der Mitte der Schlüssel, rechts die Ziele. Dick und grün geht durchs VPN, dünn und grau direkt. Darunter sagt ein Satz dasselbe in Worten. Es steht überall, wo man wählt, was hindurchgeht
- **Kontrollzentrum:** Der Kreis der Kachel schaltet das zuletzt benutzte VPN, der Pfeil öffnet die Liste in derselben Fläche. Unter der Liste steht für die gewählte Verbindung „Alles“ oder „Nur Firma“. Das geht auch, während sie läuft, und jede Verbindung merkt sich ihre Wahl
- **Wechseln:** Es läuft immer nur eine Verbindung. Schaltet man eine andere ein, trennt sich erst die alte, dann dreht sich am Schlüssel der neuen ein kleiner Bogen
- **Fachwörter** wie „Full Tunnel“, „Split Tunnel“ und „Split DNS“ stehen nur klein und grau rechts neben der Überschrift
- **Vorgegeben:** Legt die Firma etwas fest, steht dort ein Schloss mit „Von der Firma festgelegt“. Die Auswahl bleibt zu sehen, ist aber grau
- **In der Leiste** steht der Schlüssel nur, solange ein VPN an ist oder etwas nicht stimmt. Verbinden, Fehler und Anhalten haben je ein eigenes kleines Zeichen daran, nie nur eine Farbe
- **Hinzufügen:** Datei, Code oder von Hand. Vor dem Speichern kommt immer eine Zusammenfassung. Schlüssel und Kennwörter sind überall nur Punkte. Was NyuOS aus einer Datei nicht übernimmt, steht als neutraler Hinweis mit Infozeichen da
- **Interne Namen:** Jede Domain ist eine Zeile mit Schalter. „Testen“ zeigt die Adresse und darunter, wer gefragt wurde und auf welchem Weg
- **Von selbst in fremden WLANs** gilt nur für eine Verbindung. Nimmt eine zweite es der ersten weg, steht kurz „Gilt jetzt für „Firma“ statt „Zuhause““ mit „Rückgängig“ da
- **Keine Antwort** ist orange, **abgebrochen** ist rot. Ist das Internet angehalten, sagen es Pille, Kachel und Leiste zugleich. „Jetzt“ ist gefüllt, „Ohne VPN weiter“ steht daneben
- **Die Pille** hält mindestens 12 Abstand zum Titel der Seite darunter

### Verschlüsselte Laufwerke

Freigegeben am 2.1.2027, noch nicht gebaut. Bilder: `entwuerfe/2027-01-02/verschluesselung*.png`, zum Ausprobieren: [verschluesselung-ausprobieren.html](entwuerfe/2027-01-02/verschluesselung-ausprobieren.html).

- **Farbe:** Violett `#7a48dd`, Zeichen ist ein Schloss. Grün heißt verschlüsselt oder offen, Orange gesperrt, das Wort steht immer dabei
- **Im Alltag merkt man nichts:** Der PC startet bis zur gewohnten Anmeldung. Eine PIN beim Start gibt es nur freiwillig in den Einstellungen, ab Werk ist sie aus. Ohne Sicherheitschip kommt das Kennwort gleich beim Start und meldet auch an. Es bleibt bei einer Eingabe
- **Nachfrage:** Hat sich am Start etwas geändert, steht dort „Kurz bestätigen“: ein Satz mit dem Grund und ein Feld für die gewohnte PIN. Danach ist man angemeldet
- **Wiederherstellen** kommt nur bei neuem oder leerem Chip und nach zu vielen Fehlern. Links groß das Kamerabild mit Rahmen, es erkennt den QR-Code und geht von selbst weiter. Rechts stehen „USB-Stick anstecken“ und „Wörter eintippen“. Ohne Kamera steht der Stick groß links, und rechts steht „Keine Kamera gefunden“
- **Kamerabild:** Unten ein Satz, was zu tun ist, oben links „Kamera an, das Bild bleibt hier“. Erkannt heißt grüner Rahmen und Haken
- **Acht Wörter statt Ziffern:** Felder mit Nummern, vier je Reihe. Nach drei Buchstaben ergänzt sich ein eindeutiges Wort, der ergänzte Teil ist markiert. Was es nicht gibt, wird sofort rot
- **Ablegen:** Oben die Wörter mit dem QR-Code, darunter sechs Karten: Handy, Passwort-App, USB-Stick, NAS, Drucken, Abschreiben. Eine erledigte Karte hat einen grünen Haken, den Ort und das Datum. Überall entsteht dasselbe Bild: QR-Code, darunter die acht Wörter. Auf dem Laufwerk, das er öffnen soll, lässt er sich nicht ablegen, und der Grund steht da
- **Jetzt ausprobieren:** Danach scannt man einmal. Ohne Kamera gehen der Stick oder zwei Wörter
- **Fortschritt:** Balken, Restzeit in Worten, Prozent und „Pause“ in der Zeile des Laufwerks. Angehalten ist der Balken grau
- **Ausschalten** fragt nach. Gefüllt und rot ist „Ausschalten“, links steht „Nicht ausschalten“
- **BitLocker-Laufwerke in „Dateien“:** graues Zeichen mit orangem Schloss. Kennwort und Schlüssel stehen zum Umschalten nebeneinander, die 48 Ziffern in acht Gruppen, jede wird beim Tippen geprüft. Offen hat das Laufwerk einen grünen Streifen mit „Nur lesen“

### Bildschirmschoner

Freigegeben am 2.1.2027, noch nicht gebaut. Bilder: `entwuerfe/2027-01-02/bildschirmschoner*.png`, zum Ausprobieren: [bildschirmschoner-ausprobieren.html](entwuerfe/2027-01-02/bildschirmschoner-ausprobieren.html).

- Einstellungen › Sperrbildschirm › Bildschirmschoner, ab Werk aus. Die Farbe ist die von „Aussehen“
- Fünf Arten als Karten, jede zeigt klein genau das, was später läuft: Fotos, Uhr, Hintergrund, Musik, Schwarz
- Beide Zeiten liegen auf einem Balken mit zwei Griffen: hell ist Arbeit, farbig der Bildschirmschoner, dunkel der ausgeschaltete Bildschirm. Ein Griff schiebt den anderen vor sich her
- **Fotos:** Quelle wie bei den Foto-Widgets, der Hinweis „Wer vorbeigeht, sieht diese Bilder“ steht daneben. Übergang 2 Sekunden, Hochkantbilder zu zweit, kein Motiv wird angeschnitten
- **Hintergrund** läuft wie draußen oder als Zeitraffer. Ohne Musik kommt statt des Visualizers die Uhr
- Start auch über eine Ecke: Die Maus muss dort 0,7 Sekunden bleiben, ein Streifen reicht nicht
- Jede Taste und jeder Klick beendet, danach kommt das Anmelden. Wer das abschaltet, liest „Jeder kann danach an deinen PC“. Bei Filmen, Spielen und Präsentationen wartet er
- **OLED schonen** ist an, sobald NyuOS einen OLED erkennt. Es heißt „verringert Einbrennen“, nie „verhindert“
- Mit OLED-Schonung ist der Grund echtes Schwarz. Fotos, Uhr, Cover und Titel wandern gleichmäßig über die Fläche, nach 10 Minuten wird alles noch einmal dunkler. Cover und Titel wandern zusammen, der Titel steht immer darunter
- **Schwarz** zeigt nur alle fünf Minuten kurz die Uhr, jedes Mal woanders
- Im Alltag: Bild um 1 bis 2 Punkte verschieben, Leiste nach einer Minute Ruhe abdunkeln, auf Wunsch ausblenden. Die Pflege macht der Bildschirm selbst, NyuOS nimmt ihm dafür nie den Strom
- Zwei kleine Bildschirme zeigen die Belastung mit und ohne. Solange sie gerechnet und nicht gemessen ist, steht „Rechenbeispiel“ dabei

### Zusatzfunktionen in den Einstellungen

Entwurf vom 31.12.2026: `entwuerfe/2026-12-31/zusatzfunktionen*.png`, zum Ausprobieren `entwuerfe/2026-12-30/neue-apps-ausprobieren.html#zusatz`. Freigegeben am 31.12.2026.

- Neun Gruppen als Karten statt einer Liste aus 130 Namen: Symbol, Name, ein Satz und wie viel davon an ist. Was es noch gar nicht gibt, ist blasser und sagt „Noch nicht da“
- In der Gruppe steht je Funktion ein Satz, die Größe und ein Schalter. „Noch nicht da“ hat keinen Schalter. Einzelheiten klappen auf: Name in Windows, Dienst, Neustart
- Die Suche findet auch den Namen aus Windows
- Beim Einrichten läuft unten in der Zeile ein bunter Strich. Nur wenn ein Neustart nötig ist, erscheint unten eine Karte mit „Später“ und „Neu starten“
- Unsicheres wie SMB 1.0 fragt vorher und gilt nur für das eine Gerät, das man nennt
- **In der Suche:** Was nicht installiert ist, steht hinter allem Installierten. Das Symbol ist grau mit gestricheltem Rand, darunter „Nicht installiert“ und die Größe. Enter installiert es und öffnet es danach. Beim Laden füllt sich das Symbol von unten mit seiner Farbe, der Rand geht erst am Ende weg. Ohne Internet steht das in derselben Zeile, mit „Nochmal“. Entwurf: `entwuerfe/2026-12-31/suche-extras.png`, klickbar `suche-extras-ausprobieren.html`, noch nicht freigegeben

### Cove: VMs und Container

Vom 31.12.2026: `entwuerfe/2026-12-31/cove*.png`, klickbar `cove-ausprobieren.html`. Gefällt Mini so.

- **Farbe:** Petrol `#1f7f8f`. Türkis im Balken ist gerade benutzt, Grau zugeteilt und noch frei. Die Legende steht immer dabei
- **Zahlen** wie Kerne und Speicher lassen sich ziehen und daneben eintippen
- **Bildschirm einer VM:** eingebettet, als eigenes Fenster oder im Vollbild. Im Vollbild kommt die Leiste, wenn die Maus oben anstößt
- **Zustand** steht als Punkt mit Wort. Abbilder: Grün „Läuft“, Orange „Container ist aus“ oder „Stapel ist aus“, Grau „Unbenutzt“, daneben von wem sie gebraucht werden
- Jede Zeile hat ihre Aktionen als Knopf und noch einmal per Rechtsklick
- Löschen und hartes Ausschalten fragen vorher und sagen, was dabei bleibt

### Verbindungen (Bildschirme und SSH)

Entwurf vom 31.12.2026: `entwuerfe/2026-12-31/verbindungen*.png`, klickbar `verbindungen-ausprobieren.html`. Die Bildschirme gefallen Mini, SSH wird noch gezeigt.

- **Server über SSH** sind Karten wie alle anderen, mit dunkler Konsole als Bild. Daneben lassen sich Dateien, Tunnel und Befehle einblenden
- **Wer dort schon angemeldet ist,** wählt mit zwei großen Karten „Übernehmen“ oder „Gleichzeitig“. Hat der andere PC mehrere Bildschirme, stehen sie als drei kleine Zeichnungen zur Wahl: Passend, Einzeln, Alle. Deine eigenen wählst du wie unter „Eigene Bildschirme für eine Verbindung“
- **Hilfe** trennt „Im selben Netz“ (kurzer Code) und „Übers Internet“ (Einladung und Antwort). Dass es direkt und ohne Server geht und wo das scheitert, steht darunter
- **Farbe:** Blau `#3d6fc4`. Verbindungen sind Karten mit dem letzten Bild, darunter Name, Adresse und ein Punkt für den Zustand
- Offene Verbindungen sind Tabs in der Titelleiste und lassen sich als eigenes Fenster herausziehen. Ist keine offen, steht dort nur der gewöhnliche Titel
- Was drüben mitlesen oder mithören kann (Ordner, Mikrofon, Kamera), steht orange über dem Bild, solange es offen ist
- Reißt die Verbindung ab, wird das letzte Bild grau und eine Karte zählt bis zum nächsten Versuch
- Ein geänderter Ausweis ist eine rote Frage, der sichere Knopf ist der gefüllte. Zahlen dazu stehen erst unter „Mehr anzeigen“

#### Eigene Bildschirme für eine Verbindung

Freigegeben am 2.1.2027, noch nicht gebaut. Bilder: `entwuerfe/2027-01-02/verbindungen-bildschirme*.png`, zum Ausprobieren: [verbindungen-bildschirme-ausprobieren.html](entwuerfe/2027-01-02/verbindungen-bildschirme-ausprobieren.html).

- **Auswahl beim Anmelden:** Die eigenen Bildschirme stehen gezeichnet auf einem Tisch, in echter Anordnung und Größe, auch hochkant. Ein Klick nimmt einen dazu oder heraus. Gewählte zeigen den anderen PC und haben einen blauen Rahmen, auf den übrigen steht „Bleibt bei dir“
- **Schnellwahl:** „Dieser“, „Alle“ und „Auswählen“. Darunter sagt ein Satz dasselbe in Worten: „Auf 1 und 2, 3 bleibt bei dir“. Einer bleibt immer gewählt
- **Hauptbildschirm:** Ab zwei gewählten steht unter jedem ein Stern zum Umstellen
- **„Erkennen“** zeigt 2,6 Sekunden lang die Nummern, in der Zeichnung und auf dem Bildschirm selbst
- **Merken** gilt je Verbindung und lässt sich abschalten. Wer abbricht, ändert nichts
- **Nur ein Bildschirm angeschlossen:** Die Auswahl fehlt ganz, es bleibt das kleine Anmeldefenster
- **Während es läuft:** „Bildschirme“ in der Leiste oben öffnet dieselbe Auswahl, „Umstellen“ übernimmt sie. Drüben bleibt alles offen. Die Leiste zieht sich im Vollbild nach 4,5 Sekunden zurück
- **Abgezogen:** Die Fenster rücken auf einen anderen gewählten Bildschirm, oben steht, wohin. Beim Anstecken kommen sie zurück

### Spark (früher Ideenfläche)

Freigegeben am 30.12.2026, gebaut am 31.12.2026: `os/ideenblatt` in NyuOS. Vorlage: `entwuerfe/2026-12-30/ideenflaeche*.png` und `gluecksrad*.png`, zum Ausprobieren `neue-apps-ausprobieren.html#space`. KI, Sprache und Widgets fehlen noch.

- **Farbe:** Petrol, Symbol `#2a9db0`, gefüllte Knöpfe `#1b7f91`. Zettel haben sechs weiche Farben, im Dunkeln gedämpft statt grell: `#f2c53d #5aa9f0 #f08a8f #6fcf97 #a98bf0 #f5a55a`
- **Heute und Versäumtes** stehen fett und orangerot, alle anderen Tage grau. Erledigtes ist durchgestrichen und blass
- **Gewähltes** hat einen Rand in der Akzentfarbe, darüber schweben Farben und Aktionen. Rechts sitzt der Punkt für Linien, unten rechts der für die Größe
- **Glücksrad:** eine Karte in der Mitte, das Fenster dahinter wird dunkler. Dreht 4,6 Sekunden, schnell los und sanft ans Ziel, der Zeiger schlägt an jeder Grenze aus
- **Fläche:** feines Punktraster, Bereiche als getönte Rahmen mit Namen oben links, Verbindungen als weiche Kurven mit einem Punkt am Ende
- **Werkzeuge** schweben unten in der Mitte, Übersicht und Zoom unten rechts
- **Vorschläge der KI** liegen blass und gestrichelt daneben, mit Haken und Kreuz. Oben in der Spalte steht immer, wo die KI läuft und was sie sieht
- **Festhalten:** ein kleines Feld über allem, mit einer Zeile Text und dem Ziel darunter

### Automationen

Entwurf vom 30.12.2026: `automationen*.png`, zum Ausprobieren `neue-apps-ausprobieren.html#auto`. Freigegeben am 30.12.2026, gebaut am 31.12.2026.

- **Farbe:** Koralle. Jeder Baustein trägt das farbige Symbol seines Programms, Bausteine für den Ablauf sind braunorange
- **Auslöser** sind links rund, alle anderen Schritte haben gleichmäßig runde Ecken
- **Linien** laufen von links nach rechts. Nach einem Lauf sind sie grün und tragen die Zahl der Elemente, ein Klick darauf zeigt die Daten
- **Übersicht** als Karten mit der Kette der Symbole, nicht als Liste. Ausgeschaltete Karten sind blasser
- **Rechts** steht immer, was die Automation darf
- **Einschalten** fragt erst: Eine Karte zählt auf, was die Automation dürfen soll. Kommt später etwas dazu, fragt sie wieder
- **Probelauf** ist ab Werk an. Ergebnisse daraus sagen „würde“, damit niemand sie für echt hält
- **Fehler** stehen in Worten am Baustein und in der Zeile im Verlauf, dort beginnt auch der zweite Versuch
- **Lange Pfade** brechen nach einem Schrägstrich um, nie laufen sie aus der Karte

### Aufgabenplaner

Entwurf vom 30.12.2026: `aufgabenplaner*.png`, Teil des Admin Centers. Freigegeben und gebaut am 31.12.2026. Liste mit Symbol, Zeit und Ergebnis, rechts die Einzelheiten der gewählten Aufgabe.

- „Neue Aufgabe“ fragt nur nach dem Programm. Sie ist erst aus, alles andere stellt man rechts ein
- Wochentage sind sieben gleich breite Knöpfe von Mo bis So, die gewählten gefüllt in `accent`
- Unter dem Auslöser steht klein, wann sie das nächste Mal läuft
- Das Ergebnis ist ein Punkt mit Wort: Grün „Fertig“, Rot „Fehler“, Blau „Läuft“, Grau „Beendet“. Der Fehlercode steht erst unter „Mehr anzeigen“

### Getrennte Bereiche

Freigegeben am 31.12.2026: `entwuerfe/2026-12-31/bereiche*.png`. In der Ersteinrichtung fragt eine eigene Seite danach (`einrichten-bereiche*.png`), ab Werk ist nichts gewählt. Wählt man einen, steht darunter, dass Cove mitkommt.

### News

Freigegeben am 31.12.2026: `entwuerfe/2026-12-31/news*.png`.

### Tags in „Dateien“ und in der Suche

Entwurf vom 30.12.2026: `tags*.png`. Freigegeben am 31.12.2026.

- „Dateien“ bleibt der gewohnte Explorer mit Tabs, Pfad, Ordnern, Spalten und Statuszeile. Tags kommen dazu und ersetzen nichts. Wer keine benutzt, sieht keine Spalte dafür und blendet sie links aus
- Ein Tag ist ein kleines Schild mit Farbpunkt und Namen, nie nur eine Farbe. Vorschläge haben statt der Füllung nur einen Rand
- Links steht ein einziger Eintrag „Tags“, ab Werk zugeklappt. Ein Klick klappt ihn auf, beim Ziehen geht er von selbst auf. Dateien zieht man auf einen Tag, oder man nimmt die Farbzeile unten im Kontextmenü
- Ein Klick auf einen Tag zeigt Treffer aus allen Ordnern, dann gibt es die Spalte „Ordner“. „Zurück“ führt wieder in den Ordner davor
- In der Suche über den ganzen Bildschirm steht der Tag als eigener Treffer, darunter die Dateien mit Farbpunkten. Rechts liegt die Vorschau mit ausgeschriebenen Tags
- Bei jedem Vorschlag steht in einem Satz, woran er erkannt wurde. Übernehmen und Ablehnen lassen sich zurücknehmen

### Befehle in der Suche

Gebaut am 31.12.2026.

- Befehle sind normale Treffer mit Zeichen, Namen und einem Satz darunter. Es gibt kein eigenes Fenster und keine Kürzel, die man kennen muss
- Reihenfolge: eindeutige Antworten, Programme, Befehle und Fenster, die so anfangen, Einstellungen, der Rest, Dateien, das Web. Höchstens drei Befehle und drei Fenster
- Ein Schalter sagt im Satz darunter, wie er gerade steht und was Enter tut
- Was ausschaltet oder abmeldet, fragt in derselben Zeile nach: Der Name bekommt ein Fragezeichen, der Satz nennt die Folge. Rot ist nur das Zeichen

### Vorschau in „Dateien“

Entwurf vom 31.12.2026: `dateien-vorschau*.png`. Freigegeben am 31.12.2026.

- Rechts steht der echte Inhalt statt eines Symbols: Seiten bei PDF und Word, Blätter bei Excel, formatierter Text bei Markdown, Foto und Video. Darunter Name, Größe und Tags
- Die Leertaste öffnet dieselbe Vorschau groß, mit Glasrahmen und nur vier Knöpfen: Vorige, Nächste, Öffnen, Schließen. Fotos lassen sich dazu drehen
- Das Fenster passt sich dem Inhalt an: hoch für Seiten, breit für Tabellen und Videos. Der Wechsel folgt der Bewegungskurve
- Seiten bleiben auch im Dunkeln weiß, Text und Tabellen werden dunkel
- Seitenzahl, Blätter und Umschalter liegen klein am unteren Rand
- Der Dateityp hat eine feste Farbe: Word und Texte mit Seiten blau, Tabellen grün, Folien orange, reiner Text grau. In der Spalte „Art“ steht der Name, den man kennt: Word, Excel, PowerPoint, Markdown, PDF
- Geht keine Vorschau, stehen das Symbol und in einem Satz der Grund da: zu groß, beschädigt, Kennwort oder altes Format

### Vergleichen

Freigegeben am 2.1.2027, noch nicht gebaut. Bilder: `entwuerfe/2027-01-02/vergleichen*.png`, zum Ausprobieren: [vergleichen-ausprobieren.html](entwuerfe/2027-01-02/vergleichen-ausprobieren.html).

**Farben und Zeichen**

| Was | Zeichen | Fläche | Schrift hell | Schrift dunkel |
| --- | --- | --- | --- | --- |
| Nur links | Zwei Felder, links gefüllt | `#c8577f` | `#b8456f` | `#f29ab8` |
| Nur rechts | Zwei Felder, rechts gefüllt | `#1f9d8a` | `#157f70` | `#6fd3c0` |
| Geändert | Stift | `#e0a030` | `#a8690c` | `#f0b95c` |
| Links oder rechts neuer | Uhr | `#e0a030` | `#a8690c` | `#f0b95c` |

- Programm in Indigo: Symbol `#7f90ea` nach `#4a59b5`, gefüllte Knöpfe `#4a59b5`, dunkel `#5b6bd0`
- Geänderte Stellen haben 13 % der Flächenfarbe, die gewählte 23 %. Geänderte Wörter haben 42 %, Ecken 4 und einen Strich von 2 darunter. Farbe steht nie allein, immer mit Zeichen oder Wort

**Fenster**

- Einstieg 780 × 766 neben „Dateien“, im Vergleich 1590 × 972. Es wächst in 600 ms
- Zwei Ablageflächen, 204 hoch, Ecken 18, innen ein gestrichelter Rand. Ziehen, anklicken oder in „Dateien“ zwei Dinge markieren und Rechtsklick „Vergleichen“. Darunter „Zuletzt verglichen“, vier Zeilen zu 56
- Werkzeugzeile 66 hoch, Namen der beiden Seiten 58, Statuszeile 42
- „3 von 7“ mit Pfeilen steht immer oben rechts, 210 breit, auch mit Alt und Pfeil hoch oder runter. Nach dem letzten geht es vorn weiter
- „Mehr“ enthält „Byte für Byte“. Das kommt nie von selbst

**Text**

- Zeilen 28 hoch, Schrift UwU Console 15,5. Zwischen den Seiten liegen 92 Punkte mit geschwungenen Bändern und Knöpfen von 28 zum Übernehmen. Die Übersicht am Rand ist 34 breit
- Beide Seiten rollen so mit, dass dieselbe Stelle auf gleicher Höhe steht. Beide lassen sich beschreiben, gespeichert wird je Seite
- „Untereinander“ zeigt erst links, dann rechts, mit „Links nehmen“ und „Rechts nehmen“
- „Leerzeichen egal“ und „Groß/Klein egal“ zählen sofort neu

**Ordner und ZIP**

- Ein gemeinsamer Baum, Zeilen 40. Der Zustand steht in der Mitte, 148 × 28, links und rechts davon Größe und Zeit. Die neuere Zeit ist fett
- „Größe und Zeit“ oder „Inhalt“. Gleiches lässt sich ausblenden, Doppelklick öffnet die Datei, Zurück führt an dieselbe Stelle
- „Abgleichen“ zeigt erst die Liste, 1040 breit, Zeilen 46. Es löscht nie, warnt in Orange vor neueren Fassungen und lässt sich rückgängig machen

**Bilder**

- „Schieber“, „Nebeneinander“ und „Unterschiede“. Der Griff ist 42 groß, der Strich 3 breit
- Unterschiede leuchten auf dem abgedunkelten grauen Bild und haben einen weißen Rahmen. Die Empfindlichkeit steht ab Werk auf 60 %

**PDF, Word und Präsentationen**

- Drei Spalten: Übersicht 166, Seiten, „Was ist anders“ 342. Kleine Seiten in der Übersicht sind 104 breit, darunter Zeichen und Seitenzahl
- Geöffnet wird mit der ganzen Breite: beide Seiten samt Rand passen, das ist 100 %. Quer gerollt wird erst beim Vergrößern
- Seiten liegen 22 auseinander und bleiben im Dunkeln weiß. Erst werden Seiten einander zugeordnet, dann Absätze, dann Wörter. Fehlt eine Seite, bleibt gegenüber ein leerer Platz mit Rand und Satz
- „Was ist anders“ sagt es in Worten: „590 Euro“, Pfeil, „640 Euro“. Ein Klick führt hin
- „Seiten“, „Nur Text“ und „Übereinander“. Scans ohne Text werden als Bild verglichen, das steht in der Statuszeile, „Nur Text“ fehlt dann

**Andere Arten**

- **Tabellen:** Zelle für Zelle, Zeilen 40. Eingefügte Zeilen bekommen gegenüber „Zeile fehlt hier“
- **Musik:** Angaben und Länge, Zeilen 54. Darunter steht, dass der Klang nicht verglichen wird
- **Unbekannt:** ein Satz, ob der Inhalt gleich ist, und ein Knopf zu den Bytes
- **Bytes:** 16 je Zeile, dahinter die lesbaren Zeichen. Unten steht die Stelle

**Rollbalken:** 12 breit, der Griff 6 mit runden Enden, ohne Pfeile und ohne Spur

### Erweiterte Firewall

Entwurf vom 30.12.2026: `firewall*.png`, Teil des Admin Centers. Freigegeben am 31.12.2026.

- Eingehend, Ausgehend, Blockiert und Prüfen liegen oben als Auswahl. Rechts steht die gewählte Regel
- Ganz oben sagt ein Satz, was die Regel tut. Grün heißt erlaubt, Rot blockiert, das Wort steht immer dabei

### Bildgröße

Gebaut am 31.12.2026. Farbe `#2f8f7f`, Verlauf im Zeichen `#4cbfa6` nach `#1f7f78`.

- Links steht das Bild auf einer ruhigen Fläche, rechts die Wahl in fester Breite. Durchsichtiges bekommt ein Schachbrett
- Die fertigen Größen sind Karten mit Namen und Maß. Felder für eigene Maße kommen erst, wenn man „Eigene“ wählt
- Unten steht immer, was herauskommt: alte und neue Maße, alte und geschätzte neue Dateigröße. Der Knopf nennt die Zahl der Bilder
- Beim Vergrößern liegt „Vorher“ links und „Nachher“ rechts einer Linie, die man zieht. Der Ausschnitt lässt sich verschieben
- Mehrere Bilder stehen als kleine Reihe unter dem großen
- Fortschritt und Ergebnis erscheinen auf derselben Karte wie die Maße, ohne eigenes Fenster

### Umgebungsvariablen und Hosts-Datei

Gebaut am 31.12.2026, beide im Admin Center.

- Farben: Variablen `#5aa86a`, Hosts `#8a5ce6`. Der Suchpfad hat ein blaues Ordnerzeichen und steht immer oben
- Der Suchpfad ist eine Liste, je Ordner eine Zeile mit Pfeilen zum Verschieben. Fehlt ein Ordner, steht das in `caution` darunter
- Fehler stehen beim Tippen gleich unter dem Feld, und „Speichern“ bleibt grau, bis es passt
- Ein doppelter Name ist kein Fehler, nur ein Hinweis in `caution`

### Registrierung

Gebaut am 31.12.2026. Farbe `#3f8f9f`. Bild: `entwuerfe/2026-12-31/registrierung.png`

- Links steht die Datei als Text mit Farben, rechts jede Änderung mit altem und neuem Wert. Wer rechts auf etwas zeigt, sieht links die Zeile dazu. Im schmalen Fenster steht nur die rechte Seite
- Löschen ist rot. Heikles bekommt einen Hinweis in einfachen Worten, zum Beispiel „Startet etwas von selbst“
- Jede Änderung hat einen Haken und lässt sich abwählen. Was schon so dasteht, ist blass
- Unten steht, wie viel gewählt ist. Der alte Stand wird immer vorher gesichert, danach erscheint unten kurz „Rückgängig“. Was nicht ging, bleibt gewählt und ist rot
- Ohne geöffnete Datei zeigt die Seite die Sicherungen, die neueste zuerst

### Glücksrad

Entwurf vom 30.12.2026: `gluecksrad*.png`. Freigegeben am 30.12.2026.

- Kräftige, aber gedämpfte Farben, weißer Rand, dunkle Schrift. Zwei Felder nebeneinander haben nie dieselbe Farbe
- Es dreht schnell los und läuft sanft aus. Der Zeiger kippt bei jedem Feld kurz an. Wer Bewegungen abgeschaltet hat, sieht das Ergebnis fast sofort
- Auf dem Schreibtisch liegt es ohne Rahmen, die Glasfläche kommt erst unter der Maus

### Fragen und Bestätigen

Eine Karte für alles, was der Mensch selbst entscheiden muss: Internet, Mikrofon, Administratorrechte, PIN ändern, KI-Agenten.

- Sie ist 500 breit, steht in der Mitte und hat Ecken 24. Sie ist aus Glas, wenn die Leiste es ist. Bei Rechten und PIN ist dahinter alles dunkel (`#14121a`, 45 %), und bis zur Antwort geht nichts anderes.
- Oben steht groß das Symbol des Programms mit einem Schein in dessen Farbe, darunter die Frage mit einem Satz. Dann kommt, was zu wissen und zu wählen ist, bei Rechten eine Tabelle mit feinen Linien: Hersteller aus der geprüften Unterschrift (oder dass es keine gibt), Datei und Auftrag oder Befehl. Lange Angaben brechen um und werden nie abgeschnitten.
- Unten zwei gleich breite Knöpfe, 44 hoch: links „Nicht erlauben“, rechts gefüllt „Erlauben“. Vorausgewählt ist immer „Nicht erlauben“. In den ersten 800 ms nimmt die Karte nichts an, damit niemand aus Versehen zustimmt.
- Administratoren klicken oder tippen PIN oder Kennwort, je nach Einstellung. Alle anderen brauchen PIN oder Kennwort eines Administrators. Das Feld steht zwischen Tabelle und Knöpfen, dazu „Stattdessen Kennwort“.
- Nach einem Fehler werden Rahmen und Satz unter dem Feld rot, das Feld ist wieder leer.
- Eine neue PIN legt man auf derselben Karte fest: ausweisen, neue PIN, noch einmal. Oben steht dabei immer nur ein Schritt.

### Entsperren

- Das Feld ist immer als Feld zu erkennen: heller Rand, blinkender Strich, ein Punkt je Ziffer. Der bunte Ring kommt dazu, er ersetzt es nicht. Ein Knopf im Feld öffnet Ziffern zum Anklicken.
- Beim Finger verschwindet das Feld, und der Abdruck zeichnet sich von selbst: gleicher Abstand zwischen allen Rillen, runde Enden, nie der echte Abdruck.
- Unter dem Feld wählen Knöpfe zwischen PIN und Kennwort, sobald es beides gibt. Der gewählte ist gefüllt.
- Gilt die PIN noch nicht, steht dort stattdessen ein Satz, warum.

## Schrift

UwU Sans für alles, UwU Console in der Konsole. Was beide nicht haben, kommt aus Noto Sans, Noto Sans CJK und den bunten Emojis von Noto, in derselben Größe und auf derselben Grundlinie. In Konsole und Editor belegen chinesische, japanische, koreanische und bunte Zeichen zwei Felder. Text 14, Titelleisten und Statuszeilen 13, Datum 12. Kreise, Bögen und Haken haben immer glatte Kanten, auch in alten Programmen.

## Zeiger

Dunkle Tinte mit weißem Rand, runde Enden, 17 Formen. Farbe steht nur dort, wo sie etwas sagt. Beim Warten dreht sich das Logo.

## Hintergründe

„Ring hell“ ist die Vorgabe. Jedes Motiv gibt es für 16:9, Ultrawide (21:9) und MacBook (16:10), den Ring auch für Superwide (32:9). Motive werden für das Format neu gesetzt und nie gestreckt.

Eigene Bilder liegen im Ordner „Bilder\Wallpaper“ des Benutzers und erscheinen von selbst:

- In „Aussehen“ stehen höchstens zwei Reihen: das gewählte Bild, die neuesten eigenen, dann einige von NyuOS. Der Rest liegt in „Alle Hintergründe“, getrennt nach „Eigene“ und „Von NyuOS“.
- Umbenannt wird direkt am Namen, mit dem Stift oder F2. Bilder von NyuOS haben keinen Stift.
- Das Sperrbild folgt dem Schreibtisch oder bekommt ein eigenes Bild aus derselben Auswahl.

**Echte Fotos statt KI-Bilder (Mini, 02.01.2027):** Motive für Feiertage und neue Hintergründe sind Fotos von echten Menschen, mit freier Lizenz (CC0, gemeinfrei, CC BY, CC BY-SA) oder selbst aufgenommen. Name, Lizenz und Quelle stehen beim Bild, erkennbare Leute und Marken sind nicht darauf. Auch gezeichnete Landschaften nehmen wir nicht, sie wirken comichaft. Ausnahme: fehlende Tageszeiten unserer eigenen Orte, aus den eigenen Aufnahmen gerechnet. Das ist freigegeben.

**Wetter und andere Effekte auf Fotos** (Einzelheiten unter „Hintergrund nach Wetter“):

- Lieber zu wenig als zu viel. Scheint die Sonne, bleibt das Bild, wie es ist, ohne Strahlen.
- Die Größe richtet sich nach der Entfernung. Auf einem fernen Meer sieht man keine einzelnen Tropfen.
- Tropfen an der Scheibe laufen herunter, kleben bleiben nur kleine.
- Schnee liegt als geschlossene Decke auf Flächen, mit Kappen auf Büschen. Straßen und Wasser bleiben frei. Nie als verstreute Flecken.
- Bei Regen stehen flache Pfützen mit weichem Rand auf ebenen Flächen, in der Ferne schmaler. Danach trocknen sie langsam.

### Hintergrund nach Wetter

Freigegeben am 2.1.2027, noch nicht gebaut. Bilder: `entwuerfe/2027-01-02/hintergrund-wetter*.png`, zum Ausprobieren: [hintergrund-wetter-ausprobieren.html](entwuerfe/2027-01-02/hintergrund-wetter-ausprobieren.html).

- Einstellungen › Hintergrund › Wetter, ab Werk aus. Die Farbe ist die von „Aussehen“. Links stehen die lebende Vorschau, Tageszeit, Bild und Region, rechts je Wetter eine Zeile mit Effekt und Stärke. Ein Klick auf die Zeile zeigt das Wetter sofort
- An der Region steht, was der Wetterdienst erfährt: die Gegend auf etwa 10 km und die IP-Adresse. „Mehr anzeigen“ nennt die gerundeten Zahlen
- „Jetzt ansehen“ räumt das Fenster weg und legt unten eine Glasleiste mit sieben Wettern und vier Tageszeiten auf den Schreibtisch. „Noch einmal“ zeigt dasselbe Wetter anders
- **Klar** ist ab Werk das unveränderte Bild. Zur Wahl stehen „Sanftes Licht“, das sich über Minuten ändert, und „Glitzern“ nur auf dem Wasser
- **Regen** hat fünf Fassungen: feiner Landregen, dicke Tropfen, Regen mit Wind, kräftiger Schauer, letzte Tropfen. In jeder wechseln Größe, Dichte, Wind und Wolken. Alles geht in 2,6 Sekunden weich über, neue Wolken blenden ein
- **An der Scheibe:** Kleine Tropfen sitzen und wachsen. Nur wenige schwere laufen zugleich, ruckelnd, nehmen andere mit und hinterlassen Reste. Danach trocknet es in etwa 20 Sekunden
- **Schnee und Pfützen** folgen einer Karte je Bild. Die Decke wächst in etwa 20 Sekunden und taut schneller, Pfützen trocknen langsamer
- **Gewitter** ist nur ein ferner Schein in den Wolken: gut eine Sekunde heller, drei Sekunden dunkler, etwa alle 15 Sekunden. Nie ein Blitz, nie ein Blinken
- Ein Bild ohne Himmel bekommt Licht, Tropfen und Nebel, aber keine Wolken. Das steht in der Leiste

## Konsole

Vier Farbschemata zur Wahl, dazu eigene Farben. Schriftgröße auch mit Strg und Mausrad, die Eingabemarke ist einstellbar. Jede Änderung ist sofort zu sehen.

## Hell, gedämpft, dunkel

Ab Werk ist es hell.

- **Gedämpft** bleibt hell, nur wird Weiß zu ruhigem Hellgrau. **Dunkel** hat dunkle Flächen und helle Schrift, der gefüllte Knopf wird hell.
- Farbige Zeichen, Fensterknöpfe und Logo behalten ihre Farbe. Dunkle Symbole bekommen im Dunkeln einen feinen hellen Rand.
- **Nach Uhrzeit:** ab 7 Uhr hell, von 16 bis 22 Uhr **stetig dunkler** (Mini, 1.1.2027). Keine Stufen und kein Sprung von Weiß über Grau zu Schwarz: 200 winzige Schritte, von einem zum nächsten sieht man nichts. Auf halbem Weg ist es ein violettes Dämmerlicht, kein reines Grau. Morgens geht es vier Stunden lang genauso zurück, mit „Nach Sonnenstand“ rund um den Aufgang. Ab wann es heller wird, steht mit Uhrzeit am Streifen „Dein Tag“ und geht mit, wenn man „hell“ verschiebt. Alle vier Zeiten sind einstellbar, ein Klick auf die Linie setzt einen weiteren Punkt. Das ist der Standard, wenn der Wechsel an ist. „Nach Sonnenstand“ ist ein Schalter dazu. Der Ort kommt von selbst aus dem Standort des Geräts. Kann es ihn nicht bestimmen, gilt grob die Stadt der Zeitzone. Eintippen muss man ihn nie. Beim Einschalten steht direkt am Schalter: „Dafür braucht NyuOS deinen Standort. Er bleibt auf diesem PC.“ Dazu, welcher Ort gerade gilt. „Ändern“ öffnet „Dein Ort“ innerhalb von „Aussehen“, und zurück geht es wieder zu „Nach Uhrzeit“.
- **Wo der Tag steht:** Ein Strich mit Punkt in Schriftfarbe zeigt auf „Dein Tag“ die Uhrzeit jetzt. Die Zeiten heißen kurz „heller“, „hell“, „dunkler“, „dunkel“ und „Nacht“, damit jede unter ihrem Strich steht.
- **Hintergrund für Tag und Abend:** Er blendet mit der Helligkeit vom Bild für den Tag in das für den Abend. Der helle Ring geht in „Ring Nacht“ über, der rosa in „Ring Beere“. Zu eigenen Bildern wählt man das zweite unter „Im Dunkeln“, ohne wird das Bild nur dunkler. Das kleine Bild in der Zeile zeigt links den Tag und rechts die Nacht.
- **Hintergrund mit der Sonne:** Fünf Bilder vom selben Ort und mit demselben Ausschnitt: Morgen, Tag, Abend, Dämmerung, Nacht. Sie gehen nach dem Sonnenstand ineinander über und werden im Dunkeln nicht noch einmal abgedunkelt. Kein Rand, kein Versatz zwischen den Bildern, keine erkennbaren Leute. In der Auswahl sind sie ein einziges Bild mit dem Ort als Namen. Die Zeile darunter heißt dann „Mit der Sonne“ und hat keinen Knopf.
- **Gehört eine Seite zu zwei Bereichen,** richten sich Name, Farbe und Eintrag links danach, woher man kam.
- **Nur die Schrift wechselt einmal,** von dunkel zu hell, genau dort, wo beides auf der Fläche gleich gut zu lesen ist (mindestens 4,3 zu 1, sonst 4,5 und mehr). Das blendet in unter einer halben Sekunde über und wartet, solange jemand tippt oder ein Programm im Vollbild läuft. Farbige Schrift und gefüllte Knöpfe werden in der Mitte kräftiger, damit sie nicht untergehen.
- Fremde Programme ohne dunkles Aussehen bleiben hell und werden auf Wunsch mit dem Abend gleichmäßig dunkler. Browser kennen nur hell und dunkel und wechseln mit der Schrift.

## Bewegung

Bewegung antwortet auf etwas, das jemand getan hat, oder zeigt, dass gewartet wird. Auf der Webseite gilt: Wer im eigenen System weniger Bewegung eingestellt hat, bekommt das ruhende Logo. In NyuOS heißt die Einstellung „Weniger Bewegung“ und steht unter „Aussehen“ und „Bedienungshilfen“.

**Schnell los, sanft ans Ziel.** Nichts bewegt sich gleichförmig. Jede Bewegung mit einem Ziel fängt sofort schnell an, wird immer langsamer und kommt genau und sanft an. Die Kurve dafür ist `cubic-bezier(0.16, 1, 0.3, 1)`, in `farben.css` heißt sie `--ease`. Das gilt für Regler, Knöpfe, Ladebalken, Aufklappen und alles, was neu dazukommt.

- Was Schwung hat, darf am Ende ein kleines Stück überschwingen, zum Beispiel Uhr und Ring beim Anmelden.
- Läuft Farbe über einen langen Weg, geht es ruhiger: `cubic-bezier(0.33, 1, 0.68, 1)`, in `farben.css` heißt sie `--ease-long`. Sonst ist sie vorbei, bevor man hinsieht.
- Gleichmäßig läuft nur, was kein Ziel hat, zum Beispiel das Logo beim Warten.
- Beim Schließen darf es andersherum gehen, erst langsam und dann schnell weg.

### Regler und Ladebalken

Klickbar: [Regler](entwuerfe/regler-klar.html). Alle Regler sehen gleich aus: Leiste, Kontrollzentrum, Mixer, Einstellungen und Windows-Programme.

- **Strich:** 7 hoch, bis zum Knopf bunt. Wer eine eigene Farbe gewählt hat, bekommt die.
- **Knopf:** eine klare Linse, 30 × 18, mit bunter Kante. Angefasst wächst sie um 5 zu jeder Seite und 3 nach oben und unten.
- **Wasser:** Der Strich verhält sich wie zähes, seidiges Wasser. Der Knopf schiebt eine Welle vor sich her. Losgelassen läuft sie dorthin weiter, wohin er geschoben wurde, je weiter, desto kräftiger. Sie fängt am Knopf in dessen Farbe an und verebbt bald, nie läuft sie über die ganze Breite.
- **Klick auf den Strich:** Der Knopf fährt in 420 ms hin, schnell los und sanft ans Ziel. Er springt nie.
- **Nur angeklickt:** Verändert der Klick nichts, laufen kleine Wellen nach beiden Seiten.
- **Ziehen:** Der Regler folgt der Maus, bis die Taste losgelassen wird, auch wenn sie dabei weit nach oben, unten oder aus dem Fenster fährt. Wer den Knopf neben der Mitte trifft, verschiebt ihn dadurch nicht.
- **Lautstärke:** Beim Loslassen kommt der Hinweiston „Strömung“, genau so laut wie eingestellt. Bei einem Programm oder Kanal ist er so laut, wie dieses Programm jetzt klingt. Stumm bleibt still.
- **Ladebalken** laufen in einem Zug. Kommt ein neuer Stand, behält der Balken seinen Schwung und fährt nicht jedes Mal neu an, sonst ruckelt er. Nur am Ende rollt er sanft aus. Er überholt den Stand nie und geht nie zurück. Auch beim Installieren gibt es einen Balken, nicht nur Text.
- **Prozent beim Laden und Installieren:** Laden zählt 60, Installieren 40. Laden ist gemessen (Bytes durch die Größe vom Server). Installieren ist geschätzt nach dem, was auf der Platte dazukommt. Erwartet wird das Vierfache der geladenen Datei, mindestens 400 MB. Kommt mehr, wird der Balken immer langsamer und wartet unter 100. Fertig ist er erst, wenn der Installer sich beendet.
- **Restzeit beim Kopieren:** Der Balken zeigt den Anteil der Zeit, nicht der Bytes, und geht nie zurück. Darunter steht ein Satz: „Noch etwa 3 Minuten“, bei Zweifel eine Spanne „Noch 2 bis 5 Minuten“, unter 10 Sekunden „Gleich fertig“. Eine Zahl ändert sich erst, wenn sie eine Weile deutlich danebenliegt. Kommt nichts mehr, steht das da.
- **Regenbogen im Balken:** Er läuft in 1,1 s einmal durch den gefüllten Teil, höchstens alle 3 s, und nur, wenn seit dem letzten Mal wirklich etwas fertig wurde. Sonst bleibt der Balken einfarbig.
- **Verlauf:** Ein Klick auf das Zeichen mit der Kurve klappt ihn auf: zwei Kurven (Tempo und Dateien je Sekunde), daneben Fertig um, Noch zu tun, Läuft seit, Am Start geschätzt, Gerade. Zugeklappt ist der Normalfall, die Wahl wird gemerkt.
- **Haken in Kästchen** schreiben sich wie mit einem Stift, in 380 ms: kurz runter, am Knick fast stehen, dann mit Schwung hoch. Enden und Knick sind rund, der lange Strich ist leicht gebogen. Beim Abwählen verblasst er in 120 ms. Er ploppt nie auf.
- **Weniger Bewegung:** Wellen und Gleiten entfallen, der Haken ist sofort da. Der Knopf zeigt weiter, dass er angefasst ist.

### Endlose Bewegungen

- Was sich wiederholt, etwa der Ring eines fertigen Timers, läuft ohne Halt und ohne Sprung weiter. Nichts verschwindet und taucht neu auf.
- Runde Enden tragen den Farbverlauf weiter, damit beim Schließen keine Naht zu sehen ist.
- Eine Anzeige, die abläuft, ist erst leer, wenn es wirklich vorbei ist.

### Weitere Bewegungen

- **Startmenü und Kalender** öffnen ab Werk „Nacheinander“: Das Fenster wächst in 200 ms von 94 % und 10 tiefer auf seine Größe. Die Zeilen rücken von unten nach oben nach, je 190 ms, im Abstand von 13 ms, zusammen etwa 330 ms. Zu geht es in 130 ms.
- In „Aussehen“ lässt sich das ändern: Aufklappen (180 ms), Hochgleiten (240 ms), Nacheinander, Kreis (320 ms) oder Aus.
- **Von der Uhr zum Anmelden:** Die Uhr läuft los, der Ring folgt nach 60 ms, danach rücken Bild, Name und Feld einzeln nach. Alles hängt an Federn und schwingt ein kleines Stück über. Zurück räumt zuerst das Anmelden den Platz.
- Bei falschem Kennwort wackelt das Feld kurz, dazu steht der Grund als Text darunter.
- **Vom Anmelden zum Schreibtisch:** Ab Werk wird der Ring rundherum bunt, dreht sich mit Schwung und öffnet sich, dahinter liegt der Schreibtisch. Zur Wahl stehen auch Zum Startknopf, Hochgleiten, Überblenden, Nacheinander und Keine, in drei Tempi. Das Glas im Ring steht, nur die Farbe läuft, und ihr Tempo springt nie. Beim Sperren läuft es rückwärts.
- **Fenster:** Verkleinern fliegt in 230 ms zum Symbol in Leiste oder Dock, Zeigen kommt von dort zurück. Vergrößern, Zurück und Anordnen wachsen in 240 ms an den neuen Platz (`cubic-bezier(0.16, 1, 0.3, 1)`), danach geht das alte Bild in 110 ms in das neue über. Umkehren geht mittendrin. Das gilt auch für Programme mit eigener Titelleiste.
- **Ein Programm meldet sich:** Möchte ein Fenster im Hintergrund gesehen werden, hüpft sein Symbol einmal. Der Strich darunter wird 18 breit und orange (`#e08a2e`) und bleibt so, bis das Fenster nach vorn kommt. Es blinkt nie. Nach vorn drängen kann sich ein Programm nicht.
- Eine Bewegung hält nie auf: Tippen und Klicken gehen sofort, auch mittendrin.

Klickbar: [Startmenü und Kalender](entwuerfe/startmenue-animationen.html), [Uhr und Anmelden](entwuerfe/anmelden-bewegung.html), [Entsperren und Sperren](entwuerfe/entsperren.html), [Dock und Glas](entwuerfe/dock-glas.html).

## Sprache

Kurz und direkt, mit Du. Ein Fehler sagt, was los ist und was man tun kann. Knöpfe heißen nach dem, was sie tun. Der kurze, klare Satz gewinnt: „Niemand hört mit“ statt „Keine Anzeichen gefunden, dass jemand mithört“. Eine Einschränkung steht klein darunter.

**Fehlercodes gehen nie verloren.** Vorne steht der verständliche Satz ohne Code. Darunter öffnet „Mehr anzeigen“ den Fehlercode, zum Beispiel `0x8007052E`, und „Kopieren“ legt ihn in die Zwischenablage. Beim Zuklappen heißt es „Weniger anzeigen“.

## Webseite

Aufzählungen stehen auf nyuos.de als Kärtchen mit dem echten Zeichen aus NyuOS, einem Namen und einem kurzen Satz, nie als nackte Liste.

## Treffen

Wie schnell man einen Knopf trifft, hängt von seiner Größe und vom Weg dorthin ab (Gesetz von Fitts). Am Bildschirmrand bleibt der Zeiger von selbst stehen, dort trifft man am leichtesten.

- **Bis zum Rand:** Was am Bildschirmrand liegt, reagiert bis zum letzten Punkt, auch wenn es davor schwebt. Das gilt für Logo, Programme und Uhr, und bei Fenstern im Vollbild für „Schließen“ in der Ecke. Nie eine tote Zeile am Rand.
- **Fläche größer als das Zeichen:** Klicken lässt sich die ganze Zeile oder Zelle, nicht nur Text oder Symbol. Mindestens 24 × 24, Knöpfe 32 hoch.
- **Wichtiges groß und nah:** Der wichtigste Knopf steht direkt bei dem, was man gerade ausgefüllt hat. Größer allein hilft nur begrenzt.
- **Menüs dort, wo der Zeiger ist:** Rechtsklick und Untermenüs öffnen direkt am Zeiger.
- **Folgenreiches mit Abstand:** Löschen, Zurücksetzen und Ähnliches steht nicht direkt neben oft Benutztem und fragt nach oder lässt sich zurücknehmen. Versteckt oder absichtlich winzig wird es nie.

## Für alle bedienbar

NyuOS sollen auch Menschen allein benutzen können, die schlecht oder nicht sehen, schlecht hören oder Maus und Tastatur anders bedienen. Das wird bei jeder neuen Oberfläche mitgebaut, nicht nachgereicht. Maßstab ist WCAG 2.2 AA.

- Jedes Bedienelement hat einen Namen, eine Art und einen Zustand, die ein Screenreader abfragen kann. Reine Symbolknöpfe brauchen immer einen Namen.
- Zu jeder Bewegung und zu jedem Glas gibt es eine ruhige und eine undurchsichtige Fassung.
- Nichts verschwindet von selbst, was man noch lesen oder beantworten muss.
- Größere Schrift schneidet nichts ab, die Oberfläche wächst mit.
- Die Hilfen sind schon beim Einrichten und Anmelden erreichbar.

Die Seite „Bedienungshilfen“ ist da, Größe und weniger Bewegung gehen schon. Mehr Kontrast, Lupe, größerer Zeiger, Vorlesen und Hilfen für die Tastatur folgen.

## Lesbarkeit

- Text mindestens 4,5:1, Ränder von Eingaben mindestens 3:1.
- Alles geht auch mit der Tastatur, der Fokus ist immer zu sehen.
- Farbe sagt nie allein etwas aus.

## Mit dem Finger bedienen

Für Convertibles und Tablets, gewünscht am 29.12.2026, noch nicht gebaut.

- Klappt man das Gerät um oder nimmt die Tastatur ab, werden Ziele zum Antippen mindestens 44 groß. Mit Maus und Tastatur bleibt alles, wie es ist.
- Nichts gibt es nur unter dem Mauszeiger. Langes Drücken ist der Rechtsklick.
- Der Ziffernblock beim Entsperren und die Bildschirmtastatur kommen dann von selbst.
- Es bleibt dasselbe Aussehen, nur mit mehr Luft. Kein zweites Startmenü und kein eigener Tablet-Schreibtisch.

## Entwürfe

- Immer als ganzer Desktop im Format 16:9, gern als Seite zum Anklicken.
- Mit den echten Symbolen der Programme, sonst mit gezeichneten. Nie Emojis oder Buchstaben als Symbol.
- In Programmen trägt die Akzentfarbe, nicht der Regenbogen.
- Fotos in Entwürfen sind echt. Gezeichnete Platzhalter für Urlaubsbilder oder Cover wirken flach.
- In `entwuerfe` liegt je Thema nur die gültige Fassung. Kommt eine neue, wird die alte gelöscht.
- Bedienung liegt neben dem, was man bearbeitet, nie darüber.

## Noch offen

- Suche nach Datum und Inhalt und Formatieren in „Dateien“ zeichnen
- Eigene Symbole für alle System-Programme
- Spaltenansicht und Pro-Modus in „Dateien“
