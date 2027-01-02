---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6bea2a25a24224ad95e0d148cc2cdabdb9c2c9df9d2a38fd977c771b4dd7db68
title: Erstellen eines Boxplots
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/buildexamples_boxplot.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/buildexamples_boxplot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d77073011560b7e455bfd6cc48d6b86419f60ade674238aa231e6cf446470bfa
description: Build a box-and-whisker plot to show the distribution of values across quartiles.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines Boxplots

Verwenden Sie Boxplots, die auch als Box-Whisker-Plots bezeichnet werden, um die Verteilung von Werten entlang einer Achse zu zeigen.

Kästen (Boxes) geben die mittleren 50 % der Daten (d. h. die mittleren zwei Quartile der Datenverteilung) an. Sie können Linien konfigurieren, die auch als _Whisker_ bezeichnet werden, um alle Punkte in 1,5-facher Entfernung des mittleren Quartilabstands (mit anderen Worten, 1,5 Mal weiter außen als die Breite des angrenzenden Kastens) oder an der maximalen Ausdehnung der Daten anzuzeigen. Dies ist in der folgenden Abbildung dargestellt:

![Ein Boxplot, der das Durchschnittsgewicht nach Geschlecht anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/boxplot1.png)

Einfache Blöcke zum Erstellen eines Box-und-Whisker-Plots sind folgende:

- **Markierungstyp**: Kreis
- **Spalten-Container**: Dimension
- **Zeilen-Container**: Kennzahl
- **Detail**: Dimension
- **Referenzlinie**: Boxplot. Weitere Informationen zum Hinzufügen einer Referenzlinie finden Sie unter [Referenzlinien, -bänder, -verteilungen und -felder](https://help.tableau.com/current/public/desktop/de-de/reference_lines.htm).

Führen Sie die folgenden Schritte aus, um eine Reihe von Boxplots erstellen, die Rabatte nach Region und Kundensegment zeigen:

1. Stellen Sie eine Verbindung mit der Datenquelle Beispiel – Superstore her (falls erforderlich, können Sie diese von der Seite [Tableau Public-Beispieldaten](https://public.tableau.com/de-de/app/learn/sample-data) herunterladen).
2. Ziehen Sie die Dimension Segment zu Spalten.
3. Ziehen Sie die Kennzahl Rabatt zu Zeilen. Tableau erstellt eine vertikale Achse und ein Balkendiagramm. Dies ist der standardmäßige Diagrammtyp, wenn sich eine Dimension im Spalten\-Container und eine Kennzahl im Zeilen\-Container befinden.
4. Klicken Sie auf das Feld Rabatt im Zeilen-Container, bewegen Sie den Mauszeiger über Kennzahl (Summe) und ändern Sie dann die Aggregation in **Durchschnitt**.
5. Ziehen Sie die Dimension Region zu Spalten, und legen Sie sie rechts von Segment ab. Nun verfügen Sie über eine Zweiebenenhierarchie der Dimensionen von links nach rechts in der Ansicht, wobei Regionen (unten aufgelistet) in Segmenten (oben aufgelistet) verschachtelt sind.
6. Klicken Sie auf der Symbolleiste auf Zeig es mir!, und wählen Sie dann den Diagrammtyp "Box-Whisker-Plot" aus.
    
    ![„Zeig es mir“-Raster der Diagrammoptionen mit ausgewählter Option zum Erstellen eines Boxplots.](/tableau/current/de-de/public/desktop/de-de/Img/boxplot_1.png)
    
    Tableau zeigt den Boxplot an:
    
    ![Ein Boxplot, der den durchschnittlichen Rabatt nach Segment veranschaulicht.](/tableau/current/de-de/public/desktop/de-de/Img/boxplot_2_10.0.png)

In jedem Boxplot befinden sich nur wenige Markierungen. Zudem hat Tableau die Option Region aus dem Container Spalten der Karte **Markierungen** neuzugewiesen. Als Sie den Diagrammtyp zu Boxplot geändert haben, hat Tableau ermittelt, wofür die einzelnen Markierungen im Plot stehen sollen. Es hat bestimmt, dass die Markierungen Regionen darstellen sollen. Wir werden das ändern.

1. Ziehen Sie Region von der Karte **Markierungen** zurück in den Container Spalten auf der rechte Seite von Kategorie.
    
    ![Ein Boxplot, der den durchschnittlichen Rabatt nach Segment und Region anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/boxplot_3_10.0.png)
    
    Die horizontalen Linien sind abgeflachte Boxplots. Dieser Effekt ergibt sich, wenn Boxplots komplett auf einer einzelnen Markierung beruhen. Mit Boxplots sollen Datendistributionen illustriert werden. Dies kann sich aber als schwierig erweisen, wenn die Daten wie in der aktuellen Ansicht aggregiert sind.
2. Sie können die Kennzahlen disaggregieren, indem Sie Analyse > Kennzahlen aggregieren auswählen. Dadurch wird die Aggregation ein- oder ausgeschaltet. Da Daten in Tableau standardmäßig aggregiert sind, werden die Daten disaggregiert, wenn Sie den Befehl zum ersten Mal auswählen. Weitere Informationen finden Sie unter [So disaggregieren Sie Daten](https://help.tableau.com/current/public/desktop/de-de/calculations_aggregation.htm#DisAggData).
    
    Anstatt einer einzelnen Markierung für jede Spalte werden nun viele Markierungen in der Ansicht angezeigt, und zwar eine Markierung pro Zeile in der Datenquelle:
    
    ![Ein Boxplot, der die Rabatte nach Segment und Region zeigt.](/tableau/current/de-de/public/desktop/de-de/Img/boxplot_4_10.0.png)
    
    Die Ansicht zeigt nun die gewünschten Informationen an. Die restlichen Schritte sorgen dafür, dass die Ansicht leichter lesbar ist und übersichtlicher wirkt.
3. Klicken Sie auf die Schaltfläche Vertauschen ![Schaltfläche „Achsen tauschen“.](/tableau/current/de-de/public/desktop/de-de/Img/environ_swap.png), um die Achsen zu vertauschen. Die Boxplots verlaufen nun von links nach rechts:
    
    ![Ein Boxplot, der die Rabatte nach Segment und Region zeigt.](/tableau/current/de-de/public/desktop/de-de/Img/boxplot_5_10.0.png)
4. Klicken Sie mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf die untere Achse, und wählen Sie die Option Referenzlinie bearbeiten aus.
5. Wählen Sie im Dialogfeld "Referenzlinien bearbeiten" oder "Box" ein ansprechendes Farbschema aus der Dropdown-Liste Füllung aus.
    
    ![Das Dialogfeld „Boxplot bearbeiten“.](/tableau/current/de-de/public/desktop/de-de/Img/boxplot_6_10.0.png)
    
    Weitere Informationen zu diesen Optionen finden Sie im Abschnitt [Boxplot hinzufügen](https://help.tableau.com/current/public/desktop/de-de/reference_lines.htm#Add_a_Box_Plot) im Artikel **Referenzlinien, Bänder, Verteilungen und Felder**.

Die fertige Ansicht sieht folgendermaßen aus:

![Ein horizontaler Boxplot zeigt die Rabatte nach Segment und Region.](/tableau/current/de-de/public/desktop/de-de/Img/boxplot_7_10.0.png)

Weitere Informationen zu Boxplots finden Sie unter [Referenzlinien, -bänder, -verteilungen und -felder](https://help.tableau.com/current/public/desktop/de-de/reference_lines.htm).