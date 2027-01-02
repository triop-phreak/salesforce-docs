---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 829be10f5c1ca317620912b37fa88b0d5536a31209e9cc1a9718d093b1581cf4
title: Erstellen von Aufteilungsfiltern
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/filtering_calculation.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/filtering_calculation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b18068950a977c95bd4dd8f2aee380ec988de38a31ae85d84efc25b060c1eae8
description: Create slicing filters for multidimensional data sources in Tableau.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen von Aufteilungsfiltern

Aufteilungsfilter (auch als Aufteiler oder Berechnungsfilter bezeichnet) sind Dimensionsfilter, die sich bei mehrdimensionalen Datenquellen anders verhalten als bei relationalen Datenquellen.

Mehrdimensionale Datenquellen werden von Tableau nur unter Windows unterstützt.

In den folgenden Fällen liegt ein Aufteilungsfilter vor:

- Die Dimension, die Sie in den Container "Filter" aufnehmen, befindet sich nicht in anderen Containern in der Ansicht.
- Der Filter ist so definiert, dass mehrere Werte einbezogen werden. Beispiel:
    
    ![Dialogfeld „Berechnungsfilter“ mit ausgewählter Registerkarte „Allgemein“ und den aus der Kategorienliste ausgewählten Kategorien „Möbel“ und „Bürobedarf“.](/tableau/current/de-de/pro/desktop/de-de/Img/caclfilter_1.png)

Bei relationalen Datenquellen hat ein Aufteilungsfilter keine besondere Wirkung. Tableau berechnet die Werte für die einzelnen Kennzahlen in der Ansicht anhand der konfigurierten Aggregationen neu.

Multidimensionale Datenquellen enthalten jedoch Daten, die in der Datenquelle aggregiert sind; aus diesem Grund können Sie keine Aggregation für die "Aufteilung" definieren, die der Dimensionsfilter durch die Werte der einzelnen Kennzahlen zieht. Tableau führt in diesem Fall automatisch eine Summierung durch. Und da mehrere Werte definiert sind, ist das Ergebnis die Summe einer Gruppe von Summen.

Beachten Sie beispielsweise die Ansicht unten, die den Profit nach Region und Bundesstaat anzeigt.

![Ein Balkendiagramm, das den Gewinn nach Staat und Region anzeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/hve_calcfilter1.png)

Anschließend wird ein Aufteilungsfilter, der aus den beiden Elementen "Q3" und "Q4" der Dimension "Quartal" besteht, auf die Daten angewendet.

![Ein Filtermenü für eine Tabelle mit den Optionen „Allgemein“, „Bedingung“, „Oberste“, „Alle“, „0“, „1“, „Quartal 1“, „Quartal 2“, „Quartal 3“ und „Quartal 4“.](/tableau/current/de-de/pro/desktop/de-de/Img/hve_calcfilter2.png)

In der resultierenden Ansicht wird als Gewinn für Oregon in der Region West jetzt der Wert 2.567 angegeben, der sich aus der Summe der Werte für "Qtr3" und "Qtr4" ergibt.

![Ein Balkendiagramm, das den Gewinn nach Bundesstaaten anzeigt, wobei der höchste Gewinn in West-Oregon liegt.](/tableau/current/de-de/pro/desktop/de-de/Img/hve_calcfilter3.png)

Das Summensymbol (Σ) im Container "Filter" in der Ansicht weist darauf hin, dass ein Aufteilungsfilter vorliegt. Falls die ursprüngliche Aggregation für ein Feld nicht additiv ist (z. B. Count Distinct), führt die Anwendung eines Aufteilungsfilters unter Umständen zu unerwarteten Ergebnissen.