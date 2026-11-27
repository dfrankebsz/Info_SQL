# Qualitätssicherung · Version 2.4
Stand: 27.11.2026

## Inhalte und Datenbank
- 100 reguläre Kursaufgaben (25/50/25 AFB), 13 Aufgaben im freiwilligen INNER-JOIN-Kapitel und 8 zusätzliche Bonusmissionen.
- 36 MoveNow-Aufgaben und 36 RepairPoint-Aufgaben (je 9/18/9 AFB, je 33 SQL-Aufgaben). Keine JOIN-Aufgabe in einem der beiden Abschlusstests.
- 193 Aufgaben insgesamt. 148 SQL-Musterlösungen: 82 EventHub, 33 MoveNow, 33 RepairPoint. Alle mit Python-SQLite ausgeführt, Ergebnis-/Änderungszahlen abgeglichen; Fremdschlüssel nach Mutationen geprüft.
- 17 vorgegebene Ausgabetabellen gegen die tatsächlichen Musterabfragen abgeglichen. Keine Abweichung festgestellt.
- Eindeutige Aufgaben-IDs, bisherige IDs unverändert, je Test fünf Tabellen. Angegebene Tabellengrößen entsprechen den Seed-Daten.
- Bei 14 Sortieraufgaben mit Gleichständen werden alternative Reihenfolgen innerhalb gleichwertiger Sortiergruppen zugelassen. Bei explizit vorgegebenen Ausgabetabellen bleibt die Reihenfolge verbindlich, sofern die Aufgabe eine Reihenfolge verlangt.
- Vollständige Zustandsprüfung bei UPDATE/DELETE statt bloßer Prüfung einzelner Spalten; unabhängige Ausgangsdatenbank je Aufgabenversuch.

## Darstellung und Bedienung
- Alle drei ER-Modelle neu als Chen-SVG erstellt; jede Entität, jedes Nicht-Fremdschlüsselattribut, Primärschlüsselunterstreichungen, Beziehungen und Kardinalitäten innerhalb des Zeichenbereichs. Fremdschlüssel werden in den Relationenübersichten erklärt. Die Vorgänge mit eigener ID sind als eigene Entitätstypen modelliert.
- Alle Kursseiten in Chromium mit eingebettetem HTML, CSS und JavaScript aufgerufen. Beide Abschlusstests zeigen jeweils 36 Karten. Keine JavaScript-Seitenfehler beim Navigationstest.
- Beide Test-ER-Modelle bei 1440 px vollständig sichtbar und visuell kontrolliert; bei 390 px alle drei Diagramme passend zur Breite. Zoom-Funktion und horizontales Verschieben in Chromium geprüft. Kein Überlauf der gesamten Seite bei 390 px. Laborschaltfläche in die Kopfzeile verschoben, damit sie Diagramme nicht überdeckt.
- Lehrerzählung korrigiert, getrennte Fortschrittsanzeigen für beide Tests; mobile Navigation, Wiederaufnahme der zuletzt besuchten Ansicht und nach Status sortierter, reversibler Selbstcheck ergänzt.
- JavaScript-Syntax für Frontend, Inhalte, SVG-Daten, Netlify Function und QA-Skript geprüft.

## Grenzen der Prüfung
- npm-Registry war in der Erstellungsumgebung nicht erreichbar (EAI_AGAIN). Deshalb konnten die tatsächliche sql.js-WASM-Bibliothek und der Netlify-Blobs-Kontext hier nicht geladen werden. Die SQL-Prüfung erfolgte unabhängig mit nativem SQLite; die Browserprüfung erfolgte ohne die WASM-Laufzeit. Ein vollständiger End-to-End-Test von SQL-WASM, Anmeldung, Synchronisierung und Lehrerfunktionen muss nach dem Netlify-Deployment erfolgen.
- `npm run qa` führt nach erfolgreicher Installation der Abhängigkeiten einen zusätzlichen Prüfablauf mit dem tatsächlich eingesetzten sql.js aus. Das Skript ist enthalten, konnte hier aufgrund der Registry-Sperre jedoch nicht ausgeführt werden.

## Nachprüfung Version 2.4.1
- Aufgabe c10: zusätzliche Preisbedingung `Preis >= 10` für beide Kategorien; genau die EventIDs 2, 8, 10 und 20 werden um 10 % reduziert. EventID 17 (5 €) bleibt unverändert.
- Alle 148 SQL-Musterlösungen erneut mit nativem SQLite ausgeführt und die Ergebnis-/Änderungszahlen sowie Fremdschlüsselintegrität geprüft; keine Abweichung.
- Keine Änderung am Seed-Datenbestand oder an Aufgaben-IDs. Kein erneuter Netlify-Live-Test durchgeführt.
