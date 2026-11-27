# Qualitätssicherung

Stand: 20.11.2026

- 100 reguläre Kursaufgaben: 25 × AFB I, 50 × AFB II, 25 × AFB III
- Kapitel 4 WHERE: 22 Aufgaben
- Kapitel 5 ORDER BY / NOT: 20 Aufgaben
- Kapitel 6 LIKE / AND / OR: 24 Aufgaben
- Bonuskapitel INNER JOIN: 13 Aufgaben, ausschließlich AFB II/III
- zusätzliche 8 Bonusmissionen, ausschließlich AFB II/III
- Abschlusstest vollständig auf neue Transferdatenbank **MoveNow Leipzig** umgestellt
- 36 reguläre Testaufgaben: 9 × AFB I, 18 × AFB II, 9 × AFB III
- MoveNow-Datenbestand: 20 Kunden, 6 Stationen, 24 Fahrräder, 32 Ausleihen, 18 Wartungen
- MoveNow wird vor dem Test über ein eigenes ER-Modell in Chen-Notation und ein eigenes Relationenmodell eingeführt
- eigenes MoveNow-SQL-Labor mit Tabellenbrowser und Reset-Funktion im Abschlusstest
- EventHub und MoveNow werden als getrennte SQLite-Instanzen geladen; Testaufgaben werden ausschließlich gegen `public/test-seed.sql` geprüft
- 115 ausführbare SQL-Aufgaben insgesamt
- alle SQL-Musterlösungen beider Datenbanken automatisiert ausgeführt
- alle angekündigten Ergebnis- und Änderungszahlen mit dem jeweiligen Seed-Datenbestand abgeglichen
- Testaufgaben enthalten einfache Abfragen, kumulative Filter-/Sortieraufgaben, Fehlerkorrekturen, Ergebnisrekonstruktionen sowie UPDATE/DELETE-Transfers
- INNER JOIN kommt ausschließlich im Bonuskapitel vor und ist kein Bestandteil des Abschlusstests
- INNER-JOIN-Aufgaben des Bonuskapitels mit Zwei-, Drei- und Vier-Tabellen-Verknüpfungen erfolgreich gegen SQLite geprüft
- Tabellenaliase werden zunächst ohne Kürzel, danach explizit mit `AS` eingeführt; Bedeutung von `b.`, `k.`, `v.` usw. und der Punktnotation wird erklärt
- Kapitel 4–6 enthalten zusätzliche kumulative Aufgaben, die frühere SQL-Klauseln kombinieren
- spätere SQL-Aufgaben ohne vorgegebenes Befehlsgerüst vorhanden
- Fehlerkorrektur-Aufgaben für SELECT/WHERE/ORDER BY/AND-OR/UPDATE/DELETE/JOIN enthalten
- Aufgaben mit vorgegebenen Ausgabetabellen enthalten; automatische Prüfung vergleicht Ergebniswerte statt SQL-Wortlaut
- drei Detektiv-Filterfälle gegen die erwarteten Trefferlisten geprüft
- beide ER-Modelle in Chen-Notation: Rechtecke = Entitätstypen, Rauten = Beziehungen, Ovale = Attribute, Primärschlüssel unterstrichen
- keine zusammengesetzten Schlüssel in den Übungsdatenbanken
- keine Supabase-Laufzeitabhängigkeit
- keine Zeitangaben im sichtbaren Kurs
- JavaScript-Syntax von Frontend, Kursdaten, Netlify Function und Build-Script geprüft
- Lehreransicht verwendet die dynamische Anzahl der regulären Finaltest-Aufgaben
- Klassen-/Lehrerlogik aus Netlify Functions + Netlify Blobs beibehalten

Hinweis: Für einen vollständigen Live-Test der Login-/Blobs-Funktionen ist ein Netlify-Kontext (`netlify dev` oder Deployment) erforderlich.
