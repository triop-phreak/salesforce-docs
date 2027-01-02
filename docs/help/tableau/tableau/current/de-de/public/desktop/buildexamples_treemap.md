---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d27497ce45b3ab098e3bf4121a223d687061900afb7a0b70abbe7d8b379d6650
title: Erstellen einer Baumkarte
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/buildexamples_treemap.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/buildexamples_treemap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 828a881e690f0d25e49767028776219dbdb2a28b1acbe570c40ccb0aa2b8abc7
description: Build a treemap to display data as nested rectangles sized and colored by measures.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen einer Baumkarte

Verwenden Sie Baumkarten, um Daten als verschachtelte Rechtecke darzustellen. Sie verwenden Dimensionen, um die Struktur der Baumkarte zu definieren, und Kennzahlen, um die Größe oder Farbe der einzelnen Vierecke zu definieren. Baumkarten sind eine relativ einfache Art der Datenvisualisierung. Sie bieten Einblicke in einem optisch ansprechenden Format.

Einfache Blöcke zum Erstellen einer Baumkarte sind folgende:

- **Markierungstyp**: Automatisch oder Quadratisch
- **Farbe**: Dimension oder Kennzahl
- **Größe**: Kennzahl
- **Beschriftung** oder Detail: Dimension(en)

Um eine Baumkarte zu erstellen, die die aggregierten Gesamtumsätze produktkategorieübergreifend anzeigt, müssen Sie die folgenden Schritte befolgen.

1. Verbinden Sie sich mit der Datenquelle Beispiel - Superstore (bei Bedarf können Sie diese von der [Tableau Public-Beispieldatenseite](https://public.tableau.com/de-de/app/learn/sample-data) herunterladen).
2. Ziehen Sie die Dimension Unterkategorie auf Spalten.
    
    Es wird eine horizontale Achse mit den Produktkategorien angezeigt.
3. Ziehen Sie die Kennzahl Sales auf Zeilen.
    
    Tableau aggregiert die Kennzahl als eine Summe und erstellt eine vertikale Achse, was ein Balkendiagramm ergibt. Dies ist der Standarddiagrammtyp, wenn sich eine Dimension im Container Spalten und eine Kennzahl im Container Zeilen befindet.
4. Klicken Sie auf der Symbolleiste auf Zeig es mir!, und wählen Sie dann den Diagrammtyp "Baumkarte" aus.
    
    ![Ein Tool zur Diagrammauswahl, das den Diagrammtyp „Treemap“ hervorhebt.](/tableau/current/de-de/public/desktop/de-de/Img/tree_1.png)
    
    In Tableau wird folgende Baumkarte angezeigt:
    
    ![Eine Treemap veranschaulicht die Verkäufe in verschiedenen Unterkategorien von Bürobedarf und hebt Telefone und Stühle als Topseller hervor.](/tableau/current/de-de/public/desktop/de-de/Img/tree_2_10.0.png)
    
    Bei dieser Baumkarte werden sowohl die Größe der Rechtecke als auch ihre Farbe durch den Wert im Feld Sales bestimmt. Je größer die Summe der Umsätze für jede Kategorie, desto dunkler und größer ist das dazugehörige Feld.
5. Ziehen Sie die Dimension Versandart auf Farbe auf der Karte Markierungen. In der neuen Ansicht wird über Versandart die Farbe der Rechtecke festgelegt, die dementsprechend vier verschiedenen Bereichen zugeordnet werden. Umsatz legt die Größe der Rechtecke fest:
    
    ![Ein Treemap-Diagramm, das die Verkäufe in verschiedenen Produktunterkategorien anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/tree_3_10.0.png)
6. Es gibt noch eine weitere Option zum Ändern der Baumkarte: Klicken Sie auf die Schaltfläche **Rückgängig**, um Versandart aus der Ansicht zu entfernen.
7. Ziehen Sie die Kennzahl Gewinn auf Farbe auf der Karte Markierungen. Jetzt wird die Farbe der Rechtecke anhand von Gewinn und die Größe anhand von Umsatz bestimmt:
    
    ![Ein Treemap-Diagramm, das Produktunterkategorien nach ihrem Gesamtgewinn anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/tree_4_10.0.png)

Bei Baumkarten sind die Bereiche Größe und Farbe wichtige Elemente. Sie können Kennzahlen in den Bereichen Größe und Farbe platzieren, aber eine Platzierung einer Kennzahl an einer anderen Stelle hat keine Auswirkungen. Baumkarten können beliebig viele Dimensionen enthalten, einschließlich einer oder sogar zwei im Bereich Farbe. Das Hinzufügen von weiteren Dimensionen führt jedoch dazu, dass die Karte in immer mehr kleinere Rechtecke aufgebrochen wird. Informationen dazu, wie zwei Dimensionen im Bereich Farbe in einer Baumkarte platziert werden, finden Sie unter [Beispiel – Mehrere Felder unter "Farbe"](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_markproperties_color_ex1.htm).