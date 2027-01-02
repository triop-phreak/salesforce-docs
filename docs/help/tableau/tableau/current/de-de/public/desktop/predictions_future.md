---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7f5777e6ee4b862a456099a1ce43109d56b64d95156424815c495b492ccf594a
title: Vorhersagemodellierungsfunktionen in Zeitreihenvisualisierungen
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/predictions_future.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/predictions_future.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47ba026627712551061d5e927f6ba131266c6545afe174aac3e2c7e8fc2a801c
description: Use predictive modeling functions to make predictions for future dates in time series.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Vorhersagemodellierungsfunktionen in Zeitreihenvisualisierungen

In diesem Dokument werden die erforderlichen Schritte zum Erweitern einer Zeitachse in die Zukunft beschrieben, damit Sie mithilfe von Vorhersagemodellierungsfunktionen Vorhersagen für zukünftige Datumsangaben treffen können.

Folgen Sie dem Beispiel unten, um zu erfahren, wie Sie dabei vorgehen.

## Schritt 1: Erstellen einer Visualisierung

1. Stellen Sie in Tableau Desktop eine Verbindung zur standardmäßig in Tableau enthaltenen gespeicherten Datenquelle Beispiel – Superstore her.
2. Navigieren Sie zum Arbeitsblatt Blatt1.
3. Ziehen Sie aus dem Bereich "Daten" die Dimension Bestelldatum in den Spalten-Container.
4. Öffnen Sie das Kontextmenü der Maßnahme, um die Listenebene in Monat und Jahr zu ändern:
    
    ![Kontextmenü "Kennzahl"](/tableau/current/de-de/public/desktop/de-de/Img/predict-pill-list-level.png)
5. Ziehen Sie Gewinn in den Container "Zeilen".

## Schritt 2: Erstellen einer Vorhersageberechnung

1. Klicken Sie oben, um das Menü Analyse zu öffnen, und wählen Sie dann Berechnetes Feld erstellen aus.
2. Gehen Sie im "Berechnungseditor" wie folgt vor:
    
    - Benennen Sie die Berechnung: **Quantil für durchschnittliche Gewinnvorhersage**.
    - Geben Sie die folgende Formel ein:
    
    `MODEL_QUANTILE(0.5, SUM([Profit]),ATTR(DATETRUNC('month', [Order Date])))`
    
    Die MODEL\_QUANTILE-Funktion verwendet ein bestimmtes Quantil und sagt Werte basierend auf den von Ihnen eingegebenen Prädiktoren voraus. In diesem Fall ist das Quantil 0,5, was den Median vorhersagt. Wir möchten den Gewinn vorhersagen, also lautet der Zielausdruck SUM(\[Profit\]). Da die Vorhersage auf der vergangenen Leistung basieren soll, müssen wir das Datum als Prädiktor einbeziehen.
    
    **Hinweis**: Bei den Vorhersagemodellierungsfunktionen können Sie keine aggregierten und nicht aggregierten Argumente mischen. Da der Zielausdruck ein Aggregat sein muss, gilt dies auch für den Prädiktor. In diesem Fall haben wir ATTR(DATETRUNC('month', \[Order Date\])) verwendet. Weitere Informationen zur Verwendung von ATTR-Funktionen finden Sie unter [Verwenden der Attribut(ATTR)-Funktion](https://kb.tableau.com/articles/howto/when-to-use-the-attribute-attr-function?lang=de-de).
3. Klicken Sie auf OK, wenn Sie fertig sind.
    
    Die Vorhersageberechnung wird nun als berechnetes Feld im Datenbereich hinzugefügt.

## Schritt 3: Hinzufügen der Vorhersageberechnung zur Ansicht

1. Ziehen Sie die Vorhersageberechnung in den Zeilen-Container rechts neben SUM(Profit).
2. Klicken Sie mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Control-Taste) auf die Maßnahme und wählen Sie Doppelachse aus.
3. Wenn Sie die beiden Achsen in einem Diagramm mit Doppelachse ausrichten möchten, um den gleichen Maßstab verwenden zu können, klicken Sie mit der rechten Maustaste (Ctrl + Mausklick auf einem Mac) auf die sekundäre Achse (in diesem Fall **Quantil für durchschnittliche Gewinnvorhersage**), und wählen Sie Achse synchronisieren aus. Dadurch wird der Maßstab der beiden Achsen ausgerichtet.
    
    ![Liniendiagramm mit Gewinnlinie und Vorhersagekurve](/tableau/current/de-de/public/desktop/de-de/Img/predict-future-rev1.png)

## Schritt 4: Erweitern des Datumsbereichs und Verdichten der Daten

Der letzte Schritt besteht darin, die horizontale Achse in die Zukunft zu erweitern, sodass Sie Markierungen über den aktuellen Datumsbereich hinaus hinzufügen können.

1. Öffnen Sie dazu einfach das Kontextmenü des Felds MONTH(Order Date) und wählen Sie Datumsbereich erweitern aus.
2. Im Dialogfeld "Datumsbereich erweitern", erweitern Sie die Achse um 16 Monate:
    
    ![Dialogfeld "Datumsbereich erweitern"](/tableau/current/de-de/public/desktop/de-de/Img/predict-future-rev2.png)
    
    Tableau hat die Ansicht automatisch aktualisiert, indem die horizontale Achse erweitert wurde, und integriert Vorhersagen zu diesen zukünftigen Datumsangaben:
    
    ![Liniendiagramm mit in die Zukunft verlängerter Datumsachse](/tableau/current/de-de/public/desktop/de-de/Img/predict-future-rev3.png)
    
    Beachten Sie, dass sich die blaue Gewinnlinie nicht bis zum Ende des Diagramms erstreckt. Die orangefarbene Linie, die die Vorhersageberechnung darstellt, Quantil für durchschnittliche Gewinnvorhersage, _erstreckt_ sich jedoch bis zum Ende des Diagramms. Die Berechnung der Gewinnprognose anhand von zukünftigen Daten ist ein Beispiel für die Datenverdichtung, die auftritt, wenn Tableau zusätzliche Markierungen in der Ansicht erstellt, [um fehlende Werte zu kompensieren](https://help.tableau.com/current/pro/desktop/de-de/missing_values.htm). Der zugrunde liegenden Datenquelle werden keine Daten hinzugefügt. Es werden lediglich Markierungen generiert und der Ansicht hinzugefügt.

**Hinweis:** Wenn Sie einen Datumsbereich in die Zukunft erweitern, aktiviert Tableau automatisch die Option Eigenschaften aus fehlenden Werten ableiten im Menü Analyse. Dadurch wird sichergestellt, dass die Vorhersageberechnung an den fehlenden Werte arbeitet. Weitere Einzelheiten zu dieser Menüoption finden Sie unter [Prädiktive Modellierung mit generierten Markierungen](https://help.tableau.com/current/public/desktop/de-de/predictions_generated_marks.htm).  
  
Weitere Informationen zur Datenverdichtung finden Sie in diesem [Beitrag zur Datenverdichtung](https://www.dataplusscience.com/DataDensification.html) (Data Densification Using Domain Completion and Domain Padding) aus [Data + Science](https://www.dataplusscience.com/index.html).