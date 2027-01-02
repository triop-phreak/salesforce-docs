---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 447da577075fd08e4bcea8c998a2fe53ba7d7eabde51611285a21ba80076b364
title: Erstellen eines Tortendiagramms
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e02825f7ae72430ad23315dab34a3dff8bbe2b724604c8743ae4012d7e4c6dce
description: Build a pie chart to show proportions of a whole using a small number of slices.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines Tortendiagramms

Verwenden Sie Tortendiagramme, um Proportionen im Verhältnis zum Ganzen darzustellen. Als Best Practice empfiehlt es sich, Tortendiagramme nur mit einer kleinen Anzahl von Segmenten zu verwenden.

Einfache Blöcke zum Erstellen eines Tortendiagramms sind folgende:

- **Markierungstyp**: Kreisdiagramm
- **Farbe**: Dimension.
    - Jedes Element der Dimension wird als Stück oder Keil im Kreisdiagramm dargestellt. Versuchen Sie, eine Dimension mit nicht mehr als 5 eindeutigen Werten zu verwenden.
- **Winkel**: Kennzahl. Die Eigenschaft **Winkel** wird auf der Markierungskarte angezeigt, wenn der Markierungstyp auf „Kreisdiagramm“ festgelegt ist.

Gehen Sie wie folgt vor, um eine Tortendiagrammansicht zu erstellen, die anzeigt, welche Anteile verschiedene Produktkategorien am Gesamtgewinn haben:

1. Verbinden Sie sich mit der Datenquelle Beispiel - Superstore (bei Bedarf können Sie diese von der [Tableau Public-Beispieldatenseite](https://public.tableau.com/de-de/app/learn/sample-data) herunterladen).
2. Ziehen Sie die Kennzahl Gewinn zu Spalten und die Dimension Kategorie zu Zeilen.

Tableau aggregiert die Kennzahl Umsatz als Summe. Standardmäßig zeigt Tableau ein Balkendiagramm an.

![Balkendiagramm der Gewinne nach der Kategorie](/tableau/current/de-de/public/desktop/de-de/Img/pie_1_10.0.png)5. Klicken Sie auf der Symbolleiste auf Zeig es mir!, und wählen Sie dann den Diagrammtyp "Tortendiagramm" aus. Für Tortendiagramme sind mindestens eine Dimension und eine oder zwei Kennzahlen erforderlich. Aggregierte Felder, wie z. B. die Gewinnspanne, werden bei diesen Anforderungen nicht berücksichtigt.

![Menü "Zeig es mir!" mit mehreren Diagrammtypen](/tableau/current/de-de/public/desktop/de-de/Img/pie_2.png)

Nach einem Klick auf das Kreisdiagramm-Symbol in „Zeig es mir!“ geschehen drei Dinge:

- Der „Markierungstyp“ ändert sich zu **Kreisdiagramm**.
- Die Kennzahl **Gewinn**, die Sie im **Spalten**\-Container abgelegt haben und die als SUM aggregiert wurde, wird in die beiden Eigenschaften **Größe** und **Winkel** auf der Markierungskarte verlegt.
- Die Dimension **Kategorie**, die Sie im **Zeilen**\-Container abgelegt haben, wird in die Eigenschaft **Farbe** auf der Markierungskarte verlegt.

![Ein Tortendiagramm](/tableau/current/de-de/public/desktop/de-de/Img/pie_3_10.0.png)

Dadurch entsteht ein relativ kleines Kreisdiagramm. So vergrößern Sie das Diagramm:

1. Navigieren Sie zum Menü „Anpassen“ in der Symbolleiste, und wählen Sie Gesamte Ansicht aus.
2. Klicken Sie auf die Eigenschaft **Größe** auf der Markierungskarte, und ziehen Sie das Kreisdiagramm mithilfe des Schiebereglers in die gewünschte Größe.

12. Fügen Sie Beschriftungen hinzu, indem Sie die Dimension Kategorie aus dem Datenbereich zu Beschriftung auf der Markierungskarte ziehen.

![Ein Tortendiagramm mit Unterkategoriebeschriftungen](/tableau/current/de-de/public/desktop/de-de/Img/pie_4.png)

**Hinweis:** Tortendiagramme können auch als ein Markierungstyp in einer Visualisierung verwendet werden. Weitere Informationen finden Sie unter [Kreisdiagramm-Markierung](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_marktypes.htm#PieMark).