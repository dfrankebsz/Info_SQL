# Architektur

Browser
→ statischer Netlify-Kurs
→ sql.js / SQLite-WASM für zwei persönliche Übungsdatenbanken

- `public/seed.sql` → EventHub Leipzig für die Lernkapitel
- `public/test-seed.sql` → MoveNow Leipzig ausschließlich für den Abschlusstest

Browser
→ Netlify Functions
→ Netlify Blobs für Nutzer, Klassen, Sessions und Fortschritt

## Trennung der Verantwortlichkeiten

**SQLite/sql.js**
- EventHub-Tabellen und Seed-Datensätze für den Kurs
- MoveNow-Tabellen und eigener Seed-Datensatz für den Transfer-Abschlusstest
- echte SELECT-/UPDATE-/DELETE-Ausführung
- echte INNER-JOIN-Abfragen
- Ergebnistabellen und automatische Ergebnisprüfung
- zwei voneinander getrennte Laborinstanzen, jeweils jederzeit zurücksetzbar
- Prüfaufgaben werden immer gegen eine frische Instanz des passenden Seeds kontrolliert

**Netlify Blobs**
- Nutzerkonten und Passwort-Hashes
- Klasse und Rolle
- Sessions
- Aufgabenfortschritt, XP, Badges und Freischaltungen
- Lehrerübersicht

Es gibt keine Supabase-Abhängigkeit und keinen allgemeinen AUTH-Schlüssel. Der erste Lehrerzugang wird mit `TEACHER_SETUP_CODE` angelegt.
