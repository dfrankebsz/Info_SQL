# Architektur

Browser
→ statischer Netlify-Kurs
→ sql.js / SQLite-WASM für drei persönliche Übungsdatenbanken

- `public/seed.sql` → EventHub Leipzig für die Lernkapitel
- `public/test-seed.sql` → MoveNow Leipzig ausschließlich für Abschlusstest 1
- `public/test2-seed.sql` → RepairPoint Leipzig ausschließlich für Abschlusstest 2

Browser
→ Netlify Functions
→ Netlify Blobs für Nutzer, Klassen, Sessions und Fortschritt

## Trennung der Verantwortlichkeiten

**SQLite/sql.js**
- EventHub-Tabellen und Seed-Datensätze für den Kurs
- MoveNow- und RepairPoint-Tabellen mit je eigenem Seed-Datensatz für die Transfer-Abschlusstests
- echte SELECT-/UPDATE-/DELETE-Ausführung
- echte INNER-JOIN-Abfragen
- Ergebnistabellen und automatische Ergebnisprüfung
- drei voneinander getrennte Laborinstanzen, jeweils jederzeit zurücksetzbar
- Prüfaufgaben werden immer gegen eine frische Instanz des passenden Seeds kontrolliert

**Netlify Blobs**
- Nutzerkonten und Passwort-Hashes
- Klasse und Rolle
- Sessions
- Aufgabenfortschritt, XP, Badges und Freischaltungen
- Lehrerübersicht

Es gibt keine Supabase-Abhängigkeit und keinen allgemeinen AUTH-Schlüssel. Der erste Lehrerzugang wird mit `TEACHER_SETUP_CODE` angelegt.

Die Aufgaben-IDs der bisherigen Version bleiben unverändert. `ft01`–`ft36` sind MoveNow; `ftb01`–`ftb36` sind RepairPoint. `seedFor()` und getrennte Laborinstanzen gewährleisten die Zuordnung zum richtigen Datenbestand. Prüfungen erfolgen gegen frische Instanzen und vergleichen bei Mutationen den vollständigen Tabellen- und Schemazustand.
