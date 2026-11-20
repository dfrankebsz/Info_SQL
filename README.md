# SQL Quest Leipzig

Interaktiver SQL-Lernkurs für Netlify mit der festen Übungsdatenbank **EventHub Leipzig**.

## Architektur

- **Frontend:** statisches HTML/CSS/JavaScript in `public/`
- **SQL-Übungsdatenbank:** SQLite über `sql.js`/WebAssembly direkt im Browser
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
9. **Abschlusstest**

Innerhalb der Kapitel steigt die Schwierigkeit. Spätere Aufgaben geben keine Teile des SQL-Befehls mehr vor. Kapitel 4 bis 6 enthalten besonders viele kumulative Aufgaben, in denen zuvor gelernte Klauseln kombiniert werden.

## Aufgabenstruktur

- **100 reguläre Aufgaben**
- **25 × AFB I, 50 × AFB II, 25 × AFB III**
- **24 Aufgaben im Abschlusstest**
- **12 Aufgaben im Bonuskapitel INNER JOIN**, ausschließlich AFB II/III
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
- SQL-Labor mit Tabellenbrowser und Reset-Funktion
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
