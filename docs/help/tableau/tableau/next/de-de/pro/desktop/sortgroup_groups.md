---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9fa7ea689f732d89d635c9e351837b8d04a0a20693b40ff6153d868f473c7bec
title: Korrigieren von Datenfehlern und Kombinieren von Dimensionselementen durch Gruppierung Ihrer Daten
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/sortgroup_groups.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/sortgroup_groups.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d884e28134480e6f8a0bb80d9f98bb754326b0215f3f16560b474b6eda49c1c1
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
    
    - Klicken Sie in Tableau Desktop auf die Schaltfläche Gruppe ![Ein Büroklammer-Anhangsymbol und ein Kontextmenüsymbol.](/tableau/next/de-de/pro/desktop/de-de/Img/ad-hoc1.png) in der Symbolleiste, klicken Sie mit der rechten Maustaste, wählen Sie Gruppe aus, oder klicken Sie auf das Symbol Gruppe in der QuickInfo.
    - Klicken Sie in Tableau Server oder Tableau Cloud in der QuickInfo auf das Symbol Gruppe.
    
    ![Ein Balkendiagramm mit zwei Zeilen und drei Spalten. Die erste Spalte trägt die Bezeichnung „Unterkategorie“ und enthält die Werte Zubehör, Haushaltsgeräte, Kunst, Ordner,](/tableau/next/de-de/pro/desktop/de-de/Img/ad-hoc2.png)

Die ausgewählten Elemente werden zu einem Element zusammengefasst. In diesem Beispiel zeigt die Ansicht nun SUMME(Umsatz) über alle Heftmappen, Umschläge und Verschlüsse hinweg als eine einzelne Markierung. Unter Verwendung der kombinierten Elementnamen wird automatisch ein Standard erstellt. Die Dimension des Containers "Zeilen" oder "Spalten" wird durch das neue gruppierte Feld ersetzt.

![Ein Balkendiagramm mit zwei Säulen. Die erste Spalte trägt die Bezeichnung „Unterkategorie“ und enthält die Unterkategorien der Produkte. Die zweite Spalte trägt die Überschrift „Umsatz“ und enthält die Summe der Umsätze für jede Unterkategorie.](/tableau/next/de-de/pro/desktop/de-de/Img/ad-hoc3.png)