---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4708372be541169d0b844bd631a00e87b74e57ea0b4dd8b9df1f196c8a014837
title: Verwenden von "Frag die Daten" (Ask Data)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/server-linux/adminview_ask_data_usage.md
canonical_url: https://help.tableau.com/current/server-linux/de-de/adminview_ask_data_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e163b6a54b7a5b0a8044f1f8ab9f89daec1050d8c68485acc189e1e659f550e
description: Understand the retired Ask Data Usage pre-built dashboard that allowed admins to review Ask Data use for a site.
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von "Frag die Daten" (Ask Data)

**Wichtige Änderungen bei „Frag die Daten“ und Metriken**

„Frag die Daten“ und Metriken-Features von Tableau wurden in Tableau Cloud im Februar 2024 und in Tableau Server in der Version 2024.2 eingestellt. Angesichts der Fortschritte bei natürlichsprachlichen Technologien entwickeln wir eine verbesserte Benutzeroberfläche, die es Ihnen einfacher machen wird, Fragen zu Ihren Daten zu stellen und über Änderungen immer auf dem Laufenden zu bleiben. Mehr dazu erfahren Sie unter [How Tableau AI and Tableau Pulse are reimagining the data experience](https://www.tableau.com/de-de/blog/tableau-pulse-and-tableau-gpt) (Wie Tableau GPT und Tableau Pulse das Datenerlebnis neu gestalten).

Die Ansicht zur Nutzung von "Frag die Daten" (Ask Data) ist ein vorgefertigtes Dashboard, mit dem Site- oder Serveradministratoren die Nutzungsmuster und den Wert von "Frag die Daten" (Ask Data) für eine Site anzeigen und verstehen können. Administratoren können sehen, wie stark die Nutzung von "Frag die Daten" (Ask Data) zugenommen hat, und die Ergebnisse interner Schulungen oder Neueinführungen überwachen. Im Dashboard werden die wichtigsten Benutzer von "Frag die Daten" (Ask Data), Datenquellen und Datenquellenbesitzer zusammen mit Überschrifts-Wertmetriken hervorgehoben.

![Ein Dashboard, das die Nutzung und Akzeptanz von „Frag die Daten“ veranschaulicht und die Anzahl der Benutzer, Abfragen und Datenquellen im Zeitverlauf verfolgt.](/tableau/current/de-de/server-linux/de-de/Img/adminview_ask_data_usage.png)

Weitere Informationen zum Aktivieren von "Frag die Daten" (Ask Data) finden Sie unter [Deaktivieren oder Aktivieren von "Frag die Daten" für eine Site](https://help.tableau.com/current/server-linux/de-de/ask_data_enable.htm).

## Erkunden des Dashboards

Die Ansicht zur Nutzung von "Frag die Daten" (Ask Data) enthält Informationen zu "Frag die Daten" (Ask Data) für die gesamte Website. Sie können die folgenden Metriken verwenden, um das Benutzerengagement zu verstehen und die Einführung von Self-Service-Analysen in Ihrer Organisation zu fördern.

![Die Nutzung von „Frag die Daten“ durch 22 Benutzer, 177 Abfragen und 930 Datenquellen wird angezeigt.](/tableau/current/de-de/server-linux/de-de/Img/adminview_ask_data_usage_top.png)

Oben im Dashboard bieten drei Überschriftsmetriken einen Überblick über die Verwendung von "Frag die Daten" (Ask Data) auf der Website.

- Anzahl an Benutzern von "Frag die Daten" (Ask Data): Es wird die Gesamtzahl der Benutzer von "Frag die Daten" (Ask Data) auf der Website angezeigt.
- Anzahl an Abfragen für "Frag die Daten" (Ask Data): Es wird die Gesamtzahl der auf der Website ausgegebenen Abfragen für "Frag die Daten" (Ask Data) angezeigt.
- Anzahl der mit "Frag die Daten" (Ask Data) verwendeten Datenquellen: Es wird die Gesamtanzahl an Datenquellen angezeigt, die mit "Frag die Daten" (Ask Data) verwendet werden.

![Zwei Liniendiagramme zeigen das Wachstum unterschiedlicher Benutzer und unterschiedlicher Datenquellenbesitzer im Laufe der Zeit.](/tableau/current/de-de/server-linux/de-de/Img/adminview_ask_data_usage_middle.png)

In der Mitte des Dashboards zeigen zwei Liniendiagramme, wie "Frag die Daten" (Ask Data) im Laufe der Zeit verwendet wird.

- Bestimmte Benutzer im zeitlichen Verlauf: Zeigt die unterschiedliche Anzahl von Benutzern von "Frag die Daten" (Ask Data) im zeitlichen Verlauf an.
- Bestimmte Datenquellenbesitzer im zeitlichen Verlauf: Es wird die unterschiedliche Anzahl von Datenquellenbesitzern im zeitlichen Verlauf angezeigt.

![Am unteren Rand des Dashboards werden in drei Balkendiagrammen die häufigsten Benutzer von „Frag die Daten“, Datenquellen und Datenquellenbesitzer aufgeführt.](/tableau/current/de-de/server-linux/de-de/Img/adminview_ask_data_usage_bottom.png)

Am unteren Rand des Dashboards werden in drei Balkendiagrammen die häufigsten Benutzer von "Frag die Daten" (Ask Data), Datenquellen und Datenquellenbesitzer aufgeführt.

- Häufigste Benutzer von "Frag die Daten" (Ask Data): Es werden die Benutzer angezeigt, die "Frag die Daten" (Ask Data) am häufigsten verwenden, sowie die Gesamtanzahl an Abfragen, die von jedem Benutzer ausgegebenen wurden.
- Häufigste Datenquellen für "Frag die Daten" (Ask Data): Es werden die Datenquellen aufgeführt, die am häufigsten in Verbindung mit "Frag die Daten" (Ask Data) genutzt werden, sowie die Gesamtanzahl an Abfragen, die für jede Datenquelle ausgegeben wurden.
- Besitzer häufigster Datenquellen für "Frag die Daten" (Ask Data): Es werden die Besitzer der Datenquellen aufgeführt, die am häufigsten für "Frag die Daten" (Ask Data) abgefragt werden, sowie die Gesamtanzahl an Datenquellen, die jeweils einen Eigentümer haben.