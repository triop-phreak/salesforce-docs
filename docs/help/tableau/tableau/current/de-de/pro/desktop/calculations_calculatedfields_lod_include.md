---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f34dc8c3d9912988ff694334a5e92cef87ad7358d9a2cb9e6887df14ab20b96
title: INCLUDE-Detailgenauigkeitsausdrücke
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/calculations_calculatedfields_lod_include.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/calculations_calculatedfields_lod_include.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ceecc4eed3b42a1cb13f1094ed79b506db1816dbe0bbee787582e4a1cad1dc84
description: Use INCLUDE LOD expressions to compute at a finer level and re-aggregate in the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# INCLUDE-Detailgenauigkeitsausdrücke

INCLUDE-Detailgenauigkeitsausdrücke berechnen Werte mithilfe der angegebenen Dimensionen, und zwar zusätzlich zu den Dimensionen, die in der Ansicht vorhanden sind.

INCLUDE-Detailgenauigkeitsausdrücke sind nützlich, wenn Sie in der Datenbank Berechnungen mit hoher Detailgenauigkeit vornehmen und sie dann erneut aggregieren möchten, um eine allgemeinere Detailgenauigkeit in Ihrer Ansicht anzuzeigen. Auf INCLUDE-Detailgenauigkeitsausdrücken basierende Felder ändern sich, wenn Sie Dimensionen zur Ansicht hinzufügen oder aus ihr entfernen.

## Beispiel 1

Der folgende INCLUDE-Detailgenauigkeitsausdruck berechnet die Gesamtumsätze pro Kunde:

`{ INCLUDE [Customer Name] : SUM([Sales]) }`

Wenn diese Berechnung, als AVG aggregiert, auf dem Container Zeilen und die Dimension \[Region\] auf dem Container Spalten platziert wird, zeigt die Ansicht die durchschnittlichen Kundenumsätze pro Region an:

![Ein Balkendiagramm, das den durchschnittlichen Umsatz pro Kunde nach Region zeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/calculations_lod_include_ex1.png)

Wenn die Kennzahl \[Umsatz\] dann auf den Container Zeilen gezogen wird, veranschaulicht das Ergebnis den Unterschied zwischen der Gesamtsumme des Umsatzes (etwa zwischen 390–700 $ pro Region) und dem durchschnittlichen Umsatz pro Kunde (zwischen 750–1100 $ pro Region):

![Balkendiagramm des durchschnittlichen Umsatzes pro Kunde und des Gesamtumsatzes nach Region.](/tableau/current/de-de/pro/desktop/de-de/Img/calculations_lod_include_ex1part2.png)

## Beispiel 2

Der folgende INCLUDE-Detailgenauigkeitsausdruck berechnet die Summe der Umsätze auf einer Pro-Bundesstaat-Basis:

`{ INCLUDE [State] : SUM(Sales)}`

Geben Sie die Berechnung direkt in den Container Zeilen ein, und ändern Sie dann mithilfe des Kontextmenüs des Felds die Aggregation in AVG. In der daraufhin erzeugten Ansicht wird der Mittelwert der Summe der Umsätze nach Bundesstaat über die Kategorien hinweg gebildet.

![Ein Balkendiagramm, das den durchschnittlichen Umsatz nach Kategorie anzeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/calculations_lod_include_ex2a.png)

Die Ansicht kann noch erweitert werden, indem \[Segment\] zu Spalten hinzugefügt wird und dann die Ad-hoc-Berechnung von Zeilen zu Beschriftung (mit Strg+Ziehen) kopiert wird. Im folgenden Bild wurde Segment zu Farbe gezogen, und anschließend wurden die Farben aus ästhetischen Gründen bearbeitet. Nun können wir sehen, dass die durschnittliche Summe der Umsätze pro Bundesstaat kategorie- und segmentübergreifend unterschiedlich ist.

![Ein Balkendiagramm, das den durchschnittlichen Umsatz nach Segment und Kategorie zeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/calculations_lod_include_ex2.png)