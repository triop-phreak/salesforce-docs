---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b37717084cd465d55dd223373c827381c711d36b7e31c976666b951a117ab728
title: Erstellen eines Streudiagramms
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/pro/desktop/buildexamples_scatter.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/de-de/buildexamples_scatter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 95ed06a80a980d7f02342a135ef3ccc1fa6ad5cd7cc56529e1d33bab7dc04e7b
description: Build a scatter plot to visualize relationships between numerical measures.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines Streudiagramms

Verwenden Sie Streudiagramme, um Beziehungen zwischen numerischen Variablen grafisch darzustellen.

In Tableau erstellen Sie ein Streudiagramm, indem Sie mindestens eine Kennzahl sowohl in den Container Spalten als auch in den Container Zeilen platzieren. Wenn diese Container sowohl Dimensionen als auch Kennzahlen enthalten, ordnet Tableau die Kennzahlen als innerste Felder an. Dies bedeutet, dass Kennzahlen immer rechts neben den Dimensionen erscheinen, die Sie ebenfalls in diese Container platziert haben. Die Beschreibung "innerste" bezieht sich in diesem Fall auf die Tabellenstruktur.

<table align="center" style="margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Erstellt ein einfaches Streudiagramm</b></td><td><b>Erstellt eine Matrix von Streudiagrammen</b></td></tr><tr><td><img src="https://help.tableau.com/v0.0/pro/desktop/de-de/Img/dataview_examples_scatter1a.png" alt="Platzieren Sie die Kennzahl „Summe der Umsätze“ im Spalten-Container und die Dimension „Gewinn“ im Zeilen-Container."></td><td><img src="https://help.tableau.com/v0.0/pro/desktop/de-de/Img/dataview_examples_scatter1b.png" alt="Die Kennzahlen „Region“ und „Summe der Umsätze“ befinden sich im Spalten-Container und die Kennzahlen „Kategorie“ und „Summe der Gewinne“ im Zeilen-Container."></td></tr></tbody></table>

Bei einem Streudiagramm können verschiedene Markierungstypen verwendet werden. Standardmäßig verwendet Tableau den Markierungstyp "Form". Abhängig von Ihren Daten ist möglicherweise ein anderer Markierungstyp sinnvoller, so z. B. ein Kreis oder Quadrat. Weitere Informationen finden Sie im Thema über [Ändern des Markierungstyps in der Ansicht](https://help.tableau.com/v0.0/pro/desktop/de-de/viewparts_marks_marktypes.htm).

Befolgen Sie diese Schritte, um Streudiagramme und Trendlinien für den Vergleich der Umsätze mit dem Gewinn zu verwenden:

1. Öffnen Sie die Datenquelle Beispiel - Superstore (bei Bedarf können Sie diese von der [Tableau Public-Beispieldatenseite](https://public.tableau.com/de-de/app/learn/sample-data) herunterladen).
2. Ziehen Sie die Kennzahl Sales auf Spalten.
    
    Tableau aggregiert die Kennzahl als Summe und erstellt eine horizontale Achse.
3. Ziehen Sie die Kennzahl Profit auf Zeilen.
    
    Tableau aggregiert die Kennzahl als Summe und erstellt eine vertikale Achse.
    
    Kennzahlen können aus fortlaufenden numerischen Daten bestehen. Wenn Sie zwei Zahlen in einem Diagramm plotten, führen Sie einen Vergleich der beiden Zahlen durch; das sich ergebende Diagramm entspricht einem kartesischen Diagramm mit x- und y-Koordinaten.
    
    Sie verfügen jetzt über ein Streudiagramm mit einer Markierung:
    
    ![Ein Streudiagramm, das die Summe der Umsätze und den Gewinn mit einer Markierung anzeigt.](/tableau/next/de-de/pro/desktop/de-de/Img/scatter_16.png)
4. Ziehen Sie die Dimension Kategorie auf Farbe auf der Karte "Markierungen".
    
    Hierdurch werden die Daten in drei Markierungen unterteilt (eine für jedes Dimensionselement), und anschließend erhalten die Markierungen eine Farbcodierung.
    
    ![Ein Streudiagramm, das die Summe der Umsätze und den Gewinn mit drei Markierungen anzeigt.](/tableau/next/de-de/pro/desktop/de-de/Img/scatter_18.png)
5. Ziehen Sie die Dimension Region auf Detail auf der Karte Markierungen.
    
    Die Ansicht enthält jetzt zahlreiche weitere Markierungen. Die Anzahl der Markierungen entspricht der Anzahl der unterschiedlichen Bundesstaaten in der Datenquelle, und zwar multipliziert mit der Anzahl der Kategorien. (Wenn es Sie interessiert, verwenden Sie die Schaltfläche Rückgängig in der Symbolleiste, um zu sehen, was geschehen würde, wenn Sie die Dimension Region nicht auf Detail, sondern auf **Form** zögen.)
    
    ![Ein Streudiagramm von Umsatz und Gewinn nach Produktkategorie.](/tableau/next/de-de/pro/desktop/de-de/Img/scatter_19.png)
6. Um Trendlinien hinzuzufügen, ziehen Sie das Modell Trendlinie aus dem Bereich Analyse in die Ansicht, und lassen Sie es über einem Modelltyp los.
    
    ![Vorgang zum Hinzufügen einer linearen Trendlinie zu einem Streudiagramm.](/tableau/next/de-de/pro/desktop/de-de/Img/scatter_22.png)
    
    Eine Trendlinie kann eine statistische Definition des Verhältnisses zwischen zwei numerischen Werten liefern. Um einer Ansicht Trendlinien hinzuzufügen, müssen beide Achsen ein Feld enthalten, das als Zahl interpretiert werden kann. Bei einem Streudiagramm ist diese Voraussetzung immer gegeben.
    
    Tableau fügt drei lineare Trendlinien hinzu, und zwar eine für jede Farbe, die Sie verwenden, um die drei Kategorien zu unterscheiden.
    
    ![Ein Streudiagramm von Umsatz und Gewinn nach Produktkategorie mit Trendlinien.](/tableau/next/de-de/pro/desktop/de-de/Img/scatter_20.png)
7. Ziehen Sie den Cursor über diese Linien, um statistische Informationen zum Modell anzuzeigen, das zum Erstellen der Linie verwendet wurde.
    
    ![Ein Tooltip zu einem Streudiagramm mit Trendlinien.](/tableau/next/de-de/pro/desktop/de-de/Img/scatter_21.png)
    
    Weitere Informationen finden Sie unter [Beurteilen der Signifikanz von Trendlinien](https://help.tableau.com/v0.0/pro/desktop/de-de/trendlines_add.htm#significance). Sie können die Trendlinie auch so anpassen, dass eine anderer Modelltyp verwendet wird oder Konfidenzbänder integriert werden. Weitere Informationen finden Sie im Abschnitt [Hinzufügen von Trendlinien zu einer Visualisierung](https://help.tableau.com/v0.0/pro/desktop/de-de/trendlines_add.htm).
    
    ### Siehe auch
    
    [Beispiel: Streudiagramme, Aggregation und Granularität](https://help.tableau.com/v0.0/pro/desktop/de-de/calculations_aggregation.htm#ExampleScatter)