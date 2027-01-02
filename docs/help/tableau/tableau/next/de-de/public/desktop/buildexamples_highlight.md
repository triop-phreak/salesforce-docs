---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 88c22f98dacb6c705b471f61770c6a2209a544e999ff8f76693fcaf13e7a907c
title: Erstellen einer Hervorhebungstabelle oder Heatmap
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/public/desktop/buildexamples_highlight.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/de-de/buildexamples_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09b4e0f9506b4f645221148772b279d49c7dcfc32a319dcea5b6165f4db9ac3a
description: Build a highlight table or heat map to compare categorical data using color and cell size.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen einer Hervorhebungstabelle oder Heatmap

Verwenden Sie Hervorhebungstabellen, um kategoriale Daten durch eine farbliche Hervorhebung zu vergleichen.

In Tableau erstellen Sie eine Hervorhebungstabelle, indem Sie eine oder mehrere Dimensionen in dem Container Spalten und eine oder mehrere Dimensionen in dem Container Zeilen platzieren. Anschließend wählen Sie den Markierungstyp Square aus und platzieren eine für Sie relevante Kennzahl in dem Container Farbe.

Sie können diese grundlegende Hervorhebungstabelle durch Festlegen von Größe und Form der Tabellenzellen verbessern, um eine Heatmap zu erstellen.

Zum Erstellen einer Hervorhebungstabelle, um herauszufinden, wie sich der Gewinn über Regionen, Produktunterkategorien und Kundensegmente hinweg unterscheidet, müssen Sie die folgenden Schritte befolgen:

1. Verbinden Sie sich mit der Datenquelle Beispiel - Superstore (bei Bedarf können Sie diese von der [Tableau Public-Beispieldatenseite](https://public.tableau.com/de-de/app/learn/sample-data) herunterladen).
2. Ziehen Sie die Dimension Segment zu Spalten.
    
    In Tableau werden Kopfzeilen mit Beschriftungen erstellt, die aus den Namen der Dimensionselemente abgeleitet sind.
3. Ziehen Sie die Dimensionen Region und Unterkategorie auf Zeilen. Legen Sie dabei Unterkategorie rechts neben Region ab.
    
    Sie verfügen nun über eine verschachtelte Tabelle der kategoriale Daten (d. h., die Dimension Unterkategorie ist innerhalb der Dimension Region verschachtelt).
4. Ziehen Sie die Kennzahl Gewinn auf Farbe auf der Karte Markierungen.
    
    Tableau aggregiert die Kennzahl als Summe. Die Farblegende spiegelt den fortlaufenden Datenbereich wider.
    
    ![Eine Heatmap, die den Gewinn über Segmente, Regionen und Unterkategorien hinweg anzeigt.](/tableau/next/de-de/public/desktop/de-de/Img/heat_6.png)
    
    In dieser Ansicht werden nur Daten für die Region "Zentral" angezeigt. Blättern Sie nach unten, um auf Daten für andere Regionen zuzugreifen.
    
    In der Region „Zentral“ sind Kopierer die ertragreichste Unterkategorie, während Hefter und Geräte den geringsten Gewinn erbringen.
5. Klicken Sie auf Farbe auf der Karte Markierungen, um die Konfigurationsoptionen anzuzeigen. Wählen Sie in der Dropdown-Liste Rahmen ein mittleres Grau für die Zellenränder aus, wie in der folgenden Abbildung dargestellt. Die einzelnen Zellen in der Ansicht sind nun einfacher zu erkennen:
    
    ![Aktualisierte Heatmap mit mittelgrauer Farbe für die Zellenränder.](/tableau/next/de-de/public/desktop/de-de/Img/heat_8.png)
6. Die Standard-Farbpalette ist "Orange-blau auseinanderlaufend". Die Palette „Rot-schwarz auseinanderlaufend“ ist möglicherweise besser für den Gewinn geeignet. Gehen Sie wie folgt vor, um die Farbpalette zu ändern und die Farben mehr voneinander abzugrenzen:
    
    - Zeigen Sie mit der Maus auf die Farblegende SUM(Gewinn), klicken Sie anschließend auf den angezeigten Dropdown-Pfeil und wählen Sie die Option Farben bearbeiten aus.
    - Wählen Sie im Feld Palette des Dialogfelds Farben bearbeiten die Option Rot-schwarz auseinanderlaufend aus der Dropdown-Liste aus.
    - Wählen Sie das Kontrollkästchen Vollständigen Farbbereich verwenden aus, und klicken Sie dann nacheinander auf Anwenden und OK.
        
        ![Ein Farbpalettenfenster mit einer rot-schwarz divergierenden Farbskala. Die Farbskala reicht von minus 5.300 $ bis 12.790 $. Die Option „Gesamten Farbbereich verwenden“ ist ausgewählt.](/tableau/next/de-de/public/desktop/de-de/Img/heat_10.png)
        
        Wenn Sie diese Option aktivieren, weist Tableau sowohl dem Startzahlenwert als auch dem Endzahlenwert eine volle Intensität zu. Wenn der Bereich von -10 bis 100 reicht, wechseln die Schattierungen der Farbe, die den negativen Bereich darstellt, viel schneller als bei der Farbe, die den positiven Bereich darstellt.
        
        Wenn Sie die Option Vollständigen Farbbereich verwenden nicht aktivieren, weist Tableau die Farbintensität so zu, als ob der Bereich von -100 bis 100 reichen würde. Dadurch wird die Schattierung auf beiden Seiten von null auf die gleiche Weise verändert. Dieser Effekt bewirkt, dass die Farbkontraste in der Ansicht deutlicher hervorgehoben werden.
        
        Weitere Informationen zu den Farboptionen finden Sie im Abschnitt [Farbpaletten und Effekte](https://help.tableau.com/v0.0/public/desktop/de-de/viewparts_marks_markproperties_color.htm).
    
    ![Aktualisierte Ansicht mit divergierender Rot-Schwarz-Farbpalette.](/tableau/next/de-de/public/desktop/de-de/Img/heat_11.png)

## Ändern der Größe zum Erstellen einer Heatmap

1. Ziehen Sie die Kennzahl Umsatz auf Größe auf der Karte Markierungen, um die Größe der Kästchen nach der Kennzahl "Umsatz" einzustellen. Sie können die absoluten Umsatzzahlen (anhand der Größe der Felder) und den Gewinn (anhand der Farbe) gleichzeitig vergleichen.
    
    Die Markierungen sehen zunächst folgendermaßen aus:
    
    ![Eine Ansicht, die anfängliche Boxgrößen anzeigt.](/tableau/next/de-de/public/desktop/de-de/Img/heat_12.png)
2. Um die Markierungen zu vergrößern, klicken Sie auf der Karte Markierungen auf **Größe**, um einen Größen-Schieberegler anzuzeigen:
    
    ![Ein Menü mit Optionen für Farbe, Größe, Beschriftung, Detail und einem Schieberegler. Es gibt zwei Schaltflächen mit der Bezeichnung „SUM(Profit)“ und „SUM(Sales)“.](/tableau/next/de-de/public/desktop/de-de/Img/heat_13.png)
3. Ziehen Sie den Schieberegler nach rechts, bis die Felder in der Ansicht die optimale Größe haben. Die fertige Ansicht sieht folgendermaßen aus:
    
    ![Eine Ansicht mit Kästchen in geänderter Größe.](/tableau/next/de-de/public/desktop/de-de/Img/heat_14.png)