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

## Nachprüfung Version 2.5.0 · 08.12.2026
- Alle acht Kapiteleinleitungen erweitert; 35 ausführbare Lernbeispiele (SELECT: 4, WHERE: 7, ORDER BY/NOT: 5, LIKE/AND/OR: 9, UPDATE/DELETE: 5, INNER JOIN: 5). Zusätzliche Tabellen und Filtergrafik in den Grundlagenkapiteln.
- Alle 35 Beispielstatements mit nativem SQLite gegen EventHub ausgeführt; vollständige Spaltennamen und Ergebniszeilen, bei Mutationen zusätzlich Anzahl sowie Vorher-/Nachher-Zustand geprüft. Fremdschlüsselintegrität geprüft. Die 148 ursprünglichen SQL-Aufgaben nochmals mit nativem SQLite auf Treffer-/Änderungszahlen und Fremdschlüssel geprüft.
- Vergleich mit Version 2.4.1: tasks, bonusTasks, finalCases, shop, checklist vollständig unverändert; Seed-Dateien und Netlify-Backend unverändert. Keine Änderung an Aufgaben-IDs oder Fortschrittsschema.
- JavaScript-Syntaxprüfung für app.js, content.js und erweitertes QA-Skript erfolgreich. Alle acht Kapitel sowie beide Tests (je 36 Karten) in Chromium bei 1440 und 390 px mit eingebetteten Repository-Assets aufgerufen; keine JavaScript-Seitenfehler, kein horizontaler Überlauf der gesamten Seite, Reset der Beispiel-Editoren und Meldung bei fehlender SQL-Engine geprüft. WHERE- und UPDATE-Beispiele visuell kontrolliert. Für die isolierte Darstellung wurde nur der Browser-Speicher im Test ersetzt.
- Grenzen: Lokale URL-Navigation ist in dieser Umgebung gesperrt; npm install scheiterte mit EAI_AGAIN. Die echte sql.js/WASM-Ausführung im Browser, Netlify-Live-Deployment und Online-Anmeldefunktionen konnten hier nicht erneut getestet werden. Die beigefügte erweiterte `npm run qa`-Prüfung kann nach erfolgreicher Installation der Abhängigkeiten ausgeführt werden.

## 2.5.1 – Login-Hotfix

- Blobs-Clients werden pro HTTP-Anfrage erstellt, nicht auf Modulebene.
- Keine Änderungen an Store-Namen, Region-Standard, Passwortverfahren, Schlüsseln oder Nutzer-IDs.
- `node --check netlify/functions/api.mjs`: erfolgreich.
- `node scripts/check-auth.mjs`: erfolgreich mit simuliertem Blobs-Speicher und wechselnden Plattform-Tokens; bestehendes Konto, Anmeldung, Fortschritt, erneute Anmeldung, abgelaufene Schülersitzung und temporärer Blobs-Fehler geprüft.
- Die produktiven Accounts wurden nicht aufgerufen oder verändert. Netlify-Live-Test nicht durchgeführt.
- SQL-Daten, Aufgaben und Frontend unverändert zur Version 2.5.0.
