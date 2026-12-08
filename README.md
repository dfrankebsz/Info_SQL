# SQL Quest Leipzig

Interaktiver SQL-Lernkurs für Netlify mit der festen Kursdatenbank **EventHub Leipzig** und zwei getrennten Transferdatenbanken **MoveNow Leipzig** und **RepairPoint Leipzig** für die Abschlusstests.

## Architektur

- **Frontend:** statisches HTML/CSS/JavaScript in `public/`
- **SQL-Übungsdatenbanken:** drei getrennte SQLite-Datenbanken über `sql.js`/WebAssembly direkt im Browser (`seed.sql` für EventHub, `test-seed.sql` für MoveNow, `test2-seed.sql` für RepairPoint)
- **Konten, Klassen, Fortschritt, XP:** Netlify Functions + Netlify Blobs
- **Kein Supabase und kein Supabase-SQL-Editor erforderlich**
- **Kein allgemeiner AUTH-Schlüssel erforderlich**

Die relationale SQL-Übungsdatenbank läuft isoliert pro Browser. Dadurch können Schülerinnen und Schüler SELECT, UPDATE, DELETE und INNER JOIN real ausführen, ohne eine gemeinsame Datenbank zu beschädigen. Mit „Datenbank zurücksetzen“ wird jederzeit der Ausgangszustand hergestellt.

## Deployment über GitHub + Netlify

1. Inhalt des ZIP-Ordners als GitHub-Repository hochladen.
2. In Netlify **Add new project → Import an existing project** und das Repository auswählen.
3. Build- und Publish-Einstellungen werden aus `netlify.toml` übernommen.
4. Unter **Project configuration → Environment variables** setzen:
   - `TEACHER_SETUP_CODE` = eigener langer Einrichtungs-Code für Lehrkräfte.
   - optional `BLOBS_REGION` = `eu-central-1`.
5. Deploy starten.
6. Im Kurs auf **Anmelden → Lehrerzugang anlegen** gehen und Klasse, Nickname, Passwort sowie den Setup-Code eingeben.
7. Schülerkonten können anschließend nur für bereits eingerichtete Klassen angelegt werden.

## Didaktischer Aufbau

1. **EventHub-Detektivfall:** Tabellenfilter-Aufgaben ohne SQL.
2. **EventHub-Datenbank:** ER-Modell in Chen-Notation und Relationenmodell.
3. **SELECT und FROM**
4. **WHERE und Vergleiche**
5. **ORDER BY und NOT**
6. **LIKE, AND, OR und Klammern**
7. **UPDATE und DELETE**
8. **Bonuskapitel INNER JOIN:** Schlüsselbeziehungen aus dem Datenmodell werden in echte Mehrtabellenabfragen überführt.
9. **Abschlusstest 1: MoveNow Leipzig** (Fahrradverleih)
10. **Abschlusstest 2: RepairPoint Leipzig** (Elektronik-Reparaturbetrieb)

Beide Tests haben jeweils ein vollständiges Chen-ER-Modell, ein Relationenmodell, eine eigene Datenbankübersicht, ein separates SQL-Labor und 36 eigenständige Aufgaben.

Innerhalb der Kapitel steigt die Schwierigkeit. Spätere Aufgaben geben keine Teile des SQL-Befehls mehr vor. Kapitel 4 bis 6 enthalten besonders viele kumulative Aufgaben, in denen zuvor gelernte Klauseln kombiniert werden.

## Aufgabenstruktur

- **100 reguläre Aufgaben**
- **25 × AFB I, 50 × AFB II, 25 × AFB III**
- **je 36 reguläre Aufgaben in beiden Abschlusstests**: 9 × AFB I, 18 × AFB II, 9 × AFB III
- **13 Aufgaben im Bonuskapitel INNER JOIN**, ausschließlich AFB II/III
- zusätzlich **8 Bonusmissionen** in AFB II/III
- echte SQL-Abfragen mit Ergebnistabellen
- Tabellenfilter im Detektivfall
- Fehler in SQL-Befehlen finden und korrigieren
- SQL-Befehle aus vorgegebenen Ausgabetabellen entwickeln
- Multiple Choice, Mehrfachauswahl, Richtig/Falsch, Drag & Drop, Reihenfolge, Freitext

Vor jeder SQL-Aufgabe wird die erwartete Zahl der Ergebnis- bzw. Änderungsdatensätze genannt. Die automatische Kontrolle bewertet bei SELECT-/JOIN-Aufgaben die **erzeugte Ergebnistabelle**, nicht den exakten Wortlaut. Dadurch werden unterschiedliche fachlich korrekte SQL-Befehle akzeptiert, wenn sie dieselbe Ausgabe erzeugen.

## INNER JOIN

Das Bonuskapitel erklärt INNER JOIN über die bereits bekannten Beziehungen des EventHub-ER-Modells. Geübt werden unter anderem:

- `veranstaltungen` ↔ `orte`
- `buchungen` ↔ `kunden`
- `buchungen` ↔ `veranstaltungen`
- `einsaetze` ↔ `veranstaltungen` ↔ `mitarbeitende`
- Zwei-, Drei- und Vier-Tabellen-JOINs
- JOIN zusammen mit WHERE, AND/OR und ORDER BY
- Fehlerhafte ON-Bedingungen korrigieren
- JOIN-Abfragen aus vorgegebenen Ausgabetabellen rekonstruieren

## Weitere Funktionen

- Gastmodus sowie Konten mit Klasse + Nickname + Passwort
- Klassenbasierter Lehrerzugang
- Nutzer löschen, Passwörter zurücksetzen, Fortschritt einzeln oder klassenweit zurücksetzen
- SQL-Labor mit Tabellenbrowser und Reset-Funktion für EventHub
- zwei separate Test-SQL-Labore mit eigenem Reset und Tabellenbrowser
- W3Schools-Videos und Tutorialseiten aus dem Unterrichtsmaterial verlinkt
- XP, Kapitel-Badges, Themes, Avatare, Haustiere und Outfits
- 10-Punkte-Selbstcheck auf Skala 1–5 mit reversiblem Erledigt-Status
- Lernjournal mit allen abgeschlossenen Aufgaben und eigenen Antworten als druckoptimierte PDF-Ansicht
- Glossar inklusive INNER JOIN, ON und Tabellenalias

## SQL-Engine

Beim Netlify-Build wird `sql.js` aus `node_modules` nach `public/vendor/` kopiert. Die Engine wird danach vom eigenen Netlify-Projekt ausgeliefert.

## Lokale Entwicklung

```bash
npm install
npm run build
npx netlify dev
```

Für Anmeldung und Netlify Blobs ist `netlify dev` oder ein echtes Netlify-Deployment erforderlich.


## INNER JOIN – didaktische Ergänzung in Version 2.2.1

Das Bonuskapitel erklärt JOINs jetzt zunächst ohne Tabellenaliase und führt anschließend die Alias-Schreibweise mit `AS` ein. Dabei wird ausdrücklich erläutert, dass z. B. `buchungen AS b` den selbst gewählten Kurznamen `b` festlegt und `b.BuchungID` die Spalte `BuchungID` aus dieser Tabelle bezeichnet. Eine zusätzliche Verständnisaufgabe lässt die Alias-Schreibweise zuordnen, bevor die ersten JOIN-Abfragen bearbeitet werden.


## Abschlusstest – Transferdatenbank MoveNow Leipzig

Der Abschlusstest verwendet bewusst **nicht** die EventHub-Datenbank. Die neue Datenbank bildet einen Fahrradverleih ab und enthält die Tabellen `kunden`, `stationen`, `fahrraeder`, `ausleihen` und `wartungen`. Vor den Aufgaben wird die Datenbank erneut über ein **ER-Modell in Chen-Notation** und das daraus abgeleitete Relationenmodell eingeführt. Die Schülerinnen und Schüler können alle Tabellen in einem eigenen Test-SQL-Labor erkunden.

Jeder Test umfasst 36 reguläre Aufgaben mit ansteigender Schwierigkeit und überträgt SELECT, FROM, WHERE, ORDER BY, NOT, LIKE, AND, OR, UPDATE und DELETE auf den neuen Datenbankfall. **INNER JOIN ist bewusst kein Bestandteil des Abschlusstests**, da dieses Thema ausschließlich im freiwilligen Bonuskapitel behandelt wird.


## Version 2.4 – zweiter Abschlusstest und Kursprüfung (27.11.2026)

- RepairPoint: `auftraggeber` (18), `filialen` (5), `techniker` (8), `geraete` (22), `reparaturen` (30). Alle Daten sind fiktiv.
- MoveNow- und RepairPoint-Test: je 36 Aufgaben (33 SQL, 3 Theorie), ausschließlich reguläre SQL-Inhalte. INNER JOIN bleibt freiwillig im Bonuskapitel.
- Alle drei Chen-Modelle neu gezeichnet, als vollständige skalierbare SVG-Grafik sichtbar; mit Vergrößerung und separater Ansicht. Die Vorgangstabellen BUCHUNG, EINSATZ und AUSLEIHE sind als eigene Entitätstypen mit Schlüssel dargestellt.
- Aufgabenversuche nutzen immer den ursprünglichen Datenbestand. Das freie Labor bleibt davon getrennt.
- Bei Änderungen wird der komplette Datenbankzustand verglichen; bei Sortiergleichständen werden zulässige Reihenfolgen innerhalb gleicher Sortierwerte akzeptiert.
- Lehrerbereich zählt die regulären Aufgaben und beide Tests getrennt. Bisherige Aufgaben-IDs und Speicher-Namensräume bleiben bestehen. Die neue Testserie nutzt `ftb01` bis `ftb36`.
- Fortschrittsanzeige, mobile Navigation, Wiederaufnahme der letzten Ansicht und Selbstcheck verbessert. Beim Lehrer-Reset werden die betroffenen Sitzungen beendet; Schülerinnen und Schüler müssen sich erneut anmelden.
- Automatischer SQL-Prüflauf nach `npm install`: `npm run qa`.

**Update eines bestehenden Repositories:** Dateien aus diesem ZIP vollständig übernehmen; die bisherigen Netlify-Umgebungsvariablen und Blobs-Stores bleiben gleich. Ein bestehender Kursstand wird durch das Update nicht absichtlich gelöscht. Die neuen Testaufgaben starten ohne bisherigen Fortschritt.

**Prüfgrenze:** Der SQL-Datenbestand wurde mit lokalem SQLite getestet und die Darstellung mit Chromium geprüft. Die npm-Installation und das Live-Deployment konnten in der Erstellungsumgebung wegen fehlender Netzwerk-/Registry-Verbindung nicht ausgeführt werden. Nach dem GitHub-Upload bitte den Netlify-Build und den Login testen.

## Version 2.4.1 – Korrektur der letzten UPDATE-Aufgabe

Aufgabe c10: Gaming- oder Sport-Veranstaltungen ab 10 € erhalten 10 % Preisnachlass. Aufgabenstellung, Musterlösung und Hinweis sind auf genau vier betroffene Datensätze abgestimmt. Seed-Daten, Aufgaben-IDs und Speicherstruktur bleiben unverändert.

## Version 2.5.0 – Ausführliche Erklärungen vor allen Aufgaben

Alle acht Lernkapitel beginnen mit einer eigenständigen, schülergerechten Einführung: Lernziele, Definitionen, Syntax, konkrete Arbeitsaufträge, erläuterte Beispiele, Ergebnistabellen, typische Fehler und Merksätze. 35 zusätzliche ausführbare Lernbeispiele arbeiten mit dem unveränderten EventHub-Datenbestand. Über „Beispiel selbst ausprobieren“ lässt sich jeder Beispielbefehl bearbeiten, ausführen und zurücksetzen. Jeder Versuch nutzt eine frische, isolierte Datenbank; weder das freie Labor noch der Lernfortschritt werden dadurch verändert. Die statisch vorbereiteten Ergebnis- und Vorher-/Nachher-Tabellen sind auch lesbar, wenn die SQL-Engine nicht verfügbar ist.

Besondere Ergänzungen: SELECT-Spaltenauswahl, WHERE-Vergleichsoperatoren und Datentypen einschließlich TRUE/FALSE (in SQLite 1/0), ISO-Datumswerte, ASC/DESC und mehrstufige Sortierungen, NOT, LIKE mit % und _, AND-/OR-Wahrheitstabelle sowie Klammerpriorität, UPDATE/SET mit mehreren Zuweisungen und prozentualen Änderungen, DELETE und Sicherheitskontrolle, INNER JOIN mit und ohne Tabellenalias sowie passenden und fehlenden Join-Partnern. JOIN bleibt Bonusstoff. Die vorhandenen 193 Aufgaben, beide Abschlusstests, Aufgaben-IDs und Datenbanken bleiben unverändert. Es werden keine neuen Netlify-Umgebungsvariablen benötigt.

`npm run qa` prüft zusätzlich die neuen Lernbeispiele einschließlich Ergebniswerten, Spaltennamen und Vorher-/Nachher-Daten.

## Hotfix 2.5.1 – Anmeldung / Token expired

Netlify-Blobs-Clients werden innerhalb jeder Function-Anfrage neu erstellt. Dadurch wird kein bei einem früheren Aufruf erhaltenes Plattform-Zugriffstoken wiederverwendet. Die vier Store-Namen, Region, Nutzer-IDs, Passwort-Hashes und Fortschrittsschlüssel sind unverändert. Für ein Update dasselbe Netlify-Projekt und dieselbe bisherige `BLOBS_REGION` beibehalten; keine Stores löschen und keine neuen Schülerkonten anlegen. Es ist kein neuer AUTH-Schlüssel nötig. Nach dem Deployment mit den bestehenden Zugangsdaten anmelden. Falls eine alte Browsersitzung abgelaufen ist, erneut anmelden.

Offline-Regressionstest: `npm run qa:auth`. Er simuliert wechselnde Plattform-Tokens bei wiederverwendeter Function-Instanz sowie einen bestehenden Schüleraccount. Er benötigt keine npm-Abhängigkeiten. Ein Live-Test mit der produktiven Netlify-Instanz wurde nicht durchgeführt.
