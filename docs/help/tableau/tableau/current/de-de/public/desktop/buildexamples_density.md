---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3458232c248b5f55d3f35aea82650b3bc02e2caa8733027c29b8811e6e3db179
title: Erstellen mit Dichtemarkierungen (Heatmap)
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/buildexamples_density.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/buildexamples_density.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e41924c259c2db784c4323b6d801713f752dd55f3faf679a011c7bf43b2fcb4f
description: Build a density mark heatmap to reveal patterns in dense, overlapping data points.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Erstellen mit Dichtemarkierungen (Heatmap)

Mithilfe von Dichtediagrammen können Sie Muster oder Trends in komplexen Daten mit vielen sich überschneidenden Markierungen visualisieren. Tableau gruppiert dazu sich überlagernde Markierungen. Zudem werden sie basierend auf der Anzahl Markierungen in der Gruppe farblich codiert.

Dichtekarten helfen Ihnen beim Identifizieren von Standorten mit mehr oder weniger Datenpunkten.

In Tableau können Sie ein Diagramm mithilfe der Dichtemarkierung erstellen, indem Sie mindestens eine fortlaufende Kennzahl im Container "Spalten" und mindestens eine Dimension oder Kennzahl im Container "Zeilen" positionieren (oder umgekehrt) und indem Sie anschließend der Karte "Markierungen" ein Feld hinzufügen.

**Hinweis**: Dichtediagramme funktionieren am besten bei Datenquellen mit vielen Datenpunkten.

Die grundlegenden Komponenten eines Dichtediagramms lauten wie folgt:

- **Markierungstyp**: Dichte
- **Zeilen- und Spalten-Container**: Mindestens eine fortlaufende Kennzahl und mindestens eine Kennzahl oder Dimension
- **Markierungskarte**: Mindestens eine fortlaufende Kennzahl

Für ein Dichtediagramm wird der Markierungstyp Dichte verwendet. Standardmäßig verwendet Tableau den automatischen Markierungstyp.

Um zu demonstrieren, wie Dichtediagramme zur Plausibilisierung von sich überschneidenden Markierungen in Tableau beitragen können, beginnen wir mit einem Streudiagramm mit einer großen Anzahl Markierungen, das wir als Dichtediagramm neu erstellen.

Gehen Sie wie folgt vor, um Aufträge mithilfe eines Dichtediagramms nach Datum anzuzeigen:

1. Öffnen Sie die Datenquelle **Weltindikatoren** im Bereich **Gespeicherte Datenquellen** des Startbildschirms.
    
    ![Eine Liste der gespeicherten Datenquellen mit ausgewählter Option „Weltindikatoren“.](/tableau/current/de-de/public/desktop/de-de/Img/density_world.png)
2. Ziehen Sie im Ordner „Gesundheit“ den Eintrag **Kindersterblichkeit** in den Spalten-Container. Tableau aggregiert die Kennzahl als Summe und erstellt eine horizontale Achse.
3. Ziehen Sie den Eintrag **Lebenserwartung – Frauen** in den Container **Zeilen**. Sie verfügen jetzt über ein Streudiagramm mit einer Markierung.
    
    ![ein Streudiagramm mit einer Markierung](/tableau/current/de-de/public/desktop/de-de/Img/density_onepoint.png)
4. Sowohl die Kindersterblichkeit als auch die Lebenserwartung werden nicht als Durchschnitt, sondern als **Summe** aggregiert. Klicken Sie mit der rechten Maustaste auf diese beiden Kennzahlen und ändern Sie Kennzahl (Summe) in **Mittelwert**.
    
    ![das Menü „Kennzahl (Summe)“](/tableau/current/de-de/public/desktop/de-de/Img/density_average.png)
5. Ziehen Sie die Dimension **Land/Region** zu **Details** auf der Karte „Markierungen“.
    
    Die Ansicht enthält nun zahlreiche weitere Markierungen. Die Anzahl Markierungen in der Ansicht gleicht nun der Anzahl eindeutiger Länder in diesem Datensatz. Wenn Sie mit der Maus auf eine Markierung zeigen, werden der Ländername, die Lebenserwartung für Frauen und die Kindersterblichkeitsrate angezeigt.
    
    ![ein Streudiagramm mit einem Tooltip](/tableau/current/de-de/public/desktop/de-de/Img/density_circlemarks.png)
    
    Wir haben ein einfaches Streudiagramm erstellt, aber die Ansicht enthält viele sich überschneidende Markierungen und es ist schwer erkennbar, wo die Markierungen am dichtesten sind.
6. Wählen Sie auf der Karte **Markierungen** im Menü die Option **Dichte** aus, um dieses Streudiagramm in ein Dichtediagramm zu ändern.
    
    Tableau hat ein Dichtediagramm erstellt, in dem Markierungen überlagert sind (dies wird als Kernel bezeichnet) und die Stellen, an den sich die Kernel überschneiden, farblich codiert wurden. Je mehr sich überschneidende Datenpunkte, desto intensiver die Farbe.
    
    ![Ein Streudiagramm, das die Korrelation zwischen der durchschnittlichen Kindersterblichkeitsrate und der durchschnittlichen Lebenserwartung von Frauen zeigt.](/tableau/current/de-de/public/desktop/de-de/Img/density_bluedensity.png)
    
    Tableau hat standardmäßig eine blaue Farbpalette ausgewählt. Sie können jedoch zwischen zehn Farbpaletten für die Dichte wählen oder sich für eine beliebige vorhandene Farbpalette entscheiden.
7. Wählen Sie auf der Karte **Markierungen** die Option **Farbe** aus, und wählen Sie im Menü die Option **Dichte mehrfarbig hell** aus.
    
    ![die Farboptionen für den Dichtemarkierungstyp](/tableau/current/de-de/public/desktop/de-de/Img/density_colorpalette.png)
    
    Die Namen der Farbpaletten geben an, ob sie für die Verwendung in Diagrammen mit dunklem oder hellem Hintergrund vorgesehen sind. Da unser Diagramm einen hellen Hintergrund hat, haben wir eine helle Palette gewählt. Dadurch wird die Farbpalette in Ihrem Diagramm geändert. Stärker konzentrierte Bereiche werden rot dargestellt, während Bereiche ohne sich überschneidende Markierungen grün angezeigt werden.
    
    **Hinweis:** Es sind keine Farblegenden für Dichtemarkierungen verfügbar.
8. Im Menü "Farbe" können Sie mithilfe des Schiebereglers "Intensität" die Klarheit der Dichtemarkierungen erhöhen oder verringern. Beispielsweise werden durch die Erhöhung der Intensität bzw. Klarheit die Stellen mit "max. Heat" in Ihren Daten verringert, sodass mehr angezeigt werden.
    
    ![Eine auf eine Visualisierung angewendete Dichtefarbpalette.](/tableau/current/de-de/public/desktop/de-de/Img/density_colors.gif)
9. Wählen Sie auf der Karte "Markierungen" **Größe** aus, um die Größe des Kernels für die Dichte zu ändern.
    
    ![Vergrößern der Markierungen.](/tableau/current/de-de/public/desktop/de-de/Img/kernel.gif)

Weitere Informationen dazu finden Sie unter [Ändern des Markierungstyps in der Ansicht](https://help.tableau.com/current/public/desktop/de-de/viewparts_marks_marktypes.htm) und [Erstellen von Heatmaps mit Trends oder Dichte in Tableau](https://help.tableau.com/current/public/desktop/de-de/maps_howto_heatmap.htm).