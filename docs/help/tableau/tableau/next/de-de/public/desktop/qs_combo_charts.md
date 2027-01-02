---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee83f6c2d2291ff983f1a7b79c4b0f412d26aab4e427a453c293ce4a9bdb8404
title: "Schnellstart: Kombinationsdiagramme"
collection: tableau
version: next
locale: de-de
portal_url: https://docs.salesforce.com/tableau/next/de-de/public/desktop/qs_combo_charts.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/de-de/qs_combo_charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 63752dc4e6a46d5a5b3f4f5f9390b5988a11bf53f7984120dc22449ade9bfc0b
description: "Quick start: build a combination chart using multiple mark types."
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen eines Kombinationsdiagramms

Kombinationsdiagramme sind Ansichten mit mehreren Markierungstypen in derselben Visualisierung. Sie können z. B. die Summe des Gewinns in Form von Balken anzeigen, durch die quer eine Linie verläuft, die die Summe des Umsatzes anzeigt. Sie können Kombinationsdiagramme auch dazu verwenden, um mehrere Detailebenen in derselben Ansicht anzuzeigen. Sie können beispielsweise ein Liniendiagramm mit einzelnen Linien verwenden, die den über die Zeit erzielten durschschnittlichen Umsatz für jedes Kundensegment anzeigen, während eine weitere Linie den kombinierten Mittelwert für alle Kundensegmente angibt.

Führen Sie die folgenden Schritte aus, um ein Kombinationsdiagramm zu erstellen:

1. Verbinden Sie sich mit der Datenquelle „Beispiel - Superstore“ (bei Bedarf können Sie diese von der Tableau Public-Beispieldatenseite herunterladen).
2. Navigieren Sie zu einem neuen Arbeitsblatt.
3. Ziehen Sie das Feld Bestelldatum aus dem Bereich **Daten** in den Spalten\-Container.
4. Klicken Sie im Spalten-Container mit der rechten Maustaste auf JAHR(Bestelldatum), und wählen Sie Monat aus.
    
    ![Filtermenü mit ausgewählter und hervorgehobener Option „Monat“.](/tableau/next/de-de/public/desktop/de-de/Img/area_charts1.2.png)
5. Ziehen Sie den Wert Umsatz aus dem Bereich **Daten** in den Container Zeilen.
6. Ziehen Sie den Wert Gewinn aus dem Bereich **Daten** in den Container Zeilen und platzieren Sie ihn rechts neben dem Wert SUMME(Umsatz).
7. Klicken Sie im Container "Zeilen" mit der rechten Maustaste auf SUMME(Umsatz) und wählen Sie Doppelachse aus.
    
    ![Ein Liniendiagramm mit erweitertem Kontextmenü und ausgewählter Option „Doppelachse“.](/tableau/next/de-de/public/desktop/de-de/Img/combo_chart3.png)
    
    Die Ansicht wird aktualisiert. Auf der Karte "Markierungen" wird unter "Farbe" der Eintrag "Kennzahlnamen" hinzugefügt, um die Linien voneinander zu unterscheiden.
    
    ![Eine Visualisierung eines Liniendiagramms, das Gewinn und Umsatz nach Monaten anzeigt, wobei der Gewinn in Blau und der Umsatz in Orange dargestellt werden.](/tableau/next/de-de/public/desktop/de-de/Img/combo_chart2.png)
    
    **Hinweis**: Einige Markierungen können hinter anderen ausgeblendet werden. Um die Markierungen in den Vordergrund oder Hintergrund zu bewegen, klicken Sie mit der rechten Maustaste auf eine Achse in der Visualisierung und wählen Sie die Option Markierungen in den Hintergrund bewegen oder Markierungen in den Vordergrund bewegen.
8. Klicken Sie auf der Karte "Markierungen" für die SUMME(Gewinn) auf die Dropdown-Liste "Markierungstyp" und wählen Sie Balken aus.
    
    ![Markierungskarte mit ausgewählter Markierung „Summe der Gewinne“ und einem erweiterten Dropdown-Menü mit ausgewählter Balkendiagrammoption.](/tableau/next/de-de/public/desktop/de-de/Img/combo_chart4.png)
9. Klicken Sie in der Visualisierung mit der rechten Maustaste auf die Achse Gewinn und wählen Sie die Option Achse synchronisieren aus.
    
    ![Balkendiagramm mit erweitertem Kontextmenü und ausgewählter Option „Achsen synchronisieren“.](/tableau/next/de-de/public/desktop/de-de/Img/combo_chart5.png)
    
    Die aktualisierte Ansicht sieht folgendermaßen aus:
    
    ![Eine Visualisierung, die Gewinn und Umsatz nach Monaten anzeigt, wobei der Gewinn in blauen Balken und der Umsatz in einer orangefarbenen Linie dargestellt wird.](/tableau/next/de-de/public/desktop/de-de/Img/combo_chart6.png)