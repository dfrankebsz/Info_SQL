window.SQL_COURSE = {
  "meta": {
    "title": "SQL Quest Leipzig",
    "subtitle": "EventHub · MoveNow · RepairPoint",
    "version": "2.4.1",
    "created": "27.11.2026"
  },
  "chapters": [
    {
      "id": "detective",
      "icon": "🕵️",
      "title": "1 · Der EventHub-Detektivfall",
      "subtitle": "Filtern, bevor SQL überhaupt auftaucht",
      "intro": "<p>Sie arbeiten zunächst wie ein Daten-Detektiv. EventHub Leipzig erhält konkrete Anfragen aus dem Betrieb. Die Daten stehen bereits in Tabellen – Ihre Aufgabe ist es, sie mit mehreren Filtern so einzugrenzen, dass nur die passenden Datensätze übrig bleiben.</p><p>Genau diese Denkweise brauchen Sie später für SQL: <strong>Welche Tabelle?</strong> · <strong>Welche Spalten?</strong> · <strong>Welche Bedingungen?</strong> · <strong>Wie sollen die Treffer sortiert werden?</strong></p><div class=\"warning\"><strong>Wichtig:</strong> In diesem Kapitel schreiben Sie noch keine SQL-Befehle. Sie lösen die Fälle mit Tabellenfiltern und formulieren die Logik in Alltagssprache.</div>",
      "videos": []
    },
    {
      "id": "model",
      "icon": "🧭",
      "title": "2 · Die EventHub-Datenbank",
      "subtitle": "ER-Modell, Tabellen, Schlüssel und feste Kursdatenbank",
      "intro": "<p>Jetzt sehen Sie die Datenbank, mit der Sie im gesamten Kurs arbeiten. Das <strong>ER-Modell</strong> zeigt Entitätstypen als <strong>Rechtecke</strong>, Beziehungen als <strong>Rauten</strong> und Attribute als <strong>Ovale</strong>. Primärschlüsselattribute sind unterstrichen.</p><p>Beim Übergang in das Relationenmodell werden aus Entitätstypen <strong>Tabellen</strong>, aus Attributen <strong>Spalten</strong> und aus n:m-Beziehungen eigene Beziehungstabellen. Aus <em>bucht</em> entsteht <strong>buchungen</strong>; aus <em>wird betreut von</em> entsteht <strong>einsaetze</strong>.</p><p>Die beiden Vorgänge <strong>BUCHUNG</strong> und <strong>EINSATZ</strong> sind im folgenden Modell als eigene Entitätstypen mit einer eigenen ID dargestellt. So ist erkennbar, welche Attribute zu einem einzelnen Vorgang gehören. Die ursprünglichen n:m-Beziehungen werden dadurch jeweils in zwei 1:n-Beziehungen aufgelöst.</p>",
      "videos": [
        [
          "W3Schools · SQL Introduction",
          "https://www.youtube.com/watch?v=zpnHsWOy0RY&list=PLP9IO4UYNF0UQkBXlTMSw0CYsxv-GDkkI&index=1"
        ],
        [
          "W3Schools · SQL Tutorial",
          "https://www.w3schools.com/sql/default.asp"
        ]
      ]
    },
    {
      "id": "select",
      "icon": "🔎",
      "title": "3 · SELECT und FROM",
      "subtitle": "Aus Tabellen gezielt Ausgabespalten erzeugen",
      "intro": "<p><strong>SELECT</strong> legt fest, welche Spalten im Ergebnis erscheinen. <strong>FROM</strong> legt fest, aus welcher Tabelle gelesen wird. Mit <code>*</code> werden alle Spalten ausgegeben.</p><div class=\"syntax\"><code>SELECT Titel, Preis<br>FROM veranstaltungen;</code></div><p>Ein SQL-Befehl wird auch <strong>Statement</strong> genannt. Ab jetzt werden die Hilfen schrittweise reduziert, bis Sie komplette Statements selbstständig formulieren.</p>",
      "videos": [
        [
          "W3Schools · SELECT",
          "https://www.w3schools.com/sql/sql_select.asp"
        ],
        [
          "W3Schools · SQL-Videos",
          "https://www.w3schools.com/sql/sql_videos.asp"
        ]
      ]
    },
    {
      "id": "where",
      "icon": "🎯",
      "title": "4 · WHERE und Vergleiche",
      "subtitle": "Die Filterlogik des Einstiegs als SQL formulieren",
      "intro": "<p><strong>WHERE</strong> übernimmt in SQL die Rolle des Tabellenfilters. Nur Datensätze, deren Bedingung erfüllt ist, gelangen in die Ergebnismenge.</p><div class=\"syntax\"><code>SELECT *<br>FROM veranstaltungen<br>WHERE Kategorie = 'Tech';</code></div><p>Textwerte stehen in <strong>einfachen Anführungszeichen</strong>. Für Zahlen verwenden Sie unter anderem <code>=</code>, <code>&gt;</code>, <code>&lt;</code>, <code>&gt;=</code> und <code>&lt;=</code>.</p>",
      "videos": [
        [
          "W3Schools · SELECT / WHERE",
          "https://www.w3schools.com/sql/sql_select.asp"
        ],
        [
          "W3Schools · TrySQL",
          "https://www.w3schools.com/sql/trysql.asp?filename=trysql_select_all"
        ]
      ]
    },
    {
      "id": "order",
      "icon": "↕️",
      "title": "5 · ORDER BY und NOT",
      "subtitle": "Ergebnisse sortieren und Bedingungen umkehren",
      "intro": "<p><strong>ORDER BY</strong> sortiert eine Ergebnismenge. Ohne Zusatz wird aufsteigend sortiert; <strong>DESC</strong> kehrt die Sortierung um. <strong>NOT</strong> verneint eine Bedingung.</p><div class=\"syntax\"><code>SELECT Titel, Preis<br>FROM veranstaltungen<br>WHERE NOT Kategorie = 'Tech'<br>ORDER BY Preis DESC;</code></div>",
      "videos": [
        [
          "W3Schools · ORDER BY Video",
          "https://www.youtube.com/watch?v=uUO-ynRJKo0&list=PLP9IO4UYNF0UQkBXlTMSw0CYsxv-GDkkI&index=5"
        ],
        [
          "W3Schools · ORDER BY",
          "https://www.w3schools.com/sql/sql_orderby.asp"
        ]
      ]
    },
    {
      "id": "logic",
      "icon": "🧩",
      "title": "6 · LIKE, AND und OR",
      "subtitle": "Muster und mehrere Filterbedingungen kombinieren",
      "intro": "<p><strong>LIKE</strong> sucht nach Textmustern; das Prozentzeichen <strong>%</strong> steht für beliebig viele Zeichen. Mit <strong>AND</strong> müssen beide Bedingungen stimmen, mit <strong>OR</strong> mindestens eine.</p><div class=\"syntax\"><code>SELECT *<br>FROM veranstaltungen<br>WHERE (Kategorie = 'Gaming' OR Kategorie = 'Sport')<br>&nbsp;&nbsp;AND Preis &lt; 15;</code></div><p>Bei gemischten AND-/OR-Ausdrücken sind <strong>Klammern</strong> wichtig, damit die gewünschte Logik eindeutig ist.</p>",
      "videos": [
        [
          "W3Schools · LIKE / AND / OR Video",
          "https://www.youtube.com/watch?v=r1V39Iia4j0&list=PLP9IO4UYNF0UQkBXlTMSw0CYsxv-GDkkI&index=10"
        ],
        [
          "W3Schools · LIKE",
          "https://www.w3schools.com/sql/sql_like.asp"
        ],
        [
          "W3Schools · AND / OR",
          "https://www.w3schools.com/sql/sql_and_or.asp"
        ]
      ]
    },
    {
      "id": "change",
      "icon": "🛠️",
      "title": "7 · UPDATE und DELETE",
      "subtitle": "Daten gezielt verändern und sicher löschen",
      "intro": "<p><strong>UPDATE</strong> verändert bestehende Datensätze. Mit <strong>SET</strong> legen Sie neue Werte fest. <strong>DELETE</strong> entfernt Datensätze.</p><div class=\"syntax\"><code>UPDATE veranstaltungen<br>SET Preis = Preis + 2<br>WHERE EventID = 12;</code></div><div class=\"warning\"><strong>Sicherheitsregel:</strong> Prüfen Sie vor UPDATE oder DELETE mit einer SELECT-Abfrage, welche Datensätze Ihre WHERE-Bedingung tatsächlich trifft.</div>",
      "videos": [
        [
          "W3Schools · UPDATE / DELETE Video",
          "https://www.youtube.com/watch?v=i5aGjhTluxo&list=PLP9IO4UYNF0UQkBXlTMSw0CYsxv-GDkkI&index=9"
        ],
        [
          "W3Schools · UPDATE",
          "https://www.w3schools.com/sql/sql_update.asp"
        ],
        [
          "W3Schools · DELETE",
          "https://www.w3schools.com/sql/sql_delete.asp"
        ]
      ]
    },
    {
      "id": "join",
      "icon": "🔗",
      "title": "8 · Bonus · INNER JOIN",
      "subtitle": "Tabellen Schritt für Schritt über Schlüssel verbinden",
      "intro": "<p><strong>Was ist ein INNER JOIN?</strong> Stellen Sie sich zwei Tabellen wie zwei Listen vor, die über eine gemeinsame ID zusammengehören. Ein <strong>INNER JOIN</strong> verbindet passende Datensätze aus diesen Tabellen zu einer gemeinsamen Ausgabetabelle. Dabei erscheinen nur Datensätze, für die die Join-Bedingung auf beiden Seiten passt.</p><div class=\"warning\"><strong>Bezug zum bereits Gelernten:</strong> Im ER-Modell sehen Sie Beziehungen zwischen Entitätstypen. Im Relationenmodell werden diese Beziehungen über Primär- und Fremdschlüssel umgesetzt. Ein INNER JOIN nutzt genau diese Schlüssel, um zusammengehörige Informationen wieder nebeneinander anzuzeigen.</div><p><strong>Schritt 1: erst einmal ohne Abkürzungen.</strong> Angenommen, Sie möchten zu jeder Buchung den Namen der Kundin bzw. des Kunden sehen. Die Tabelle <code>buchungen</code> enthält die <code>KundenID</code> als Fremdschlüssel. Die Tabelle <code>kunden</code> enthält dieselbe <code>KundenID</code> als Primärschlüssel.</p><div class=\"syntax\"><code>SELECT buchungen.BuchungID, kunden.Name, buchungen.AnzahlTickets<br>FROM buchungen<br>INNER JOIN kunden<br>&nbsp;&nbsp;ON buchungen.KundenID = kunden.KundenID;</code></div><p>Lesen Sie die letzte Zeile wie einen Satz: <strong>Verbinde eine Buchung mit genau dem Kundendatensatz, dessen KundenID gleich ist.</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>Teil</th><th>Bedeutung</th></tr></thead><tbody><tr><td><code>FROM buchungen</code></td><td>Mit dieser Tabelle beginnen wir.</td></tr><tr><td><code>INNER JOIN kunden</code></td><td>Diese zweite Tabelle soll verbunden werden.</td></tr><tr><td><code>ON buchungen.KundenID = kunden.KundenID</code></td><td>Hier legen wir fest, welche Datensätze zusammengehören.</td></tr><tr><td><code>buchungen.BuchungID</code></td><td>Der Punkt bedeutet: Spalte <code>BuchungID</code> aus der Tabelle <code>buchungen</code>.</td></tr><tr><td><code>kunden.Name</code></td><td>Spalte <code>Name</code> aus der Tabelle <code>kunden</code>.</td></tr></tbody></table></div><p><strong>Schritt 2: Warum stehen später nur noch <code>b.</code> und <code>k.</code> davor?</strong> Das sind selbst gewählte <strong>Tabellenaliasnamen</strong> – also kurze Ersatznamen. Nach dem Tabellennamen wird der Alias festgelegt. Zur besseren Lesbarkeit verwenden wir hier ausdrücklich <code>AS</code>:</p><div class=\"syntax\"><code>FROM buchungen AS b<br>INNER JOIN kunden AS k</code></div><p>Damit gilt ab dieser Stelle:</p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>Alias</th><th>steht für</th><th>Beispiel</th></tr></thead><tbody><tr><td><code>b</code></td><td><code>buchungen</code></td><td><code>b.BuchungID</code> = Spalte BuchungID aus buchungen</td></tr><tr><td><code>k</code></td><td><code>kunden</code></td><td><code>k.Name</code> = Spalte Name aus kunden</td></tr></tbody></table></div><p>Die Buchstaben sind <strong>nicht vorgegeben</strong>. Man könnte auch <code>bu</code> und <code>ku</code> verwenden. Üblich sind kurze, gut erkennbare Kürzel – häufig der Anfangsbuchstabe des Tabellennamens. Wichtig ist nur, dass Sie denselben Alias danach konsequent weiterverwenden.</p><p>Die gleiche Abfrage mit Aliasnamen lautet deshalb:</p><div class=\"syntax\"><code>SELECT b.BuchungID, k.Name, b.AnzahlTickets<br>FROM buchungen AS b<br>INNER JOIN kunden AS k<br>&nbsp;&nbsp;ON b.KundenID = k.KundenID;</code></div><p><strong>So können Sie die Abfrage lesen:</strong> Starte bei <code>buchungen</code> und nenne diese Tabelle kurz <code>b</code>. Verbinde sie mit <code>kunden</code>, kurz <code>k</code>. Verbinde immer dann, wenn <code>b.KundenID</code> und <code>k.KundenID</code> gleich sind. Gib anschließend BuchungID, Kundenname und AnzahlTickets aus.</p><div class=\"warning\"><strong>Merksatz:</strong> <code>Alias.Spalte</code> bedeutet immer: „Nimm diese Spalte aus dieser Tabelle.“ Der Punkt ist also kein Rechenzeichen. Er trennt Tabellenalias und Spaltenname.</div><p><strong>Schritt 3: mehrere Tabellen verbinden.</strong> Wenn zusätzlich der Veranstaltungstitel benötigt wird, kommt ein zweiter INNER JOIN hinzu. Die Tabelle <code>buchungen</code> kennt über <code>EventID</code> auch die zugehörige Veranstaltung:</p><div class=\"syntax\"><code>SELECT k.Name, v.Titel, b.AnzahlTickets<br>FROM buchungen AS b<br>INNER JOIN kunden AS k<br>&nbsp;&nbsp;ON b.KundenID = k.KundenID<br>INNER JOIN veranstaltungen AS v<br>&nbsp;&nbsp;ON b.EventID = v.EventID;</code></div><p>Gehen Sie bei JOINs immer in dieser Reihenfolge vor: <strong>1. benötigte Tabellen bestimmen → 2. gemeinsame Schlüssel finden → 3. ON-Bedingung formulieren → 4. gewünschte Spalten auswählen → 5. bei Bedarf WHERE und ORDER BY ergänzen.</strong></p>",
      "videos": [
        [
          "W3Schools · SQL JOINs",
          "https://www.w3schools.com/sql/sql_join.asp"
        ],
        [
          "W3Schools · INNER JOIN",
          "https://www.w3schools.com/sql/sql_join_inner.asp"
        ]
      ]
    }
  ],
  "tasks": [
    {
      "id": "d1",
      "chapter": "detective",
      "title": "Fall 1 · Günstiger Tech-Support",
      "afb": "II",
      "type": "filter",
      "rowHint": "2 Treffer",
      "prompt": "Für eine interne Schulkooperation werden nur <strong>Tech-Veranstaltungen mit einem Preis von höchstens 10 €</strong> gesucht. Filtern Sie die Veranstaltungstabelle passend.",
      "solution": "Filter: Kategorie = Tech UND Preis ≤ 10. Treffer: EventID 5 „Code & Coffee“ und EventID 12 „Tech Repair Café“.",
      "filterSpec": {
        "table": "veranstaltungen",
        "idField": "EventID",
        "columns": [
          "EventID",
          "Titel",
          "Kategorie",
          "Preis",
          "Datum"
        ],
        "expectedIds": [
          5,
          12
        ],
        "controls": [
          {
            "key": "Kategorie",
            "label": "Kategorie",
            "type": "select",
            "column": "Kategorie",
            "op": "=",
            "options": [
              "",
              "Tech",
              "Gaming",
              "Sport",
              "Karriere",
              "Musik",
              "Business",
              "Food",
              "Nachhaltigkeit",
              "Kultur",
              "Medien"
            ]
          },
          {
            "key": "maxPreis",
            "label": "Preis höchstens",
            "type": "number",
            "column": "Preis",
            "op": "<="
          }
        ]
      }
    },
    {
      "id": "d2",
      "chapter": "detective",
      "title": "Fall 2 · Jugendkampagne",
      "afb": "II",
      "type": "filter",
      "rowHint": "3 Treffer",
      "prompt": "Für eine Social-Media-Kampagne werden Veranstaltungen aus <strong>Gaming ODER Sport</strong> gesucht. Zusätzlich soll der Preis <strong>unter 15 €</strong> liegen.",
      "solution": "Filter: Kategorie = Gaming ODER Sport; zusätzlich Preis < 15. Treffer: EventID 10, 17 und 20.",
      "filterSpec": {
        "table": "veranstaltungen",
        "idField": "EventID",
        "columns": [
          "EventID",
          "Titel",
          "Kategorie",
          "Preis"
        ],
        "expectedIds": [
          10,
          17,
          20
        ],
        "controls": [
          {
            "key": "Kategorien",
            "label": "Kategorien",
            "type": "multiselect",
            "column": "Kategorie",
            "op": "in",
            "options": [
              "Gaming",
              "Sport",
              "Tech",
              "Musik",
              "Business"
            ]
          },
          {
            "key": "maxPreis",
            "label": "Preis kleiner als",
            "type": "number",
            "column": "Preis",
            "op": "<"
          }
        ]
      }
    },
    {
      "id": "d3",
      "chapter": "detective",
      "title": "Fall 3 · Auffällige Großbuchungen",
      "afb": "III",
      "type": "filter",
      "rowHint": "3 Treffer",
      "prompt": "Die Buchhaltung prüft <strong>bezahlte Buchungen mit mindestens 8 Tickets</strong>, die <strong>ab dem 10.11.2026</strong> eingegangen sind. Kombinieren Sie alle drei Filter.",
      "solution": "Filter: Status = bezahlt UND AnzahlTickets ≥ 8 UND Buchungsdatum ≥ 2026-11-10. Treffer: BuchungID 15, 28 und 30.",
      "filterSpec": {
        "table": "buchungen",
        "idField": "BuchungID",
        "columns": [
          "BuchungID",
          "KundenID",
          "EventID",
          "AnzahlTickets",
          "Buchungsdatum",
          "Status"
        ],
        "expectedIds": [
          15,
          28,
          30
        ],
        "controls": [
          {
            "key": "Status",
            "label": "Status",
            "type": "select",
            "column": "Status",
            "op": "=",
            "options": [
              "",
              "bezahlt",
              "reserviert",
              "storniert"
            ]
          },
          {
            "key": "minTickets",
            "label": "Tickets mindestens",
            "type": "number",
            "column": "AnzahlTickets",
            "op": ">="
          },
          {
            "key": "datumAb",
            "label": "Buchungsdatum ab",
            "type": "date",
            "column": "Buchungsdatum",
            "op": ">="
          }
        ]
      }
    },
    {
      "id": "d4",
      "chapter": "detective",
      "title": "Vom Tabellenfilter zu SQL",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welche SQL-Klausel übernimmt später im Wesentlichen die Aufgabe eines Tabellenfilters?",
      "options": [
        [
          "A",
          "WHERE"
        ],
        [
          "B",
          "FROM"
        ],
        [
          "C",
          "SELECT"
        ],
        [
          "D",
          "DELETE"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "<strong>WHERE</strong> filtert Datensätze anhand einer oder mehrerer Bedingungen."
    },
    {
      "id": "d5",
      "chapter": "detective",
      "title": "Filterlogik beschreiben",
      "afb": "II",
      "type": "free",
      "rowHint": "Selbstkontrolle",
      "prompt": "Erklären Sie anhand eines der drei Fälle, warum eine einzige Filterbedingung häufig nicht ausreicht und weshalb die Bedingungen eindeutig miteinander verknüpft werden müssen.",
      "solution": "Bei realen Anfragen gelten oft mehrere Merkmale gleichzeitig. Beispielsweise reichen bei den Großbuchungen weder „bezahlt“ noch „mindestens 8 Tickets“ allein aus. Erst die Kombination aller Bedingungen liefert die gesuchten Datensätze. SQL bildet diese Logik später mit WHERE sowie AND/OR ab."
    },
    {
      "id": "d6",
      "chapter": "detective",
      "title": "Filterplan für die Geschäftsleitung",
      "afb": "III",
      "type": "free",
      "rowHint": "Selbstkontrolle",
      "prompt": "Die Geschäftsleitung sucht <strong>Business- oder Karriereveranstaltungen</strong>, die <strong>höchstens 10 €</strong> kosten und <strong>ab dem 01.01.2027</strong> stattfinden. Formulieren Sie einen präzisen Filterplan in Alltagssprache. Noch kein SQL.",
      "solution": "Filterplan: Kategorie ist Business ODER Karriere; UND Preis ≤ 10; UND Datum ≥ 2027-01-01. Damit bleiben EventID 9, 13 und 18 übrig."
    },
    {
      "id": "m1",
      "chapter": "model",
      "title": "Vom ER-Modell zur Tabelle",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welche Zuordnung ist korrekt?",
      "options": [
        [
          "A",
          "Entitätstyp → Tabelle"
        ],
        [
          "B",
          "Beziehung → einzelne Zelle"
        ],
        [
          "C",
          "Attribut → Datensatz"
        ],
        [
          "D",
          "Entität → Tabellenname"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "Ein <strong>Entitätstyp</strong> wird im Relationenmodell als <strong>Tabelle</strong> umgesetzt."
    },
    {
      "id": "m2",
      "chapter": "model",
      "title": "Grundbegriffe zuordnen",
      "afb": "I",
      "type": "drag",
      "rowHint": "Theorieaufgabe",
      "prompt": "Ordnen Sie die Begriffe zu.",
      "pairs": [
        [
          "Entitätstyp",
          "Tabelle"
        ],
        [
          "Entität",
          "Datensatz / Zeile"
        ],
        [
          "Attribut",
          "Spalte / Feld"
        ]
      ],
      "solution": "Entitätstyp → Tabelle; Entität → Datensatz/Zeile; Attribut → Spalte/Feld."
    },
    {
      "id": "m3",
      "chapter": "model",
      "title": "Schlüssel in BUCHUNGEN",
      "afb": "II",
      "type": "multi",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welche Aussagen zur Tabelle <code>buchungen</code> sind korrekt?",
      "options": [
        [
          "A",
          "BuchungID ist Primärschlüssel."
        ],
        [
          "B",
          "KundenID ist Fremdschlüssel."
        ],
        [
          "C",
          "EventID ist Fremdschlüssel."
        ],
        [
          "D",
          "AnzahlTickets ist Fremdschlüssel."
        ]
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "solution": "BuchungID ist der Primärschlüssel. KundenID und EventID sind Fremdschlüssel. AnzahlTickets ist ein normales Attribut der Buchung."
    },
    {
      "id": "m4",
      "chapter": "model",
      "title": "Warum entstehen BUCHUNGEN und EINSÄTZE?",
      "afb": "II",
      "type": "free",
      "rowHint": "Selbstkontrolle",
      "prompt": "Beschreiben Sie, warum aus den n:m-Beziehungen <em>bucht</em> und <em>wird betreut von</em> im Relationenmodell eigene Tabellen entstehen.",
      "solution": "n:m-Beziehungen können nicht durch einen einzelnen Fremdschlüssel in nur einer der beteiligten Tabellen vollständig abgebildet werden. Deshalb entstehen Beziehungstabellen mit Fremdschlüsseln zu beiden Seiten. Dort können außerdem Beziehungsattribute gespeichert werden."
    },
    {
      "id": "m5",
      "chapter": "model",
      "title": "Beziehungsattribute erkennen",
      "afb": "II",
      "type": "multi",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welche Attribute gehören fachlich zur konkreten Beziehung <em>bucht</em> zwischen Kunde und Veranstaltung?",
      "options": [
        [
          "A",
          "AnzahlTickets"
        ],
        [
          "B",
          "Buchungsdatum"
        ],
        [
          "C",
          "Buchungsstatus"
        ],
        [
          "D",
          "Stadt des Kunden"
        ]
      ],
      "correct": [
        "A",
        "B",
        "C"
      ],
      "solution": "AnzahlTickets, Buchungsdatum und Status beschreiben die konkrete Buchung und sind damit Beziehungsattribute. Die Stadt gehört zum Kunden."
    },
    {
      "id": "m6",
      "chapter": "model",
      "title": "Modell und SQL zusammendenken",
      "afb": "III",
      "type": "free",
      "rowHint": "Selbstkontrolle",
      "prompt": "Beurteilen Sie, weshalb es für spätere SQL-Abfragen wichtig ist, Primär- und Fremdschlüssel sowie die Beziehungen zwischen den Tabellen zu verstehen, auch wenn zunächst nur Abfragen innerhalb einer Tabelle geschrieben werden.",
      "solution": "Das Datenmodell zeigt, wo Informationen gespeichert sind und wie Tabellen zusammenhängen. Schon bei einfachen Abfragen muss die richtige Tabelle ausgewählt werden. Für spätere komplexere Auswertungen ist zusätzlich entscheidend, welche Schlüssel die Beziehungen zwischen Tabellen herstellen."
    },
    {
      "id": "s1",
      "chapter": "select",
      "title": "Aufgabe von SELECT",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welche Aufgabe hat <code>SELECT</code>?",
      "options": [
        [
          "A",
          "Es legt die auszugebenden Spalten fest."
        ],
        [
          "B",
          "Es löscht Datensätze."
        ],
        [
          "C",
          "Es sortiert automatisch."
        ],
        [
          "D",
          "Es legt einen Fremdschlüssel an."
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "SELECT bestimmt die Spalten der Ergebnistabelle."
    },
    {
      "id": "s2",
      "chapter": "select",
      "title": "Grundsyntax ordnen",
      "afb": "I",
      "type": "sequence",
      "rowHint": "Theorieaufgabe",
      "prompt": "Bringen Sie die Bestandteile einer einfachen Abfrage in die richtige Reihenfolge.",
      "items": [
        "SELECT Titel, Preis",
        "FROM veranstaltungen",
        ";"
      ],
      "correctOrder": [
        "SELECT Titel, Preis",
        "FROM veranstaltungen",
        ";"
      ],
      "solution": "<code>SELECT Titel, Preis FROM veranstaltungen;</code>"
    },
    {
      "id": "s3",
      "chapter": "select",
      "title": "Alle Veranstaltungen",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie alle Informationen zu allen Veranstaltungen aus.",
      "starter": "SELECT *\nFROM ;",
      "expectedSql": "SELECT * FROM veranstaltungen;",
      "solution": "SELECT * FROM veranstaltungen;",
      "rowHint": "20 Ergebniszeilen"
    },
    {
      "id": "s4",
      "chapter": "select",
      "title": "Nur benötigte Spalten",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie für alle Veranstaltungen ausschließlich <strong>Titel</strong> und <strong>Preis</strong> aus.",
      "starter": "SELECT \nFROM veranstaltungen;",
      "expectedSql": "SELECT Titel, Preis FROM veranstaltungen;",
      "solution": "SELECT Titel, Preis FROM veranstaltungen;",
      "rowHint": "20 Ergebniszeilen"
    },
    {
      "id": "s5",
      "chapter": "select",
      "title": "SQL aus einer Ausgabetabelle ableiten",
      "afb": "II",
      "type": "sql",
      "prompt": "Schreiben Sie einen SQL-Befehl, der exakt die folgende Ausgabetabelle erzeugt. Unterschiedliche SQL-Schreibweisen sind zulässig, sofern das Ergebnis fachlich identisch ist.<div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>Bezeichnung</th><th>Stadt</th></tr></thead><tbody><tr><td>Werk 2</td><td>Leipzig</td></tr><tr><td>Westbad</td><td>Leipzig</td></tr><tr><td>Kongresshalle</td><td>Leipzig</td></tr><tr><td>Täubchenthal</td><td>Leipzig</td></tr><tr><td>Messehalle 5</td><td>Leipzig</td></tr><tr><td>Kulturpalast</td><td>Dresden</td></tr><tr><td>Volkspark Halle</td><td>Halle</td></tr></tbody></table></div></div>",
      "starter": "",
      "expectedSql": "SELECT Bezeichnung, Stadt FROM orte;",
      "solution": "SELECT Bezeichnung, Stadt FROM orte;",
      "rowHint": "7 Ergebniszeilen"
    },
    {
      "id": "s6",
      "chapter": "select",
      "title": "Fehlerhaften SELECT-Befehl reparieren",
      "afb": "II",
      "type": "sql",
      "prompt": "Der folgende Befehl enthält einen Syntaxfehler. Korrigieren Sie ihn so, dass Titel und Preis aller Veranstaltungen ausgegeben werden.",
      "starter": "SELECT Titel Preis\nFROM veranstaltungen;",
      "expectedSql": "SELECT Titel, Preis FROM veranstaltungen;",
      "solution": "SELECT Titel, Preis FROM veranstaltungen;",
      "rowHint": "20 Ergebniszeilen"
    },
    {
      "id": "s7",
      "chapter": "select",
      "title": "Kontaktliste selbstständig erzeugen",
      "afb": "III",
      "type": "sql",
      "prompt": "Erzeugen Sie ohne vorgegebenes SQL-Gerüst eine Ausgabetabelle mit <strong>Name, Stadt und Kundentyp</strong> für alle Kundendatensätze.",
      "starter": "",
      "expectedSql": "SELECT Name, Stadt, Kundentyp FROM kunden;",
      "solution": "SELECT Name, Stadt, Kundentyp FROM kunden;",
      "rowHint": "24 Ergebniszeilen"
    },
    {
      "id": "s8",
      "chapter": "select",
      "title": "Ausgabeanforderung präzise umsetzen",
      "afb": "III",
      "type": "sql",
      "prompt": "Die Projektleitung benötigt aus der Mitarbeitendentabelle ausschließlich <strong>MitarbeiterID, Vorname, Nachname und Bereich</strong>. Schreiben Sie den vollständigen SQL-Befehl selbstständig.",
      "starter": "",
      "expectedSql": "SELECT MitarbeiterID, Vorname, Nachname, Bereich FROM mitarbeitende;",
      "solution": "SELECT MitarbeiterID, Vorname, Nachname, Bereich FROM mitarbeitende;",
      "rowHint": "12 Ergebniszeilen"
    },
    {
      "id": "s9",
      "chapter": "select",
      "title": "SELECT-Spalten präzise erkennen",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welcher SQL-Befehl gibt ausschließlich die Spalten <strong>OrtID</strong> und <strong>Bezeichnung</strong> aus der Tabelle <strong>orte</strong> aus?",
      "options": [
        [
          "A",
          "SELECT OrtID, Bezeichnung FROM orte;"
        ],
        [
          "B",
          "SELECT * FROM OrtID, Bezeichnung;"
        ],
        [
          "C",
          "FROM orte SELECT OrtID, Bezeichnung;"
        ],
        [
          "D",
          "SELECT orte FROM OrtID, Bezeichnung;"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "SELECT OrtID, Bezeichnung FROM orte;"
    },
    {
      "id": "s10",
      "chapter": "select",
      "title": "Ausgabetabelle der Veranstaltungsorte rekonstruieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "7 Ergebniszeilen",
      "prompt": "Schreiben Sie einen vollständigen SQL-Befehl, der exakt diese Ausgabetabelle erzeugt. Es sollen nur die drei sichtbaren Spalten ausgegeben werden.<div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>OrtID</th><th>Bezeichnung</th><th>Kapazitaet</th></tr></thead><tbody><tr><td>1</td><td>Werk 2</td><td>700</td></tr><tr><td>2</td><td>Westbad</td><td>450</td></tr><tr><td>3</td><td>Kongresshalle</td><td>1200</td></tr><tr><td>4</td><td>Täubchenthal</td><td>1000</td></tr><tr><td>5</td><td>Messehalle 5</td><td>5000</td></tr><tr><td>6</td><td>Kulturpalast</td><td>1800</td></tr><tr><td>7</td><td>Volkspark Halle</td><td>2500</td></tr></tbody></table></div></div>",
      "starter": "",
      "expectedSql": "SELECT OrtID, Bezeichnung, Kapazitaet FROM orte;",
      "solution": "SELECT OrtID, Bezeichnung, Kapazitaet FROM orte;"
    },
    {
      "id": "s11",
      "chapter": "select",
      "title": "Kommafehler im SELECT korrigieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "24 Ergebniszeilen",
      "prompt": "Der folgende Befehl soll <strong>Name</strong> und <strong>Stadt</strong> aller Kundendatensätze ausgeben. Korrigieren Sie den Fehler.",
      "starter": "SELECT Name Stadt\nFROM kunden;",
      "expectedSql": "SELECT Name, Stadt FROM kunden;",
      "solution": "SELECT Name, Stadt FROM kunden;"
    },
    {
      "id": "s12",
      "chapter": "select",
      "title": "Buchungsexport vollständig selbst formulieren",
      "afb": "III",
      "type": "sql",
      "rowHint": "32 Ergebniszeilen",
      "prompt": "Die Buchhaltung benötigt einen Export mit genau diesen Spalten in dieser Reihenfolge: <strong>BuchungID, KundenID, EventID, AnzahlTickets, Status</strong>. Schreiben Sie den vollständigen SQL-Befehl ohne Gerüst. Es dürfen keine zusätzlichen Spalten ausgegeben werden.",
      "starter": "",
      "expectedSql": "SELECT BuchungID, KundenID, EventID, AnzahlTickets, Status FROM buchungen;",
      "solution": "SELECT BuchungID, KundenID, EventID, AnzahlTickets, Status FROM buchungen;"
    },
    {
      "id": "w1",
      "chapter": "where",
      "title": "Aufgabe von WHERE",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Was bewirkt die WHERE-Klausel?",
      "options": [
        [
          "A",
          "Sie filtert Datensätze anhand einer Bedingung."
        ],
        [
          "B",
          "Sie wählt die Datenbankdatei aus."
        ],
        [
          "C",
          "Sie sortiert immer alphabetisch."
        ],
        [
          "D",
          "Sie benennt eine Tabelle um."
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "WHERE filtert Zeilen anhand einer Bedingung."
    },
    {
      "id": "w2",
      "chapter": "where",
      "title": "Textwerte korrekt notieren",
      "afb": "I",
      "type": "tf",
      "rowHint": "Theorieaufgabe",
      "prompt": "Die Bedingung <code>WHERE Kategorie = 'Tech'</code> verwendet für einen Textwert korrekt einfache Anführungszeichen.",
      "correct": [
        "true"
      ],
      "solution": "Richtig. Textwerte werden in den hier verwendeten SQL-Abfragen in einfachen Anführungszeichen notiert."
    },
    {
      "id": "w3",
      "chapter": "where",
      "title": "Tech-Veranstaltungen",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie alle Veranstaltungen aus, deren Kategorie <strong>Tech</strong> ist.",
      "starter": "SELECT *\nFROM veranstaltungen\nWHERE ;",
      "expectedSql": "SELECT * FROM veranstaltungen WHERE Kategorie='Tech';",
      "solution": "SELECT * FROM veranstaltungen WHERE Kategorie='Tech';",
      "rowHint": "3 Ergebniszeilen"
    },
    {
      "id": "w4",
      "chapter": "where",
      "title": "Preisgrenze anwenden",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie alle Veranstaltungen aus, deren Preis <strong>größer als 15</strong> ist.",
      "starter": "SELECT *\nFROM veranstaltungen\nWHERE ;",
      "expectedSql": "SELECT * FROM veranstaltungen WHERE Preis > 15;",
      "solution": "SELECT * FROM veranstaltungen WHERE Preis > 15;",
      "rowHint": "5 Ergebniszeilen"
    },
    {
      "id": "w5",
      "chapter": "where",
      "title": "Leipziger Kundschaft",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie alle Kundendatensätze aus <strong>Leipzig</strong> aus.",
      "starter": "SELECT *\nFROM kunden\nWHERE ;",
      "expectedSql": "SELECT * FROM kunden WHERE Stadt='Leipzig';",
      "solution": "SELECT * FROM kunden WHERE Stadt='Leipzig';",
      "rowHint": "10 Ergebniszeilen"
    },
    {
      "id": "w6",
      "chapter": "where",
      "title": "Fehler: Text ohne Anführungszeichen",
      "afb": "II",
      "type": "sql",
      "prompt": "Korrigieren Sie den fehlerhaften Befehl. Er soll alle Tech-Veranstaltungen ausgeben.",
      "starter": "SELECT *\nFROM veranstaltungen\nWHERE Kategorie = Tech;",
      "expectedSql": "SELECT * FROM veranstaltungen WHERE Kategorie='Tech';",
      "solution": "SELECT * FROM veranstaltungen WHERE Kategorie='Tech';",
      "rowHint": "3 Ergebniszeilen"
    },
    {
      "id": "w7",
      "chapter": "where",
      "title": "SQL zur vorgegebenen Ergebnistabelle",
      "afb": "II",
      "type": "sql",
      "prompt": "Schreiben Sie einen vollständigen SQL-Befehl, der diese Ergebnistabelle erzeugt. Es kann mehr als eine korrekte Formulierung geben.<div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>EventID</th><th>Titel</th><th>Preis</th></tr></thead><tbody><tr><td>1</td><td>Azubi Connect</td><td>0.0</td></tr><tr><td>13</td><td>Job Dating Wirtschaft</td><td>0.0</td></tr><tr><td>19</td><td>Climate Hackday</td><td>0.0</td></tr></tbody></table></div></div>",
      "starter": "",
      "expectedSql": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE Preis=0 ORDER BY EventID;",
      "solution": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE Preis=0 ORDER BY EventID;",
      "rowHint": "3 Ergebniszeilen",
      "orderSensitive": true
    },
    {
      "id": "w8",
      "chapter": "where",
      "title": "Firmenkunden selbstständig filtern",
      "afb": "III",
      "type": "sql",
      "prompt": "Geben Sie ohne SQL-Gerüst ausschließlich <strong>KundenID, Name und Stadt</strong> für alle Datensätze mit Kundentyp <strong>Firma</strong> aus.",
      "starter": "",
      "expectedSql": "SELECT KundenID, Name, Stadt FROM kunden WHERE Kundentyp='Firma';",
      "solution": "SELECT KundenID, Name, Stadt FROM kunden WHERE Kundentyp='Firma';",
      "rowHint": "5 Ergebniszeilen"
    },
    {
      "id": "w9",
      "chapter": "where",
      "title": "Fehlerhafte Preisbedingung korrigieren",
      "afb": "III",
      "type": "sql",
      "prompt": "Der folgende Befehl soll Veranstaltungen mit einem Preis über 15 € finden, behandelt den Vergleich aber als Text. Korrigieren Sie den vollständigen Befehl.",
      "starter": "SELECT EventID, Titel, Preis\nFROM veranstaltungen\nWHERE Preis = '>15';",
      "expectedSql": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE Preis > 15;",
      "solution": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE Preis > 15;",
      "rowHint": "5 Ergebniszeilen"
    },
    {
      "id": "w10",
      "chapter": "where",
      "title": "Datumsfilter ohne Gerüst",
      "afb": "III",
      "type": "sql",
      "prompt": "Geben Sie <strong>EventID, Titel und Datum</strong> aller Veranstaltungen aus, die <strong>ab dem 01.04.2027</strong> stattfinden.",
      "starter": "",
      "expectedSql": "SELECT EventID, Titel, Datum FROM veranstaltungen WHERE Datum >= '2027-04-01';",
      "solution": "SELECT EventID, Titel, Datum FROM veranstaltungen WHERE Datum >= '2027-04-01';",
      "rowHint": "5 Ergebniszeilen"
    },
    {
      "id": "w11",
      "chapter": "where",
      "title": "Vergleichsoperator sicher auswählen",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welche WHERE-Bedingung beschreibt fachlich eindeutig: <strong>„Der Preis beträgt höchstens 5 €“</strong>?",
      "options": [
        [
          "A",
          "WHERE Preis < 5"
        ],
        [
          "B",
          "WHERE Preis <= 5"
        ],
        [
          "C",
          "WHERE Preis > 5"
        ],
        [
          "D",
          "WHERE Preis = 5"
        ]
      ],
      "correct": [
        "B"
      ],
      "solution": "WHERE Preis <= 5"
    },
    {
      "id": "w12",
      "chapter": "where",
      "title": "Nur aktive Mitarbeitende auswählen",
      "afb": "II",
      "type": "sql",
      "rowHint": "11 Ergebniszeilen",
      "prompt": "Geben Sie <strong>MitarbeiterID, Vorname, Nachname und Bereich</strong> aller aktiven Mitarbeitenden aus. In der Tabelle kennzeichnet <strong>Aktiv = 1</strong> einen aktiven Datensatz. Schreiben Sie den vollständigen SQL-Befehl.",
      "starter": "",
      "expectedSql": "SELECT MitarbeiterID, Vorname, Nachname, Bereich FROM mitarbeitende WHERE Aktiv = 1;",
      "solution": "SELECT MitarbeiterID, Vorname, Nachname, Bereich FROM mitarbeitende WHERE Aktiv = 1;"
    },
    {
      "id": "w13",
      "chapter": "where",
      "title": "SQL zur Preis-Ausgabetabelle entwickeln",
      "afb": "II",
      "type": "sql",
      "rowHint": "6 Ergebniszeilen",
      "prompt": "Leiten Sie einen vollständigen SQL-Befehl aus der folgenden Ausgabetabelle ab. Unterschiedliche fachlich gleichwertige Befehle sind zulässig.<div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>EventID</th><th>Titel</th><th>Preis</th></tr></thead><tbody><tr><td>1</td><td>Azubi Connect</td><td>0.0</td></tr><tr><td>12</td><td>Tech Repair Café</td><td>4.0</td></tr><tr><td>13</td><td>Job Dating Wirtschaft</td><td>0.0</td></tr><tr><td>17</td><td>Skate &amp; Street Art</td><td>5.0</td></tr><tr><td>18</td><td>Local Brands Pop-up</td><td>3.5</td></tr><tr><td>19</td><td>Climate Hackday</td><td>0.0</td></tr></tbody></table></div></div>",
      "starter": "",
      "expectedSql": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE Preis <= 5;",
      "solution": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE Preis <= 5;"
    },
    {
      "id": "w14",
      "chapter": "where",
      "title": "Großbuchungen ohne Gerüst filtern",
      "afb": "III",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "prompt": "Die Buchhaltung möchte alle Buchungen mit <strong>mindestens 10 Tickets</strong> kontrollieren. Geben Sie ausschließlich <strong>BuchungID, KundenID, EventID und AnzahlTickets</strong> aus. Formulieren Sie den vollständigen SQL-Befehl selbstständig.",
      "starter": "",
      "expectedSql": "SELECT BuchungID, KundenID, EventID, AnzahlTickets FROM buchungen WHERE AnzahlTickets >= 10;",
      "solution": "SELECT BuchungID, KundenID, EventID, AnzahlTickets FROM buchungen WHERE AnzahlTickets >= 10;"
    },
    {
      "id": "o1",
      "chapter": "order",
      "title": "Standard-Sortierung",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Wie sortiert <code>ORDER BY Preis</code> ohne weiteren Zusatz?",
      "options": [
        [
          "A",
          "Aufsteigend"
        ],
        [
          "B",
          "Absteigend"
        ],
        [
          "C",
          "Zufällig"
        ],
        [
          "D",
          "Nach EventID"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "Ohne DESC wird aufsteigend sortiert; ASC kann ausdrücklich ergänzt werden."
    },
    {
      "id": "o2",
      "chapter": "order",
      "title": "Klauseln in richtige Reihenfolge bringen",
      "afb": "I",
      "type": "sequence",
      "rowHint": "Theorieaufgabe",
      "prompt": "Ordnen Sie die Klauseln korrekt.",
      "items": [
        "SELECT *",
        "FROM veranstaltungen",
        "WHERE Preis > 10",
        "ORDER BY Preis DESC",
        ";"
      ],
      "correctOrder": [
        "SELECT *",
        "FROM veranstaltungen",
        "WHERE Preis > 10",
        "ORDER BY Preis DESC",
        ";"
      ],
      "solution": "SELECT → FROM → WHERE → ORDER BY → ;"
    },
    {
      "id": "o3",
      "chapter": "order",
      "title": "Nach Preis sortieren",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie alle Veranstaltungen aus und sortieren Sie sie <strong>aufsteigend nach Preis</strong>.",
      "starter": "SELECT *\nFROM veranstaltungen\nORDER BY ;",
      "expectedSql": "SELECT * FROM veranstaltungen ORDER BY Preis ASC;",
      "solution": "SELECT * FROM veranstaltungen ORDER BY Preis ASC;",
      "rowHint": "20 Ergebniszeilen",
      "orderSensitive": true,
      "orderGroups": [
        3,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1
      ]
    },
    {
      "id": "o4",
      "chapter": "order",
      "title": "Kategorie ausschließen",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie alle Veranstaltungen aus, die <strong>nicht</strong> zur Kategorie Tech gehören.",
      "starter": "SELECT *\nFROM veranstaltungen\nWHERE NOT ;",
      "expectedSql": "SELECT * FROM veranstaltungen WHERE NOT Kategorie='Tech';",
      "solution": "SELECT * FROM veranstaltungen WHERE NOT Kategorie='Tech';",
      "rowHint": "17 Ergebniszeilen"
    },
    {
      "id": "o5",
      "chapter": "order",
      "title": "Fehler in ORDER BY beheben",
      "afb": "II",
      "type": "sql",
      "prompt": "Reparieren Sie den fehlerhaften Sortierbefehl so, dass alle Veranstaltungen absteigend nach Preis ausgegeben werden.",
      "starter": "SELECT *\nFROM veranstaltungen\nORDER Preis DESC BY;",
      "expectedSql": "SELECT * FROM veranstaltungen ORDER BY Preis DESC;",
      "solution": "SELECT * FROM veranstaltungen ORDER BY Preis DESC;",
      "rowHint": "20 Ergebniszeilen",
      "orderSensitive": true,
      "orderGroups": [
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        3
      ]
    },
    {
      "id": "o6",
      "chapter": "order",
      "title": "Mehrstufig sortieren",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie alle Kunden aus, deren Stadt <strong>nicht Leipzig</strong> ist. Sortieren Sie zuerst nach Stadt und danach nach Name.",
      "starter": "",
      "expectedSql": "SELECT * FROM kunden WHERE NOT Stadt='Leipzig' ORDER BY Stadt, Name;",
      "solution": "SELECT * FROM kunden WHERE NOT Stadt='Leipzig' ORDER BY Stadt, Name;",
      "rowHint": "14 Ergebniszeilen",
      "orderSensitive": true
    },
    {
      "id": "o7",
      "chapter": "order",
      "title": "Ausgabetabelle rekonstruieren",
      "afb": "III",
      "type": "sql",
      "prompt": "Rekonstruieren Sie einen vollständigen SQL-Befehl, der diese Tabelle erzeugt. Der Kurs prüft das Ergebnis, nicht den exakten Wortlaut.<div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>KundenID</th><th>Name</th><th>Kundentyp</th></tr></thead><tbody><tr><td>13</td><td>CampusFit e.V.</td><td>Verein</td></tr><tr><td>16</td><td>FutureLab GmbH</td><td>Firma</td></tr><tr><td>14</td><td>GreenStep UG</td><td>Firma</td></tr><tr><td>15</td><td>Kulturraum e.V.</td><td>Verein</td></tr><tr><td>11</td><td>Nova Media GmbH</td><td>Firma</td></tr><tr><td>12</td><td>Pixelwerk AG</td><td>Firma</td></tr><tr><td>24</td><td>UrbanSports GmbH</td><td>Firma</td></tr></tbody></table></div></div>",
      "starter": "",
      "expectedSql": "SELECT KundenID, Name, Kundentyp FROM kunden WHERE NOT Kundentyp='Privat' ORDER BY Name;",
      "solution": "SELECT KundenID, Name, Kundentyp FROM kunden WHERE NOT Kundentyp='Privat' ORDER BY Name;",
      "rowHint": "7 Ergebniszeilen",
      "orderSensitive": true
    },
    {
      "id": "o8",
      "chapter": "order",
      "title": "Zwei Fehler gleichzeitig finden",
      "afb": "III",
      "type": "sql",
      "prompt": "Korrigieren Sie den folgenden Befehl. Gesucht sind alle Nicht-Tech-Veranstaltungen, absteigend nach Preis sortiert.",
      "starter": "SELECT Titel, Kategorie, Preis\nFROM veranstaltungen\nORDER BY Preis DESC\nWHERE NOT Kategorie = 'Tech';",
      "expectedSql": "SELECT Titel, Kategorie, Preis FROM veranstaltungen WHERE NOT Kategorie='Tech' ORDER BY Preis DESC;",
      "solution": "SELECT Titel, Kategorie, Preis FROM veranstaltungen WHERE NOT Kategorie='Tech' ORDER BY Preis DESC;",
      "rowHint": "17 Ergebniszeilen",
      "orderSensitive": true,
      "orderGroups": [
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        3
      ]
    },
    {
      "id": "o9",
      "chapter": "order",
      "title": "DESC richtig deuten",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Was bewirkt <strong>DESC</strong> in einer ORDER-BY-Klausel?",
      "options": [
        [
          "A",
          "Die Ausgabe wird absteigend sortiert."
        ],
        [
          "B",
          "Die Ausgabe wird aufsteigend sortiert."
        ],
        [
          "C",
          "Datensätze werden gelöscht."
        ],
        [
          "D",
          "Doppelte Datensätze werden ausgeblendet."
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "DESC sortiert die angegebenen Werte absteigend."
    },
    {
      "id": "o10",
      "chapter": "order",
      "title": "Kundenliste zweistufig sortieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "24 Ergebniszeilen",
      "prompt": "Geben Sie <strong>KundenID, Name und Stadt</strong> aller Kunden aus. Sortieren Sie zuerst alphabetisch nach <strong>Stadt</strong> und innerhalb derselben Stadt zusätzlich nach <strong>Name</strong>. Schreiben Sie den vollständigen Befehl.",
      "starter": "",
      "expectedSql": "SELECT KundenID, Name, Stadt FROM kunden ORDER BY Stadt, Name;",
      "solution": "SELECT KundenID, Name, Stadt FROM kunden ORDER BY Stadt, Name;",
      "orderSensitive": true
    },
    {
      "id": "o11",
      "chapter": "order",
      "title": "Sortierte Ausgabetabelle rekonstruieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "7 Ergebniszeilen",
      "prompt": "Rekonstruieren Sie einen vollständigen SQL-Befehl, der exakt diese Reihenfolge erzeugt. Es sollen alle <strong>nicht privaten</strong> Kundendatensätze ausgegeben und nach Stadt sowie Name sortiert werden.<div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>KundenID</th><th>Name</th><th>Stadt</th><th>Kundentyp</th></tr></thead><tbody><tr><td>12</td><td>Pixelwerk AG</td><td>Berlin</td><td>Firma</td></tr><tr><td>14</td><td>GreenStep UG</td><td>Dresden</td><td>Firma</td></tr><tr><td>15</td><td>Kulturraum e.V.</td><td>Halle</td><td>Verein</td></tr><tr><td>13</td><td>CampusFit e.V.</td><td>Leipzig</td><td>Verein</td></tr><tr><td>16</td><td>FutureLab GmbH</td><td>Leipzig</td><td>Firma</td></tr><tr><td>11</td><td>Nova Media GmbH</td><td>Leipzig</td><td>Firma</td></tr><tr><td>24</td><td>UrbanSports GmbH</td><td>Leipzig</td><td>Firma</td></tr></tbody></table></div></div>",
      "starter": "",
      "expectedSql": "SELECT KundenID, Name, Stadt, Kundentyp FROM kunden WHERE NOT Kundentyp='Privat' ORDER BY Stadt, Name;",
      "solution": "SELECT KundenID, Name, Stadt, Kundentyp FROM kunden WHERE NOT Kundentyp='Privat' ORDER BY Stadt, Name;",
      "orderSensitive": true
    },
    {
      "id": "o12",
      "chapter": "order",
      "title": "NOT und mehrstufiges Sortieren selbstständig kombinieren",
      "afb": "III",
      "type": "sql",
      "rowHint": "17 Ergebniszeilen",
      "prompt": "Geben Sie <strong>EventID, Titel, Kategorie und Preis</strong> aller Veranstaltungen aus, die <strong>nicht</strong> zur Kategorie Gaming gehören. Sortieren Sie zuerst alphabetisch nach <strong>Kategorie</strong> und innerhalb derselben Kategorie <strong>absteigend nach Preis</strong>. Schreiben Sie den vollständigen SQL-Befehl ohne Gerüst.",
      "starter": "",
      "expectedSql": "SELECT EventID, Titel, Kategorie, Preis FROM veranstaltungen WHERE NOT Kategorie='Gaming' ORDER BY Kategorie, Preis DESC;",
      "solution": "SELECT EventID, Titel, Kategorie, Preis FROM veranstaltungen WHERE NOT Kategorie='Gaming' ORDER BY Kategorie, Preis DESC;",
      "orderSensitive": true,
      "orderGroups": [
        1,
        1,
        1,
        1,
        2,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1
      ]
    },
    {
      "id": "l1",
      "chapter": "logic",
      "title": "Wildcard verstehen",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Wofür steht <code>%</code> in einem LIKE-Muster?",
      "options": [
        [
          "A",
          "Für beliebig viele Zeichen"
        ],
        [
          "B",
          "Nur für genau eine Ziffer"
        ],
        [
          "C",
          "Für einen Primärschlüssel"
        ],
        [
          "D",
          "Für eine Sortierung"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "% steht in LIKE-Mustern für beliebig viele Zeichen."
    },
    {
      "id": "l2",
      "chapter": "logic",
      "title": "AND oder OR?",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welche Verknüpfung verwenden Sie, wenn <strong>beide</strong> Bedingungen erfüllt sein müssen?",
      "options": [
        [
          "A",
          "AND"
        ],
        [
          "B",
          "OR"
        ],
        [
          "C",
          "NOT"
        ],
        [
          "D",
          "ORDER BY"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "AND verlangt, dass beide Bedingungen wahr sind."
    },
    {
      "id": "l3",
      "chapter": "logic",
      "title": "Klammern bei gemischter Logik",
      "afb": "I",
      "type": "tf",
      "rowHint": "Theorieaufgabe",
      "prompt": "Bei gemischten AND-/OR-Bedingungen können Klammern nötig sein, um die gewünschte Logik eindeutig festzulegen.",
      "correct": [
        "true"
      ],
      "solution": "Richtig. Klammern steuern, welche Bedingungen gemeinsam ausgewertet werden."
    },
    {
      "id": "l4",
      "chapter": "logic",
      "title": "Titel beginnt mit C",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie alle Veranstaltungen aus, deren Titel mit dem Buchstaben <strong>C</strong> beginnt.",
      "starter": "SELECT *\nFROM veranstaltungen\nWHERE Titel LIKE ;",
      "expectedSql": "SELECT * FROM veranstaltungen WHERE Titel LIKE 'C%';",
      "solution": "SELECT * FROM veranstaltungen WHERE Titel LIKE 'C%';",
      "rowHint": "3 Ergebniszeilen"
    },
    {
      "id": "l5",
      "chapter": "logic",
      "title": "Leipziger Firmenkunden",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie alle Kunden aus, die in <strong>Leipzig</strong> wohnen <strong>UND</strong> Kundentyp <strong>Firma</strong> haben.",
      "starter": "SELECT *\nFROM kunden\nWHERE Stadt = 'Leipzig' AND ;",
      "expectedSql": "SELECT * FROM kunden WHERE Stadt='Leipzig' AND Kundentyp='Firma';",
      "solution": "SELECT * FROM kunden WHERE Stadt='Leipzig' AND Kundentyp='Firma';",
      "rowHint": "3 Ergebniszeilen"
    },
    {
      "id": "l6",
      "chapter": "logic",
      "title": "Gaming oder Sport",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie alle Veranstaltungen aus, deren Kategorie <strong>Gaming ODER Sport</strong> ist.",
      "starter": "SELECT *\nFROM veranstaltungen\nWHERE ;",
      "expectedSql": "SELECT * FROM veranstaltungen WHERE Kategorie='Gaming' OR Kategorie='Sport';",
      "solution": "SELECT * FROM veranstaltungen WHERE Kategorie='Gaming' OR Kategorie='Sport';",
      "rowHint": "5 Ergebniszeilen"
    },
    {
      "id": "l7",
      "chapter": "logic",
      "title": "Fehlerhafte Logik korrigieren",
      "afb": "II",
      "type": "sql",
      "prompt": "Der Befehl soll nur Gaming- oder Sportveranstaltungen unter 15 € liefern. Korrigieren Sie die Logik so, dass die Preisgrenze für <strong>beide</strong> Kategorien gilt.",
      "starter": "SELECT *\nFROM veranstaltungen\nWHERE Kategorie = 'Gaming' OR Kategorie = 'Sport' AND Preis < 15;",
      "expectedSql": "SELECT * FROM veranstaltungen WHERE (Kategorie='Gaming' OR Kategorie='Sport') AND Preis < 15;",
      "solution": "SELECT * FROM veranstaltungen WHERE (Kategorie='Gaming' OR Kategorie='Sport') AND Preis < 15;",
      "rowHint": "3 Ergebniszeilen"
    },
    {
      "id": "l8",
      "chapter": "logic",
      "title": "Ausgabetabelle mit AND/OR erzeugen",
      "afb": "II",
      "type": "sql",
      "prompt": "Schreiben Sie einen SQL-Befehl für die vorgegebene Ergebnistabelle. Verschiedene fachlich gleichwertige Befehle sind zulässig.<div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>KundenID</th><th>Name</th><th>Stadt</th><th>Kundentyp</th></tr></thead><tbody><tr><td>14</td><td>GreenStep UG</td><td>Dresden</td><td>Firma</td></tr><tr><td>16</td><td>FutureLab GmbH</td><td>Leipzig</td><td>Firma</td></tr><tr><td>11</td><td>Nova Media GmbH</td><td>Leipzig</td><td>Firma</td></tr><tr><td>24</td><td>UrbanSports GmbH</td><td>Leipzig</td><td>Firma</td></tr></tbody></table></div></div>",
      "starter": "",
      "expectedSql": "SELECT KundenID, Name, Stadt, Kundentyp FROM kunden WHERE (Stadt='Leipzig' OR Stadt='Dresden') AND Kundentyp='Firma' ORDER BY Stadt, Name;",
      "solution": "SELECT KundenID, Name, Stadt, Kundentyp FROM kunden WHERE (Stadt='Leipzig' OR Stadt='Dresden') AND Kundentyp='Firma' ORDER BY Stadt, Name;",
      "rowHint": "4 Ergebniszeilen",
      "orderSensitive": true
    },
    {
      "id": "l9",
      "chapter": "logic",
      "title": "Titel enthält a, aber nicht Gaming",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie alle Veranstaltungen aus, deren Titel den Buchstaben <strong>a</strong> enthält und deren Kategorie <strong>nicht Gaming</strong> ist.",
      "starter": "",
      "expectedSql": "SELECT * FROM veranstaltungen WHERE Titel LIKE '%a%' AND NOT Kategorie='Gaming';",
      "solution": "SELECT * FROM veranstaltungen WHERE Titel LIKE '%a%' AND NOT Kategorie='Gaming';",
      "rowHint": "15 Ergebniszeilen"
    },
    {
      "id": "l10",
      "chapter": "logic",
      "title": "Komplexe Kampagnenliste",
      "afb": "III",
      "type": "sql",
      "prompt": "Geben Sie <strong>Titel, Kategorie und Preis</strong> für Veranstaltungen aus, die zur Kategorie <strong>Gaming oder Sport</strong> gehören und <strong>unter 15 €</strong> kosten. Sortieren Sie aufsteigend nach Preis. Schreiben Sie den kompletten Befehl ohne Gerüst.",
      "starter": "",
      "expectedSql": "SELECT Titel, Kategorie, Preis FROM veranstaltungen WHERE (Kategorie='Gaming' OR Kategorie='Sport') AND Preis < 15 ORDER BY Preis;",
      "solution": "SELECT Titel, Kategorie, Preis FROM veranstaltungen WHERE (Kategorie='Gaming' OR Kategorie='Sport') AND Preis < 15 ORDER BY Preis;",
      "rowHint": "3 Ergebniszeilen",
      "orderSensitive": true
    },
    {
      "id": "l11",
      "chapter": "logic",
      "title": "SQL aus komplexer Ausgabetabelle",
      "afb": "III",
      "type": "sql",
      "prompt": "Leiten Sie aus dieser Ausgabetabelle einen vollständigen SQL-Befehl ab. Es sind mehrere unterschiedliche korrekte SQL-Befehle möglich; entscheidend ist die gleiche Ausgabetabelle.<div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>EventID</th><th>Titel</th><th>Kategorie</th><th>Preis</th></tr></thead><tbody><tr><td>17</td><td>Skate &amp; Street Art</td><td>Sport</td><td>5.0</td></tr><tr><td>20</td><td>Summer Gaming Open</td><td>Gaming</td><td>12.5</td></tr><tr><td>10</td><td>Urban Dance Session</td><td>Sport</td><td>14.0</td></tr></tbody></table></div></div>",
      "starter": "",
      "expectedSql": "SELECT EventID, Titel, Kategorie, Preis FROM veranstaltungen WHERE (Kategorie='Gaming' OR Kategorie='Sport') AND Preis < 15 ORDER BY Preis;",
      "solution": "SELECT EventID, Titel, Kategorie, Preis FROM veranstaltungen WHERE (Kategorie='Gaming' OR Kategorie='Sport') AND Preis < 15 ORDER BY Preis;",
      "rowHint": "3 Ergebniszeilen",
      "orderSensitive": true
    },
    {
      "id": "l12",
      "chapter": "logic",
      "title": "Prioritätsfehler analysieren und korrigieren",
      "afb": "III",
      "type": "sql",
      "prompt": "Korrigieren Sie den Befehl so, dass nur <strong>Leipziger oder Dresdner Firmenkunden</strong> ausgegeben werden. Die Bedingung „Firma“ muss für beide Städte gelten.",
      "starter": "SELECT *\nFROM kunden\nWHERE Stadt = 'Leipzig' OR Stadt = 'Dresden' AND Kundentyp = 'Firma';",
      "expectedSql": "SELECT * FROM kunden WHERE (Stadt='Leipzig' OR Stadt='Dresden') AND Kundentyp='Firma';",
      "solution": "SELECT * FROM kunden WHERE (Stadt='Leipzig' OR Stadt='Dresden') AND Kundentyp='Firma';",
      "rowHint": "4 Ergebniszeilen"
    },
    {
      "id": "l13",
      "chapter": "logic",
      "title": "LIKE-Muster für ein Namensende erkennen",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welches LIKE-Muster findet Textwerte, die auf <strong>GmbH</strong> enden?",
      "options": [
        [
          "A",
          "LIKE 'GmbH%'"
        ],
        [
          "B",
          "LIKE '%GmbH'"
        ],
        [
          "C",
          "LIKE '%GmbH%'"
        ],
        [
          "D",
          "LIKE 'GmbH'"
        ]
      ],
      "correct": [
        "B"
      ],
      "solution": "LIKE '%GmbH' – das Prozentzeichen erlaubt beliebige Zeichen vor dem festen Textende."
    },
    {
      "id": "l14",
      "chapter": "logic",
      "title": "Zwei Stadtmuster mit OR kombinieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "prompt": "Geben Sie <strong>KundenID, Name und Stadt</strong> aller Kunden aus, deren Stadt mit <strong>B</strong> oder mit <strong>D</strong> beginnt. Verwenden Sie LIKE und OR und schreiben Sie den vollständigen Befehl.",
      "starter": "",
      "expectedSql": "SELECT KundenID, Name, Stadt FROM kunden WHERE Stadt LIKE 'B%' OR Stadt LIKE 'D%';",
      "solution": "SELECT KundenID, Name, Stadt FROM kunden WHERE Stadt LIKE 'B%' OR Stadt LIKE 'D%';"
    },
    {
      "id": "l15",
      "chapter": "logic",
      "title": "Logikfehler bei OR und AND korrigieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "4 Ergebniszeilen",
      "prompt": "Der folgende Befehl soll nur <strong>Tech- oder Business-Veranstaltungen unter 10 €</strong> liefern. Korrigieren Sie die Bedingungslogik so, dass die Preisgrenze für beide Kategorien gilt.",
      "starter": "SELECT EventID, Titel, Kategorie, Preis\nFROM veranstaltungen\nWHERE Kategorie = 'Tech' OR Kategorie = 'Business' AND Preis < 10;",
      "expectedSql": "SELECT EventID, Titel, Kategorie, Preis FROM veranstaltungen WHERE (Kategorie='Tech' OR Kategorie='Business') AND Preis < 10;",
      "solution": "SELECT EventID, Titel, Kategorie, Preis FROM veranstaltungen WHERE (Kategorie='Tech' OR Kategorie='Business') AND Preis < 10;"
    },
    {
      "id": "l16",
      "chapter": "logic",
      "title": "Komplexe Ausgabetabelle vollständig rekonstruieren",
      "afb": "III",
      "type": "sql",
      "rowHint": "3 Ergebniszeilen",
      "prompt": "Leiten Sie aus der Ausgabetabelle einen vollständigen SQL-Befehl ab. Gesucht sind Leipziger Unternehmen, deren Name auf <strong>GmbH</strong> oder <strong>AG</strong> endet. Die Ausgabe ist nach Name sortiert. Mehrere fachlich gleichwertige SQL-Formulierungen sind möglich.<div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>KundenID</th><th>Name</th><th>Stadt</th></tr></thead><tbody><tr><td>16</td><td>FutureLab GmbH</td><td>Leipzig</td></tr><tr><td>11</td><td>Nova Media GmbH</td><td>Leipzig</td></tr><tr><td>24</td><td>UrbanSports GmbH</td><td>Leipzig</td></tr></tbody></table></div></div>",
      "starter": "",
      "expectedSql": "SELECT KundenID, Name, Stadt FROM kunden WHERE (Name LIKE '%GmbH' OR Name LIKE '%AG') AND Stadt='Leipzig' ORDER BY Name;",
      "solution": "SELECT KundenID, Name, Stadt FROM kunden WHERE (Name LIKE '%GmbH' OR Name LIKE '%AG') AND Stadt='Leipzig' ORDER BY Name;",
      "orderSensitive": true
    },
    {
      "id": "c1",
      "chapter": "change",
      "title": "UPDATE erkennen",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welcher Befehl verändert Werte bestehender Datensätze?",
      "options": [
        [
          "A",
          "UPDATE"
        ],
        [
          "B",
          "SELECT"
        ],
        [
          "C",
          "ORDER BY"
        ],
        [
          "D",
          "FROM"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "UPDATE verändert vorhandene Datensätze."
    },
    {
      "id": "c2",
      "chapter": "change",
      "title": "Sicherheitsregel",
      "afb": "I",
      "type": "tf",
      "rowHint": "Theorieaufgabe",
      "prompt": "Ohne WHERE kann ein UPDATE mehr Datensätze verändern als beabsichtigt.",
      "correct": [
        "true"
      ],
      "solution": "Richtig. Ohne WHERE wirkt UPDATE grundsätzlich auf alle Zeilen der Tabelle."
    },
    {
      "id": "c3",
      "chapter": "change",
      "title": "DELETE erkennen",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welcher Befehl entfernt vollständige Datensätze aus einer Tabelle?",
      "options": [
        [
          "A",
          "DELETE"
        ],
        [
          "B",
          "SET"
        ],
        [
          "C",
          "LIKE"
        ],
        [
          "D",
          "SELECT"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "DELETE entfernt Datensätze."
    },
    {
      "id": "c4",
      "chapter": "change",
      "title": "Preis eines Events erhöhen",
      "afb": "II",
      "type": "sql",
      "prompt": "Erhöhen Sie den Preis der Veranstaltung mit EventID 12 um <strong>2 €</strong>.",
      "starter": "UPDATE veranstaltungen\nSET Preis = Preis + 2\nWHERE ;",
      "expectedSql": "UPDATE veranstaltungen SET Preis = Preis + 2 WHERE EventID = 12;",
      "solution": "UPDATE veranstaltungen SET Preis = Preis + 2 WHERE EventID = 12;",
      "mode": "mutation",
      "verifySql": "SELECT EventID,Preis FROM veranstaltungen ORDER BY EventID;",
      "rowHint": "1 Datensatz/Datensätze werden geändert"
    },
    {
      "id": "c5",
      "chapter": "change",
      "title": "Kundenstadt aktualisieren",
      "afb": "II",
      "type": "sql",
      "prompt": "Ändern Sie die Stadt des Kunden mit KundenID 10 auf <strong>Berlin</strong>.",
      "starter": "UPDATE kunden\nSET Stadt = 'Berlin'\nWHERE ;",
      "expectedSql": "UPDATE kunden SET Stadt='Berlin' WHERE KundenID=10;",
      "solution": "UPDATE kunden SET Stadt='Berlin' WHERE KundenID=10;",
      "mode": "mutation",
      "verifySql": "SELECT KundenID,Stadt FROM kunden ORDER BY KundenID;",
      "rowHint": "1 Datensatz/Datensätze werden geändert"
    },
    {
      "id": "c6",
      "chapter": "change",
      "title": "Inaktiven Mitarbeiter löschen",
      "afb": "II",
      "type": "sql",
      "prompt": "Löschen Sie alle Datensätze aus <strong>mitarbeitende</strong>, bei denen <strong>Aktiv = 0</strong> gilt.",
      "starter": "DELETE FROM mitarbeitende\nWHERE ;",
      "expectedSql": "DELETE FROM mitarbeitende WHERE Aktiv = 0;",
      "solution": "DELETE FROM mitarbeitende WHERE Aktiv = 0;",
      "mode": "mutation",
      "verifySql": "SELECT MitarbeiterID,Vorname,Nachname,Aktiv FROM mitarbeitende ORDER BY MitarbeiterID;",
      "rowHint": "1 Datensatz/Datensätze werden gelöscht"
    },
    {
      "id": "c7",
      "chapter": "change",
      "title": "Gefährliches UPDATE reparieren",
      "afb": "II",
      "type": "sql",
      "prompt": "Der Befehl soll nur EventID 5 um 1 € verteuern. In der vorliegenden Form würde er alle Veranstaltungen verändern. Ergänzen Sie die notwendige Einschränkung.",
      "starter": "UPDATE veranstaltungen\nSET Preis = Preis + 1;",
      "expectedSql": "UPDATE veranstaltungen SET Preis = Preis + 1 WHERE EventID=5;",
      "solution": "UPDATE veranstaltungen SET Preis = Preis + 1 WHERE EventID=5;",
      "mode": "mutation",
      "verifySql": "SELECT EventID,Preis FROM veranstaltungen ORDER BY EventID;",
      "rowHint": "1 Datensatz/Datensätze werden geändert"
    },
    {
      "id": "c8",
      "chapter": "change",
      "title": "DELETE-Syntax korrigieren",
      "afb": "II",
      "type": "sql",
      "prompt": "Korrigieren Sie den Befehl so, dass nur die Veranstaltung mit EventID 20 gelöscht wird.",
      "starter": "DELETE * FROM veranstaltungen\nWHERE EventID = 20;",
      "expectedSql": "DELETE FROM veranstaltungen WHERE EventID=20;",
      "solution": "DELETE FROM veranstaltungen WHERE EventID=20;",
      "mode": "mutation",
      "verifySql": "SELECT EventID,Titel FROM veranstaltungen ORDER BY EventID;",
      "rowHint": "1 Datensatz/Datensätze werden gelöscht"
    },
    {
      "id": "c9",
      "chapter": "change",
      "title": "Preise einer Kategorie selbstständig ändern",
      "afb": "III",
      "type": "sql",
      "prompt": "Erhöhen Sie ohne SQL-Gerüst die Preise aller <strong>Tech-Veranstaltungen um 10 %</strong>.",
      "starter": "",
      "expectedSql": "UPDATE veranstaltungen SET Preis = Preis * 1.10 WHERE Kategorie='Tech';",
      "solution": "UPDATE veranstaltungen SET Preis = Preis * 1.10 WHERE Kategorie='Tech';",
      "mode": "mutation",
      "verifySql": "SELECT EventID,Kategorie,Preis FROM veranstaltungen ORDER BY EventID;",
      "rowHint": "3 Datensatz/Datensätze werden geändert"
    },
    {
      "id": "c10",
      "chapter": "change",
      "title": "Mehrere Kategorien gemeinsam ändern",
      "afb": "III",
      "type": "sql",
      "prompt": "Reduzieren Sie die Preise aller Veranstaltungen aus <strong>Gaming oder Sport</strong>, die mindestens <strong>10 €</strong> kosten, um <strong>10 %</strong>. Formulieren Sie den vollständigen Befehl selbstständig.",
      "starter": "",
      "expectedSql": "UPDATE veranstaltungen SET Preis = Preis * 0.90 WHERE (Kategorie='Gaming' OR Kategorie='Sport') AND Preis >= 10;",
      "solution": "UPDATE veranstaltungen SET Preis = Preis * 0.90 WHERE (Kategorie='Gaming' OR Kategorie='Sport') AND Preis >= 10;",
      "mode": "mutation",
      "verifySql": "SELECT EventID,Kategorie,Preis FROM veranstaltungen ORDER BY EventID;",
      "rowHint": "4 Datensätze werden geändert"
    },
    {
      "id": "w15",
      "chapter": "where",
      "title": "SELECT, FROM und WHERE zusammensetzen",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welche Abfrage enthält die bisher gelernten Klauseln in der fachlich richtigen Reihenfolge?",
      "options": [
        [
          "A",
          "SELECT Titel FROM veranstaltungen WHERE Preis < 10;"
        ],
        [
          "B",
          "WHERE Preis < 10 SELECT Titel FROM veranstaltungen;"
        ],
        [
          "C",
          "FROM veranstaltungen SELECT Titel WHERE Preis < 10;"
        ],
        [
          "D",
          "SELECT WHERE Titel FROM veranstaltungen Preis < 10;"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "Die Reihenfolge lautet <strong>SELECT … FROM … WHERE …</strong>."
    },
    {
      "id": "w16",
      "chapter": "where",
      "title": "Text und Zahl unterscheiden",
      "afb": "I",
      "type": "multi",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welche WHERE-Bedingungen sind syntaktisch passend notiert? Wählen Sie alle korrekten Varianten.",
      "options": [
        [
          "A",
          "WHERE Kategorie = 'Tech'"
        ],
        [
          "B",
          "WHERE Preis >= 15"
        ],
        [
          "C",
          "WHERE Kategorie = Tech"
        ],
        [
          "D",
          "WHERE Preis = 'unter 10'"
        ]
      ],
      "correct": [
        "A",
        "B"
      ],
      "solution": "Textwerte werden in einfachen Anführungszeichen notiert; Zahlenwerte können direkt mit Vergleichsoperatoren verglichen werden."
    },
    {
      "id": "w17",
      "chapter": "where",
      "title": "Nur Vereinskundschaft anzeigen",
      "afb": "II",
      "type": "sql",
      "rowHint": "2 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>KundenID, Name und Stadt</strong> aller Kunden aus, deren Kundentyp <strong>Verein</strong> ist. Schreiben Sie das vollständige Statement selbstständig.",
      "expectedSql": "SELECT KundenID, Name, Stadt FROM kunden WHERE Kundentyp='Verein';",
      "solution": "SELECT KundenID, Name, Stadt FROM kunden WHERE Kundentyp='Verein';"
    },
    {
      "id": "w18",
      "chapter": "where",
      "title": "Inaktiven Mitarbeitenden finden",
      "afb": "II",
      "type": "sql",
      "rowHint": "1 Ergebniszeile",
      "starter": "",
      "prompt": "Die Personalverwaltung sucht den inaktiven Datensatz. Geben Sie <strong>MitarbeiterID, Vorname und Nachname</strong> aus. Das Feld <code>Aktiv</code> verwendet 1 für aktiv und 0 für inaktiv.",
      "expectedSql": "SELECT MitarbeiterID, Vorname, Nachname FROM mitarbeitende WHERE Aktiv=0;",
      "solution": "SELECT MitarbeiterID, Vorname, Nachname FROM mitarbeitende WHERE Aktiv=0;"
    },
    {
      "id": "w19",
      "chapter": "where",
      "title": "Fehlerhafte Klauselreihenfolge reparieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "2 Ergebniszeilen",
      "starter": "SELECT EventID, Titel, Kategorie\nWHERE Kategorie = 'Nachhaltigkeit'\nFROM veranstaltungen;",
      "prompt": "Der SQL-Befehl enthält einen Strukturfehler. Korrigieren Sie ihn so, dass alle Nachhaltigkeitsveranstaltungen mit EventID, Titel und Kategorie ausgegeben werden.",
      "expectedSql": "SELECT EventID, Titel, Kategorie FROM veranstaltungen WHERE Kategorie='Nachhaltigkeit';",
      "solution": "SELECT EventID, Titel, Kategorie FROM veranstaltungen WHERE Kategorie='Nachhaltigkeit';"
    },
    {
      "id": "w20",
      "chapter": "where",
      "title": "Ausgabetabelle mit WHERE rekonstruieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "3 Ergebniszeilen",
      "starter": "",
      "prompt": "Schreiben Sie einen SQL-Befehl, der genau diese Ergebnistabelle erzeugt. Mehrere fachlich gleichwertige Formulierungen sind möglich.<div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>EventID</th><th>Titel</th><th>Preis</th></tr></thead><tbody><tr><td>1</td><td>Azubi Connect</td><td>0</td></tr><tr><td>13</td><td>Job Dating Wirtschaft</td><td>0</td></tr><tr><td>19</td><td>Climate Hackday</td><td>0</td></tr></tbody></table></div></div>",
      "expectedSql": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE Preis=0;",
      "solution": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE Preis=0;"
    },
    {
      "id": "w21",
      "chapter": "where",
      "title": "Buchhaltung · große Einzelbuchungen",
      "afb": "III",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "starter": "",
      "prompt": "Die Buchhaltung benötigt aus der Tabelle <code>buchungen</code> nur <strong>BuchungID, KundenID und AnzahlTickets</strong> für Buchungen mit <strong>mindestens 10 Tickets</strong>. Entwickeln Sie das vollständige Statement ohne Gerüst.",
      "expectedSql": "SELECT BuchungID, KundenID, AnzahlTickets FROM buchungen WHERE AnzahlTickets>=10;",
      "solution": "SELECT BuchungID, KundenID, AnzahlTickets FROM buchungen WHERE AnzahlTickets>=10;"
    },
    {
      "id": "w22",
      "chapter": "where",
      "title": "Geschäftsanfrage in SQL übersetzen",
      "afb": "III",
      "type": "sql",
      "rowHint": "6 Ergebniszeilen",
      "starter": "",
      "prompt": "Die Geschäftsleitung möchte für eine Preisprüfung nur <strong>EventID, Titel und Preis</strong> der Veranstaltungen sehen, deren Preis <strong>mindestens 15 €</strong> beträgt. Wählen Sie selbstständig die richtige Tabelle, die Ausgabespalten und die Filterbedingung.",
      "expectedSql": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE Preis>=15;",
      "solution": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE Preis>=15;"
    },
    {
      "id": "o13",
      "chapter": "order",
      "title": "WHERE und ORDER BY richtig anordnen",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welche Klauselreihenfolge ist bei einer gefilterten und anschließend sortierten Abfrage korrekt?",
      "options": [
        [
          "A",
          "SELECT → FROM → WHERE → ORDER BY"
        ],
        [
          "B",
          "SELECT → WHERE → FROM → ORDER BY"
        ],
        [
          "C",
          "ORDER BY → SELECT → FROM → WHERE"
        ],
        [
          "D",
          "SELECT → FROM → ORDER BY → WHERE"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "Die Reihenfolge lautet <strong>SELECT → FROM → WHERE → ORDER BY</strong>."
    },
    {
      "id": "o14",
      "chapter": "order",
      "title": "Mehrstufiges Sortieren verstehen",
      "afb": "I",
      "type": "tf",
      "rowHint": "Theorieaufgabe",
      "prompt": "Bei <code>ORDER BY Stadt, Name</code> wird zuerst nach Stadt sortiert und nur bei gleicher Stadt zusätzlich nach Name.",
      "correct": [
        "true"
      ],
      "solution": "Richtig. Die Sortierkriterien werden von links nach rechts angewendet."
    },
    {
      "id": "o15",
      "chapter": "order",
      "title": "Preisfilter und Sortierung kombinieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "14 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>EventID, Titel und Preis</strong> aller Veranstaltungen mit einem Preis unter 15 € aus. Sortieren Sie die Treffer <strong>absteigend nach Preis</strong>.",
      "expectedSql": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE Preis<15 ORDER BY Preis DESC;",
      "solution": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE Preis<15 ORDER BY Preis DESC;",
      "orderSensitive": true,
      "orderGroups": [
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        1,
        3
      ]
    },
    {
      "id": "o16",
      "chapter": "order",
      "title": "Nicht Leipzig · trotzdem geordnet",
      "afb": "II",
      "type": "sql",
      "rowHint": "14 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>KundenID, Name und Stadt</strong> aller Kunden aus, die <strong>nicht</strong> in Leipzig wohnen. Sortieren Sie zuerst nach Stadt und danach nach Name.",
      "expectedSql": "SELECT KundenID, Name, Stadt FROM kunden WHERE NOT Stadt='Leipzig' ORDER BY Stadt, Name;",
      "solution": "SELECT KundenID, Name, Stadt FROM kunden WHERE NOT Stadt='Leipzig' ORDER BY Stadt, Name;",
      "orderSensitive": true
    },
    {
      "id": "o17",
      "chapter": "order",
      "title": "Zukünftige Veranstaltungen chronologisch",
      "afb": "II",
      "type": "sql",
      "rowHint": "13 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>EventID, Titel und Datum</strong> aller Veranstaltungen ab dem 01.01.2027 aus und sortieren Sie chronologisch nach Datum.",
      "expectedSql": "SELECT EventID, Titel, Datum FROM veranstaltungen WHERE Datum>='2027-01-01' ORDER BY Datum;",
      "solution": "SELECT EventID, Titel, Datum FROM veranstaltungen WHERE Datum>='2027-01-01' ORDER BY Datum;",
      "orderSensitive": true
    },
    {
      "id": "o18",
      "chapter": "order",
      "title": "Bereiche ausschließen und zweistufig sortieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "9 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie MitarbeiterID, Nachname und Bereich aller Mitarbeitenden aus, deren Bereich <strong>nicht Service</strong> ist. Sortieren Sie nach Bereich und innerhalb des Bereichs nach Nachname.",
      "expectedSql": "SELECT MitarbeiterID, Nachname, Bereich FROM mitarbeitende WHERE NOT Bereich='Service' ORDER BY Bereich, Nachname;",
      "solution": "SELECT MitarbeiterID, Nachname, Bereich FROM mitarbeitende WHERE NOT Bereich='Service' ORDER BY Bereich, Nachname;",
      "orderSensitive": true
    },
    {
      "id": "o19",
      "chapter": "order",
      "title": "Kostenpflichtige Events systematisch ordnen",
      "afb": "III",
      "type": "sql",
      "rowHint": "17 Ergebniszeilen",
      "starter": "",
      "prompt": "Erstellen Sie ohne Gerüst eine Übersicht mit <strong>EventID, Titel, Kategorie und Preis</strong> für alle nicht kostenlosen Veranstaltungen. Sortieren Sie zuerst alphabetisch nach Kategorie und innerhalb derselben Kategorie <strong>absteigend nach Preis</strong>.",
      "expectedSql": "SELECT EventID, Titel, Kategorie, Preis FROM veranstaltungen WHERE NOT Preis=0 ORDER BY Kategorie, Preis DESC;",
      "solution": "SELECT EventID, Titel, Kategorie, Preis FROM veranstaltungen WHERE NOT Preis=0 ORDER BY Kategorie, Preis DESC;",
      "orderSensitive": true
    },
    {
      "id": "o20",
      "chapter": "order",
      "title": "Offene Buchungsfälle priorisieren",
      "afb": "III",
      "type": "sql",
      "rowHint": "7 Ergebniszeilen",
      "starter": "",
      "prompt": "Die Buchhaltung möchte alle Buchungen sehen, deren Status <strong>nicht bezahlt</strong> ist. Geben Sie BuchungID, AnzahlTickets und Status aus. Sortieren Sie zuerst nach Status und innerhalb desselben Status <strong>absteigend nach AnzahlTickets</strong>.",
      "expectedSql": "SELECT BuchungID, AnzahlTickets, Status FROM buchungen WHERE NOT Status='bezahlt' ORDER BY Status, AnzahlTickets DESC;",
      "solution": "SELECT BuchungID, AnzahlTickets, Status FROM buchungen WHERE NOT Status='bezahlt' ORDER BY Status, AnzahlTickets DESC;",
      "orderSensitive": true
    },
    {
      "id": "l17",
      "chapter": "logic",
      "title": "Klammern bei AND und OR",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Warum sind Klammern bei gemischten AND-/OR-Bedingungen häufig sinnvoll?",
      "options": [
        [
          "A",
          "Sie machen die gewünschte logische Verknüpfung eindeutig."
        ],
        [
          "B",
          "Sie ersetzen FROM."
        ],
        [
          "C",
          "Sie sortieren die Ergebnistabelle."
        ],
        [
          "D",
          "Sie machen aus SELECT automatisch UPDATE."
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "Klammern legen eindeutig fest, welche Bedingungen logisch zusammengehören."
    },
    {
      "id": "l18",
      "chapter": "logic",
      "title": "LIKE-Muster für Firmenendung",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welches LIKE-Muster findet Namen, die auf <strong>GmbH</strong> enden?",
      "options": [
        [
          "A",
          "'%GmbH'"
        ],
        [
          "B",
          "'GmbH%'"
        ],
        [
          "C",
          "'%GmbH%'"
        ],
        [
          "D",
          "'GmbH'"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "<code>'%GmbH'</code> erlaubt beliebige Zeichen vor der Endung GmbH."
    },
    {
      "id": "l19",
      "chapter": "logic",
      "title": "Kategorie, Preis und Sortierung kombinieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "4 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie EventID, Titel, Kategorie und Preis aller Veranstaltungen aus, die zur Kategorie <strong>Tech ODER Gaming</strong> gehören und <strong>unter 15 €</strong> kosten. Sortieren Sie aufsteigend nach Preis.",
      "expectedSql": "SELECT EventID, Titel, Kategorie, Preis FROM veranstaltungen WHERE (Kategorie='Tech' OR Kategorie='Gaming') AND Preis<15 ORDER BY Preis;",
      "solution": "SELECT EventID, Titel, Kategorie, Preis FROM veranstaltungen WHERE (Kategorie='Tech' OR Kategorie='Gaming') AND Preis<15 ORDER BY Preis;",
      "orderSensitive": true
    },
    {
      "id": "l20",
      "chapter": "logic",
      "title": "Leipziger Organisationen filtern",
      "afb": "II",
      "type": "sql",
      "rowHint": "4 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie KundenID, Name und Stadt aller Leipziger Kunden aus, deren Kundentyp <strong>Firma ODER Verein</strong> ist. Sortieren Sie alphabetisch nach Name.",
      "expectedSql": "SELECT KundenID, Name, Stadt FROM kunden WHERE Stadt='Leipzig' AND (Kundentyp='Firma' OR Kundentyp='Verein') ORDER BY Name;",
      "solution": "SELECT KundenID, Name, Stadt FROM kunden WHERE Stadt='Leipzig' AND (Kundentyp='Firma' OR Kundentyp='Verein') ORDER BY Name;",
      "orderSensitive": true
    },
    {
      "id": "l21",
      "chapter": "logic",
      "title": "Zwei Textmuster kombinieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "2 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie EventID und Titel aller Veranstaltungen aus, deren Titel <strong>Lab ODER Workshop</strong> enthält. Sortieren Sie alphabetisch nach Titel.",
      "expectedSql": "SELECT EventID, Titel FROM veranstaltungen WHERE Titel LIKE '%Lab%' OR Titel LIKE '%Workshop%' ORDER BY Titel;",
      "solution": "SELECT EventID, Titel FROM veranstaltungen WHERE Titel LIKE '%Lab%' OR Titel LIKE '%Workshop%' ORDER BY Titel;",
      "orderSensitive": true
    },
    {
      "id": "l22",
      "chapter": "logic",
      "title": "NOT, LIKE und Sortierung verbinden",
      "afb": "II",
      "type": "sql",
      "rowHint": "15 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie EventID, Titel und Kategorie aller Veranstaltungen aus, die <strong>nicht Gaming</strong> sind und deren Titel den Buchstaben <strong>a</strong> enthält. Sortieren Sie nach Kategorie und Titel.",
      "expectedSql": "SELECT EventID, Titel, Kategorie FROM veranstaltungen WHERE NOT Kategorie='Gaming' AND Titel LIKE '%a%' ORDER BY Kategorie, Titel;",
      "solution": "SELECT EventID, Titel, Kategorie FROM veranstaltungen WHERE NOT Kategorie='Gaming' AND Titel LIKE '%a%' ORDER BY Kategorie, Titel;",
      "orderSensitive": true
    },
    {
      "id": "l23",
      "chapter": "logic",
      "title": "Mehrere frühere Befehle in einer Abfrage",
      "afb": "III",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "starter": "",
      "prompt": "Erstellen Sie ohne Gerüst eine Liste mit KundenID, Name und Stadt für Kunden aus <strong>Leipzig ODER Dresden</strong>, die <strong>nicht privat</strong> sind. Sortieren Sie zuerst nach Stadt und danach nach Name.",
      "expectedSql": "SELECT KundenID, Name, Stadt FROM kunden WHERE (Stadt='Leipzig' OR Stadt='Dresden') AND NOT Kundentyp='Privat' ORDER BY Stadt, Name;",
      "solution": "SELECT KundenID, Name, Stadt FROM kunden WHERE (Stadt='Leipzig' OR Stadt='Dresden') AND NOT Kundentyp='Privat' ORDER BY Stadt, Name;",
      "orderSensitive": true
    },
    {
      "id": "l24",
      "chapter": "logic",
      "title": "Komplexe Geschäftsanfrage vollständig lösen",
      "afb": "III",
      "type": "sql",
      "rowHint": "4 Ergebniszeilen",
      "starter": "",
      "prompt": "Die Geschäftsleitung sucht <strong>Business- oder Karriereveranstaltungen</strong> mit einem Preis von höchstens 10 €. Geben Sie EventID, Titel und Preis aus und sortieren Sie nach Preis und anschließend nach Titel. Schreiben Sie das vollständige Statement selbstständig.",
      "expectedSql": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE (Kategorie='Business' OR Kategorie='Karriere') AND Preis<=10 ORDER BY Preis, Titel;",
      "solution": "SELECT EventID, Titel, Preis FROM veranstaltungen WHERE (Kategorie='Business' OR Kategorie='Karriere') AND Preis<=10 ORDER BY Preis, Titel;",
      "orderSensitive": true
    },
    {
      "id": "bj1",
      "chapter": "join",
      "bonus": true,
      "title": "Was macht INNER JOIN?",
      "afb": "II",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welche Aussage beschreibt <code>INNER JOIN</code> korrekt?",
      "options": [
        [
          "A",
          "Es verbindet passende Zeilen aus mehreren Tabellen über eine Join-Bedingung."
        ],
        [
          "B",
          "Es löscht automatisch alle Fremdschlüssel."
        ],
        [
          "C",
          "Es sortiert zwei Tabellen unabhängig voneinander."
        ],
        [
          "D",
          "Es funktioniert nur mit einer einzigen Tabelle."
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "INNER JOIN kombiniert Zeilen aus mehreren Tabellen, wenn die in der ON-Bedingung verglichenen Werte zueinander passen."
    },
    {
      "id": "bj2",
      "chapter": "join",
      "bonus": true,
      "title": "Schlüsselbeziehungen zuordnen",
      "afb": "II",
      "type": "drag",
      "rowHint": "Theorieaufgabe",
      "prompt": "Ordnen Sie jeder Tabellenverbindung die passende Schlüsselbedingung zu.",
      "pairs": [
        [
          "veranstaltungen ↔ orte",
          "veranstaltungen.OrtID = orte.OrtID"
        ],
        [
          "buchungen ↔ kunden",
          "buchungen.KundenID = kunden.KundenID"
        ],
        [
          "buchungen ↔ veranstaltungen",
          "buchungen.EventID = veranstaltungen.EventID"
        ]
      ],
      "solution": "veranstaltungen ↔ orte über OrtID; buchungen ↔ kunden über KundenID; buchungen ↔ veranstaltungen über EventID."
    },
    {
      "id": "bj2a",
      "chapter": "join",
      "bonus": true,
      "title": "Alias-Schreibweise entschlüsseln",
      "afb": "II",
      "type": "drag",
      "rowHint": "Theorieaufgabe",
      "prompt": "Ordnen Sie die Teile der Abfrage ihrer Bedeutung zu. In <code>FROM buchungen AS b</code> wird <code>b</code> als kurzer Ersatzname für die Tabelle <code>buchungen</code> festgelegt.",
      "pairs": [
        [
          "<code>b</code>",
          "Alias für die Tabelle buchungen"
        ],
        [
          "<code>k</code>",
          "Alias für die Tabelle kunden"
        ],
        [
          "<code>b.KundenID</code>",
          "Spalte KundenID aus der Tabelle buchungen"
        ],
        [
          "<code>k.KundenID</code>",
          "Spalte KundenID aus der Tabelle kunden"
        ]
      ],
      "solution": "<code>b</code> steht für <code>buchungen</code>, <code>k</code> für <code>kunden</code>. Der Punkt trennt Tabellenalias und Spaltenname."
    },
    {
      "id": "bj3",
      "chapter": "join",
      "bonus": true,
      "title": "Veranstaltungen mit Veranstaltungsort",
      "afb": "II",
      "type": "sql",
      "rowHint": "Bonus · 20 Ergebniszeilen",
      "starter": "SELECT v.EventID, v.Titel, o.Bezeichnung, o.Stadt\nFROM veranstaltungen AS v\nINNER JOIN orte AS o\n  ON ;",
      "prompt": "Vervollständigen Sie den INNER JOIN zwischen <code>veranstaltungen</code> und <code>orte</code>. Im Startcode wurde <code>veranstaltungen</code> mit <code>AS v</code> auf den Alias <code>v</code> und <code>orte</code> mit <code>AS o</code> auf den Alias <code>o</code> verkürzt. Formulieren Sie die passende <code>ON</code>-Bedingung.",
      "expectedSql": "SELECT v.EventID, v.Titel, o.Bezeichnung, o.Stadt FROM veranstaltungen AS v INNER JOIN orte AS o ON v.OrtID=o.OrtID;",
      "solution": "SELECT v.EventID, v.Titel, o.Bezeichnung, o.Stadt FROM veranstaltungen AS v INNER JOIN orte AS o ON v.OrtID=o.OrtID;"
    },
    {
      "id": "bj4",
      "chapter": "join",
      "bonus": true,
      "title": "Buchungen mit Kundennamen",
      "afb": "II",
      "type": "sql",
      "rowHint": "Bonus · 32 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie BuchungID, Kundenname und AnzahlTickets aus. Verbinden Sie dafür <code>buchungen</code> mit <code>kunden</code>. Sie dürfen die vollständigen Tabellennamen verwenden oder eigene Aliase vergeben, z. B. <code>buchungen AS b</code> und <code>kunden AS k</code>.",
      "expectedSql": "SELECT b.BuchungID, k.Name, b.AnzahlTickets FROM buchungen AS b INNER JOIN kunden AS k ON b.KundenID=k.KundenID;",
      "solution": "SELECT b.BuchungID, k.Name, b.AnzahlTickets FROM buchungen AS b INNER JOIN kunden AS k ON b.KundenID=k.KundenID;"
    },
    {
      "id": "bj5",
      "chapter": "join",
      "bonus": true,
      "title": "JOIN mit WHERE und ORDER BY",
      "afb": "II",
      "type": "sql",
      "rowHint": "Bonus · 3 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie Titel, Veranstaltungsort und Preis aller <strong>Tech-Veranstaltungen</strong> aus. Verbinden Sie Veranstaltungen und Orte und sortieren Sie nach Preis.",
      "expectedSql": "SELECT v.Titel, o.Bezeichnung, v.Preis FROM veranstaltungen AS v INNER JOIN orte AS o ON v.OrtID=o.OrtID WHERE v.Kategorie='Tech' ORDER BY v.Preis;",
      "solution": "SELECT v.Titel, o.Bezeichnung, v.Preis FROM veranstaltungen AS v INNER JOIN orte AS o ON v.OrtID=o.OrtID WHERE v.Kategorie='Tech' ORDER BY v.Preis;",
      "orderSensitive": true
    },
    {
      "id": "bj6",
      "chapter": "join",
      "bonus": true,
      "title": "Drei Tabellen verbinden",
      "afb": "II",
      "type": "sql",
      "rowHint": "Bonus · 32 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie BuchungID, Kundenname, Veranstaltungstitel und AnzahlTickets aus. Verbinden Sie dafür <code>buchungen</code>, <code>kunden</code> und <code>veranstaltungen</code>.",
      "expectedSql": "SELECT b.BuchungID, k.Name, v.Titel, b.AnzahlTickets FROM buchungen AS b INNER JOIN kunden AS k ON b.KundenID=k.KundenID INNER JOIN veranstaltungen AS v ON b.EventID=v.EventID;",
      "solution": "SELECT b.BuchungID, k.Name, v.Titel, b.AnzahlTickets FROM buchungen AS b INNER JOIN kunden AS k ON b.KundenID=k.KundenID INNER JOIN veranstaltungen AS v ON b.EventID=v.EventID;"
    },
    {
      "id": "bj7",
      "chapter": "join",
      "bonus": true,
      "title": "Fehlerhafte ON-Bedingung korrigieren",
      "afb": "III",
      "type": "sql",
      "rowHint": "Bonus · 24 Ergebniszeilen",
      "starter": "SELECT v.Titel, m.Vorname, m.Nachname, e.Rolle\nFROM einsaetze AS e\nINNER JOIN veranstaltungen AS v ON e.MitarbeiterID = v.EventID\nINNER JOIN mitarbeitende AS m ON e.EventID = m.MitarbeiterID;",
      "prompt": "Die Abfrage verbindet die richtigen Tabellen, aber die Schlüssel wurden in den ON-Bedingungen vertauscht. Korrigieren Sie den Befehl vollständig.",
      "expectedSql": "SELECT v.Titel, m.Vorname, m.Nachname, e.Rolle FROM einsaetze AS e INNER JOIN veranstaltungen AS v ON e.EventID=v.EventID INNER JOIN mitarbeitende AS m ON e.MitarbeiterID=m.MitarbeiterID;",
      "solution": "SELECT v.Titel, m.Vorname, m.Nachname, e.Rolle FROM einsaetze AS e INNER JOIN veranstaltungen AS v ON e.EventID=v.EventID INNER JOIN mitarbeitende AS m ON e.MitarbeiterID=m.MitarbeiterID;"
    },
    {
      "id": "bj8",
      "chapter": "join",
      "bonus": true,
      "title": "Großbuchungen mit Namen und Event",
      "afb": "III",
      "type": "sql",
      "rowHint": "Bonus · 5 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie Kundenname, Veranstaltungstitel und AnzahlTickets für <strong>bezahlte Buchungen mit mindestens 8 Tickets</strong> aus. Sortieren Sie absteigend nach AnzahlTickets.",
      "expectedSql": "SELECT k.Name, v.Titel, b.AnzahlTickets FROM buchungen AS b INNER JOIN kunden AS k ON b.KundenID=k.KundenID INNER JOIN veranstaltungen AS v ON b.EventID=v.EventID WHERE b.Status='bezahlt' AND b.AnzahlTickets>=8 ORDER BY b.AnzahlTickets DESC;",
      "solution": "SELECT k.Name, v.Titel, b.AnzahlTickets FROM buchungen AS b INNER JOIN kunden AS k ON b.KundenID=k.KundenID INNER JOIN veranstaltungen AS v ON b.EventID=v.EventID WHERE b.Status='bezahlt' AND b.AnzahlTickets>=8 ORDER BY b.AnzahlTickets DESC;",
      "orderSensitive": true
    },
    {
      "id": "bj9",
      "chapter": "join",
      "bonus": true,
      "title": "Ausgabetabelle mit INNER JOIN rekonstruieren",
      "afb": "III",
      "type": "sql",
      "rowHint": "Bonus · 3 Ergebniszeilen",
      "starter": "",
      "prompt": "Erzeugen Sie die folgende Tabelle durch einen INNER JOIN zwischen Veranstaltungen und Orten. Mehrere fachlich gleichwertige Lösungen sind möglich.<div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>Titel</th><th>Bezeichnung</th><th>Preis</th></tr></thead><tbody><tr><td>Tech Repair Café</td><td>Westbad</td><td>4</td></tr><tr><td>Code &amp; Coffee</td><td>Westbad</td><td>6.5</td></tr><tr><td>AI Basics Workshop</td><td>Kongresshalle</td><td>11</td></tr></tbody></table></div></div>",
      "expectedSql": "SELECT v.Titel, o.Bezeichnung, v.Preis FROM veranstaltungen AS v INNER JOIN orte AS o ON v.OrtID=o.OrtID WHERE v.Kategorie='Tech' ORDER BY v.Preis;",
      "solution": "SELECT v.Titel, o.Bezeichnung, v.Preis FROM veranstaltungen AS v INNER JOIN orte AS o ON v.OrtID=o.OrtID WHERE v.Kategorie='Tech' ORDER BY v.Preis;",
      "orderSensitive": true
    },
    {
      "id": "bj10",
      "chapter": "join",
      "bonus": true,
      "title": "Einsatzdaten aus drei Tabellen",
      "afb": "III",
      "type": "sql",
      "rowHint": "Bonus · 10 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie Veranstaltungstitel, Vorname, Nachname, Stunden und Rolle aller Einsätze mit <strong>mindestens 5 Stunden</strong> aus. Verbinden Sie <code>einsaetze</code>, <code>veranstaltungen</code> und <code>mitarbeitende</code>. Sortieren Sie absteigend nach Stunden und anschließend nach Titel.",
      "expectedSql": "SELECT v.Titel, m.Vorname, m.Nachname, e.Stunden, e.Rolle FROM einsaetze AS e INNER JOIN veranstaltungen AS v ON e.EventID=v.EventID INNER JOIN mitarbeitende AS m ON e.MitarbeiterID=m.MitarbeiterID WHERE e.Stunden>=5 ORDER BY e.Stunden DESC, v.Titel;",
      "solution": "SELECT v.Titel, m.Vorname, m.Nachname, e.Stunden, e.Rolle FROM einsaetze AS e INNER JOIN veranstaltungen AS v ON e.EventID=v.EventID INNER JOIN mitarbeitende AS m ON e.MitarbeiterID=m.MitarbeiterID WHERE e.Stunden>=5 ORDER BY e.Stunden DESC, v.Titel;",
      "orderSensitive": true
    },
    {
      "id": "bj11",
      "chapter": "join",
      "bonus": true,
      "title": "JOIN mit bisheriger Filterlogik kombinieren",
      "afb": "III",
      "type": "sql",
      "rowHint": "Bonus · 7 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie Kundenname, Veranstaltungstitel und Buchungsstatus für Buchungen aus, bei denen der Kunde in <strong>Leipzig</strong> wohnt und die Veranstaltung zur Kategorie <strong>Tech ODER Gaming</strong> gehört. Sortieren Sie nach Kundenname und Titel.",
      "expectedSql": "SELECT k.Name, v.Titel, b.Status FROM buchungen AS b INNER JOIN kunden AS k ON b.KundenID=k.KundenID INNER JOIN veranstaltungen AS v ON b.EventID=v.EventID WHERE k.Stadt='Leipzig' AND (v.Kategorie='Tech' OR v.Kategorie='Gaming') ORDER BY k.Name, v.Titel;",
      "solution": "SELECT k.Name, v.Titel, b.Status FROM buchungen AS b INNER JOIN kunden AS k ON b.KundenID=k.KundenID INNER JOIN veranstaltungen AS v ON b.EventID=v.EventID WHERE k.Stadt='Leipzig' AND (v.Kategorie='Tech' OR v.Kategorie='Gaming') ORDER BY k.Name, v.Titel;",
      "orderSensitive": true
    },
    {
      "id": "bj12",
      "chapter": "join",
      "bonus": true,
      "title": "Vier Tabellen · vollständige Transferabfrage",
      "afb": "III",
      "type": "sql",
      "rowHint": "Bonus · 5 Ergebniszeilen",
      "starter": "",
      "prompt": "Erstellen Sie eine vollständige Abfrage mit vier Tabellen. Gesucht sind <strong>bezahlte Buchungen mit mindestens 8 Tickets</strong>. Geben Sie Kundenname, Veranstaltungstitel, Veranstaltungsort und AnzahlTickets aus und sortieren Sie absteigend nach AnzahlTickets.",
      "expectedSql": "SELECT k.Name, v.Titel, o.Bezeichnung, b.AnzahlTickets FROM buchungen AS b INNER JOIN kunden AS k ON b.KundenID=k.KundenID INNER JOIN veranstaltungen AS v ON b.EventID=v.EventID INNER JOIN orte AS o ON v.OrtID=o.OrtID WHERE b.Status='bezahlt' AND b.AnzahlTickets>=8 ORDER BY b.AnzahlTickets DESC;",
      "solution": "SELECT k.Name, v.Titel, o.Bezeichnung, b.AnzahlTickets FROM buchungen AS b INNER JOIN kunden AS k ON b.KundenID=k.KundenID INNER JOIN veranstaltungen AS v ON b.EventID=v.EventID INNER JOIN orte AS o ON v.OrtID=o.OrtID WHERE b.Status='bezahlt' AND b.AnzahlTickets>=8 ORDER BY b.AnzahlTickets DESC;",
      "orderSensitive": true
    },
    {
      "id": "ft01",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "A",
      "title": "MoveNow · Primärschlüssel erkennen",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welches Attribut identifiziert einen Datensatz der Tabelle <code>fahrraeder</code> eindeutig?",
      "options": [
        [
          "A",
          "RadID"
        ],
        [
          "B",
          "Modell"
        ],
        [
          "C",
          "Typ"
        ],
        [
          "D",
          "StationsID"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "<code>RadID</code> ist der Primärschlüssel der Tabelle <code>fahrraeder</code>."
    },
    {
      "id": "ft02",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "A",
      "title": "MoveNow · Fremdschlüssel zuordnen",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Über welches Attribut wird ein Fahrrad im Relationenmodell seiner Station zugeordnet?",
      "options": [
        [
          "A",
          "StationsID"
        ],
        [
          "B",
          "RadID"
        ],
        [
          "C",
          "Kapazitaet"
        ],
        [
          "D",
          "KundenID"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "<code>StationsID</code> ist in <code>fahrraeder</code> der Fremdschlüssel zur Tabelle <code>stationen</code>."
    },
    {
      "id": "ft03",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "A",
      "title": "MoveNow · SELECT * verstehen",
      "afb": "I",
      "type": "tf",
      "rowHint": "Theorieaufgabe",
      "prompt": "Die Abfrage <code>SELECT * FROM stationen;</code> gibt alle Spalten und alle Datensätze der Tabelle <code>stationen</code> aus.",
      "correct": [
        "true"
      ],
      "solution": "Richtig. <code>*</code> steht hier für alle Spalten; ohne WHERE werden alle Datensätze ausgegeben."
    },
    {
      "id": "ft04",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "A",
      "title": "MoveNow · Alle Stationen",
      "afb": "I",
      "type": "sql",
      "rowHint": "6 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>alle Informationen</strong> zu allen Stationen aus.",
      "expectedSql": "SELECT * FROM stationen;",
      "solution": "SELECT * FROM stationen;"
    },
    {
      "id": "ft05",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "A",
      "title": "MoveNow · Spalten gezielt auswählen",
      "afb": "I",
      "type": "sql",
      "rowHint": "24 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie von allen Fahrrädern nur <strong>RadID, Modell und Typ</strong> aus.",
      "expectedSql": "SELECT RadID, Modell, Typ FROM fahrraeder;",
      "solution": "SELECT RadID, Modell, Typ FROM fahrraeder;"
    },
    {
      "id": "ft06",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "A",
      "title": "MoveNow · E-Bikes filtern",
      "afb": "I",
      "type": "sql",
      "rowHint": "7 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie alle Informationen zu Fahrrädern aus, deren Typ <strong>E-Bike</strong> ist.",
      "expectedSql": "SELECT * FROM fahrraeder WHERE Typ='E-Bike';",
      "solution": "SELECT * FROM fahrraeder WHERE Typ='E-Bike';"
    },
    {
      "id": "ft07",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "A",
      "title": "MoveNow · Nach Preis sortieren",
      "afb": "I",
      "type": "sql",
      "rowHint": "24 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>RadID, Modell und PreisProTag</strong> aller Fahrräder aus und sortieren Sie aufsteigend nach dem Tagespreis.",
      "expectedSql": "SELECT RadID, Modell, PreisProTag FROM fahrraeder ORDER BY PreisProTag;",
      "solution": "SELECT RadID, Modell, PreisProTag FROM fahrraeder ORDER BY PreisProTag;",
      "orderSensitive": true,
      "orderGroups": [
        4,
        4,
        2,
        3,
        3,
        2,
        2,
        2,
        2
      ]
    },
    {
      "id": "ft08",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "A",
      "title": "MoveNow · LIKE anwenden",
      "afb": "I",
      "type": "sql",
      "rowHint": "8 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>RadID und Modell</strong> aller Fahrräder aus, deren Modellname mit <strong>City</strong> beginnt.",
      "expectedSql": "SELECT RadID, Modell FROM fahrraeder WHERE Modell LIKE 'City%';",
      "solution": "SELECT RadID, Modell FROM fahrraeder WHERE Modell LIKE 'City%';"
    },
    {
      "id": "ft09",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "A",
      "title": "MoveNow · NOT anwenden",
      "afb": "I",
      "type": "sql",
      "rowHint": "8 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>RadID, Modell und Status</strong> aller Fahrräder aus, die <strong>nicht verfügbar</strong> sind.",
      "expectedSql": "SELECT RadID, Modell, Status FROM fahrraeder WHERE NOT Status='verfügbar';",
      "solution": "SELECT RadID, Modell, Status FROM fahrraeder WHERE NOT Status='verfügbar';"
    },
    {
      "id": "ft10",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Leipziger Kundschaft",
      "afb": "II",
      "type": "sql",
      "rowHint": "10 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>KundenID, Name und Kundentyp</strong> aller Kundinnen und Kunden aus Leipzig aus.",
      "expectedSql": "SELECT KundenID, Name, Kundentyp FROM kunden WHERE Stadt='Leipzig';",
      "solution": "SELECT KundenID, Name, Kundentyp FROM kunden WHERE Stadt='Leipzig';"
    },
    {
      "id": "ft11",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Preisgrenze und Sortierung",
      "afb": "II",
      "type": "sql",
      "rowHint": "10 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>RadID, Modell und PreisProTag</strong> aller Fahrräder aus, die höchstens 12 € pro Tag kosten. Sortieren Sie <strong>absteigend</strong> nach Preis.",
      "expectedSql": "SELECT RadID, Modell, PreisProTag FROM fahrraeder WHERE PreisProTag<=12 ORDER BY PreisProTag DESC;",
      "solution": "SELECT RadID, Modell, PreisProTag FROM fahrraeder WHERE PreisProTag<=12 ORDER BY PreisProTag DESC;",
      "orderSensitive": true,
      "orderGroups": [
        2,
        4,
        4
      ]
    },
    {
      "id": "ft12",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Zwei Bedingungen mit AND",
      "afb": "II",
      "type": "sql",
      "rowHint": "4 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>RadID, Modell, Typ und Status</strong> aller <strong>verfügbaren E-Bikes</strong> aus.",
      "expectedSql": "SELECT RadID, Modell, Typ, Status FROM fahrraeder WHERE Typ='E-Bike' AND Status='verfügbar';",
      "solution": "SELECT RadID, Modell, Typ, Status FROM fahrraeder WHERE Typ='E-Bike' AND Status='verfügbar';"
    },
    {
      "id": "ft13",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Alternativen mit OR",
      "afb": "II",
      "type": "sql",
      "rowHint": "13 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>RadID, Modell und Typ</strong> aller Citybikes oder Tourenräder aus. Sortieren Sie nach Typ und anschließend Modell.",
      "expectedSql": "SELECT RadID, Modell, Typ FROM fahrraeder WHERE Typ='Citybike' OR Typ='Tourenrad' ORDER BY Typ, Modell;",
      "solution": "SELECT RadID, Modell, Typ FROM fahrraeder WHERE Typ='Citybike' OR Typ='Tourenrad' ORDER BY Typ, Modell;",
      "orderSensitive": true,
      "orderGroups": [
        4,
        4,
        2,
        3
      ]
    },
    {
      "id": "ft14",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Textmuster im Modell",
      "afb": "II",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>RadID, Modell und Typ</strong> aller Fahrräder aus, deren Modellname <strong>Pro</strong> enthält. Sortieren Sie alphabetisch nach Modell.",
      "expectedSql": "SELECT RadID, Modell, Typ FROM fahrraeder WHERE Modell LIKE '%Pro%' ORDER BY Modell;",
      "solution": "SELECT RadID, Modell, Typ FROM fahrraeder WHERE Modell LIKE '%Pro%' ORDER BY Modell;",
      "orderSensitive": true,
      "orderGroups": [
        2,
        3
      ]
    },
    {
      "id": "ft15",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Ausschließen und zweistufig sortieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "10 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>KundenID, Name und Stadt</strong> aller Personen bzw. Organisationen aus, die <strong>nicht in Leipzig</strong> wohnen. Sortieren Sie zuerst nach Stadt und dann nach Name.",
      "expectedSql": "SELECT KundenID, Name, Stadt FROM kunden WHERE NOT Stadt='Leipzig' ORDER BY Stadt, Name;",
      "solution": "SELECT KundenID, Name, Stadt FROM kunden WHERE NOT Stadt='Leipzig' ORDER BY Stadt, Name;",
      "orderSensitive": true
    },
    {
      "id": "ft16",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Datumsfilter",
      "afb": "II",
      "type": "sql",
      "rowHint": "9 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>AusleihID, KundenID, RadID und Startdatum</strong> aller Ausleihen ab dem 15.11.2026 aus. Sortieren Sie nach Startdatum und danach AusleihID.",
      "expectedSql": "SELECT AusleihID, KundenID, RadID, Startdatum FROM ausleihen WHERE Startdatum>='2026-11-15' ORDER BY Startdatum, AusleihID;",
      "solution": "SELECT AusleihID, KundenID, RadID, Startdatum FROM ausleihen WHERE Startdatum>='2026-11-15' ORDER BY Startdatum, AusleihID;",
      "orderSensitive": true
    },
    {
      "id": "ft17",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Status und Datum kombinieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>AusleihID, RadID, Startdatum und Status</strong> aller aktiven Ausleihen ab dem 18.11.2026 aus. Sortieren Sie nach Startdatum.",
      "expectedSql": "SELECT AusleihID, RadID, Startdatum, Status FROM ausleihen WHERE Status='aktiv' AND Startdatum>='2026-11-18' ORDER BY Startdatum;",
      "solution": "SELECT AusleihID, RadID, Startdatum, Status FROM ausleihen WHERE Status='aktiv' AND Startdatum>='2026-11-18' ORDER BY Startdatum;",
      "orderSensitive": true,
      "orderGroups": [
        1,
        2,
        2
      ]
    },
    {
      "id": "ft18",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Ausgabetabelle rekonstruieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "4 Ergebniszeilen",
      "starter": "",
      "prompt": "Schreiben Sie einen SQL-Befehl, der genau die folgende Ausgabetabelle erzeugt. <strong>Mehrere fachlich gleichwertige SQL-Befehle können korrekt sein.</strong><div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>RadID</th><th>Modell</th><th>PreisProTag</th></tr></thead><tbody><tr><td>4</td><td>Cargo Mini</td><td>24</td></tr><tr><td>13</td><td>Cargo Mini</td><td>24</td></tr><tr><td>8</td><td>Cargo Pro</td><td>28</td></tr><tr><td>20</td><td>Cargo Pro</td><td>28</td></tr></tbody></table></div></div>",
      "expectedSql": "SELECT RadID, Modell, PreisProTag FROM fahrraeder WHERE Typ='Lastenrad' ORDER BY PreisProTag, RadID;",
      "solution": "SELECT RadID, Modell, PreisProTag FROM fahrraeder WHERE Typ='Lastenrad' ORDER BY PreisProTag, RadID;",
      "orderSensitive": true
    },
    {
      "id": "ft19",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Fehlerhafte Klauselreihenfolge",
      "afb": "II",
      "type": "sql",
      "rowHint": "3 Ergebniszeilen",
      "starter": "SELECT KundenID, Name\nWHERE Kundentyp='Verein'\nFROM kunden\nORDER BY Name;",
      "prompt": "Der vorgegebene SQL-Befehl ist syntaktisch falsch. Korrigieren Sie ihn so, dass <strong>KundenID und Name aller Vereine</strong> alphabetisch nach Name ausgegeben werden.",
      "expectedSql": "SELECT KundenID, Name FROM kunden WHERE Kundentyp='Verein' ORDER BY Name;",
      "solution": "SELECT KundenID, Name FROM kunden WHERE Kundentyp='Verein' ORDER BY Name;",
      "orderSensitive": true
    },
    {
      "id": "ft20",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Logikfehler durch fehlende Klammern",
      "afb": "II",
      "type": "sql",
      "rowHint": "7 Ergebniszeilen",
      "starter": "SELECT RadID, Modell, Typ, Status\nFROM fahrraeder\nWHERE Typ='Lastenrad' OR Typ='E-Bike' AND Status='verfügbar'\nORDER BY RadID;",
      "prompt": "Der Befehl läuft, liefert aber einen falschen Datensatz zu viel. Korrigieren Sie die logische Bedingung so, dass <strong>nur verfügbare E-Bikes oder Lastenräder</strong> ausgegeben werden.",
      "expectedSql": "SELECT RadID, Modell, Typ, Status FROM fahrraeder WHERE (Typ='Lastenrad' OR Typ='E-Bike') AND Status='verfügbar' ORDER BY RadID;",
      "solution": "SELECT RadID, Modell, Typ, Status FROM fahrraeder WHERE (Typ='Lastenrad' OR Typ='E-Bike') AND Status='verfügbar' ORDER BY RadID;",
      "orderSensitive": true
    },
    {
      "id": "ft21",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Verfügbare Räder strukturieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "16 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>RadID, Typ, Modell und PreisProTag</strong> aller verfügbaren Fahrräder aus. Sortieren Sie nach Typ und innerhalb eines Typs <strong>absteigend nach Preis</strong>.",
      "expectedSql": "SELECT RadID, Typ, Modell, PreisProTag FROM fahrraeder WHERE Status='verfügbar' ORDER BY Typ, PreisProTag DESC;",
      "solution": "SELECT RadID, Typ, Modell, PreisProTag FROM fahrraeder WHERE Status='verfügbar' ORDER BY Typ, PreisProTag DESC;",
      "orderSensitive": true,
      "orderGroups": [
        3,
        3,
        1,
        1,
        2,
        2,
        1,
        2,
        1
      ]
    },
    {
      "id": "ft22",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Nicht abgeschlossene Ausleihen",
      "afb": "II",
      "type": "sql",
      "rowHint": "12 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>AusleihID, KundenID, RadID und Status</strong> aller Ausleihen aus, die <strong>nicht abgeschlossen</strong> sind. Sortieren Sie nach Status und danach AusleihID.",
      "expectedSql": "SELECT AusleihID, KundenID, RadID, Status FROM ausleihen WHERE NOT Status='abgeschlossen' ORDER BY Status, AusleihID;",
      "solution": "SELECT AusleihID, KundenID, RadID, Status FROM ausleihen WHERE NOT Status='abgeschlossen' ORDER BY Status, AusleihID;",
      "orderSensitive": true
    },
    {
      "id": "ft23",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Teure Wartungen",
      "afb": "II",
      "type": "sql",
      "rowHint": "10 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>WartungID, RadID, Art und Kosten</strong> aller Wartungen über 50 € aus. Sortieren Sie absteigend nach Kosten.",
      "expectedSql": "SELECT WartungID, RadID, Art, Kosten FROM wartungen WHERE Kosten>50 ORDER BY Kosten DESC;",
      "solution": "SELECT WartungID, RadID, Art, Kosten FROM wartungen WHERE Kosten>50 ORDER BY Kosten DESC;",
      "orderSensitive": true
    },
    {
      "id": "ft24",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Wartungsart mit LIKE",
      "afb": "II",
      "type": "sql",
      "rowHint": "4 Ergebniszeilen",
      "starter": "",
      "prompt": "Geben Sie <strong>WartungID, RadID, Art und Kosten</strong> aller Wartungen aus, deren Art mit <strong>Brems</strong> beginnt. Sortieren Sie chronologisch nach Datum.",
      "expectedSql": "SELECT WartungID, RadID, Art, Kosten FROM wartungen WHERE Art LIKE 'Brems%' ORDER BY Datum;",
      "solution": "SELECT WartungID, RadID, Art, Kosten FROM wartungen WHERE Art LIKE 'Brems%' ORDER BY Datum;",
      "orderSensitive": true
    },
    {
      "id": "ft25",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Einzelnen Preis aktualisieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "1 Datensatz wird geändert",
      "starter": "",
      "prompt": "Setzen Sie den Tagespreis des Fahrrads mit <strong>RadID 3</strong> auf <strong>19 €</strong>.",
      "expectedSql": "UPDATE fahrraeder SET PreisProTag=19 WHERE RadID=3;",
      "solution": "UPDATE fahrraeder SET PreisProTag=19 WHERE RadID=3;",
      "mode": "mutation",
      "verifySql": "SELECT RadID,PreisProTag FROM fahrraeder ORDER BY RadID;"
    },
    {
      "id": "ft26",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Preise einer Gruppe ändern",
      "afb": "II",
      "type": "sql",
      "rowHint": "8 Datensätze werden geändert",
      "starter": "",
      "prompt": "Erhöhen Sie den Tagespreis <strong>aller Citybikes um 1 €</strong>.",
      "expectedSql": "UPDATE fahrraeder SET PreisProTag=PreisProTag+1 WHERE Typ='Citybike';",
      "solution": "UPDATE fahrraeder SET PreisProTag=PreisProTag+1 WHERE Typ='Citybike';",
      "mode": "mutation",
      "verifySql": "SELECT RadID,Typ,PreisProTag FROM fahrraeder ORDER BY RadID;"
    },
    {
      "id": "ft27",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "B",
      "title": "MoveNow · Stornierte Ausleihen löschen",
      "afb": "II",
      "type": "sql",
      "rowHint": "3 Datensätze werden gelöscht",
      "starter": "",
      "prompt": "Löschen Sie alle Ausleihen mit dem Status <strong>storniert</strong>.",
      "expectedSql": "DELETE FROM ausleihen WHERE Status='storniert';",
      "solution": "DELETE FROM ausleihen WHERE Status='storniert';",
      "mode": "mutation",
      "verifySql": "SELECT * FROM ausleihen ORDER BY AusleihID;"
    },
    {
      "id": "ft28",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "C",
      "title": "MoveNow · Organisationskunden in zwei Städten",
      "afb": "III",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "starter": "",
      "prompt": "Die Vertriebsabteilung sucht <strong>Firmen oder Vereine</strong> aus <strong>Leipzig oder Halle</strong>. Geben Sie KundenID, Name, Stadt und Kundentyp aus. Sortieren Sie nach Stadt und Name. Schreiben Sie den vollständigen Befehl selbstständig.",
      "expectedSql": "SELECT KundenID, Name, Stadt, Kundentyp FROM kunden WHERE (Kundentyp='Firma' OR Kundentyp='Verein') AND (Stadt='Leipzig' OR Stadt='Halle') ORDER BY Stadt, Name;",
      "solution": "SELECT KundenID, Name, Stadt, Kundentyp FROM kunden WHERE (Kundentyp='Firma' OR Kundentyp='Verein') AND (Stadt='Leipzig' OR Stadt='Halle') ORDER BY Stadt, Name;",
      "orderSensitive": true
    },
    {
      "id": "ft29",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "C",
      "title": "MoveNow · Verfügbare Spezialräder auswählen",
      "afb": "III",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "starter": "",
      "prompt": "Für eine Firmenaktion werden <strong>verfügbare E-Bikes oder Lastenräder</strong> benötigt, die höchstens 24 € pro Tag kosten. Geben Sie RadID, Modell, Typ und PreisProTag aus. Sortieren Sie nach Typ, dann absteigend nach Preis und anschließend RadID.",
      "expectedSql": "SELECT RadID, Modell, Typ, PreisProTag FROM fahrraeder WHERE Status='verfügbar' AND (Typ='E-Bike' OR Typ='Lastenrad') AND PreisProTag<=24 ORDER BY Typ, PreisProTag DESC, RadID;",
      "solution": "SELECT RadID, Modell, Typ, PreisProTag FROM fahrraeder WHERE Status='verfügbar' AND (Typ='E-Bike' OR Typ='Lastenrad') AND PreisProTag<=24 ORDER BY Typ, PreisProTag DESC, RadID;",
      "orderSensitive": true
    },
    {
      "id": "ft30",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "C",
      "title": "MoveNow · Offene Vorgänge priorisieren",
      "afb": "III",
      "type": "sql",
      "rowHint": "9 Ergebniszeilen",
      "starter": "",
      "prompt": "Erstellen Sie eine Arbeitsliste aller <strong>aktiven oder stornierten</strong> Ausleihen ab dem 01.11.2026. Geben Sie AusleihID, KundenID, RadID, Startdatum und Status aus. Sortieren Sie nach Status, dann <strong>absteigend nach Startdatum</strong> und anschließend AusleihID.",
      "expectedSql": "SELECT AusleihID, KundenID, RadID, Startdatum, Status FROM ausleihen WHERE (Status='aktiv' OR Status='storniert') AND Startdatum>='2026-11-01' ORDER BY Status, Startdatum DESC, AusleihID;",
      "solution": "SELECT AusleihID, KundenID, RadID, Startdatum, Status FROM ausleihen WHERE (Status='aktiv' OR Status='storniert') AND Startdatum>='2026-11-01' ORDER BY Status, Startdatum DESC, AusleihID;",
      "orderSensitive": true
    },
    {
      "id": "ft31",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "C",
      "title": "MoveNow · Komplexe Ausgabetabelle rekonstruieren",
      "afb": "III",
      "type": "sql",
      "rowHint": "4 Ergebniszeilen",
      "starter": "",
      "prompt": "Entwickeln Sie selbstständig einen SQL-Befehl, der genau diese Ausgabetabelle erzeugt. <strong>Entscheidend ist das Ergebnis; mehrere unterschiedliche SQL-Befehle können fachlich korrekt sein.</strong><div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>RadID</th><th>Modell</th><th>Typ</th><th>PreisProTag</th></tr></thead><tbody><tr><td>14</td><td>Urban E3</td><td>E-Bike</td><td>22</td></tr><tr><td>13</td><td>Cargo Mini</td><td>Lastenrad</td><td>24</td></tr><tr><td>8</td><td>Cargo Pro</td><td>Lastenrad</td><td>28</td></tr><tr><td>20</td><td>Cargo Pro</td><td>Lastenrad</td><td>28</td></tr></tbody></table></div></div>",
      "expectedSql": "SELECT RadID, Modell, Typ, PreisProTag FROM fahrraeder WHERE (Typ='E-Bike' OR Typ='Lastenrad') AND Status='verfügbar' AND PreisProTag>=22 ORDER BY PreisProTag, RadID;",
      "solution": "SELECT RadID, Modell, Typ, PreisProTag FROM fahrraeder WHERE (Typ='E-Bike' OR Typ='Lastenrad') AND Status='verfügbar' AND PreisProTag>=22 ORDER BY PreisProTag, RadID;",
      "orderSensitive": true
    },
    {
      "id": "ft32",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "C",
      "title": "MoveNow · Gefährliches UPDATE reparieren",
      "afb": "III",
      "type": "sql",
      "rowHint": "3 Datensätze werden geändert",
      "starter": "UPDATE fahrraeder\nSET PreisProTag = PreisProTag * 1.10;",
      "prompt": "Der vorgegebene Befehl würde <strong>alle</strong> Fahrradpreise erhöhen. Korrigieren Sie ihn so, dass nur <strong>verfügbare Lastenräder</strong> um 10 % teurer werden.",
      "expectedSql": "UPDATE fahrraeder SET PreisProTag=PreisProTag*1.10 WHERE Typ='Lastenrad' AND Status='verfügbar';",
      "solution": "UPDATE fahrraeder SET PreisProTag=PreisProTag*1.10 WHERE Typ='Lastenrad' AND Status='verfügbar';",
      "mode": "mutation",
      "verifySql": "SELECT RadID,Typ,Status,PreisProTag FROM fahrraeder ORDER BY RadID;"
    },
    {
      "id": "ft33",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "C",
      "title": "MoveNow · Stationsbestand gezielt sperren",
      "afb": "III",
      "type": "sql",
      "rowHint": "3 Datensätze werden geändert",
      "starter": "",
      "prompt": "An Station 6 findet eine technische Kontrolle statt. Setzen Sie den Status aller dort aktuell <strong>verfügbaren</strong> Fahrräder auf <strong>Wartung</strong>. Schreiben Sie den vollständigen UPDATE-Befehl.",
      "expectedSql": "UPDATE fahrraeder SET Status='Wartung' WHERE StationsID=6 AND Status='verfügbar';",
      "solution": "UPDATE fahrraeder SET Status='Wartung' WHERE StationsID=6 AND Status='verfügbar';",
      "mode": "mutation",
      "verifySql": "SELECT RadID,StationsID,Status FROM fahrraeder ORDER BY RadID;"
    },
    {
      "id": "ft34",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "C",
      "title": "MoveNow · Alte Kleinwartungen bereinigen",
      "afb": "III",
      "type": "sql",
      "rowHint": "4 Datensätze werden gelöscht",
      "starter": "",
      "prompt": "Löschen Sie Wartungsdatensätze, die <strong>vor dem 01.05.2026</strong> liegen und <strong>weniger als 50 €</strong> gekostet haben.",
      "expectedSql": "DELETE FROM wartungen WHERE Datum<'2026-05-01' AND Kosten<50;",
      "solution": "DELETE FROM wartungen WHERE Datum<'2026-05-01' AND Kosten<50;",
      "mode": "mutation",
      "verifySql": "SELECT * FROM wartungen ORDER BY WartungID;"
    },
    {
      "id": "ft35",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "C",
      "title": "MoveNow · Kostentreiber in der Werkstatt",
      "afb": "III",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "starter": "",
      "prompt": "Die Werkstatt analysiert teure Reparaturen. Geben Sie WartungID, RadID, Datum, Art und Kosten aller Wartungen aus, deren Art <strong>Bremsen oder Antrieb</strong> ist und die mindestens 70 € gekostet haben. Sortieren Sie absteigend nach Kosten.",
      "expectedSql": "SELECT WartungID, RadID, Datum, Art, Kosten FROM wartungen WHERE (Art='Bremsen' OR Art='Antrieb') AND Kosten>=70 ORDER BY Kosten DESC;",
      "solution": "SELECT WartungID, RadID, Datum, Art, Kosten FROM wartungen WHERE (Art='Bremsen' OR Art='Antrieb') AND Kosten>=70 ORDER BY Kosten DESC;",
      "orderSensitive": true
    },
    {
      "id": "ft36",
      "chapter": "test",
      "isTest": true,
      "database": "test",
      "testGroup": "C",
      "title": "MoveNow · Ergebnis aus Anforderungen ableiten",
      "afb": "III",
      "type": "sql",
      "rowHint": "6 Ergebniszeilen",
      "starter": "",
      "prompt": "Erzeugen Sie die folgende Ergebnistabelle. Es sind <strong>verschiedene fachlich gleichwertige SQL-Befehle möglich</strong>; geprüft wird die erzeugte Tabelle.<div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>KundenID</th><th>Name</th><th>Stadt</th><th>Kundentyp</th></tr></thead><tbody><tr><td>11</td><td>GreenCargo UG</td><td>Dresden</td><td>Firma</td></tr><tr><td>12</td><td>KulturRad e.V.</td><td>Halle</td><td>Verein</td></tr><tr><td>10</td><td>CampusWerk e.V.</td><td>Leipzig</td><td>Verein</td></tr><tr><td>9</td><td>Nova Office GmbH</td><td>Leipzig</td><td>Firma</td></tr><tr><td>19</td><td>SportCampus e.V.</td><td>Leipzig</td><td>Verein</td></tr><tr><td>16</td><td>UrbanDesk AG</td><td>Leipzig</td><td>Firma</td></tr></tbody></table></div></div>",
      "expectedSql": "SELECT KundenID, Name, Stadt, Kundentyp FROM kunden WHERE NOT Kundentyp='Privat' AND Name LIKE '%e%' ORDER BY Stadt, Name;",
      "solution": "SELECT KundenID, Name, Stadt, Kundentyp FROM kunden WHERE NOT Kundentyp='Privat' AND Name LIKE '%e%' ORDER BY Stadt, Name;",
      "orderSensitive": true
    },
    {
      "id": "ftb01",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "A",
      "title": "RepairPoint · Primärschlüssel",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welches Attribut identifiziert einen Reparaturauftrag eindeutig?",
      "options": [
        [
          "A",
          "ReparaturID"
        ],
        [
          "B",
          "GeraetID"
        ],
        [
          "C",
          "Eingang"
        ],
        [
          "D",
          "Status"
        ]
      ],
      "correct": [
        "A"
      ],
      "solution": "<code>ReparaturID</code> identifiziert jeden Reparaturauftrag eindeutig."
    },
    {
      "id": "ftb02",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "A",
      "title": "RepairPoint · Fremdschlüssel",
      "afb": "I",
      "type": "single",
      "rowHint": "Theorieaufgabe",
      "prompt": "Welches Attribut verbindet <code>techniker</code> mit <code>filialen</code>?",
      "options": [
        [
          "A",
          "TechnikerID"
        ],
        [
          "B",
          "FilialID"
        ],
        [
          "C",
          "Name"
        ],
        [
          "D",
          "Fachgebiet"
        ]
      ],
      "correct": [
        "B"
      ],
      "solution": "<code>FilialID</code> ist der Fremdschlüssel in <code>techniker</code>."
    },
    {
      "id": "ftb03",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "A",
      "title": "RepairPoint · Spaltenauswahl verstehen",
      "afb": "I",
      "type": "tf",
      "rowHint": "Theorieaufgabe",
      "prompt": "<code>SELECT Modell FROM geraete;</code> gibt nur die Spalte Modell für alle Geräte aus.",
      "options": [],
      "correct": [
        "true"
      ],
      "solution": "Richtig. SELECT bestimmt die Ausgabespalten, FROM die Tabelle."
    },
    {
      "id": "ftb04",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "A",
      "title": "RepairPoint · Filialen erkunden",
      "afb": "I",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "prompt": "Geben Sie alle Informationen zu den Filialen aus.",
      "starter": "",
      "expectedSql": "SELECT * FROM filialen;",
      "solution": "SELECT * FROM filialen;"
    },
    {
      "id": "ftb05",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "A",
      "title": "RepairPoint · Geräteliste",
      "afb": "I",
      "type": "sql",
      "rowHint": "22 Ergebniszeilen",
      "prompt": "Geben Sie nur GeraetID, Modell und Baujahr aller Geräte aus.",
      "starter": "",
      "expectedSql": "SELECT GeraetID, Modell, Baujahr FROM geraete;",
      "solution": "SELECT GeraetID, Modell, Baujahr FROM geraete;"
    },
    {
      "id": "ftb06",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "A",
      "title": "RepairPoint · Computer-Spezialisten",
      "afb": "I",
      "type": "sql",
      "rowHint": "3 Ergebniszeilen",
      "prompt": "Geben Sie alle Informationen über Techniker mit dem Fachgebiet Computer aus.",
      "starter": "",
      "expectedSql": "SELECT * FROM techniker WHERE Fachgebiet='Computer';",
      "solution": "SELECT * FROM techniker WHERE Fachgebiet='Computer';"
    },
    {
      "id": "ftb07",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "A",
      "title": "RepairPoint · Werkstattplätze sortieren",
      "afb": "I",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "prompt": "Geben Sie Bezeichnung und Arbeitsplaetze aller Filialen aus, absteigend nach Arbeitsplaetze.",
      "starter": "",
      "expectedSql": "SELECT Bezeichnung, Arbeitsplaetze FROM filialen ORDER BY Arbeitsplaetze DESC;",
      "solution": "SELECT Bezeichnung, Arbeitsplaetze FROM filialen ORDER BY Arbeitsplaetze DESC;",
      "orderSensitive": true
    },
    {
      "id": "ftb08",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "A",
      "title": "RepairPoint · Modelle einer Reihe",
      "afb": "I",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "prompt": "Geben Sie GeraetID und Modell aller Geräte aus, deren Modellname mit Book beginnt.",
      "starter": "",
      "expectedSql": "SELECT GeraetID, Modell FROM geraete WHERE Modell LIKE 'Book%';",
      "solution": "SELECT GeraetID, Modell FROM geraete WHERE Modell LIKE 'Book%';"
    },
    {
      "id": "ftb09",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "A",
      "title": "RepairPoint · Noch nicht fertig",
      "afb": "I",
      "type": "sql",
      "rowHint": "20 Ergebniszeilen",
      "prompt": "Geben Sie ReparaturID und Status aller Reparaturen aus, deren Status nicht fertig ist.",
      "starter": "",
      "expectedSql": "SELECT ReparaturID, Status FROM reparaturen WHERE NOT Status='fertig';",
      "solution": "SELECT ReparaturID, Status FROM reparaturen WHERE NOT Status='fertig';"
    },
    {
      "id": "ftb10",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Kundendienst Leipzig",
      "afb": "II",
      "type": "sql",
      "rowHint": "9 Ergebniszeilen",
      "prompt": "Geben Sie AuftraggeberID, Name und Kundengruppe der Leipziger Auftraggeber alphabetisch nach Name aus.",
      "starter": "",
      "expectedSql": "SELECT AuftraggeberID, Name, Kundengruppe FROM auftraggeber WHERE Stadt='Leipzig' ORDER BY Name;",
      "solution": "SELECT AuftraggeberID, Name, Kundengruppe FROM auftraggeber WHERE Stadt='Leipzig' ORDER BY Name;",
      "orderSensitive": true
    },
    {
      "id": "ftb11",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Kostenübersicht",
      "afb": "II",
      "type": "sql",
      "rowHint": "13 Ergebniszeilen",
      "prompt": "Geben Sie ReparaturID, Fehlerbild und Kosten bei Kosten von höchstens 50 Euro aus. Sortieren Sie absteigend nach Kosten.",
      "starter": "",
      "expectedSql": "SELECT ReparaturID, Fehlerbild, Kosten FROM reparaturen WHERE Kosten<=50 ORDER BY Kosten DESC;",
      "solution": "SELECT ReparaturID, Fehlerbild, Kosten FROM reparaturen WHERE Kosten<=50 ORDER BY Kosten DESC;",
      "orderSensitive": true,
      "orderGroups": [
        2,
        1,
        1,
        1,
        3,
        1,
        1,
        2,
        1
      ]
    },
    {
      "id": "ftb12",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Neuere Smartphones",
      "afb": "II",
      "type": "sql",
      "rowHint": "4 Ergebniszeilen",
      "prompt": "Geben Sie GeraetID, Modell und Baujahr der Smartphones ab Baujahr 2023 aus.",
      "starter": "",
      "expectedSql": "SELECT GeraetID, Modell, Baujahr FROM geraete WHERE Geraeteart='Smartphone' AND Baujahr>=2023;",
      "solution": "SELECT GeraetID, Modell, Baujahr FROM geraete WHERE Geraeteart='Smartphone' AND Baujahr>=2023;"
    },
    {
      "id": "ftb13",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Mobile Geräte",
      "afb": "II",
      "type": "sql",
      "rowHint": "10 Ergebniszeilen",
      "prompt": "Geben Sie GeraetID, Modell und Geraeteart für Tablets oder Smartphones aus. Sortieren Sie zuerst nach Geraeteart, dann nach Modell aufsteigend.",
      "starter": "",
      "expectedSql": "SELECT GeraetID, Modell, Geraeteart FROM geraete WHERE Geraeteart='Tablet' OR Geraeteart='Smartphone' ORDER BY Geraeteart, Modell;",
      "solution": "SELECT GeraetID, Modell, Geraeteart FROM geraete WHERE Geraeteart='Tablet' OR Geraeteart='Smartphone' ORDER BY Geraeteart, Modell;",
      "orderSensitive": true,
      "orderGroups": [
        1,
        1,
        2,
        2,
        2,
        2
      ]
    },
    {
      "id": "ftb14",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Pro-Modelle",
      "afb": "II",
      "type": "sql",
      "rowHint": "6 Ergebniszeilen",
      "prompt": "Geben Sie Modell und Baujahr aller Geräte mit Pro im Modellnamen aus, neuestes Baujahr zuerst.",
      "starter": "",
      "expectedSql": "SELECT Modell, Baujahr FROM geraete WHERE Modell LIKE '%Pro%' ORDER BY Baujahr DESC;",
      "solution": "SELECT Modell, Baujahr FROM geraete WHERE Modell LIKE '%Pro%' ORDER BY Baujahr DESC;",
      "orderSensitive": true,
      "orderGroups": [
        1,
        2,
        1,
        1,
        1
      ]
    },
    {
      "id": "ftb15",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Außerhalb von Leipzig",
      "afb": "II",
      "type": "sql",
      "rowHint": "9 Ergebniszeilen",
      "prompt": "Geben Sie Name, Stadt und Kundengruppe der Auftraggeber außerhalb Leipzigs aus, sortiert nach Stadt und Name.",
      "starter": "",
      "expectedSql": "SELECT Name, Stadt, Kundengruppe FROM auftraggeber WHERE NOT Stadt='Leipzig' ORDER BY Stadt, Name;",
      "solution": "SELECT Name, Stadt, Kundengruppe FROM auftraggeber WHERE NOT Stadt='Leipzig' ORDER BY Stadt, Name;",
      "orderSensitive": true
    },
    {
      "id": "ftb16",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Neue Aufträge",
      "afb": "II",
      "type": "sql",
      "rowHint": "7 Ergebniszeilen",
      "prompt": "Geben Sie ReparaturID, Eingang, Fehlerbild und Status aller Reparaturen ab dem 12.11.2026 aus, nach Eingang und ReparaturID aufsteigend.",
      "starter": "",
      "expectedSql": "SELECT ReparaturID, Eingang, Fehlerbild, Status FROM reparaturen WHERE Eingang>='2026-11-12' ORDER BY Eingang, ReparaturID;",
      "solution": "SELECT ReparaturID, Eingang, Fehlerbild, Status FROM reparaturen WHERE Eingang>='2026-11-12' ORDER BY Eingang, ReparaturID;",
      "orderSensitive": true
    },
    {
      "id": "ftb17",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Offene Display-Fälle",
      "afb": "II",
      "type": "sql",
      "rowHint": "2 Ergebniszeilen",
      "prompt": "Geben Sie ReparaturID, Fehlerbild und Kosten der offenen Display-Reparaturen nach Kosten absteigend aus.",
      "starter": "",
      "expectedSql": "SELECT ReparaturID, Fehlerbild, Kosten FROM reparaturen WHERE Fehlerbild='Display' AND Status='offen' ORDER BY Kosten DESC;",
      "solution": "SELECT ReparaturID, Fehlerbild, Kosten FROM reparaturen WHERE Fehlerbild='Display' AND Status='offen' ORDER BY Kosten DESC;",
      "orderSensitive": true
    },
    {
      "id": "ftb18",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Ausgabetabelle rekonstruieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "prompt": "Schreiben Sie eine Abfrage, die genau diese Ausgabetabelle erzeugt. <strong>Mehrere SQL-Befehle können dieselbe Ausgabe erzeugen.</strong><div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>GeraetID</th><th>Modell</th><th>Baujahr</th></tr></thead><tbody><tr><td>20</td><td>Sound Pro</td><td>2020</td></tr><tr><td>7</td><td>Sound Pro</td><td>2022</td></tr><tr><td>13</td><td>Sound Max</td><td>2023</td></tr><tr><td>3</td><td>Sound Mini</td><td>2024</td></tr><tr><td>17</td><td>Sound Mini</td><td>2024</td></tr></tbody></table></div></div>",
      "starter": "",
      "expectedSql": "SELECT GeraetID, Modell, Baujahr FROM geraete WHERE Geraeteart='Kopfhörer' ORDER BY Baujahr, GeraetID;",
      "solution": "SELECT GeraetID, Modell, Baujahr FROM geraete WHERE Geraeteart='Kopfhörer' ORDER BY Baujahr, GeraetID;",
      "orderSensitive": true
    },
    {
      "id": "ftb19",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Falsche Klauselreihenfolge",
      "afb": "II",
      "type": "sql",
      "rowHint": "10 Ergebniszeilen",
      "prompt": "Korrigieren Sie <code>SELECT ReparaturID, Kosten ORDER BY Kosten DESC FROM reparaturen WHERE Kosten&gt;80;</code> so, dass die Abfrage funktioniert.",
      "starter": "",
      "expectedSql": "SELECT ReparaturID, Kosten FROM reparaturen WHERE Kosten>80 ORDER BY Kosten DESC;",
      "solution": "SELECT ReparaturID, Kosten FROM reparaturen WHERE Kosten>80 ORDER BY Kosten DESC;",
      "orderSensitive": true
    },
    {
      "id": "ftb20",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Logikfehler korrigieren",
      "afb": "II",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "prompt": "Gesucht sind nur offene Reparaturen an Akku oder Display. Korrigieren Sie <code>SELECT * FROM reparaturen WHERE Fehlerbild='Akku' OR Fehlerbild='Display' AND Status='offen';</code>.",
      "starter": "",
      "expectedSql": "SELECT * FROM reparaturen WHERE (Fehlerbild='Akku' OR Fehlerbild='Display') AND Status='offen';",
      "solution": "SELECT * FROM reparaturen WHERE (Fehlerbild='Akku' OR Fehlerbild='Display') AND Status='offen';"
    },
    {
      "id": "ftb21",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Werkstattplanung",
      "afb": "II",
      "type": "sql",
      "rowHint": "7 Ergebniszeilen",
      "prompt": "Geben Sie ReparaturID, TechnikerID, Eingang und Kosten der Reparaturen in Arbeit aus. Sortieren Sie nach TechnikerID, dann nach Eingang absteigend.",
      "starter": "",
      "expectedSql": "SELECT ReparaturID, TechnikerID, Eingang, Kosten FROM reparaturen WHERE Status='in Arbeit' ORDER BY TechnikerID, Eingang DESC;",
      "solution": "SELECT ReparaturID, TechnikerID, Eingang, Kosten FROM reparaturen WHERE Status='in Arbeit' ORDER BY TechnikerID, Eingang DESC;",
      "orderSensitive": true
    },
    {
      "id": "ftb22",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Kundenorganisationen",
      "afb": "II",
      "type": "sql",
      "rowHint": "6 Ergebniszeilen",
      "prompt": "Geben Sie Name, Stadt und Kundengruppe aller nicht privaten Auftraggeber aus, deren Name ein e enthält. Sortieren Sie nach Name.",
      "starter": "",
      "expectedSql": "SELECT Name, Stadt, Kundengruppe FROM auftraggeber WHERE NOT Kundengruppe='Privat' AND Name LIKE '%e%' ORDER BY Name;",
      "solution": "SELECT Name, Stadt, Kundengruppe FROM auftraggeber WHERE NOT Kundengruppe='Privat' AND Name LIKE '%e%' ORDER BY Name;",
      "orderSensitive": true
    },
    {
      "id": "ftb23",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Ältere Modelle",
      "afb": "II",
      "type": "sql",
      "rowHint": "7 Ergebniszeilen",
      "prompt": "Geben Sie Modell, Geraeteart und Baujahr aller Geräte vor 2023 aus, deren Modellname nicht mit Nova beginnt. Sortieren Sie nach Baujahr und Modell.",
      "starter": "",
      "expectedSql": "SELECT Modell, Geraeteart, Baujahr FROM geraete WHERE Baujahr<2023 AND Modell NOT LIKE 'Nova%' ORDER BY Baujahr, Modell;",
      "solution": "SELECT Modell, Geraeteart, Baujahr FROM geraete WHERE Baujahr<2023 AND Modell NOT LIKE 'Nova%' ORDER BY Baujahr, Modell;",
      "orderSensitive": true
    },
    {
      "id": "ftb24",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Fehlerbild suchen",
      "afb": "II",
      "type": "sql",
      "rowHint": "2 Ergebniszeilen",
      "prompt": "Geben Sie ReparaturID, Fehlerbild, Kosten und Status aller Fälle aus, deren Fehlerbild mit Lade beginnt und die nicht storniert sind.",
      "starter": "",
      "expectedSql": "SELECT ReparaturID, Fehlerbild, Kosten, Status FROM reparaturen WHERE Fehlerbild LIKE 'Lade%' AND NOT Status='storniert';",
      "solution": "SELECT ReparaturID, Fehlerbild, Kosten, Status FROM reparaturen WHERE Fehlerbild LIKE 'Lade%' AND NOT Status='storniert';"
    },
    {
      "id": "ftb25",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Kostenvoranschlag anpassen",
      "afb": "II",
      "type": "sql",
      "rowHint": "1 Datensatz/Datensätze werden geändert",
      "prompt": "Setzen Sie die Kosten für ReparaturID 5 auf 110 Euro.",
      "starter": "",
      "expectedSql": "UPDATE reparaturen SET Kosten=110 WHERE ReparaturID=5;",
      "solution": "UPDATE reparaturen SET Kosten=110 WHERE ReparaturID=5;",
      "mode": "mutation",
      "verifySql": "SELECT * FROM reparaturen ORDER BY ReparaturID;"
    },
    {
      "id": "ftb26",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Servicepauschale",
      "afb": "II",
      "type": "sql",
      "rowHint": "4 Datensatz/Datensätze werden geändert",
      "prompt": "Erhöhen Sie die Kosten aller Software-Reparaturen um 5 Euro.",
      "starter": "",
      "expectedSql": "UPDATE reparaturen SET Kosten=Kosten+5 WHERE Fehlerbild='Software';",
      "solution": "UPDATE reparaturen SET Kosten=Kosten+5 WHERE Fehlerbild='Software';",
      "mode": "mutation",
      "verifySql": "SELECT * FROM reparaturen ORDER BY ReparaturID;"
    },
    {
      "id": "ftb27",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "B",
      "title": "RepairPoint · Stornierungen bereinigen",
      "afb": "II",
      "type": "sql",
      "rowHint": "4 Datensatz/Datensätze werden gelöscht",
      "prompt": "Löschen Sie alle stornierten Reparaturen.",
      "starter": "",
      "expectedSql": "DELETE FROM reparaturen WHERE Status='storniert';",
      "solution": "DELETE FROM reparaturen WHERE Status='storniert';",
      "mode": "mutation",
      "verifySql": "SELECT * FROM reparaturen ORDER BY ReparaturID;"
    },
    {
      "id": "ftb28",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "C",
      "title": "RepairPoint · Betriebskunden in zwei Städten",
      "afb": "III",
      "type": "sql",
      "rowHint": "6 Ergebniszeilen",
      "prompt": "Geben Sie AuftraggeberID, Name, Stadt und Kundengruppe für Firmen oder Vereine aus Leipzig oder Dresden aus. Sortieren Sie nach Stadt und Name.",
      "starter": "",
      "expectedSql": "SELECT AuftraggeberID, Name, Stadt, Kundengruppe FROM auftraggeber WHERE (Kundengruppe='Firma' OR Kundengruppe='Verein') AND (Stadt='Leipzig' OR Stadt='Dresden') ORDER BY Stadt, Name;",
      "solution": "SELECT AuftraggeberID, Name, Stadt, Kundengruppe FROM auftraggeber WHERE (Kundengruppe='Firma' OR Kundengruppe='Verein') AND (Stadt='Leipzig' OR Stadt='Dresden') ORDER BY Stadt, Name;",
      "orderSensitive": true
    },
    {
      "id": "ftb29",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "C",
      "title": "RepairPoint · Prioritätenliste für die Werkstatt",
      "afb": "III",
      "type": "sql",
      "rowHint": "8 Ergebniszeilen",
      "prompt": "Geben Sie ReparaturID, Fehlerbild, Kosten und Status aus: offene oder in Arbeit befindliche Reparaturen mit Kosten ab 70 Euro, aber ohne Mainboard-Fälle. Sortieren Sie absteigend nach Kosten, bei Gleichstand nach ReparaturID.",
      "starter": "",
      "expectedSql": "SELECT ReparaturID, Fehlerbild, Kosten, Status FROM reparaturen WHERE (Status='offen' OR Status='in Arbeit') AND Kosten>=70 AND NOT Fehlerbild='Mainboard' ORDER BY Kosten DESC, ReparaturID;",
      "solution": "SELECT ReparaturID, Fehlerbild, Kosten, Status FROM reparaturen WHERE (Status='offen' OR Status='in Arbeit') AND Kosten>=70 AND NOT Fehlerbild='Mainboard' ORDER BY Kosten DESC, ReparaturID;",
      "orderSensitive": true
    },
    {
      "id": "ftb30",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "C",
      "title": "RepairPoint · Geräte für eine Rückrufaktion",
      "afb": "III",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "prompt": "Geben Sie GeraetID, Modell, Geraeteart und Baujahr der Geräte aus, deren Modellname Book oder Nova enthält, die vor 2024 gebaut wurden und deren Modellname nicht Mini enthält. Sortieren Sie nach Baujahr, Modell, GeraetID.",
      "starter": "",
      "expectedSql": "SELECT GeraetID, Modell, Geraeteart, Baujahr FROM geraete WHERE (Modell LIKE '%Book%' OR Modell LIKE '%Nova%') AND Baujahr<2024 AND NOT Modell LIKE '%Mini%' ORDER BY Baujahr, Modell, GeraetID;",
      "solution": "SELECT GeraetID, Modell, Geraeteart, Baujahr FROM geraete WHERE (Modell LIKE '%Book%' OR Modell LIKE '%Nova%') AND Baujahr<2024 AND NOT Modell LIKE '%Mini%' ORDER BY Baujahr, Modell, GeraetID;",
      "orderSensitive": true
    },
    {
      "id": "ftb31",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "C",
      "title": "RepairPoint · Komplexe Ausgabetabelle",
      "afb": "III",
      "type": "sql",
      "rowHint": "8 Ergebniszeilen",
      "prompt": "Entwickeln Sie selbstständig einen SQL-Befehl, der genau diese Ausgabetabelle liefert. <strong>Mehrere SQL-Befehle können dieselbe Ausgabe erzeugen.</strong><div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>ReparaturID</th><th>Fehlerbild</th><th>Kosten</th><th>Status</th></tr></thead><tbody><tr><td>28</td><td>Display</td><td>129.0</td><td>in Arbeit</td></tr><tr><td>5</td><td>Display</td><td>119.0</td><td>offen</td></tr><tr><td>16</td><td>Display</td><td>109.0</td><td>in Arbeit</td></tr><tr><td>21</td><td>Display</td><td>99.0</td><td>in Arbeit</td></tr><tr><td>9</td><td>Akku</td><td>85.0</td><td>in Arbeit</td></tr><tr><td>22</td><td>Akku</td><td>75.0</td><td>offen</td></tr><tr><td>10</td><td>Display</td><td>69.0</td><td>offen</td></tr><tr><td>2</td><td>Akku</td><td>65.0</td><td>offen</td></tr></tbody></table></div></div>",
      "starter": "",
      "expectedSql": "SELECT ReparaturID, Fehlerbild, Kosten, Status FROM reparaturen WHERE (Fehlerbild='Display' OR Fehlerbild='Akku') AND Kosten>=55 AND NOT Status='fertig' ORDER BY Kosten DESC, ReparaturID;",
      "solution": "SELECT ReparaturID, Fehlerbild, Kosten, Status FROM reparaturen WHERE (Fehlerbild='Display' OR Fehlerbild='Akku') AND Kosten>=55 AND NOT Status='fertig' ORDER BY Kosten DESC, ReparaturID;",
      "orderSensitive": true
    },
    {
      "id": "ftb32",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "C",
      "title": "RepairPoint · Gefährliches UPDATE korrigieren",
      "afb": "III",
      "type": "sql",
      "rowHint": "2 Datensatz/Datensätze werden geändert",
      "prompt": "Nur offene Display-Reparaturen sollen um 10 % günstiger werden. Korrigieren Sie <code>UPDATE reparaturen SET Kosten=Kosten*0.90;</code>.",
      "starter": "",
      "expectedSql": "UPDATE reparaturen SET Kosten=Kosten*0.90 WHERE Status='offen' AND Fehlerbild='Display';",
      "solution": "UPDATE reparaturen SET Kosten=Kosten*0.90 WHERE Status='offen' AND Fehlerbild='Display';",
      "mode": "mutation",
      "verifySql": "SELECT * FROM reparaturen ORDER BY ReparaturID;"
    },
    {
      "id": "ftb33",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "C",
      "title": "RepairPoint · Aufträge gezielt abschließen",
      "afb": "III",
      "type": "sql",
      "rowHint": "2 Datensatz/Datensätze werden geändert",
      "prompt": "Setzen Sie den Status aller Software-Reparaturen mit Eingang ab dem 01.11.2026, die aktuell offen sind, auf fertig.",
      "starter": "",
      "expectedSql": "UPDATE reparaturen SET Status='fertig' WHERE Fehlerbild='Software' AND Eingang>='2026-11-01' AND Status='offen';",
      "solution": "UPDATE reparaturen SET Status='fertig' WHERE Fehlerbild='Software' AND Eingang>='2026-11-01' AND Status='offen';",
      "mode": "mutation",
      "verifySql": "SELECT * FROM reparaturen ORDER BY ReparaturID;"
    },
    {
      "id": "ftb34",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "C",
      "title": "RepairPoint · Alte Stornierungen löschen",
      "afb": "III",
      "type": "sql",
      "rowHint": "2 Datensatz/Datensätze werden gelöscht",
      "prompt": "Löschen Sie nur stornierte Reparaturen vor dem 01.11.2026, deren Kosten unter 60 Euro liegen.",
      "starter": "",
      "expectedSql": "DELETE FROM reparaturen WHERE Status='storniert' AND Eingang<'2026-11-01' AND Kosten<60;",
      "solution": "DELETE FROM reparaturen WHERE Status='storniert' AND Eingang<'2026-11-01' AND Kosten<60;",
      "mode": "mutation",
      "verifySql": "SELECT * FROM reparaturen ORDER BY ReparaturID;"
    },
    {
      "id": "ftb35",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "C",
      "title": "RepairPoint · Kostenkontrolle November",
      "afb": "III",
      "type": "sql",
      "rowHint": "4 Ergebniszeilen",
      "prompt": "Geben Sie ReparaturID, Eingang, Fehlerbild, Kosten aus: Aufträge ab dem 01.11.2026 mit Mainboard- oder Display-Fehler, Kosten über 90 Euro, nicht storniert. Sortieren Sie absteigend nach Kosten.",
      "starter": "",
      "expectedSql": "SELECT ReparaturID, Eingang, Fehlerbild, Kosten FROM reparaturen WHERE Eingang>='2026-11-01' AND (Fehlerbild='Mainboard' OR Fehlerbild='Display') AND Kosten>90 AND NOT Status='storniert' ORDER BY Kosten DESC;",
      "solution": "SELECT ReparaturID, Eingang, Fehlerbild, Kosten FROM reparaturen WHERE Eingang>='2026-11-01' AND (Fehlerbild='Mainboard' OR Fehlerbild='Display') AND Kosten>90 AND NOT Status='storniert' ORDER BY Kosten DESC;",
      "orderSensitive": true
    },
    {
      "id": "ftb36",
      "chapter": "test2",
      "isTest": true,
      "database": "test2",
      "testGroup": "C",
      "title": "RepairPoint · Letzte Transfermission",
      "afb": "III",
      "type": "sql",
      "rowHint": "5 Ergebniszeilen",
      "prompt": "Erzeugen Sie genau diese Ergebnistabelle. <strong>Mehrere SQL-Befehle können dieselbe Ausgabe erzeugen.</strong><div class=\"target-output\"><p><strong>Vorgegebene Ausgabetabelle:</strong></p><div class=\"table-scroll\"><table class=\"data-table\"><thead><tr><th>GeraetID</th><th>Modell</th><th>Geraeteart</th><th>Baujahr</th></tr></thead><tbody><tr><td>11</td><td>Work Pro 16</td><td>Notebook</td><td>2025</td></tr><tr><td>6</td><td>Book Pro 15</td><td>Notebook</td><td>2024</td></tr><tr><td>15</td><td>Book Pro 14</td><td>Notebook</td><td>2024</td></tr><tr><td>16</td><td>Tab Plus</td><td>Tablet</td><td>2025</td></tr><tr><td>8</td><td>Tab Plus</td><td>Tablet</td><td>2023</td></tr></tbody></table></div></div>",
      "starter": "",
      "expectedSql": "SELECT GeraetID, Modell, Geraeteart, Baujahr FROM geraete WHERE (Geraeteart='Tablet' OR Geraeteart='Notebook') AND Baujahr>=2023 AND Modell LIKE '%P%' ORDER BY Geraeteart, Baujahr DESC, GeraetID;",
      "solution": "SELECT GeraetID, Modell, Geraeteart, Baujahr FROM geraete WHERE (Geraeteart='Tablet' OR Geraeteart='Notebook') AND Baujahr>=2023 AND Modell LIKE '%P%' ORDER BY Geraeteart, Baujahr DESC, GeraetID;",
      "orderSensitive": true
    }
  ],
  "bonusTasks": [
    {
      "id": "b1",
      "chapter": "bonus",
      "title": "Bonus · Medien oder Kultur",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie alle Veranstaltungen aus, die zur Kategorie Medien oder Kultur gehören. Sortieren Sie nach Datum.",
      "starter": "",
      "expectedSql": "SELECT * FROM veranstaltungen WHERE Kategorie='Medien' OR Kategorie='Kultur' ORDER BY Datum;",
      "solution": "SELECT * FROM veranstaltungen WHERE Kategorie='Medien' OR Kategorie='Kultur' ORDER BY Datum;",
      "rowHint": "2 Ergebniszeilen",
      "orderSensitive": true,
      "bonus": true
    },
    {
      "id": "b2",
      "chapter": "bonus",
      "title": "Bonus · Titel ohne a",
      "afb": "II",
      "type": "sql",
      "prompt": "Geben Sie Titel und Kategorie aller Veranstaltungen aus, deren Titel kein „a“ enthält.",
      "starter": "",
      "expectedSql": "SELECT Titel, Kategorie FROM veranstaltungen WHERE NOT Titel LIKE '%a%';",
      "solution": "SELECT Titel, Kategorie FROM veranstaltungen WHERE NOT Titel LIKE '%a%';",
      "rowHint": "3 Ergebniszeilen",
      "bonus": true
    },
    {
      "id": "b3",
      "chapter": "bonus",
      "title": "Bonus · Komplexe Kundenliste",
      "afb": "III",
      "type": "sql",
      "prompt": "Geben Sie Name, Stadt und Kundentyp aller Firmen oder Vereine aus Dresden oder Halle aus. Sortieren Sie nach Stadt und Name.",
      "starter": "",
      "expectedSql": "SELECT Name, Stadt, Kundentyp FROM kunden WHERE (Kundentyp='Firma' OR Kundentyp='Verein') AND (Stadt='Dresden' OR Stadt='Halle') ORDER BY Stadt, Name;",
      "solution": "SELECT Name, Stadt, Kundentyp FROM kunden WHERE (Kundentyp='Firma' OR Kundentyp='Verein') AND (Stadt='Dresden' OR Stadt='Halle') ORDER BY Stadt, Name;",
      "rowHint": "2 Ergebniszeilen",
      "orderSensitive": true,
      "bonus": true
    },
    {
      "id": "b4",
      "chapter": "bonus",
      "title": "Bonus · Fehlerjagd",
      "afb": "II",
      "type": "sql",
      "prompt": "Reparieren Sie den Befehl, sodass alle Veranstaltungstitel mit „Open“ am Ende gefunden werden.",
      "starter": "SELECT Titel\nFROM veranstaltungen\nWHERE Titel LIKE 'Open%';",
      "expectedSql": "SELECT Titel FROM veranstaltungen WHERE Titel LIKE '%Open';",
      "solution": "SELECT Titel FROM veranstaltungen WHERE Titel LIKE '%Open';",
      "rowHint": "1 Ergebniszeile",
      "bonus": true
    },
    {
      "id": "b5",
      "chapter": "bonus",
      "title": "Bonus · Preisstaffel",
      "afb": "III",
      "type": "sql",
      "prompt": "Erhöhen Sie die Preise aller Veranstaltungen unter 10 € um 1,50 €.",
      "starter": "",
      "expectedSql": "UPDATE veranstaltungen SET Preis = Preis + 1.5 WHERE Preis < 10;",
      "solution": "UPDATE veranstaltungen SET Preis = Preis + 1.5 WHERE Preis < 10;",
      "mode": "mutation",
      "verifySql": "SELECT EventID,Preis FROM veranstaltungen ORDER BY EventID;",
      "rowHint": "10 Datensatz/Datensätze werden geändert",
      "bonus": true
    },
    {
      "id": "b6",
      "chapter": "bonus",
      "title": "Bonus · Gezieltes Löschen",
      "afb": "III",
      "type": "sql",
      "prompt": "Löschen Sie die Veranstaltung „Summer Gaming Open“.",
      "starter": "",
      "expectedSql": "DELETE FROM veranstaltungen WHERE Titel='Summer Gaming Open';",
      "solution": "DELETE FROM veranstaltungen WHERE Titel='Summer Gaming Open';",
      "mode": "mutation",
      "verifySql": "SELECT EventID,Titel FROM veranstaltungen ORDER BY EventID;",
      "rowHint": "1 Datensatz/Datensätze werden gelöscht",
      "bonus": true
    },
    {
      "id": "b7",
      "chapter": "bonus",
      "title": "Bonus · SQL Island",
      "afb": "II",
      "type": "free",
      "bonus": true,
      "rowHint": "Selbstkontrolle",
      "external": "https://sql-island.informatik.uni-kl.de/",
      "prompt": "Öffnen Sie SQL Island und notieren Sie zwei SQL-Ideen oder Vorgehensweisen, die Ihnen dort geholfen haben.",
      "solution": "Individuelle Reflexion; sinnvoll sind z. B. schrittweises Filtern, das Testen einzelner Bedingungen oder das gezielte Auswählen von Spalten."
    },
    {
      "id": "b8",
      "chapter": "bonus",
      "title": "Bonus · Query Review",
      "afb": "III",
      "type": "free",
      "bonus": true,
      "rowHint": "Selbstkontrolle",
      "prompt": "Beschreiben Sie ein systematisches Vorgehen, mit dem Sie einen komplexen SQL-Befehl vor dem Ausführen fachlich prüfen.",
      "solution": "Sinnvoll: Tabelle und Ausgabespalten prüfen; Bedingungen einzeln kontrollieren; AND/OR mit Klammern strukturieren; LIKE-Muster prüfen; Sortierung zuletzt ergänzen; angekündigte Zeilenzahl als Plausibilitätskontrolle nutzen."
    }
  ],
  "glossary": [
    [
      "SQL",
      "Structured Query Language; Sprache zum Abfragen und Verändern relationaler Daten."
    ],
    [
      "Statement",
      "Ein vollständiger SQL-Befehl."
    ],
    [
      "Ergebnismenge",
      "Die Datensätze, die eine SELECT-Abfrage zurückgibt."
    ],
    [
      "SELECT",
      "Legt die auszugebenden Spalten fest."
    ],
    [
      "FROM",
      "Legt die Quelltabelle fest."
    ],
    [
      "WHERE",
      "Filtert Datensätze anhand einer Bedingung."
    ],
    [
      "ORDER BY",
      "Sortiert die Ergebnismenge."
    ],
    [
      "ASC",
      "Aufsteigende Sortierung."
    ],
    [
      "DESC",
      "Absteigende Sortierung."
    ],
    [
      "NOT",
      "Verneint eine Bedingung."
    ],
    [
      "LIKE",
      "Vergleicht Text mit einem Suchmuster."
    ],
    [
      "Wildcard %",
      "Steht in LIKE-Mustern für beliebig viele Zeichen."
    ],
    [
      "AND",
      "Alle verbundenen Bedingungen müssen erfüllt sein."
    ],
    [
      "OR",
      "Mindestens eine verbundene Bedingung muss erfüllt sein."
    ],
    [
      "UPDATE",
      "Ändert Werte vorhandener Datensätze."
    ],
    [
      "SET",
      "Legt bei UPDATE neue Werte fest."
    ],
    [
      "DELETE",
      "Löscht Datensätze."
    ],
    [
      "Primärschlüssel",
      "Attribut, das einen Datensatz eindeutig identifiziert."
    ],
    [
      "Fremdschlüssel",
      "Attribut, das auf den Primärschlüssel einer anderen Tabelle verweist."
    ],
    [
      "Entitätstyp",
      "Art gleichartiger Objekte; wird im Relationenmodell zur Tabelle."
    ],
    [
      "Beziehung",
      "Verknüpfung zwischen Entitätstypen; in Chen-Notation als Raute dargestellt."
    ],
    [
      "Attribut",
      "Eigenschaft; im ER-Modell als Oval und im Relationenmodell als Spalte dargestellt."
    ],
    [
      "INNER JOIN",
      "Verbindet Zeilen aus mehreren Tabellen und gibt nur Datensätze aus, bei denen die Join-Bedingung auf beiden Seiten passt."
    ],
    [
      "ON",
      "Legt bei einem JOIN fest, welche Spalten bzw. Schlüsselwerte miteinander verglichen werden."
    ],
    [
      "Tabellenalias",
      "Ein selbst gewählter kurzer Ersatzname für eine Tabelle. Beispiel: FROM buchungen AS b legt b als Alias für buchungen fest. Danach bedeutet b.BuchungID: die Spalte BuchungID aus der Tabelle buchungen. Aliase sind besonders bei JOINs hilfreich, weil Spalten eindeutig einer Tabelle zugeordnet werden können."
    ]
  ],
  "shop": [
    {
      "id": "theme-sky",
      "type": "theme",
      "name": "Sky Theme",
      "xp": 180,
      "icon": "🌤️",
      "value": "sky"
    },
    {
      "id": "avatar-fox",
      "type": "avatar",
      "name": "Query-Fuchs",
      "xp": 260,
      "icon": "🦊",
      "value": "🦊"
    },
    {
      "id": "theme-night",
      "type": "theme",
      "name": "Terminal Night",
      "xp": 420,
      "icon": "🌙",
      "value": "night"
    },
    {
      "id": "avatar-robot",
      "type": "avatar",
      "name": "SQL-Roboter",
      "xp": 560,
      "icon": "🤖",
      "value": "🤖"
    },
    {
      "id": "pet-bee",
      "type": "pet",
      "name": "Binary Bee",
      "xp": 720,
      "icon": "🐝",
      "value": "🐝"
    },
    {
      "id": "outfit-hoodie",
      "type": "outfit",
      "name": "Coder-Hoodie",
      "xp": 850,
      "icon": "🧥",
      "value": "🧥"
    },
    {
      "id": "theme-mint",
      "type": "theme",
      "name": "Mint Data",
      "xp": 980,
      "icon": "🍃",
      "value": "mint"
    },
    {
      "id": "avatar-owl",
      "type": "avatar",
      "name": "Daten-Eule",
      "xp": 1120,
      "icon": "🦉",
      "value": "🦉"
    },
    {
      "id": "pet-cat",
      "type": "pet",
      "name": "Query-Katze",
      "xp": 1280,
      "icon": "🐈",
      "value": "🐈"
    },
    {
      "id": "outfit-suit",
      "type": "outfit",
      "name": "DB-Admin Outfit",
      "xp": 1450,
      "icon": "🕴️",
      "value": "🕴️"
    },
    {
      "id": "avatar-dragon",
      "type": "avatar",
      "name": "SQL-Drache",
      "xp": 1650,
      "icon": "🐉",
      "value": "🐉"
    }
  ],
  "checklist": [
    "Ich kann das ER-Modell der EventHub-Datenbank lesen und Tabellen, Attribute sowie Beziehungen zuordnen.",
    "Ich kann mit SELECT und FROM selbstständig passende Ausgabetabellen erzeugen.",
    "Ich kann mit WHERE Zahlen-, Text- und Datumsbedingungen formulieren.",
    "Ich kann Ergebnisse mit ORDER BY auf- und absteigend sortieren.",
    "Ich kann Bedingungen mit NOT verneinen.",
    "Ich kann mit LIKE und % Textmuster suchen.",
    "Ich kann mehrere Bedingungen mit AND, OR und Klammern korrekt kombinieren.",
    "Ich kann fehlerhafte SQL-Befehle analysieren und korrigieren.",
    "Ich kann aus einer vorgegebenen Ausgabetabelle einen passenden SQL-Befehl entwickeln.",
    "Ich kann UPDATE und DELETE gezielt und sicher mit WHERE einsetzen."
  ],
  "finalCase": {
    "title": "MoveNow Leipzig",
    "subtitle": "Transferdatenbank · Fahrradverleih",
    "intro": "Im Abschlusstest arbeiten Sie nicht mehr mit EventHub. Sie übertragen Ihre SQL-Kompetenzen auf die neue Datenbank MoveNow Leipzig. Lesen Sie zuerst ER-Modell und Relationenmodell, erkunden Sie anschließend die Tabellen im eigenen Test-SQL-Labor und lösen Sie danach die Aufgaben. MoveNow ist ein fiktiver Fahrradverleih. Jede Ausleihe erfasst genau einen Kunden und ein Fahrrad; jedes Fahrrad gehört zu einer Station und kann mehrere Wartungsvorgänge haben. Ausleihe ist als eigener Entitätstyp dargestellt, da ein Kunde dasselbe Fahrrad auch mehrmals ausleihen kann.",
    "tables": [
      {
        "name": "kunden",
        "key": "PK KundenID",
        "fields": "Name · Stadt · Kundentyp · RegistriertAm",
        "count": 20
      },
      {
        "name": "stationen",
        "key": "PK StationsID",
        "fields": "Bezeichnung · Stadtteil · Kapazitaet",
        "count": 6
      },
      {
        "name": "fahrraeder",
        "key": "PK RadID · FK StationsID → stationen",
        "fields": "Modell · Typ · PreisProTag · Status",
        "count": 24
      },
      {
        "name": "ausleihen",
        "key": "PK AusleihID · FK KundenID → kunden · FK RadID → fahrraeder",
        "fields": "Startdatum · Enddatum · Status",
        "count": 32
      },
      {
        "name": "wartungen",
        "key": "PK WartungID · FK RadID → fahrraeder",
        "fields": "Datum · Art · Kosten",
        "count": 18
      }
    ],
    "startTable": "fahrraeder",
    "relationExample": "Beispiel: Jede Station kann viele Fahrräder beherbergen. Deshalb steht StationsID als Fremdschlüssel in fahrraeder. In ausleihen verweisen KundenID und RadID auf die jeweilige Kundin bzw. den jeweiligen Kunden und das Fahrrad. Wartungen besitzen eine eigene WartungID und verweisen auf das betreffende Fahrrad."
  },
  "finalCases": {
    "test": {
      "title": "MoveNow Leipzig",
      "subtitle": "Transferdatenbank · Fahrradverleih",
      "intro": "Im Abschlusstest arbeiten Sie nicht mehr mit EventHub. Sie übertragen Ihre SQL-Kompetenzen auf die neue Datenbank MoveNow Leipzig. Lesen Sie zuerst ER-Modell und Relationenmodell, erkunden Sie anschließend die Tabellen im eigenen Test-SQL-Labor und lösen Sie danach die Aufgaben. MoveNow ist ein fiktiver Fahrradverleih. Jede Ausleihe erfasst genau einen Kunden und ein Fahrrad; jedes Fahrrad gehört zu einer Station und kann mehrere Wartungsvorgänge haben. Ausleihe ist als eigener Entitätstyp dargestellt, da ein Kunde dasselbe Fahrrad auch mehrmals ausleihen kann.",
      "tables": [
        {
          "name": "kunden",
          "key": "PK KundenID",
          "fields": "Name · Stadt · Kundentyp · RegistriertAm",
          "count": 20
        },
        {
          "name": "stationen",
          "key": "PK StationsID",
          "fields": "Bezeichnung · Stadtteil · Kapazitaet",
          "count": 6
        },
        {
          "name": "fahrraeder",
          "key": "PK RadID · FK StationsID → stationen",
          "fields": "Modell · Typ · PreisProTag · Status",
          "count": 24
        },
        {
          "name": "ausleihen",
          "key": "PK AusleihID · FK KundenID → kunden · FK RadID → fahrraeder",
          "fields": "Startdatum · Enddatum · Status",
          "count": 32
        },
        {
          "name": "wartungen",
          "key": "PK WartungID · FK RadID → fahrraeder",
          "fields": "Datum · Art · Kosten",
          "count": 18
        }
      ],
      "startTable": "fahrraeder",
      "relationExample": "Beispiel: Jede Station kann viele Fahrräder beherbergen. Deshalb steht StationsID als Fremdschlüssel in fahrraeder. In ausleihen verweisen KundenID und RadID auf die jeweilige Kundin bzw. den jeweiligen Kunden und das Fahrrad. Wartungen besitzen eine eigene WartungID und verweisen auf das betreffende Fahrrad."
    },
    "test2": {
      "title": "RepairPoint Leipzig",
      "subtitle": "Transferdatenbank · Reparaturservice für Elektronik",
      "intro": "Sie arbeiten bei RepairPoint, einem fiktiven Reparaturbetrieb für Smartphones, Notebooks, Tablets und Kopfhörer. Die Auftragsannahme erfasst Geräte, ordnet Reparaturen den zuständigen Technikern zu und verwaltet Kosten und Bearbeitungsstatus. Übertragen Sie Ihre SQL-Kompetenzen auf diese neue Datenbank. Erkunden Sie zunächst die Tabellen. Jeder Reparaturauftrag betrifft ein Gerät und einen Techniker; jedes Gerät gehört einem Auftraggeber und jeder Techniker ist einer Filiale zugeordnet.",
      "tables": [
        {
          "name": "auftraggeber",
          "key": "PK AuftraggeberID",
          "fields": "Name · Stadt · Kundengruppe",
          "count": 18
        },
        {
          "name": "filialen",
          "key": "PK FilialID",
          "fields": "Bezeichnung · Stadtteil · Arbeitsplaetze",
          "count": 5
        },
        {
          "name": "techniker",
          "key": "PK TechnikerID · FK FilialID → filialen",
          "fields": "Name · Fachgebiet",
          "count": 8
        },
        {
          "name": "geraete",
          "key": "PK GeraetID · FK AuftraggeberID → auftraggeber",
          "fields": "Modell · Geraeteart · Baujahr",
          "count": 22
        },
        {
          "name": "reparaturen",
          "key": "PK ReparaturID · FK TechnikerID → techniker · FK GeraetID → geraete",
          "fields": "Eingang · Fehlerbild · Kosten · Status",
          "count": 30
        }
      ],
      "startTable": "reparaturen",
      "relationExample": "Beispiel: Ein Auftraggeber kann mehrere Geräte besitzen. Daher enthält geraete den Fremdschlüssel AuftraggeberID. In reparaturen werden GeraetID und TechnikerID als Fremdschlüssel gespeichert. Über FilialID in techniker ist jeder Techniker seiner Filiale zugeordnet."
    }
  }
};
