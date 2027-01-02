---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 816b6e0ad7738b43d9b3ee228941c83028ea76b0e59db6d114fe314a4b70209d
title: Berechnen von Perzentilen in Tableau.
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/calculations_percentages_options.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/calculations_percentages_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31d3f64a87ec7754ebca6c2ef781e55d7bfeaab48db362bf2dd1f1d954294546
description: Calculate percentages in Tableau and choose among percentage options like Percent of Total.
products:
  - Tableau Desktop
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Berechnen von Perzentilen in Tableau.

Jede Analyse in Tableau kann in Form von Prozentsätzen ausgedrückt werden. Anstatt beispielsweise den Umsatz für jedes Produkt anzuzeigen, kann es sein, dass Sie den Umsatz der einzelnen Produkte als Prozentsatz des Gesamtumsatzes aller Produkte anzeigen möchten.

## Über Perzentile

Zwei Faktoren tragen zur Berechnung des Prozentsatzes bei:

### 1\. Daten zum Vergleich mit allen Perzentilberechnungen

Perzentile sind ein Zahlenverhältnis. Der Zähler ist der Wert einer bestimmten Markierung. Der Nenner hängt vom gewünschten Prozentsatztyp ab und ist die Zahl, mit der Sie alle Berechnungen vergleichen. Der Vergleich kann auf der gesamten Tabelle, einer Zeile, einem Bereich usw. basieren. Standardmäßig verwendet Tableau die gesamte Tabelle. Über die Menüoption Prozentsatz sind weitere Prozentsatzberechnungen verfügbar. Weitere Informationen finden Sie unter [Prozentsatzoptionen](#Options).

Die nachfolgende Abbildung zeigt das Beispiel einer Texttabelle mit Prozentsätzen. Die Prozentsätze werden mit der als Summierung aggregierten Kennzahl Sales (Umsatz) berechnet und basieren auf der gesamten Tabelle.

![Eine Grafik, die eine Texttabelle mit aktivierten Prozentsätzen darstellt.](/tableau/current/de-de/public/desktop/de-de/Img/calc_percent4.png)

### 2\. Aggregation

Prozentsätze werden basierend auf der Aggregation der einzelnen Kennzahlen berechnet. Zu den Standardaggregationen zählen Summierung, Durchschnitt und verschiedene andere. Weitere Informationen finden Sie unter [Datenaggregation in Tableau](https://help.tableau.com/current/public/desktop/de-de/calculations_aggregation.htm).

Wenn es sich bei der auf die Kennzahl Umsatz angewendeten Aggregation beispielsweise um eine Summierung handelt, bedeutet die standardmäßige Prozentsatzberechnung (Prozent der Tabelle), dass jede angezeigte Zahl SUMME(Umsatz) für diese Markierung, geteilt durch die SUMME(Umsatz) für die gesamte Tabelle ist.

Neben den vordefinierten Aggregationen können Sie beim Berechnen von Prozentsätzen benutzerdefinierte Aggregationen verwenden. Sie definieren Ihre eigenen Aggregationen durch Erstellen eines berechneten Felds. Wenn das neue Feld erstellt wurde, können Sie Prozentsätze wie bei jedem anderen Feld verwenden. Weitere Informationen finden Sie unter [Aggregationsfunktionen in Tableau](https://help.tableau.com/current/public/desktop/de-de/calculations_calculatedfields_aggregate_create.htm).

Prozentberechnungen können auch auf disaggregierte Daten angewendet werden. In diesem Fall werden alle Werte als Prozentsatz einer Summierung ausgedrückt. Sie können keine andere Aggregation auswählen.

#### Beispiel

Die folgende Ansicht zeigt ein mithilfe von zwei Dimensionen erstelltes verschachteltes Balkendiagramm und eine Kennzahl, die als ein Maximum aggregiert wird. Außerdem sind die Daten mithilfe einer Dimension farbig codiert, und die standardmäßige Prozentsatzberechnung wurde angewendet. Beachten Sie, dass die Achsenbeschriftungen geändert wurden, damit sie die Prozentberechnung widerspiegeln.

Anhand der QuickInfo wird deutlich, dass die maximalen Umsätze für Möbel im Osten im Jahr 2011 bei 17,70 % des Maximums für die gesamte Tabelle lagen. Was ist das Maximum für die Tabelle? Wenn Sie die Ansicht erneut erstellen, sehen Sie, dass das Maximum im Süden in der Technologiekategorie im Jahr 2011 vorhanden ist. Die QuickInfo für dieses Balkensegment zeigt die maximalen Umsätze von 100 % an.

![Eine Grafik mit einem Balkendiagramm mit aktivierten Prozentsätzen. In den QuickInfos werden auch prozentuale Informationen angezeigt.](/tableau/current/de-de/public/desktop/de-de/Img/calc_percent3.png)

In der nächsten Ansicht werden zwei disaggregierte Kennzahlen als Streudiagramm angezeigt. Hier wurde wieder die standardmäßige Prozentsatzberechnung angewendet, wie anhand der geänderten Achsenbeschriftungen zu erkennen ist.

Die QuickInfo zeigt, dass der ausgewählte Datenpunkt -0,475 % des Gesamtgewinns und 0,3552 Prozent der Gesamtumsätze ausmacht. Prozentsatzberechnungen basieren auf der gesamten Datenquelle.

![Eine Grafik, die ein Streudiagramm unter Verwendung von Prozentsätzen darstellt. Die Prozentsätze werden sowohl in den QuickInfos als auch entlang der Achsen angezeigt.](/tableau/current/de-de/public/desktop/de-de/Img/calc_percent11.png)

## Berechnung von Perzentilen

Berechnung von Perzentilen in Ihrer Visualisierung:

- Wählen Sie Analyse > Prozentsatz und dann eine Prozentsatzoption.

## Prozentsatzoptionen

Bei der Berechnung eines Prozentsatzes muss eine Summe festgelegt werden, auf der der Prozentsatz basiert. Die Prozentsatzberechnung basiert standardmäßig auf der gesamten Tabelle. Sie können auch eine andere Option auswählen.

Die von Ihnen gewählte Option wird einheitlich auf alle Kennzahlen angewendet, die auf einem Arbeitsblatt angezeigt werden. Sie können für eine Kennzahl nicht die Option Prozentsatz Spalte und für eine andere Kennzahl die Option Prozentsatz Zeile auswählen.

Die Optionen für den Prozentsatz im Menü "Analyse" entsprechen den Optionen für den Prozentsatz bei Tabellenberechnungen. Wenn Sie eine Prozentsatzoption wählen, fügen Sie damit eigentlich eine Tabellenberechnung vom Typ "Prozent der Gesamtsumme" hinzu. Weitere Informationen finden Sie unter [Umwandeln von Werten mit Tabellenberechnungen](https://help.tableau.com/current/public/desktop/de-de/calculations_tablecalculations.htm).

Falls Sie unsicher sind, was die aktuelle Berechnung des Prozentsatzes umfasst, sollten Sie die Gesamtsummen anzeigen. Hier werden mehr Informationen zu den einzelnen Zeilen und Spalten angezeigt. Wenn Sie beispielsweise Prozentsatz Zeile auswählen, während Sie die Gesamtsummen anzeigen, sehen Sie, dass die Summe für jede Zeile genau 100% beträgt. Weitere Informationen zu Gesamtwerten finden Sie unter [Anzeigen von Gesamtsummen in einer Visualisierung.](https://help.tableau.com/current/public/desktop/de-de/calculations_totals_grandtotal_turnon.htm).

Die Optionen für die Prozentberechnung werden in den folgenden Abschnitten beschrieben. In jedem Fall werden auch die Gesamtsummen angezeigt.

### Prozentsatz Tabelle

Wenn Sie Prozentsatz > Tabelle im Menü Analyse auswählen, wird jede Kennzahl auf dem Arbeitsblatt als Prozentsatz des Gesamtwerts für das gesamte Arbeitsblatt (Tabelle) ausgedrückt. Beispielsweise macht Technologie im Osten 3,79 % der Gesamtumsätze im Jahr 2014 aus. Die Gesamtsumme für die Zeilen zeigt, dass 2014 für 31,95 % der Gesamtumsätze verantwortlich ist. Wenn die Gesamtsummen für Zeilen oder Spalten summiert werden, ergibt sich ein Wert von 100% der Gesamtsumme.

![Eine Grafik, die eine Texttabelle mit dem Prozentsatz der aktivierten Tabelle darstellt.](/tableau/current/de-de/public/desktop/de-de/Img/calc_percent5.png)

### Prozentsatz Spalte

Wenn Sie Prozentsatz > Spalte aus dem Menü Analyse auswählen, wird jede Kennzahl auf dem Arbeitsblatt als Prozentsatz des Gesamtwerts für die Spalte ausgedrückt. Die Werte im roten Feld ergeben zusammen 100 %.

![Eine Grafik, die eine Texttabelle mit aktivierten Prozentsätzen der Spalten darstellt.](/tableau/current/de-de/public/desktop/de-de/Img/calc_percent6.png)

### Prozentsatz Zeile

Wenn Sie Prozentsatz Zeile auswählen, wird jede Kennzahl auf dem Arbeitsblatt als Prozentsatz der Summe für die Zeile ausgedrückt. Die Werte im roten Feld ergeben zusammen 100 %.

![Eine Grafik, die eine Texttabelle mit den Prozentsätzen der aktivierten Zeilen darstellt.](/tableau/current/de-de/public/desktop/de-de/Img/calc_percent7.png)

### Prozentsatz Bereich

Wenn Sie Prozentsatz > Bereich im Menü Analyse auswählen, wird jede Kennzahl auf dem Arbeitsblatt als Prozentsatz des Gesamtwerts für die Bereiche in der Ansicht ausgedrückt. Diese Option entspricht der Option Prozentsatz Tabelle, wenn die Tabelle nur aus einem Bereich besteht.

In der folgenden Ansicht bildet das rote Feld einen einzelnen Bereich. Die Werte innerhalb des roten Feldes ergeben zusammen 100 %.

![Eine Grafik mit einer Texttabelle, in der die Gesamtsummen aktiviert und der Technologiebereich hervorgehoben sind.](/tableau/current/de-de/public/desktop/de-de/Img/calc_percent8.png)

### Prozentsatz Zeile im Bereich

Wenn Sie Prozentsatz > Zeile im Bereich aus dem Menü Analyse auswählen, wird jede Kennzahl auf dem Arbeitsblatt als Prozentsatz des Gesamtwerts für die Zeile innerhalb eines Bereichs ausgedrückt. Diese Option entspricht der Option Prozentsatz Zeile, wenn die Tabelle nur einen Bereich breit ist.

In der folgenden Ansicht bildet das rote Feld eine Zeile innerhalb eines Bereichs. Die Werte innerhalb des roten Feldes ergeben zusammen 100 %.

![Eine Grafik mit einer Texttabelle, in der die Osten-Zeile im Technologiebereich hervorgehoben ist. Die Gesamtsummen werden aktiviert, um die Prozentsätze einer einzelnen Zeile in einem Bereich anzuzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/calc_percent9.png)

**Hinweis:** Wenn Sie Kennzahlnamen als innere Dimension (also rechts außen) im Container Spalten platzieren, gibt Tableau für jede Markierung 100% zurück, weil Sie die Werte für mehrere Kennzahlnamen nicht summieren können. Es ist z. B. nicht möglich, die Werte für SUM(Umsatz) und SUM(Gewinn) zu summieren.

### Prozentsatz Spalte im Bereich

Wenn Sie Prozentsatz > Spalte im Bereich aus dem Menü Analyse auswählen, wird jede Kennzahl im Arbeitsblatt als Prozentsatz des Gesamtwerts für die Spalte innerhalb eines Bereichs ausgedrückt. Diese Option entspricht der Option Prozentsatz Spalte, wenn die Tabelle nur einen Bereich hoch ist.

In der folgenden Ansicht bildet das rote Feld eine Spalte innerhalb eines Bereichs. Die Werte innerhalb des roten Feldes ergeben zusammen 100 %.

![Eine Grafik mit einer Texttabelle, deren Spalte 2001 im Technologiebereich hervorgehoben ist. Gesamtsummen sind aktiviert, um die Prozentsätze einer einzelnen Spalte in einem Bereich anzuzeigen.](/tableau/current/de-de/public/desktop/de-de/Img/calc_percent10.png)

Wenn Sie Kennzahlnamen als innere Dimension (also rechts außen) in dem Container Zeilen platzieren, gibt Tableau für jede Markierung 100% zurück, weil Sie die Werte für mehrere Kennzahlnamen nicht summieren können. Es ist z. B. nicht möglich, die Werte für SUM(Umsatz) und SUM(Gewinn) zu summieren.

### Prozentsatz Zelle

Wenn Sie im Menü "Analyse" Prozentsatz > Zelle auswählen, wird jede Kennzahl auf dem Arbeitsblatt als Prozentsatz des Gesamtwerts für jede einzelne Zelle in der Ansicht ausgedrückt. In den meisten Ansichten wird nur ein Wert pro Zelle angezeigt, sodass in allen Zellen ein Prozentsatz von 100 % zu sehen ist. In einigen Fällen, z. B. wenn Sie Daten disaggregieren, kann eine einzelne Zelle mehrere Werte enthalten:

![Eine Tabelle in einer Visualisierung, die die Gewinne nach Monat und Quartal für die Vereinigten Staaten zeigt, wobei die Gewinnprozentsätze für Januar 2013 hervorgehoben sind.](/tableau/current/de-de/public/desktop/de-de/Img/calc_percent12.png)

## Siehe auch

[Umwandeln von Werten mit Tabellenberechnungen](https://help.tableau.com/current/public/desktop/de-de/calculations_tablecalculations.htm)