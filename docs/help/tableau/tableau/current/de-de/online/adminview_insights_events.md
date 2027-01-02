---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc7bbfe3f2cd92ce17bb68f08b797d03e09871a083fa54fc0a6b58da24bb4c14
title: Die Datenquelle „TS Events“ (TS-Ereignisse)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/online/adminview_insights_events.md
canonical_url: https://help.tableau.com/current/online/de-de/adminview_insights_events.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 43f3692b8c15d4f8c78bbdab160b63cf01c2adc57243868af9ed1eb327116858
description: Build custom views from the TS Events audit data source covering sign-in, publishing, and view access.
---
[Zum Hauptinhalt springen](#main-content)

# Die Datenquelle „TS Events“ (TS-Ereignisse)

„TS Events“ fungiert als eine primäre Datenquelle für Auditzwecke. Sie enthält Daten zu den verschiedenen Ereignissen, die in Ihrer Site auftreten, darunter Anmeldungen, Veröffentlichungen und aufgerufene Ansichten.

## Erstellen von benutzerdefinierten Ansichten

Wenn Sie ein Site-Admin oder ein Benutzer sind, der über Zugriff auf das Projekt „Erkenntnisse für Admins“ verfügt, können Sie direkt von Tableau Cloud aus per Webdokumenterstellung oder über Tableau Desktop auf die „Erkenntnisse für Admins“-Datenquellen zugreifen, um benutzerdefinierte Ansichten zu erstellen. Weitere Informationen darüber, wie Verbindungen zu „Erkenntnisse für Admins“-Datenquellen hergestellt werden, finden Sie unter [Verwenden von „Erkenntnisse für Admins“ für das Erstellen benutzerdefinierter Ansichten](https://help.tableau.com/current/online/de-de/adminview_insights.htm).

### Beispiel: Welche Ansichten sind am beliebtesten?

Führen Sie die folgenden Schritte aus, um eine Ansicht zu erstellen, die die Ansichten anzeigt, die am beliebtesten auf der Site sind.

1. Stellen Sie eine Verbindung zu der Datenquelle „TS Events“ her.
2. Ziehen Sie Item Name (Elementname) vom Bereich Daten in den Container Zeilen und Number of Events (Anzahl der Ereignisse) in den Container Spalten.
3. Ziehen Sie Item Type (Elementtyp) aus dem Bereich Daten in den Container Filter und aktivieren Sie das Kontrollkästchen Ansicht.

## Machen Sie mehr aus Ihren Daten

Mit Tableau Prep können Sie TS Events mit anderen „Erkenntnisse für Admins“-Datenquellen in den folgenden Feldern verknüpfen, um mehr Einblicke in Ihre Site zu erhalten. Wenn Sie Daten von mehreren Tableau Cloud-Sites analysieren, müssen Sie auch per „Site LUID = Site LUID“ verknüpfen.

- Verknüpfen Sie TS Events mit TS Users per „Actor User ID = User ID“
- Verknüpfen Sie TS Events mit Site Content per “Item ID = Item ID“ und „Item Type = Item Type“.

Weitere Informationen finden Sie unter [Aggregieren, Verknüpfen oder Vereinigen von Daten](https://help.tableau.com/current/prep/de-de/prep_combine.htm) in der Tableau Prep-Hilfe.

## Datenschema

In der folgenden Tabelle sind die in der Datenquelle „TS Events“ enthaltenen Felder aufgeführt. Jede Datenzeile korreliert mit einem einzelnen Ereignis, zu dem es in der Tableau Cloud-Site kommt.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>Ordner</th><th>Feldname</th><th>Typ</th><th>Beschreibung</th></tr><tr><td rowspan="5">Who Acted</td><td>Actor License Role</td><td>Zeichenfolge</td><td>Die Lizenzrolle für den Benutzer, der das Ereignis initiiert hat: Creator, Explorer oder Viewer.</td></tr><tr><td>Actor Site Role</td><td>Zeichenfolge</td><td>Die Site-Rolle des Benutzers, der das Ereignis initiiert hat</td></tr><tr><td>Actor User Id</td><td>Zahl</td><td>Die Benutzer-ID des Benutzers, der das Ereignis initiiert hat</td></tr><tr><td>Actor User Name</td><td>Zeichenfolge</td><td>Die E-Mail-Adresse des Benutzers, der das Ereignis initiiert hat</td></tr><tr><td>Target User Id</td><td>Zahl</td><td>Die Benutzer-ID des Benutzers, der das Ziel des Ereignisses war.</td></tr><tr><td rowspan="14">What Was Acted Upon</td><td>Historical Item Name</td><td>Zeichenfolge</td><td>Der Name der Datenquelle oder Arbeitsmappe, für die das Ereignis ausgeführt wurde, zum Zeitpunkt der Ausführung des Ereignisses.</td></tr><tr><td>Historical Item Repository Url</td><td>Zeichenfolge</td><td><p>Ein eindeutiger Pfad in URL-Form zu der Datenquelle, Arbeitsmappe oder Ansicht, für die das Ereignis ausgeführt wurde.</p><p>In diesem Wert wird der Pfad aufbewahrt, unter dem sich das Element zum Zeitpunkt des Ereignisses befand.</p></td></tr><tr><td>Historical Project Name</td><td>Zeichenfolge</td><td>Der Name des Projekts, in dessen Rahmen das Ereignis erfolgte, zum Zeitpunkt des Ereignisses.</td></tr><tr><td>Item Id</td><td>Zahl</td><td>Die ID der Datenquelle, Arbeitsmappe oder Ansicht, für die das Ereignis ausgeführt wurde.</td></tr><tr><td>Item LUID</td><td>Zeichenfolge</td><td>Die LUID der Datenquelle, Arbeitsmappe oder Ansicht, für die die Ereignisse ausgeführt wurden.</td></tr><tr><td>Item Type</td><td>Zeichenfolge</td><td>Wenn das Ereignis an einem Inhalt ausgeführt wurde, ist der Wert „Datenquelle“, „Arbeitsmappe“ oder „Ansicht“. Wenn das Ereignis nicht an einem Inhalt ausgeführt wurde, ist der Elementtyp „NULL“.</td></tr><tr><td>Item Name</td><td>Zeichenfolge</td><td><p>Der Anzeigename des in dem Abonnement enthaltenen Elements.</p><p>Der aktuelle Name der Datenquelle oder Arbeitsmappe, für die das Ereignis ausgeführt wurde.</p></td></tr><tr><td>Item Owner Email</td><td>Zeichenfolge</td><td><p>Die E-Mail-Adresse des Besitzers des Elements.</p><p>Die E-Mail-Adresse des Benutzers, dem die Ansicht, Datenquelle oder Arbeitsmappe derzeit gehört, für die das Ereignis ausgeführt wurde.</p></td></tr><tr><td>Item Owner Id</td><td>Zahl</td><td>Die ID des Benutzers, dem die Ansicht, Datenquelle oder Arbeitsmappe derzeit gehört, für die das Ereignis ausgeführt wurde.</td></tr><tr><td>Item Repository Url</td><td>Zeichenfolge</td><td><p>Ein eindeutiger Pfad in URL-Form zu der Datenquelle, Arbeitsmappe oder Ansicht, für die das Ereignis ausgeführt wurde.</p><p>Dieser Wert beschreibt den AKTUELLEN Pfad, unter dem ein Element verfügbar ist. Wenn das Ereignis nicht für eines der drei oben aufgeführten Elemente ausgeführt wurde oder wenn das Element inzwischen gelöscht wurde, ist der Wert NULL.</p></td></tr><tr><td>Project Name</td><td>Zeichenfolge</td><td>Der aktuelle Name des Projekts, in dem das Ereignis stattgefunden hat, sofern das Ereignis an einem Inhalt erfolgte.</td></tr><tr><td>Site Luid</td><td>Zeichenfolge</td><td>Die LUID der Site, auf der das Ereignis stattgefunden hat</td></tr><tr><td>Site Name</td><td>Zeichenfolge</td><td>Der Name der Site, auf der das Ereignis erfolgte</td></tr><tr><td>Workbook Name</td><td>Zeichenfolge</td><td>Der Name der Arbeitsmappe, für die das Ereignis erfolgte, zum Zeitpunkt der Ausführung des Ereignisses.</td></tr><tr><td rowspan="5">What Action Was Taken</td><td>Event Date</td><td>Datum/Uhrzeit</td><td>Der Zeitpunkt (Datum und Uhrzeit) in UTC, zu dem das betreffende Ereignis stattgefunden hat.</td></tr><tr><td>Event Date (local) (Ereignisdatum (lokal))</td><td>Datum/Uhrzeit</td><td><p>Der Zeitpunkt (Datum und Uhrzeit), zu dem das betreffende Ereignis stattgefunden hat, angepasst an die Zeitzone, die Sie mit dem „Timezone“-Parameter festgelegt haben.</p><p><b>Hinweis:</b> Bei älteren Datumsangaben wird solch eine einfache Anpassung nicht genau sein, wenn in Ihrer Zeitzone die Sommerzeit gilt.</p></td></tr><tr><td>Event Id</td><td>Zahl</td><td>Eindeutiger Bezeichner für das Projekt.</td></tr><tr><td>Event Name</td><td>Zeichenfolge</td><td>Der Name des konkreten Ereignisses, das stattgefunden hat.</td></tr><tr><td>Event Type</td><td>Zeichenfolge</td><td>Ereignisse sind in Aktionstypen gruppiert, wie „Create“ (Erstellung), „Access“ (Zugriff), „Update“ (Aktualisierung) und „Delete“ (Löschung).</td></tr><tr><td rowspan="3">–</td><td>Admin Insights Published At</td><td>Datum/Uhrzeit</td><td>Datum und Uhrzeit (in UTC) der letzten Veröffentlichung der „Erkenntnisse für Admins“-Datenquelle</td></tr><tr><td>Count of Distinct Actors</td><td>Berechnetes Feld</td><td>Kennzahl, die die Anzahl der verschiedenen Akteure (Benutzer, die die Ereignisse initiieren) angibt.</td></tr><tr><td>Number of Events</td><td>Berechnetes Feld</td><td>Kennzahl, die die Gesamtzahl der Ereignisse angibt</td></tr></tbody></table>