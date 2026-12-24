# ⌨️ TastaturTrainer – das 10-Finger-Abenteuer

[![Tests](https://github.com/smolo-de/TastaturTrainer/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/smolo-de/TastaturTrainer/actions/workflows/ci.yml)
[![Downloads](https://img.shields.io/github/downloads/smolo-de/TastaturTrainer/total?label=Downloads)](https://github.com/smolo-de/TastaturTrainer/releases)

## ▶ [Jetzt im Browser starten: smolo-de.github.io/TastaturTrainer](https://smolo-de.github.io/TastaturTrainer/)

| Weg | So startest du | Wo liegen die Ergebnisse? |
|---|---|---|
| 🌐 **Im Browser**<br>am einfachsten, z. B. für Schulen | **[smolo-de.github.io/TastaturTrainer](https://smolo-de.github.io/TastaturTrainer/)** öffnen – fertig. Optional in Edge/Chrome über ⋯ → *Apps* → *Als App installieren*: dann gibt es ein eigenes Fenster, die App läuft auch offline, Admin-Rechte sind nicht nötig. | im Browser des Windows-Benutzers |
| 🖥️ **Desktop-App** | **[⬇ TastaturTrainer.exe herunterladen](https://github.com/smolo-de/TastaturTrainer/releases/latest/download/TastaturTrainer.exe)** und doppelklicken. Eine einzige Datei, keine Installation, keine Admin-Rechte. | in `TastaturTrainer-Daten.json` direkt neben der EXE (wenn der Ordner schreibgeschützt ist: `%APPDATA%\TastaturTrainer\`) |
| 📄 **HTML-Version** | **[⬇ ZIP aus dem neuesten Release](https://github.com/smolo-de/TastaturTrainer/releases/latest)** entpacken und `index.html` öffnen. Geht ohne Internet, auch vom Netzlaufwerk. | im Browser des Windows-Benutzers |

**↺ Zurücksetzen:** Oben in der App gibt es einen Button, abgesichert mit einer kleinen Rechenaufgabe für Eltern und Lehrkräfte. Er löscht den Fortschritt eines Profils oder alles. Bei der EXE reicht es auch, `TastaturTrainer-Daten.json` zu löschen, während die App geschlossen ist.

> 🇬🇧 **English:** **[Start in the browser](https://smolo-de.github.io/TastaturTrainer/)** · **[Download TastaturTrainer.exe](https://github.com/smolo-de/TastaturTrainer/releases/latest/download/TastaturTrainer.exe)** · **[ZIP (HTML version)](https://github.com/smolo-de/TastaturTrainer/releases/latest)**
> A touch typing trainer for children in **English (US and UK keyboard)** and **German (German and Swiss keyboard)**, plus **Spanish** and **Polish** as beta. No installation and no admin rights needed; no data leaves the computer. Switch the language and keyboard on the start screen or in *Settings → Language & keyboard*. **[Full README in English](README.en.md)** · **[Contributing](CONTRIBUTING.md)**

---

Ein Lernspiel für Kinder: Es bringt ihnen das **Blindschreiben (10-Finger-System)** bei. Das geht Schritt für Schritt, mit Erklärungen, Runden, Sternen, Levels, Abzeichen und Mini-Spielen. Die App läuft komplett **lokal**. Es muss nichts installiert werden, es braucht keine Admin-Rechte, und es werden keine Daten ins Internet geschickt.

> [!WARNING]
> **Haftungsausschluss:** Der TastaturTrainer ist eine **„Vibe-Coding“-App**. Er ist mit Unterstützung von **Claude** (KI-Assistent von Anthropic) entstanden. Die App wird **ohne jede Gewähr oder Garantie** bereitgestellt – weder für Richtigkeit noch für Funktion, Eignung oder Sicherheit. Die Nutzung erfolgt auf eigene Verantwortung. Es gilt die [MIT-Lizenz](LICENSE).
>
> **Disclaimer:** TastaturTrainer is a **“vibe coding” app** that was built with the help of **Claude** (AI assistant by Anthropic). It is provided **as is, without any warranty or guarantee** of correctness, functionality, fitness for a particular purpose or security. Use it at your own risk. Licensed under the [MIT License](LICENSE).

## Für Schulen: Was ist der beste Weg?

- **Am einfachsten:** den Link verteilen, z. B. im Schulportal, in Moodle/IServ oder als Lesezeichen. Es braucht keine Installation, keine Rechte und keine IT-Freigabe. Das funktioniert auf jedem PC, Chromebook oder Tablet mit Tastatur.
- **Datenschutz:** Die App sendet nichts. Es gibt keine Cookies, kein Tracking und keine externen Schriften oder Dienste. Beim Laden der Seite sieht GitHub (USA) technisch bedingt die IP-Adresse, wie bei jeder Website. Wer das vermeiden will, legt den Inhalt von `dist/site` (oder des ZIP) auf den **eigenen Schulserver**. Das sind nur statische Dateien, eine Serverlogik ist nicht nötig.
- **EXE auf Schul-PCs:** Manche Schulen blockieren Programme aus Benutzerordnern (AppLocker, SmartScreen). Dann muss die IT die EXE freigeben, am einfachsten über die Prüfsumme (`TastaturTrainer.exe.sha256`) oder, sobald die EXE signiert ist, über den Herausgeber. Siehe [SIGNING.md](SIGNING.md).
- **Geteilte Rechner:** Jedes Kind legt in der App ein eigenes Profil an. Wenn Benutzerprofile beim Abmelden gelöscht werden, gehen Browser-Ergebnisse verloren. Dann hilft die EXE auf einem Netzlaufwerk oder USB-Stick (die Ergebnisse liegen in der Datei daneben) oder *Einstellungen → Für Eltern → Sicherung*.

## Eigener Heimserver (Docker, Unraid)

Wer die Profile zentral speichern will, damit jedes Gerät im Heimnetz dieselben Kinder und denselben Fortschritt sieht, startet den TastaturTrainer als Container:

```bash
docker build -t tastaturtrainer .
docker run -d -p 8080:8080 -v tastaturtrainer-data:/data tastaturtrainer
```

Die Profile liegen dann in `/data/profiles.json`. Für Unraid gibt es ein Template mit Installationsskript. Alles Weitere steht in [unraid/README.md](unraid/README.md).

## Sprachen und Tastaturen

| Sprache | Tastatur | Kurs |
|---|---|---|
| Deutsch | deutsche Tastatur (QWERTZ) | F J · D K · S L · A Ö · G H · E I · R U · T Z · N M · W O · C , · V B · Q P · X . · Y - · Ü Ä ß · Großbuchstaben · ! ? : · Zahlen · Sätze |
| Deutsch | Schweizer Tastatur (QWERTZ) | wie oben, aber Ü Ä ohne ß (in der Schweiz „ss“) und eine zusätzliche Lektion für die großen Umlaute Ä Ö Ü über die Tottaste ¨ |
| English | US keyboard (QWERTY) | F J · D K · S L · A ; · G H · E I · R U · T Y · N M · W O · C , · V B · Q P · X . · Z ' · all letters · capitals · ! ? : · numbers · sentences |
| English | UK keyboard (QWERTY) | as above, with British spelling and words |
| Español **(Beta)** | teclado de España · teclado latinoamericano (QWERTY) | F J · D K · S L · A Ñ · G H · E I · R U · T Y · N M · W O · C , · V B · Q P · X . · Z - · á é í ó ú · mayúsculas · ¡ ! ¿ ? : · números · frases |
| Polski **(Beta)** | klawiatura polska (programisty) | F J · D K · S L · A ; · G H · E I · R U · T Y · N M · W O · C , · V B · Q P · X . · Z · ą ę ó · ł ń ś · ć ż ź · wielkie litery · ! ? : · liczby · zdania |

Sprache und Tastatur werden getrennt gewählt und pro Profil gespeichert. Die Sprache bestimmt Texte, Übungswörter und Sätze, die Tastatur das Layout der Bildschirm-Tastatur. Beim ersten Start schlägt die App beides anhand der Browsersprache vor (z. B. `de-CH` → Schweizer Tastatur). Den Lernfortschritt gibt es pro Kurs (Sprache + Tastatur) getrennt; XP, Level, Abzeichen und Spiel-Rekorde gelten für alle Kurse.

Die Bildschirm-Tastatur zeigt auch Zeichen, die **AltGr** brauchen (z. B. @ und €), und führt bei **Tottasten** durch beide Schritte (erst ¨, dann A ergibt Ä). Die Schweizer und die UK-Tastatur sind noch nicht auf echten Tastaturen erprobt – Rückmeldungen sind willkommen.

**Beta-Sprachen:** Spanisch und Polnisch sind neu. Oberfläche, Wörter und Sätze sind **KI-generiert**; noch niemand mit dieser Muttersprache hat sie geprüft, und die Tastaturen sind nicht an echter Hardware erprobt; die App kennzeichnet beide Sprachen deshalb als „Beta“. Im Spanischen entstehen die Tilden über die Tottaste ´, im Polnischen die Buchstaben ą ć ę ł ń ó ś ź ż über AltGr. Für Spanisch gibt es die Tastatur aus Spanien und die lateinamerikanische; dort liegen die Tottaste ´ und die Zeichen ¿ ¡ @ an anderer Stelle. Gegenlesen ist ausdrücklich erwünscht: Wer Fehler findet oder eine Sprache prüfen möchte, legt bitte ein [Issue](https://github.com/smolo-de/TastaturTrainer/issues) an (siehe [CONTRIBUTING](CONTRIBUTING.md#reviewing-a-beta-language)).

Weitere Sprachen und Tastaturen: siehe [CONTRIBUTING.md](CONTRIBUTING.md).

## Was drin ist

- **Lernpfad:** 20 Lektionen in 4 Welten (Insel, Zauberwald, Kristallhöhle, Drachenburg); auf der Schweizer Tastatur 21, im polnischen Kurs 22.
  - Vor jeder Lektion kommt eine Erklärung: welche Tasten neu sind und welcher Finger sie drückt. Tastatur und Hände zeigen es farbig, und die neuen Tasten lassen sich gleich ausprobieren.
  - Danach kommen **3 Runden**: neue Tasten → Buchstaben-Mix → echte Wörter bzw. Sätze.
  - Es kommen immer nur Tasten vor, die schon gelernt wurden.
- **Sterne:** ⭐ ab 80 % richtig, ⭐⭐ ab 90 %, ⭐⭐⭐ ab 96 % und einem Mindesttempo. Ein Stern schaltet die nächste Lektion frei.
- **Motivation:** XP und Level mit Titeln, 18 Tiere als Avatar, 27 Abzeichen, Tagesziel und Serie. Im **Profi-Modus** (Tastatur ausgeblendet) gibt es +25 % XP.
- **Spiele:** Tasten-Blitz, Wort-Regen und Tier-Rennen (gegen Schnecke bis Gepard)
- **So geht's:** Sitzhaltung, Grundstellung, Fühltasten, Finger-Farben und eine Übung zum Ausprobieren
- **Training und Statistik:** schwache Tasten gezielt üben, Tempo-Verlauf ansehen und eine Fehler-Karte der Tastatur
- **Mehrere Profile**, z. B. eines für jedes Kind

## Für Eltern

In **Einstellungen → Für Eltern** (geschützt mit einer kleinen Rechenaufgabe):
- alle Lektionen freischalten
- Sicherung aller Profile exportieren und importieren
- Fortschritt zurücksetzen oder ein Profil löschen

**PIN für ein Profil:** Unter *Einstellungen → Profil* lässt sich eine vierstellige PIN festlegen. Wer das Profil danach öffnen will (beim Profilwechsel und nach dem Start der App), muss sie eingeben. Bei vergessener PIN hilft „PIN vergessen?“: Nach der Rechenaufgabe für Eltern wird die PIN entfernt. Die PIN ist eine Kindersicherung unter Geschwistern oder in der Klasse, kein Schutz der gespeicherten Daten.

Die Feststelltaste (⇪) sollte aus sein; die App warnt, wenn sie an ist. Empfehlung: lieber täglich 10–15 Minuten üben als selten lange.

Hinweise zu Datenschutz und Sicherheit: siehe [SECURITY.md](SECURITY.md).

## Entwicklung

Reines HTML, CSS und JavaScript, ohne Abhängigkeiten. Für die Werkzeuge reicht Node.js 22 oder neuer.

```bash
npm run check   # Syntax, Übersetzungen, Tastaturen, Kursinhalte, Sicherheitstests der Datenprüfung
npm run e2e     # Browser-Test mit headless Chrome/Edge (alle Sprachen, Schweizer Tastatur, CSP, XSS)
npm run test:server  # Heimserver: API, ausgelieferte Dateien, Daten, Speicher-Umleitung
npm run serve        # Heimserver lokal starten: http://127.0.0.1:8080, Daten in ./data
npm run build      # dist/TastaturTrainer-<version>.zip + SHA-256 und dist/site (GitHub Pages)
npm run build:exe  # dist/TastaturTrainer.exe (Windows, .NET SDK 8 oder neuer)
npm run test:exe   # EXE bauen und allein in einem leeren Ordner selbst testen
```

| Datei | Inhalt |
|---|---|
| `index.html` | Einstieg und Content-Security-Policy |
| `js/i18n.js` | Sprache, Tastatur und Kurs zusammenführen; Kurse ableiten |
| `js/locales/de.js`, `en.js`, `es.js`, `pl.js` | Oberflächen-Texte und Standardkurs je Sprache |
| `js/locales/de-ch.js`, `js/locales/en-gb.js`, `js/locales/es-419.js` | abgeleitete Kurse für weitere Tastaturen |
| `js/layouts.js` | Tastatur-Layouts (Deutschland, Schweiz, USA, UK, Spanien, Lateinamerika, Polen) mit AltGr und Tottasten |
| `js/gen.js` | Übungstexte erzeugen |
| `js/typing.js`, `js/keyboard.js` | Tipp-Engine, Bildschirm-Tastatur und Hände |
| `js/progress.js`, `js/store.js` | Sterne, XP, Abzeichen; Speicherung mit Schema-Prüfung |
| `js/app.js`, `js/screens.js`, `js/games.js` | Seiten und Spiele |
| `desktop/` | Desktop-App: WinForms + WebView2, bettet die Web-App ein, speichert in eine JSON-Datei |
| `manifest.webmanifest`, `sw.js` | installierbare Web-App, offline nutzbar |
| `server/`, `Dockerfile`, `unraid/` | Heimserver: liefert die Web-App aus und speichert die Profile zentral (siehe [unraid/README.md](unraid/README.md)) |
| `tools/` | Prüf-, Test- und Build-Skripte, Icon-Generator |
| `.github/workflows/ci.yml` | Build-Pipeline |

**Neue Sprache, Tastatur oder Kurs hinzufügen:** Die Anleitung steht in [CONTRIBUTING.md](CONTRIBUTING.md). `npm run check` meldet fehlende Texte, abweichende Platzhalter, Wörter, die auf dem Layout nicht tippbar sind, und neue Tasten, die in den Übungen nie vorkommen.

**Build-Pipeline** (GitHub Actions): Bei jedem Push und Pull Request laufen `check`, `test:server` und `e2e` unter Linux. Danach werden ZIP und Web-App gebaut, und unter Windows wird die EXE gebaut und selbst getestet. Bei einem Push auf `main` wird die Web-App auf GitHub Pages veröffentlicht. Ein Tag `v*` (z. B. `git tag v1.5.0 && git push --tags`) erstellt ein GitHub-Release mit ZIP, EXE und Prüfsummen.
