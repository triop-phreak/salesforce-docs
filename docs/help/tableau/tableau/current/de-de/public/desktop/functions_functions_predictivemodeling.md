---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9bed74d2c919d3f44ac2e15d249829e9ce747cceb68a38b669eef93a33311580
title: Funktionen zum prädiktiven Modellieren
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/functions_functions_predictivemodeling.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/functions_functions_predictivemodeling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ef340467967afabdd7bfde7cacd5b17ab37ac2c8cc950fa53daeee207a5dc254
description: Reference for predictive modeling functions MODEL_PERCENTILE and MODEL_QUANTILE.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Funktionen zum prädiktiven Modellieren

In diesem Artikel werden Funktionen zum prädiktiven Modellieren sowie deren Nutzen in Tableau vorgestellt. Außerdem wird anhand eines Beispiels veranschaulicht, wie Tabellenberechnungen mit den Funktionen zum prädiktiven Modellieren erstellt werden können.

## Wozu dienen die Funktionen zum prädiktiven Modellieren?

Funktionen zum prädiktiven Modellieren können Ihnen helfen, mithilfe von [Tabellenberechnungen](https://help.tableau.com/current/pro/desktop/de-de/calculations_tablecalculations.htm) schnell Vorhersagen zu generieren, die wie Daten bearbeitet, visualisiert und exportiert werden können.

Zuvor müssen Sie möglicherweise Tableau mit R und Python integrieren, um fortgeschrittene statistische Berechnungen durchzuführen und in Tableau zu visualisieren. Dann können Sie Ziele und Prädiktoren auswählen, indem Sie die Variablen aktualisieren und mehrere Modelle mit unterschiedlichen Kombinationen von Prädiktoren visualisieren. Die Daten können auf allen Detailebenen gefiltert, aggregiert und transformiert werden, wobei Eingaben und Vorhersagen automatisch neu berechnet werden, um den Daten in der Ansicht zu entsprechen.

Weitere Informationen zu prädiktiven Modellierungsfunktionen in Tableau finden Sie unter [Funktionsweise der Vorhersagemodellierungsfunktionen in Tableau](https://help.tableau.com/current/public/desktop/de-de/predictions_overview.htm)

## In Tableau verfügbare Vorhersagemodellierungsfunktionen

### MODEL\_PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MODEL_PERCENTILE(
							<br>model_specification (optional),
							<br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>Definition</td><td>Gibt die Wahrscheinlichkeit (zwischen 0 und 1) zurück, dass der erwartete Wert kleiner oder gleich der beobachteten Markierung ist, die durch den Zielausdruck und andere Prädiktoren definiert wird. Dies ist die A-Posteriori-Verteilungsfunktion oder kumulative Verteilungsfunktion (CDF, Cumulative Distribution Function).</td></tr><tr><td>Beispiel</td><td><pre>MODEL_PERCENTILE( SUM([Sales]),COUNT([Orders]))</pre></td></tr></tbody></table>

### MODEL\_QUANTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MODEL_QUANTILE(
						<br>model_specification (optional), 
						<br>quantile, 
					    <br>target_expression,
						<br>predictor_expression(s))</code></td></tr><tr><td>Definition</td><td>Gibt einen numerischen Zielwert innerhalb des wahrscheinlichen Bereichs zurück, der durch den Zielausdruck und andere Prädiktoren bei einem angegebenen Quantil definiert wird. Dies ist das A-Posteriori-Quantil.</td></tr><tr><td>Beispiel</td><td><pre>MODEL_QUANTILE(0.5, SUM([Sales]), COUNT([Orders]))</pre></td></tr></tbody></table>

## Erstellen einer prädiktiven Berechnung

Sehen Sie sich die nachfolgenden Schritte an, um mehr über das Erstellen einer einfachen prädiktiven Berechnung mithilfe der Funktion MODEL\_QUANTILE zu erfahren. Ein detaillierteres Beispiel finden Sie unter [Beispiel – Untersuchen der weiblichen Lebenserwartung mit Vorhersagemodellierungsfunktionen](https://help.tableau.com/current/public/desktop/de-de/predictions_example.htm).

### Schritt 1: Erstellen einer Visualisierung

1. Stellen Sie in Tableau Desktop eine Verbindung zur standardmäßig in Tableau enthaltenen gespeicherten Datenquelle **Beispiel – Superstore** her.
2. Navigieren Sie zu einem Arbeitsblatt.
3. Ziehen Sie aus dem Bereich **Daten** die Dimension Bestelldatum in den Spalten-Container.
4. Öffnen Sie das Kontextmenü der Maßnahme, um die Listenebene in Monat und Jahr zu ändern:
    
    ![Ein Dropdown-Menü mit verschiedenen Optionen für das Datumsformat.](/tableau/current/de-de/public/desktop/de-de/Img/predict-pill-list-level.png)
5. Ziehen Sie Umsätze in den Zeilen-Container.

### Schritt 2: Erstellen des berechneten Felds

1. Klicken Sie oben, um das Menü Analyse zu öffnen, und wählen Sie dann Berechnetes Feld erstellen aus.
2. Gehen Sie im "Berechnungseditor" wie folgt vor:

- Benennen Sie die Berechnung: **Vorhergesagter Medianumsatz**.
- Geben Sie die folgende Formel ein:
    
    MODEL\_QUANTILE(0.5, SUM(\[Sales\]),ATTR(DATETRUNC('month', \[Order Date\])))
    
    Denken Sie daran: Die MODEL\_QUANTILE-Funktion nimmt ein bestimmtes Quantil und sagt Werte basierend auf den von Ihnen eingegebenen Prädiktoren voraus.
    
    Lassen Sie uns dies aufschlüsseln:
    
    - In diesem Fall ist das Quantil 0,5, was den Median vorhersagt.
    - Wir möchten den Umsatz vorhersagen, daher lautet der Zielausdruck SUM(\[Sales\]).
    - Wir möchten die Vorhersage auf der früheren Leistung basieren, also schließen wir das Datum als Prädiktor ein, was das letzte Argument in der Berechnung ist.

4. Klicken Sie auf OK, wenn Sie fertig sind.

Die Vorhersageberechnung wird nun als berechnetes Feld im Datenbereich hinzugefügt.

### Schritt 3: Hinzufügen der Vorhersageberechnung zur Ansicht

1. Ziehen Sie die Vorhersageberechnung in den Zeilen-Container rechts von SUM(Sales).
2. Klicken Sie mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Control-Taste) auf die Maßnahme und wählen Sie Doppelachse aus.
3. Wenn Sie die beiden Achsen in einem Diagramm mit Doppelachse ausrichten möchten, um den gleichen Maßstab verwenden zu können, klicken Sie mit der rechten Maustaste (Strg + Mausklick auf einem Mac) auf die sekundäre Achse (in diesem Fall Vorhergesagter Medianumsatz) und wählen Sie vAchse synchronisieren aus. Dadurch wird der Maßstab der beiden Achsen ausgerichtet.

![Ein Liniendiagramm, in dem der prognostizierten Medianumsatz mit dem tatsächlichen Umsatz von 2017 bis 2021 verglichen wird.](/tableau/current/de-de/public/desktop/de-de/Img/viz-with-prediction.png)

Mehr gibt es dazu nicht zu sagen. Informationen dazu, wie Sie eine Datumsachse erweitern und die Zukunft vorhersagen können, finden Sie unter [Vorhersagemodellierungsfunktionen in Zeitreihenvisualisierungen](https://help.tableau.com/current/public/desktop/de-de/predictions_future.htm).

## Regeln für Vorhersageberechnungen

- Sie können keine aggregierten und nicht aggregierten Argumente mischen. Wenn der Zielausdruck ein Aggregat ist, muss es auch der Prädiktor sein.
- Die Funktionen eignen sich am besten zur Vorhersage von Werten für einzelne Datensätze in Visualisierungen, bei denen jede Markierung eine diskrete Einheit darstellt, wie z. B. eine Person, ein Produkt, einen Verkauf usw.
- Die Funktionen werden am besten zur Vorhersage von Werten für aggregierte Zielausdrücke unter Verwendung von SUM und COUNT verwendet.
- Es wird nicht empfohlen, Werte für aggregierte Zielausdrücke mithilfe von AVG, MEDIAN, MIN oder MAX vorherzusagen.
- Die Funktionen sollten Prädiktoren verwenden, die auf der gleichen Detailebene oder höher als die Visualisierung sind.