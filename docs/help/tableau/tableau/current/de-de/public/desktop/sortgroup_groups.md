---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dd64b860d929f74d8589c9c9592c8e5d3ef707f34e0de3b2df062b1b3196fb66
title: Korrigieren von Datenfehlern und Kombinieren von Dimensionselementen durch Gruppierung Ihrer Daten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 755b7e8572ac78366ae28c6d3c0e809154ca1906a08509b7d1d01feef69810af
description: Correct data errors or combine dimension members by grouping data.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Korrigieren von Datenfehlern und Kombinieren von Dimensionselementen durch Gruppierung Ihrer Daten

Wenn Sie Gruppen verwenden, um Datenfehler zu korrigieren (beispielsweise zum Kombinieren von "CA" und "California") oder zum Kombinieren von Dimensionselementen (beispielsweise zum Kombinieren von "East" und "West" Region), besteht die einfachste Möglichkeit darin, Kopfzeilen in der Ansicht auszuwählen.

1. Halten Sie die STRG\-Taste oder die Umschalttaste gedrückt, um mehrere Kopfzeilen in der Ansicht auszuwählen. Auf einem Mac halten Sie die Befehlstaste gedrückt.
2. Führen Sie einen der folgenden Schritte aus, um eine Gruppe zu erstellen:
    
    - Klicken Sie in Tableau Desktop auf die Schaltfläche Gruppe ![Ein Büroklammer-Anhangsymbol und ein Kontextmenüsymbol.](/tableau/current/de-de/public/desktop/de-de/Img/ad-hoc1.png) in der Symbolleiste, klicken Sie mit der rechten Maustaste, wählen Sie Gruppe aus, oder klicken Sie auf das Symbol Gruppe in der QuickInfo.
    - Klicken Sie in Tableau Server oder Tableau Cloud in der QuickInfo auf das Symbol Gruppe.
    
    ![Ein Balkendiagramm mit zwei Zeilen und drei Spalten. Die erste Spalte trägt die Bezeichnung „Unterkategorie“ und enthält die Werte Zubehör, Haushaltsgeräte, Kunst, Ordner,](/tableau/current/de-de/public/desktop/de-de/Img/ad-hoc2.png)

Die ausgewählten Elemente werden zu einem Element zusammengefasst. In diesem Beispiel zeigt die Ansicht nun SUMME(Umsatz) über alle Heftmappen, Umschläge und Verschlüsse hinweg als eine einzelne Markierung. Unter Verwendung der kombinierten Elementnamen wird automatisch ein Standard erstellt. Die Dimension des Containers "Zeilen" oder "Spalten" wird durch das neue gruppierte Feld ersetzt.

![Ein Balkendiagramm mit zwei Säulen. Die erste Spalte trägt die Bezeichnung „Unterkategorie“ und enthält die Unterkategorien der Produkte. Die zweite Spalte trägt die Überschrift „Umsatz“ und enthält die Summe der Umsätze für jede Unterkategorie.](/tableau/current/de-de/public/desktop/de-de/Img/ad-hoc3.png)