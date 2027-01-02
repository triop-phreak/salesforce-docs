---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b37064482f081a92b8fac0af81d9e6b39582042e6c5a91e2613a5d5960657f34
title: Datenverkehr zu mit Bridge verbundenen Datenquellen
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/online/adminview_bridge_datasources.md
canonical_url: https://help.tableau.com/v0.0/online/de-de/adminview_bridge_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 68c6e48c9f2382a8c8f2cdf3bc85cca0d0f2441119250fd4ece7fd196456117c
description: Use the Traffic to Bridge Connected Data Sources view to monitor usage of live Bridge data sources.
products:
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Datenverkehr zu mit Bridge verbundenen Datenquellen

Mit der Verwaltungsansicht Datenverkehr zu mit Bridge verbundenen Datenquellen können Site-Administratoren die Verwendung der Datenquellen mit Direktverbindungen anzeigen. Mithilfe dieser Ansicht können Sie feststellen, welche Datenquellen am häufigsten und welche seltener verwendet werden. Sie können die angezeigten Informationen filtern, indem Sie den Namen des Bridge-Clients, die Datenquelle und den Zeitraum auswählen.

Diese Ansicht bietet eine Momentaufnahme der Tableau Cloud\-Aktivitäten in den letzten 30 Tagen.

![Ein Dashboard, das die Nutzung der Bridge-Datenquelle und die Benutzeraktivität der letzten sieben Tage darstellt.](/tableau/next/de-de/online/de-de/Img/adminview_bridge_datasources.png)

Oben in der Ansicht wird ersichtlich, wie Datenquellen über einen von Ihnen angegebenen Zeitraum (standardmäßig die letzten 7 Tage) verwendet werden:

- Wie hoch ist die Datenquellennutzung nach Projekt? – zeigt die gesamte Datenquellenverwendung nach Projekt auf Grundlage der von Ihnen festgelegten Filter an. Zeigen Sie mit der Maus auf eine Markierung, um anzuzeigen, wie oft eine Datenquelle verwendet wurde. Wählen Sie die Marke aus, um die anderen Abschnitte der Ansicht auf Grundlage Ihrer Auswahl zu aktualisieren.
- Wie hoch ist die Datenquellengesamtnutzung pro Tag? – zeigt die gesamte Datenquellenverwendung nach Tag auf Grundlage der von Ihnen festgelegten Filter an. Zeigen Sie auf einen Punkt in der Linie, um die Anzahl anzuzeigen. Wählen Sie den Punkt aus, um die anderen Abschnitte der Ansicht auf Grundlage Ihrer Auswahl zu aktualisieren.

Zwei Balkendiagramme unten in der Ansicht zeigen die durch Minimum Interaktionen gefilterten Ergebnisse an. Diese zeigen Ihnen, welche Datenquellen am häufigsten verwendet werden, und sie zeigen Ihnen, wer sie am häufigsten verwendet. Nur diejenigen Datenquellen und Benutzer mit Interaktionszählern, die größer sind als der Wert für die minimalen Interaktionen oder diesem entsprechen, werden angezeigt:

- Welche Datenquellen werden am häufigsten verwendet? – eine Liste der am häufigsten verwendeten Datenquellen. Wie bei den anderen Abschnitten der Ansicht sind die Informationen durch Filter und die Auswahl beschränkt, die Sie vorgenommen haben.
- Wer verwendet Datenquellen am häufigsten? – zeigt die Benutzer an, die die Datenquellen am häufigsten verwenden. Dies wird durch Filter und von Ihnen vorgenommenen Auswahlen beeinflusst.