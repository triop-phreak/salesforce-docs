---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e5b7cb17ce04619999383613ca7012eaaeb7921dab9b4c8866288759ee19dfc
title: Datenquellenverkehr
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/server-linux/adminview_datasources.md
canonical_url: https://help.tableau.com/v0.0/server-linux/de-de/adminview_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2edcdd6c958cb4e2f0cb8bde697a7fe825c5f2f6b4e669096e80d38782f54b4e
description: Use the Traffic to Data Sources view to see which published data sources are most heavily used.
---
[Zum Hauptinhalt springen](#main-content)

# Datenquellenverkehr

Mit der Ansicht "Datenquellenverkehr" können Sie die Verwendung der Datenquellen auf Ihrer Tableau Server\-Installation anzeigen. Dies kann Ihnen helfen zu bestimmen, welche Datenquellen am häufigsten und am seltensten verwendet werden. Sie können die angezeigten Informationen filtern, indem Sie nach der Datenquelle, nach der für diese Datenquelle vorgenommenen Aktion und nach dem Zeitraum filtern. Serveradministratoren können die Site angeben.

![Ein Liniendiagramm zeigt die tägliche Gesamtnutzung der Datenquelle in den letzten sieben Tagen mit einem Höchstwert von 35 am 30. Januar.](/tableau/next/de-de/server-linux/de-de/Img/adminview_datasource.png)

Auf einer Zeitachse oben in der Ansicht wird ersichtlich, wie Datenquellen über einen von Ihnen angegebenen Zeitraum (standardmäßig die letzten 7 Tage) verwendet werden:

- Wie hoch ist die Datenquellengesamtnutzung pro Tag? – Zeigt die gesamte Datenquellenverwendung nach Tag auf Grundlage der von Ihnen festgelegten Filter. Zeigen Sie mit Ihrem Mauszeiger auf einen Punkt in der Linie, um die Anzahl anzuzeigen. Wählen Sie den Punkt aus, um die anderen Abschnitte der Ansicht auf Grundlage Ihrer Auswahl zu aktualisieren.

Zwei Balkendiagramme unten in der Ansicht zeigen die durch den Filter Minimum Interaktionen oben in der Ansicht gefilterten Ergebnisse an. Diese zeigen Ihnen, welche Datenquellen am häufigsten verwendet werden, und sie zeigen Ihnen, wer sie am häufigsten verwendet. Nur diejenigen Datenquellen und Benutzer mit Interaktionszählern, die größer sind als der Wert für die minimalen Interaktionen oder diesem entsprechen, werden angezeigt:

- Welche Datenquellen werden am häufigsten verwendet? – Eine Liste der am häufigsten verwendeten Datenquellen. Wie bei den anderen Abschnitten der Ansicht sind die Informationen durch Filter und die Auswahl beschränkt, die Sie vorgenommen haben.
- Wer verwendet Datenquellen am häufigsten? – Zeigt die Benutzer an, die die Datenquellen am häufigsten verwenden. Dies wird durch Filter und von Ihnen vorgenommenen Auswahlen beeinflusst.