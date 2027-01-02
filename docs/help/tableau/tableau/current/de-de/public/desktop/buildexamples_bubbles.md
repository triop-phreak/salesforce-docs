---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9799d797b7237237df6e78a3b1757336069d58101fe2c624365c1825025db49f
title: Erstellen eines gepackten Blasendiagramms
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/buildexamples_bubbles.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/buildexamples_bubbles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7e26f4293f811fbecf6c8a4a7c58952351221c87103b479cc66435e4698b9513
description: Build a packed bubble chart to show dimensions as circles sized and colored by measures.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines gepackten Blasendiagramms

Verwenden Sie gepackte Blasendiagrammen, um Daten in einem Kreis-Cluster anzuzeigen. Dimensionen definieren die einzelnen Blasen, und Kennzahlen legen die Größe und Farbe der einzelnen Kreise fest.

Einfache Blöcke zum Erstellen eines gepackten Blasendiagramms sind folgende:

- **Markierungstyp**: Kreis
- **Detail**: Dimension
- **Größe**: Kennzahl
- **Farbe**: Dimension oder Kennzahl
- **Beschriftung (optional)**: Dimension oder Kennzahl

Im Folgenden erfahren Sie, wie Sie ein einfaches gepacktes Blasendiagramm mit Umsatz- und Gewinndaten zu verschiedenen Produktkategorien erstellen:

1. Stellen Sie eine Verbindung mit der Datenquelle Beispiel – Superstore her (falls erforderlich, können Sie diese von der Seite [Tableau Public-Beispieldaten](https://public.tableau.com/de-de/app/learn/sample-data) herunterladen).
2. Ziehen Sie die Dimension Kategorie auf Zeilen. Auf einer horizontalen Achse werden Produktkategorien angezeigt.
3. Ziehen Sie die Kennzahl Sales auf Zeilen. Diese Kennzahl wird automatisch als Summe aggregiert, und eine senkrechte Achse wird angezeigt. Tableau erstellt ein Balkendiagramm. Dies ist der standardmäßige Diagrammtyp, wenn sich eine Dimension im Spalten\-Container und eine Kennzahl im Zeilen\-Container befinden.
4. Klicken Sie auf der Symbolleiste auf Zeig es mir!, und wählen Sie dann den Diagrammtyp "Gepackte Blasen" aus.
    
    ![„Zeig es mir“-Bereich mit mehreren Visualisierungstypoptionen. „Gepackte Blasen“ ist ausgewählt und der Text lautet: „Versuchen Sie für gepackte Blasen 1 oder mehr Dimensionen, 1 oder 2 Kennzahlen.“](/tableau/current/de-de/public/desktop/de-de/Img/bubbles_1.png)
    
    Tableau erstellt dieses gepackte Blasendiagramm:
    
    ![Blasendiagramm mit drei separaten Kreisen, die mit den folgenden Kategorien beschriftet sind: Möbel, Bürobedarf und Technologie.](/tableau/current/de-de/public/desktop/de-de/Img/bubbles_2_10.0.png)
5. Ziehen Sie Region auf Detail auf der Karte Markierungen, damit mehr Blasen in der Ansicht erscheinen.
    
    ![Blasendiagramm mit vier separaten Kreisen für jede der folgenden Kategorien: Möbel, Bürobedarf und Technologie.](/tableau/current/de-de/public/desktop/de-de/Img/bubbles_3_10.0.png)

Als Nächstes soll eine weitere Informationsebene zur Ansicht hinzugefügt werden.

1. Ziehen Sie Gewinn auf Farbe auf der Karte Markierungen:
    
    ![Blasendiagramm mit separaten Kreisen, sortiert in die Regionen Ost, Mitte, Süd und West für jede der folgenden Kategorien: Möbel, Bürobedarf und Technologie. Die Blasenfarben variieren, um die Kennzahl „Summe(Gewinn)“ widerzuspiegeln.](/tableau/current/de-de/public/desktop/de-de/Img/bubbles_4_10.0.png)
2. Ziehen Sie Region auf **Beschriftung** auf der Karte Markierungen, damit deutlich wird, wofür die einzelnen Blasen stehen.
    
    ![Blasendiagramm mit vier separaten Kreisen für jede der folgenden Kategorien: Möbel, Bürobedarf und Technologie. Die Blasenfarben variieren, um die Summe (den Gewinn) widerzuspiegeln.](/tableau/current/de-de/public/desktop/de-de/Img/bubbles_5_10.0.png)
    
    Der Umsatz verschiedener Kombinationen aus Region und Kategorie wird anhand der Blasengröße dargestellt. Die Farben der Blasen zeigen den Gewinn: je dunkler das Blau, desto höher der Gewinn.
    
    Informationen zum Formatieren von Markierungsbeschriftungen finden Sie unter [Einblenden, Ausblenden und Formatieren von Markierungsbeschriftungen](https://help.tableau.com/current/public/desktop/de-de/annotations_marklabels_showhideworksheet.htm).

Wenn Sie diese Ansicht weiter ausbauen möchten, können Sie die Farben für Gewinn so bearbeiten, dass negative Gewinne in einer anderen Farbe angezeigt werden. Alternativ dazu können Sie auch ein berechnetes Feld erstellen, in dem der Gewinn geteilt durch den Umsatz (d. h. die Gewinnspanne) dargestellt wird, und dieses dann anstelle des absoluten Gewinns auf Farbe ziehen. Weitere Informationen finden Sie unter [Farbpaletten und Effekte](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_markproperties_color.htm).