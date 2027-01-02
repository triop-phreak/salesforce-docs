---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c11a59e0c28d0e63d6305e777315f1fad21ca09cdfd7c4c0dcc377dc052063f7
title: Erstellen einer Prognose
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/forecast_create.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/forecast_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b88936b6418875efcac6c1e37e763ded9f9ab1adb0f3742e54ab687e150eaa2f
description: Create a forecast in a view using a date dimension and a measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen einer Prognose

Zur Erstellung einer Prognose muss die Ansicht mindestens eine Datumsdimension und eine Kennzahl enthalten.

Klicken Sie zum Aktivieren der Prognose mit der rechten Maustaste (bzw. bei Mac-Computern bei gedrückter Strg-Taste) auf die Visualisierung und wählen Sie Prognose > Prognose anzeigen aus oder wählen Sie Analyse > Prognose > Prognose anzeigen aus.

Jedes der folgenden Beispiele zeigt die Struktur, die für die Erstellung einer Prognose erforderlich ist.

- Das Feld, für das Sie eine Prognose wünschen, befindet sich im Container Zeilen und ein Feld für ein fortlaufendes Datum befindet sich im Container Spalten.
- Das Feld, für das Sie eine Prognose wünschen, befindet sich im Container Spalten, und ein Feld für ein fortlaufendes Datum befindet sich im Container Zeilen.
- Das Feld, für das Sie eine Prognose wünschen, befindet sich entweder im Container Zeilen oder Spalten, und diskrete Datumsangaben befinden sich entweder im Container Zeilen oder Spalten. Mindestens eine der enthaltenen Datumsebenen muss "Jahr" sein.
- Das Feld, für das Sie eine Prognose erstellen möchten, befindet sich auf der Karte "Markierungen". Sätze fortlaufender oder diskreter Daten befinden sich unter Zeilen, Spalten oder Markierungen.

**Hinweis:** Falls keine Datumsdimension vorliegt, können Sie eine Prognose einfügen, wenn die Ansicht ein Dimensionsfeld mit ganzzahligen Werten enthält. Weitere Informationen finden Sie unter [Ausführen von Prognosen ohne Datum in der Ansicht](https://help.tableau.com/current/public/desktop/de-de/forecast_no_date.htm).

Bei aktivierter Prognose schätzt Tableau durch die Visualisierung zusätzlich zu den tatsächlichen historischen Werten zukünftige Werte der Kennzahl. Die geschätzten Prognosewerte werden standardmäßig in einer helleren Schattierung der Farbe angezeigt, die für die historischen Daten verwendet wird:

![Ein Liniendiagramm, das die Verkaufstrends von 2011 bis 2016 darstellt.](/tableau/current/de-de/public/desktop/de-de/Img/forecast.png)

## Vorhersageintervalle

Der schattierte Bereich im Bild oben zeigt das 95%ige Vorhersageintervall für die Prognose. Das heißt, das Modell hat ermittelt, dass der Umsatzwert für den Prognosezeitraum mit 95%iger Wahrscheinlichkeit im schraffierten Bereich liegt. Sie können den Prozentsatz für die Vertrauensebene für die Vorhersagebänder konfigurieren und konfigurieren, ob Vorhersagebänder in der Prognose vorhanden sind. Verwenden Sie dazu die Einstellung Vorhersageintervalle anzeigen im Dialogfeld "Prognoseoptionen":

![Ein Dropdown-Menü mit Optionen für Vorhersageintervalle: 90 %, 95 % und 99 %.](/tableau/current/de-de/public/desktop/de-de/Img/forecast_prediction_intervals.png)

Deaktivieren Sie das Kontrollkästchen, wenn Sie keine Vorhersagebänder in Prognosen anzeigen möchten. Um das Vorhersageintervall festzulegen, wählen Sie einen der Werte aus, oder geben Sie einen benutzerdefinierten Wert ein. Je niedriger der Prozentsatz der Vertrauensebene, desto kleiner die Vorhersagebänder.

Wie Ihre Vorhersageintervalle angezeigt werden, hängt vom Markierungstyp Ihrer prognostizierten Markierungen ab:

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>Prognosemarkierungstyp</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>Vorhersageintervalle angezeigt als</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Linie</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">Bänder</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Form, Quadrat, Kreis, Balken oder Kuchen</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">Whisker</td></tr></tbody></table>

Im folgenden Beispiel werden Prognosedaten durch heller schattierte Kreise und Vorhersageintervalle durch Linien mit Whiskern dargestellt:

![Ein Streudiagramm, das den Gewinn nach Umsatz für die Geschäftsjahre 2010 bis 2015 anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/forecast_scatterplot.png)

## Erweitern von Prognosen

Ziehen Sie für jeden Prognosewerte in Betracht, die Qualität der Genauigkeit Ihrer Prognose zu überprüfen, indem Sie eine andere Instanz der Prognosekennzahl aus dem Bereich Daten auf den Container "Detail" auf der Karte "Markierungen" ziehen und danach mit der rechten Maustaste auf das Feld klicken, um das Kontextmenü zu öffnen, wobei Sie eine der verfügbaren Optionen auswählen können:

![Ein Dropdown-Menü, das Optionen zum Bearbeiten der Prognoseformel, zum Anzeigen der Prognoseergebnisse und zum Steuern des Tooltips anzeigt.](/tableau/current/de-de/public/desktop/de-de/Img/ForecastEnhance2.png)

Beschreibungen dieser Optionen finden Sie im Thema über die [Ergebnisse des Feldes "Prognose"](https://help.tableau.com/current/public/desktop/de-de/forecast_field_results.htm).

Sie können den Vorgang wiederholen, um weitere Ergebnistypen für die einzelnen Prognosewerte hinzuzufügen. Weitere Informationen zum Ändern des Ergebnistyps finden Sie unter "Ändern des Prognoseergebnistyps"in [Ergebnisse des Feldes "Prognose"](https://help.tableau.com/current/public/desktop/de-de/forecast_field_results.htm).

Wenn Sie dem Container "Details" derartige Ergebnistypen hinzufügen, wird die QuickInfo für alle Markierungen, die auf den prognostizierten Daten basieren, um Informationen über die Prognose erweitert.

![Ein Prognose-Tooltip für April 2015 zeigt einen Umsatz von 54.753 US-Dollar.](/tableau/current/de-de/public/desktop/de-de/Img/ForecastEnhance.png)