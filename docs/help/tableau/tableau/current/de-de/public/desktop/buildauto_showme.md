---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e29df14d60325687d55570913df949f5a267aa8aa327a38ce6fea2020819a2a8
title: Verwenden von "Zeig es mir!" zum Starten einer Ansicht
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/buildauto_showme.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/buildauto_showme.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b5293ab6e227bce7713c83a5c7b8fd00eec57ece77226e48139bf2251771e05a
description: Use Show Me to automatically create a chart type from the fields you select in the Data pane.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Verwenden von "Zeig es mir!" zum Starten einer Ansicht

"Zeig es mir" erstellt eine Ansicht auf Grundlage der Felder, die bereits in der Ansicht verwendet werden, und der Felder, die Sie im Fenster "Daten" ausgewählt haben. Zum Aufrufen der Funktion „Zeig es mir!“ klicken Sie in der Symbolleiste auf Zeig es mir! ![Schaltfläche „Zeig es mir!“ in der Symbolleiste](/tableau/current/de-de/public/desktop/de-de/Img/environ_showmebutton.png).

## Starten einer Ansicht auf Grundlage der von Ihnen ausgewählten Felder

Um „Zeig es mir!“ zu verwenden, wählen Sie im Datenbereich die zu Felder aus, die Sie analysieren möchten, und wählen Sie dann im Bereich „Zeig es mir!“ den Typ von Visualisierung aus, die Sie erstellen möchten. Tableau wertet die ausgewählten Felder automatisch aus und schlägt mehrere Arten von Ansichten vor, die für diese Felder geeignet sind.

1. Wählen Sie im Bereich Daten die Felder aus, die analysiert werden sollen. Halten Sie die Strg-Taste (Befehlstaste auf einem Mac) für die Mehrfachauswahl gedrückt.
    
    ![Ein Datenbereich mit einer Liste von Dimensionen und Kennzahlen.](/tableau/current/de-de/public/desktop/de-de/Img/showme1_10.0.png)
2. Wählen Sie im Bereich Zeig es mir den zu erstellenden Ansichtstyp aus.
    
    ![Das Menü „Vorschau anzeigen“ mit verschiedenen Diagrammtypen.](/tableau/current/de-de/public/desktop/de-de/Img/showme3.png)
    
    Wenn Sie den Mauszeiger über jeden Visualisierungstyp bewegen, wird eine Beschreibung mit den Mindestanforderungen für jeden Visualisierungstyp angezeigt. In diesem Beispiel haben wir „Gestapelte Balken“ ausgewählt.
3. Tableau erstellt automatisch eine Ansicht der Daten.
    
    ![Gestapelte Balkendiagramme veranschaulichen Umsatz und Gewinn in den Regionen von 2011 bis 2014.](/tableau/current/de-de/public/desktop/de-de/Img/showme2.png)

## Starten einer Ansicht auf Grundlage von Feldern aus Ihrer Datenquelle

Ab Version 25.2 kann Ihnen Tableau helfen, eine Visualisierung zu erstellen, die Felder aus Ihrer Datenquelle verwendet – selbst wenn Ihr Arbeitsblatt nur wenige bis gar keine Daten enthält. Stellen Sie nur sicher, dass Ihre Datenquelle im Datenbereich ausgewählt ist.

Wählen Sie den Typ von Visualisierung aus, die Sie erstellen möchten, und wählen Sie dann Für mich auswählen aus.  
  
![](/tableau/current/de-de/public/desktop/de-de/Img/showme_chooseforme.png)

Tableau erstellt automatisch eine Visualisierung unter Verwendung der Felder aus Ihrer Datenquelle. Sie können Felder manuell in die Visualisierung ziehen und so die Ansicht weiter ausarbeiten.

## Erstellen eines Liniendiagramms mit „Zeig es mir!“

In diesem Beispiel erstellen Sie ein Liniendiagramm, das den Gewinn als Funktion der Zeit anzeigt, mithilfe der Funktion Zeig es mir!.

1. Wählen Sie **\[Bestelldatum\]** und **Gewinn** im Bereich Daten aus. Halten Sie beim Auswählen der Felder die Strg-Taste (Befehlstaste auf einem Mac) gedrückt.
2. Falls die Karte Zeig es mir! noch nicht angezeigt wird, klicken Sie in der Symbolleiste auf Zeig es mir!
3. Im Bereich Zeig es mir! wird der von Tableau vorgeschlagene Ansichtstyp mit einem orangefarbenen Rahmen angezeigt.
    
    ![„Zeig es mir!“-Bereich mit ausgewähltem Liniendiagrammtyp.](/tableau/current/de-de/public/desktop/de-de/Img/example6c.png)
    
    Da eine Datumsdimension und eine Kennzahl ausgewählt wurden, schlägt Tableau die Erstellung einer Linienansicht vor. Mit einer Linie lassen sich Kennzahlen in der Regel am besten über einen bestimmten Zeitraum hinweg darstellen.

Die Ansicht unten zeigt das resultierende Diagramm. Jeder Punkt auf der Linie zeigt die Summe des Gewinns für das entsprechende Jahr.

![Ein Liniendiagramm, das den Gewinnanstieg im Laufe der Zeit darstellt.](/tableau/current/de-de/public/desktop/de-de/Img/example6d_10.0.png)

Die Punkte werden einfacher sichtbar, wenn Sie auf die Schaltfläche Markierungsbeschriftungen anzeigen in der Symbolleiste klicken.

![Ein Liniendiagramm, das das Gewinnwachstum im Zeitverlauf mit Datenpunkten darstellt, die mit Gewinnen in Dollar gekennzeichnet sind.](/tableau/current/de-de/public/desktop/de-de/Img/example6e_10.0.png)

## Erstellen eines Streudiagramms mit „Zeig es mir!“

In diesem Beispiel erstellen Sie mithilfe der Funktion Zeig es mir! ein Streudiagramm, das den Umsatz im Vergleich zum Gewinn für die einzelnen Produkte und Kunden anzeigt.

1. Wählen Sie die Dimensionsfelder **Kundenname** und **Produktname** und die Kennzahlfelder **Gewinn** und **Umsatz** im Bereich Daten aus Sollen mehrere Felder ausgewählt werden, halten Sie beim Auswählen die Strg-Taste (Befehlstaste auf einem Mac) gedrückt.
2. Klicken Sie in der Symbolleiste auf Zeig es mir!.
3. Wählen Sie unter Zeig es mir! den Streudiagrammtyp aus.
    
    ![„Zeig es mir!“-Bereich mit ausgewähltem Streudiagrammtyp.](/tableau/current/de-de/public/desktop/de-de/Img/example7c.png)

Tableau erstellt ein Streudiagramm mit den ausgewählten Feldern. Sie können Felder manuell in die Visualisierung ziehen und so die Ansicht weiter ausarbeiten.

![Ein Streudiagramm, das den Zusammenhang zwischen Gewinn und Umsatz veranschaulicht.](/tableau/current/de-de/public/desktop/de-de/Img/example7d_10.0.png)