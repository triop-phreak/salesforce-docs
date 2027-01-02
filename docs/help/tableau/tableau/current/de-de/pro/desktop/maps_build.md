---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77edebbc8d5a0695aa85ace9d6b40e4fc72e2c8725d1ca1f05b9f434af955aa8
title: Kartenerstellung in Tableau
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/maps_build.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/maps_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6aba20eb38b628cc6b5e25cd75950832d8ede1e87c89d1f671213a25cf94f203
description: Understand mapping concepts and the types of maps you can build in Tableau.
products:
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Konzepte der Kartenerstellung in Tableau

Zur geografischen Analyse können Sie Ihre Daten in Tableau auf eine Karte zeichnen. In diesem Thema wird erläutert, warum und wann Sie Daten in einer Kartenvisualisierung darstellen sollten. Außerdem werden einige Kartentypen beschrieben, die Sie in Tableau erstellen können, mit Verknüpfungen zu Themen, in denen die Erstellung der einzelnen Karten veranschaulicht wird.

Wenn Sie die Karten in Tableau noch nicht verwendet haben, ist dies der ideale Ausgangspunkt, um sich damit vertraut zu machen.

## Gründe für das Darstellen von Daten auf einer Karte

Es gibt viele Gründe, um Daten in eine Karte aufzunehmen. Enthält Ihre Datenquelle vielleicht Standortdaten? Oder sind Sie der Überzeugung, dass Sie Ihre Daten mit einer Karte besser veranschaulichen können? Beides sind gute Gründe für die Erstellung einer Kartenvisualisierung. Denken Sie jedoch daran, dass Karten, wie jeder andere Visualisierungstyp, einem bestimmten Zweck dienen: Sie beantworten räumliche Fragestellungen.

Sie erstellen eine Karte in Tableau, um die Antwort zu einer räumlichen Fragestellung zu finden, und Sie müssen eine Karte verwenden, um die Trends oder Muster in Ihren Daten zu verstehen.

Was ist eine räumliche Fragestellung? Hier sind einige Beispiele:

- Welcher Bundesstaat verfügt über die meisten Bauernmärkte?
- In welchen Regionen der USA ist die Fettleibigkeitsquote hoch?
- Welche U-Bahn-Station hat die höchste Auslastung für jede U-Bahn-Linie in meiner Stadt?
- Wohin haben sich die Unwetter im Laufe der Zeit verlagert?
- Wo werden die Fahrräder in einem lokalen Bike-Sharing-Programm entliehen und zurückgegeben?

All dies sind räumliche Fragestellungen. Ist jedoch eine Karte wirklich die beste Möglichkeit, sie zu beantworten?

## Einsatzmöglichkeiten zum Darstellen von Daten auf einer Karte

Karten können eine großartige Möglichkeit zur Beantwortung einer räumlichen Fragestellung sein. Dies ist jedoch nicht immer der Fall.

Sehen Sie sich beispielsweise die erste Frage der oben aufgeführten Liste an: In welchem Bundesstaat gibt es die meisten Bauernmärkte?

Wenn Sie über eine Datenquelle mit einer Liste von Bauernmärkten pro Bundesstaat verfügen, können Sie eine Kartenansicht wie unten gezeigt erstellen. Ist darin der Unterschied zwischen New York und Kalifornien einfach zu erkennen? Wo gibt es mehr Bauernmärkte?

![Karte der Vereinigten Staaten mit Kreisen, die die Bauernmärkte in jedem Staat darstellen.](/tableau/current/de-de/pro/desktop/de-de/Img/maps_build3.1.png)

Wie wäre es, wenn Sie stattdessen ein Balkendiagramm erstellen würden? Können Sie jetzt den Bundesstaat mit den meisten Bauernmärkten einfach erkennen?

![Balkendiagramm, das die Bauernmärkte in jedem Bundesstaat der USA darstellt.](/tableau/current/de-de/pro/desktop/de-de/Img/maps_build4.1.png)

Das oben stehende Beispiel ist nur eines von vielen, in denen ein anderer Visualisierungstyp eine bessere Antwort als eine Karte auf eine räumliche Fragestellung bietet.

Woran erkennen Sie, ob Sie eine Kartenansicht verwenden müssen?

Als Faustregel sollten Sie zunächst überlegen, ob Ihre Frage nicht schneller oder einfacher mit einer anderen Visualisierung beantwortet werden kann. Wenn dem so ist, wäre eine Kartenansicht vielleicht nicht die am besten geeignete Visualisierung für die Daten, die Sie verwenden. Andernfalls sollten Sie Folgendes berücksichtigen:

Karten, die Fragestellungen gut beantworten, enthalten sowohl eine geeignete als auch eine attraktive Darstellung der Daten. Mit anderen Worten: Die Daten werden unmissverständlich und ansprechend präsentiert.

Wenn Ihre Karte schön aussieht, die Daten darin jedoch missverständlich oder wenig aufschlussreich sind, riskieren Sie, dass andere Benutzer Ihre Daten falsch interpretieren. Darum ist es wichtig, Karten zu erstellen, die Ihre Daten genauso präzise wie ansprechend darstellen.

## Erstellbare Kartentypen in Tableau

Mit Tableau können Sie die folgenden häufig verwendeten Kartentypen erstellen:

- [Karten mit proportionalen Symbolen](#Proportional)
- [Choroplethenkarten (gefüllte Karten)](#Choropleth)
- [Punktverteilungskarten](#Point)
- [Heatmaps](#Density)
- [Strömungskarten (Pfadkarten)](#Flow)
- [Netzkarten (Ursprung-Ziel-Karten)](#Spider)

### Karten mit proportionalen Symbolen

Karten mit proportionalen Symbolen sind eine großartige Möglichkeit zur Anzeige quantitativer Daten für verschiedene Orte. Beispielsweise können Sie damit die Erdbeben weltweit nach ihrer Magnitude darstellen.

Weitere Informationen zu Karten mit proportionalen Symbolen und zum Erlernen ihrer Erstellung in Tableau finden Sie unter [Erstellen von Karten mit Mengenwerten in Tableau](https://help.tableau.com/current/pro/desktop/de-de/maps_howto_symbol.htm).

![Eine Karte, die Epizentren von Erdbeben und Plattengrenzen anzeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/maps_symbol6.png)

### Choroplethenkarten (gefüllte Karten)

Choroplethenkarten, in Tableau auch als gefüllte Karten bekannt, sind eine hervorragende Möglichkeit zum Anzeigen von Verhältnisdaten. Wenn Sie beispielsweise die Fettleibigkeitsquoten in den USA pro County anzeigen möchten, können Sie dazu eine Choroplethenkarte erstellen, um räumliche Trends zu erkennen.

Weitere Informationen zu Choroplethenkarten und zum Erlernen ihrer Erstellung in Tableau finden Sie unter [Erstellen von Karten mit Verhältnissen oder aggregierten Daten in Tableau](https://help.tableau.com/current/pro/desktop/de-de/maps_howto_choropleth.htm).

![Eine Choroplethenkarte der Vereinigten Staaten.](/tableau/current/de-de/pro/desktop/de-de/Img/choropleth_maps1.png)

### Punktverteilungskarten

Sie können Punktverteilungskarten verwenden, wenn Sie ungefähre Standorte anzeigen möchten und nach visuellen Datenclustern suchen. Wenn Sie beispielsweise sehen möchten, wo sich im letzten Jahr die Hagelstürme in den USA ereignet haben, können Sie eine Punktverteilungskarte erstellen, um zu versuchen, Cluster daraus abzuleiten.

Weitere Informationen zu Punktverteilungskarten und zum Erlernen ihrer Erstellung in Tableau finden Sie unter [Erstellen von Karten, in denen visuelle Datencluster in Tableau hervorgehoben werden](https://help.tableau.com/current/pro/desktop/de-de/maps_howto_pointdistribution.htm).

![Punktverteilungskarte der Vereinigten Staaten.](/tableau/current/de-de/pro/desktop/de-de/Img/maps_build7.png)

### Heatmaps

Heatmaps ("Dichtekarten") können verwendet werden, wenn Sie einen Trend für visuell sichtbare Ansammlungen von Daten anzeigen möchten. Wenn Sie beispielsweise herausfinden möchten, welche Bereiche von Manhattan die meisten Taxistände haben, können Sie eine Dichtekarte erstellen und prüfen, welche Bereiche am beliebtesten sind.

Weitere Informationen zu Dichtekarten und zu deren Erstellung in Tableau finden Sie unter [Erstellen von Heatmaps mit Trends oder Dichte in Tableau](https://help.tableau.com/current/pro/desktop/de-de/maps_howto_heatmap.htm).

![Eine Heatmap, die die Abhol- und Bringorte von Taxis in Manhattan zeigt.](/tableau/current/de-de/pro/desktop/de-de/Img/maps_symbol7.png)

[Zurück zum Anfang](#top2)

### Strömungskarten (Pfadkarten)

Sie können Strömungskarten verwenden, um Pfade auf einer Karte zu verbinden und eine Bewegungsrichtung im Laufe der Zeit festzustellen. Beispielsweise können Sie nachverfolgen, in welche Richtung sich große Unwetter im Laufe der Zeit verlagert haben.

Weitere Informationen zu Strömungskarten und zum Erlernen ihrer Erstellung in Tableau finden Sie unter [Erstellen von Karten, für die in Tableau eine zeitabhängige Veränderung angezeigt wird](https://help.tableau.com/current/pro/desktop/de-de/maps_howto_flow.htm).

![Flusskarte (oder Pfadkarte) der Vereinigten Staaten.](/tableau/current/de-de/pro/desktop/de-de/Img/maps_build8.png)

### Netzkarten (Ursprung-Ziel-Karten)

Anhand einer Netzkarte können Sie verdeutlichen, wie sich ein Ursprungsort zu einem oder mehreren Zielorten verhält. Beispielsweise können Sie Pfade zwischen U-Bahn-Stationen verbinden, um sie auf einer Karte darzustellen, oder mit Fahrrädern eines Bike-Share-Programms zurückgelegte Strecken zwischen einem Ursprungsort und mehreren Zielorten nachverfolgen.

Weitere Informationen zu Netzkarten und zum Erlernen ihrer Erstellung in Tableau finden Sie unter [Erstellen von Karten mit Pfaden zwischen Ursprung und Ziel in Tableau](https://help.tableau.com/current/pro/desktop/de-de/maps_howto_origin_destination.htm).

![Liniengruppe in einer Netzkarte.](/tableau/current/de-de/pro/desktop/de-de/Img/maps_build9.png)

![Eine Ursprung-Ziel-Karte mit blauen Linien, die von einem Punkt an einer Küstenlinie ausgehen.](/tableau/current/de-de/pro/desktop/de-de/Img/spidermap1.png)

## Ressourcen, die Ihnen bei den ersten Schritten helfen

Vor dem Erstellen Ihrer ersten Kartenansichten in Tableau sollten Sie sich einige der folgenden Ressourcen ansehen.

### Übertragen geografischer Daten in Tableau

- [Erstellen von Tableau-Karten aus räumlichen Dateien](https://help.tableau.com/current/pro/desktop/de-de/maps_shapefiles.htm): Wenn Sie über Esri Shapefiles, Mapinfo-Tabellen oder KML-Dateien verfügen, beginnen Sie hier.
- [Geokodieren von Orten, die Tableau nicht erkennt, und Darstellen dieser Standorte auf einer Karte.](https://help.tableau.com/current/pro/desktop/de-de/custom_geocoding.htm): Wenn Sie über Daten verfügen, die Tableau nicht erkennt, beginnen Sie hier.
- [Verschmelzen von geografischen Daten](https://help.tableau.com/current/pro/desktop/de-de/maps_customgeocode_ex_datablend.htm): Wenn Sie über geografische Daten verfügen, die Sie mit anderen Datenquellen verschmelzen möchten, beginnen Sie hier.

### Formatieren von geografischen Feldern

- [Zuweisen geografischer Rollen](https://help.tableau.com/current/pro/desktop/de-de/maps_geographicroles.htm): Nachdem Sie Ihre geografischen Daten in Tableau übertragen haben, müssen Sie diese Daten für die Verwendung in Tableau formatieren.

## Siehe auch

[Praktische Übungen: Erstellen einer Kartenansicht](https://help.tableau.com/current/pro/desktop/de-de/buildexamples_maps.htm)

[Anpassen der Darstellung der Karte](https://help.tableau.com/current/pro/desktop/de-de/maps_options.htm)

[Verwenden von Mapbox-Karten](https://help.tableau.com/current/pro/desktop/de-de/maps_mapsources_mapbox.htm)

[Verwenden von WMS-Servern (Web Map Service)](https://help.tableau.com/current/pro/desktop/de-de/maps_mapsources_wms.htm)