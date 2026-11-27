# SQL Quest Leipzig

Interaktiver SQL-Lernkurs für Netlify mit der festen Kursdatenbank **EventHub Leipzig** und einer getrennten Transferdatenbank **MoveNow Leipzig** für den Abschlusstest.

## Architektur

- **Frontend:** statisches HTML/CSS/JavaScript in `public/`
- **SQL-Übungsdatenbanken:** zwei getrennte SQLite-Datenbanken über `sql.js`/WebAssembly direkt im Browser (`seed.sql` für EventHub, `test-seed.sql` für MoveNow)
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
9. **Abschlusstest mit neuer Transferdatenbank MoveNow Leipzig:** eigenes ER-Modell in Chen-Notation, eigenes Relationenmodell, eigenes SQL-Labor und neue Aufgaben

Innerhalb der Kapitel steigt die Schwierigkeit. Spätere Aufgaben geben keine Teile des SQL-Befehls mehr vor. Kapitel 4 bis 6 enthalten besonders viele kumulative Aufgaben, in denen zuvor gelernte Klauseln kombiniert werden.

## Aufgabenstruktur

- **100 reguläre Aufgaben**
- **25 × AFB I, 50 × AFB II, 25 × AFB III**
- **36 reguläre Aufgaben im Abschlusstest**: 9 × AFB I, 18 × AFB II, 9 × AFB III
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
- separates MoveNow-SQL-Labor direkt im Abschlusstest mit eigenem Reset und Tabellenbrowser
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

Der Test umfasst 36 reguläre Aufgaben mit ansteigender Schwierigkeit und überträgt SELECT, FROM, WHERE, ORDER BY, NOT, LIKE, AND, OR, UPDATE und DELETE auf den neuen Datenbankfall. **INNER JOIN ist bewusst kein Bestandteil des Abschlusstests**, da dieses Thema ausschließlich im freiwilligen Bonuskapitel behandelt wird.
