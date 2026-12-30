# NyuOS-Design

Logo, Farben, Schriften, Zeiger, Hintergründe und Regeln für alles, was zu [NyuOS](https://nyuos.de) gehört: das System, die Webseite und eigene System-Programme.

Alles zum Ansehen und Ausprobieren gibt es auf [nyuos.de/design](https://nyuos.de/design/).

Hier liegt immer nur, was gerade gilt. Überholte Regeln, Entwürfe und Bilder werden gelöscht, ältere Fassungen hebt Git auf.

| Wo | Was |
| --- | --- |
| `DESIGN.md` | Die Regeln |
| `farben.css` | Farben und Maße als CSS-Variablen |
| `logo/` | Zeichen, Schriftzug, App-Icon und Favicon als SVG und PNG |
| `schriften/` | UwU Sans und UwU Console |
| `zeiger/` | Mauszeiger für Windows und macOS |
| `hintergruende/` | Hintergründe für 16:9, Ultrawide und MacBook |
| `bewegung/ring.js` | Das Logo, das auf Klicks reagiert |
| `entwuerfe/` | Gültige Entwürfe, zum Ansehen und Durchklicken |

## Woher die Werte kommen

Farben und Maße stehen in NyuOS in `os/grafik/src/theme.rs`. Ändert sich dort etwas, ändert es sich im selben Zug hier.

Die Programme der UwUSuite folgen [UwUSuite-Design](https://github.com/MinifyX/UwUSuite-Design). NyuOS benutzt dieselben Schriften und denselben Aufbau, aber neutrale Farben.

## Schlüssel bleiben draußen

Bei GitHub sucht `.github/workflows/schutz.yml` in jedem neuen Commit nach Schlüsseln, Kennwörtern und fremden Mailadressen, die Regeln in `.gitleaks.toml` sind dieselben wie in NyuOS. Auf dem eigenen Rechner prüft Git schon vor dem Commit, wenn dort einmal `python schutz/schutz.py einrichten` aus NyuOS gelaufen ist.

## Rechte

| Was | Lizenz |
| --- | --- |
| Code, Regeln und CSS | [GPL-2.0-or-later](LICENSE) |
| Bilder, Zeiger und Hintergründe | wahlweise GPL-2.0-or-later oder [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/deed.de) |
| Schriften | SIL Open Font License 1.1, der Text liegt in `schriften/` |

Für den Namen und das Logo NyuOS werden keine Markenrechte vergeben. Wer eine andere Fassung herausgibt, braucht dafür einen eigenen Namen und ein eigenes Logo.
