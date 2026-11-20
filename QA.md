# Qualitätssicherung

Stand: 20.11.2026

- 100 reguläre Aufgaben: 25 × AFB I, 50 × AFB II, 25 × AFB III
- Kapitel 4 WHERE: 22 Aufgaben
- Kapitel 5 ORDER BY / NOT: 20 Aufgaben
- Kapitel 6 LIKE / AND / OR: 24 Aufgaben
- 24 Aufgaben im Abschlusstest: 6 × AFB I, 12 × AFB II, 6 × AFB III
- Bonuskapitel INNER JOIN: 12 Aufgaben, ausschließlich AFB II/III
- zusätzliche 8 Bonusmissionen, ausschließlich AFB II/III
- 100 ausführbare SQL-Aufgaben insgesamt
- alle SQL-Musterlösungen gegen `public/seed.sql` ausgeführt
- alle angekündigten Ergebnis-/Änderungszahlen mit dem Datenbestand abgeglichen
- INNER-JOIN-Aufgaben mit Zwei-, Drei- und Vier-Tabellen-Verknüpfungen erfolgreich gegen SQLite geprüft
- ON-Bedingungen orientieren sich an den Primär-/Fremdschlüsseln des EventHub-Datenmodells
- Kapitel 4–6 enthalten zusätzliche kumulative Aufgaben, die frühere SQL-Klauseln kombinieren
- spätere SQL-Aufgaben ohne vorgegebenes Befehlsgerüst vorhanden
- Fehlerkorrektur-Aufgaben für SELECT/WHERE/ORDER BY/AND-OR/UPDATE/DELETE/JOIN enthalten
- Aufgaben mit vorgegebenen Ausgabetabellen enthalten; automatische Prüfung vergleicht Ergebniswerte statt SQL-Wortlaut
- drei Detektiv-Filterfälle gegen die erwarteten Trefferlisten geprüft
- ER-Modell als Chen-Notation: Rechtecke = Entitätstypen, Rauten = Beziehungen, Ovale = Attribute, Primärschlüssel unterstrichen
- keine zusammengesetzten Schlüssel in der Kursdatenbank
- keine Supabase-Laufzeitabhängigkeit
- keine Zeitangaben im sichtbaren Kurs
- JavaScript-Syntax von Frontend, Kursdaten, Netlify Function und Build-Script geprüft
- Lehreransicht verwendet die dynamische Anzahl der Finaltest-Aufgaben
- Klassen-/Lehrerlogik aus Netlify Functions + Netlify Blobs beibehalten

Hinweis: Für einen vollständigen Live-Test der Login-/Blobs-Funktionen ist ein Netlify-Kontext (`netlify dev` oder Deployment) erforderlich.
