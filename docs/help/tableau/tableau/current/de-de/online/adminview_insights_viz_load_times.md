---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c91bdd780aa0a1927891dfc69cba2c487dff887d596d9620b633c6427ca3a0d1
title: Die Datenquelle „Viz Load Times“ (Ladezeiten von Visualisierungen)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/adminview_insights_viz_load_times.md
canonical_url: https://help.tableau.com/current/online/de-de/adminview_insights_viz_load_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 93eb164bb35798ab72010f66319764a663ff322b618eec306f8c6222f9524425
description: Build custom views from the Viz Load Times data source to analyze how long site views take to load.
---
[Zum Hauptinhalt springen](#main-content)

# Die Datenquelle „Viz Load Times“ (Ladezeiten von Visualisierungen)

Die Datenquelle „Viz Load Times“ (Ladezeiten von Visualisierungen) enthält Informationen zu den Ladezeiten für Ansichten auf Ihrer Site, um Autoren von Inhalten ein besseres Verständnis der Benutzererfahrung beim Laden der Ansichten zu ermöglichen.

## Erstellen von benutzerdefinierten Ansichten

Wenn Sie ein Site-Admin oder ein Benutzer sind, der über Zugriff auf das Projekt „Erkenntnisse für Admins“ verfügt, können Sie direkt von Tableau Cloud aus per Webdokumenterstellung oder über Tableau Desktop auf die „Erkenntnisse für Admins“-Datenquellen zugreifen, um benutzerdefinierte Ansichten zu erstellen. Weitere Informationen darüber, wie Verbindungen zu „Erkenntnisse für Admins“-Datenquellen hergestellt werden, finden Sie unter [Verwenden von „Erkenntnisse für Admins“ für das Erstellen benutzerdefinierter Ansichten](https://help.tableau.com/current/online/de-de/adminview_insights.htm).

### Beispiel: Welche Ansichten benötigen am längsten zum Laden?

Führen Sie die folgenden Schritte aus, um eine Ansicht zu erstellen, in der die Ladezeiten angezeigt werden, damit Sie leicht feststellen können, welche Ansichten am längsten zum Laden brauchen.

1. Stellen Sie eine Verbindung zu der Datenquelle „Viz Load Times“ her.
2. Ziehen Sie Item Name (Elementname) vom Bereich Daten zum Container Zeilen und Duration (Dauer) zum Container Spalten.
3. Ziehen Sie Status Code Type (Statuscode-Typ) vom Bereich Daten zum Container Filter und aktivieren Sie das Kontrollkästchen Erfolgreich.
4. Klicken Sie im Container Spalten mit der rechten Maustaste auf Dimensions (Dimensionen) und wählen Sie Measure (Count) (Kennzahl Anzahl) > Median aus.

## Machen Sie mehr aus Ihren Daten

Mit Tableau Prep können Sie „Viz Load Times“ (Ladezeiten von Visualisierungen) mit anderen „Erkenntnisse für Admins“-Datenquellen über die folgenden Felder verknüpfen, um mehr Einblicke in Ihre Site zu erhalten. Wenn Sie Daten von mehreren Tableau Cloud-Sites analysieren, müssen Sie auch per „Site LUID = Site LUID“ verknüpfen.

- Verknüpfen Sie „Viz Load Times“ (Ladezeiten von Visualisierungen) mit „TS Events“ (TS-Ereignisse) und „Site Content“ (Site-Inhalte) per „Item Repository URL = Item Repository URL“.
- Verknüpfen Sie „Viz Load Times“ (Ladezeiten von Visualisierungen) mit „TS Events“ (TS-Ereignisse) und „Site Content“ (Site-Inhalte) per „Item Type = Item Type“.

Weitere Informationen finden Sie unter [Aggregieren, Verknüpfen oder Vereinigen von Daten](https://help.tableau.com/current/prep/de-de/prep_combine.htm) in der Tableau Prep-Hilfe.

## Datenschema

In der folgenden Tabelle sind die in der Datenquelle „Viz Load Times“ (Ladezeiten von Visualisierungen) enthaltenen Felder aufgeführt. Jede Datenzeile gehört zu einer Anforderung für ein Inhaltselement und der Ladedauer, gemessen in Sekunden.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Ordner</th><th>Feldname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td rowspan="6">Item</td><td>Item Hyperlink</td><td>Zeichenfolge</td><td>Vollständige URL des Elements in der Site</td></tr><tr><td>Item Luid</td><td>Zeichenfolge</td><td>LUID des Elements (Datenquelle oder Ansicht), das angefordert wurde.</td></tr><tr><td>Item Name</td><td>Zeichenfolge</td><td>Anzeigename des Elements</td></tr><tr><td>Item Owner Email</td><td>Zeichenfolge</td><td>Die E-Mail-Adresse des Besitzers des Elements.</td></tr><tr><td>Item Repository URL</td><td>Zeichenfolge</td><td>Ein eindeutiger Name für das Element (Datenquelle oder Ansicht), zu dem die Anforderung gehört, der aus den ASCII-Zeichen im Namen abgeleitet wird und in URLs verwendet werden kann, um auf dieses Element zu verweisen.</td></tr><tr><td>Item Type</td><td>Zeichenfolge</td><td>Der Typ von Element (entweder eine Datenquelle oder eine Ansicht).</td></tr><tr><td rowspan="2">Project</td><td>Project Name</td><td>Zeichenfolge</td><td><p>Der Name des Projekts, in dem das Element enthalten ist</p></td></tr><tr><td>Project Owner User Name</td><td>Zeichenfolge</td><td>Die E-Mail-Adresse des Projektbesitzers</td></tr><tr><td rowspan="7">Request</td><td>HTTP Request URI</td><td>Zeichenfolge</td><td>Der angeforderte URI</td></tr><tr><td>HTTP User Agent</td><td>Zeichenfolge</td><td>Die von dem Client angegebene Agentenzeichenfolge</td></tr><tr><td>Request ID</td><td>Zeichenfolge</td><td>Der Primärschlüssel für die Anforderung</td></tr><tr><td>Request Time</td><td>Datum/Uhrzeit</td><td>Der Zeitpunkt (Datum und Uhrzeit) in UTC, zu dem die Anforderung gestartet wurde.</td></tr><tr><td>Request Time (local) (Anforderungszeit (lokal))</td><td>Datum/Uhrzeit</td><td>Der Zeitpunkt (Datum und Uhrzeit)&nbsp;– an die von dem Timezone-Parameter festgelegte Zeitzone angepasst&nbsp;–, zu dem die Anforderung gestartet wurde.</td></tr><tr><td>Status Code</td><td>Zahl</td><td>Der an den Client zurückgegebene Status</td></tr><tr><td>Status Code Type</td><td>Zeichenfolge</td><td>Der Typ des Statuscodes. Dabei bedeutet der Wert 1&nbsp;= Informative Antwort, 2&nbsp;= Erfolg, 3&nbsp;= Umleitung, 4&nbsp;= Client-Fehler und 5&nbsp;= Serverfehler.</td></tr><tr><td rowspan="2">Workbook</td><td>Workbook Name</td><td>Zeichenfolge</td><td>Bei Ansichten ist das der Name der übergeordneten Arbeitsmappe, die das angeforderte Element enthält.</td></tr><tr><td>Workbook Owner User Name</td><td>Zeichenfolge</td><td>Bei Ansichten ist das die E-Mail-Adresse des Besitzers der übergeordneten Arbeitsmappe, die das angeforderte Element enthält.</td></tr><tr><td rowspan="2">–</td><td>Admin Insights Published At</td><td>Datum/Uhrzeit</td><td>Datum und Uhrzeit (in UTC) der letzten Veröffentlichung der „Erkenntnisse für Admins“-Datenquelle</td></tr><tr><td>Timezone</td><td>Zeichenfolge</td><td>Gibt die Zeitzone für die Anzeige von Datumswerten an. Dieses Feld stellt einen ganzzahligen Wert dar, der den Versatz (in Stunden) von UTC angibt. Anpassungen an die Sommerzeit werden nicht berücksichtigt.</td></tr></tbody></table>