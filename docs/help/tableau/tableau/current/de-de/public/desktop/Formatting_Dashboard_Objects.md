---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ca4dd2bca7ba4c24a9440466542681c15beb89f0c903cbd019e3287c47564294
title: Formatieren von Dashboard-Objekten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/public/desktop/Formatting_Dashboard_Objects.md
canonical_url: https://help.tableau.com/current/public/desktop/de-de/Formatting_Dashboard_Objects.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8627f2efe5271e598b4dd11dbc69ba64963e85ba72610695c04f630259ce1ebb
description: Format dashboard objects with padding, borders, background shading, and rounded corners.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Zum Hauptinhalt springen](#main-content)

# Formatieren von Dashboard-Objekten

Sie können Ihre Dashboard-Objekte formatieren, um Ihren Dashboards ein modernes, professionelles Aussehen zu verleihen.Verwenden Sie die Option „Füllung“, um in und um Ihre Dashboard-Objekte herum weiße Flächen hinzuzufügen.Verwenden Sie Rahmen und Hintergrundschattierungen, um verwandte Elemente besser zu unterscheiden und zu gruppieren, sodass die Navigation in Ihrem Dashboard erleichtert wird.Ab Tableau 2026.1 können Sie mit der Eckenradius-Einstellung abgerundete Ecken für einzelne Objekte, wie Arbeitsblätter, Textfelder und Bilder, definieren.

![Ein Dashboard-Objekt mit abgerundeten Ecken.A: Der Radius der oberen linken und oberen rechten Ecke ist auf 12 und der Radius der unteren linken und unteren rechten Ecke auf 0 eingestellt.B: Alle Ecken sind gleich und auf 12 eingestellt.C: Alle Ecken sind gleich und auf 300 eingestellt.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_roundedcorners.png)  
Ein Dashboard-Objekt mit abgerundeten Ecken.  
**A:** Der Radius der oberen linken und oberen rechten Ecke ist auf 12 und der Radius der unteren linken und unteren rechten Ecke auf 0 eingestellt.**B**: Alle Ecken sind gleich und auf 12 eingestellt.**C**: Alle Ecken sind gleich und auf 300 eingestellt.

![Abstand, Ränder und Hintergrundfarben um Dashboard-Container.](/tableau/current/de-de/public/desktop/de-de/Img/dashboard_spacing_concepts.png)  
Ein Dashboard-Objekt mit Rahmen- und Abstandsgestaltung.  
**A**: Außenabstand, **B**: blauer Rand, **C**: Innenabstand mit hellblauem Hintergrund.  

## Abrunden der Ecken eines Dashboard-Objekts

1. Öffnen Sie ein Dashboard in Tableau..Wenn Sie Tableau Desktop verwenden, stellen Sie sicher, dass Sie Tableau-Version 2026.1 oder höher verwenden.
2. Wählen Sie das Dashboard-Objekt aus, das Sie formatieren möchten.
3. Suchen Sie im Bereich Layout die Einstellungen für den Eckenradius.

Öffnen Sie das Dropdown-Menü und geben Sie einen Wert für den Eckenradius ein, oder verwenden Sie die Pfeile, um die Werte zu erhöhen oder zu verringern.

- Damit alle Ecken denselben Radius erhalten, wählen Sie Alle Ecken gleich aus.
- Wenn Sie für die einzelnen Ecken unterschiedliche Werte festlegen möchten, deaktivieren Sie Alle Ecken gleich, und geben Sie individuelle Werte für die Ecken oben links, oben rechts, unten links und unten rechts ein.  
      
    ![Das Dropdown-Menü „Eckenradius“ mit Optionen zum Bearbeiten der Werte für oben links, oben rechts, unten links und unten rechts oder zur Definition denselben Werts für alle Ecken.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_cornerradiusmenu.png)
    
    Tableau schneidet den Inhalt des Objekts so zu, dass er sich innerhalb der abgerundeten Ecken befindet und ein sauberes Erscheinungsbild gewährleistet ist.

### Designtipps für abgerundete Ecken

- **Weniger ist mehr**: Bei den meisten Dashboards sieht ein einheitlicher Eckenradius für alle Objekte am besten aus.
- **Überprüfen Sie Ihre Container**: Objekte in vertikalen oder horizontalen Containern werden nicht durch die abgerundeten Ecken des Containers abgeschnitten.Wenden Sie den Eckenradius direkt auf die einzelnen Objekte im Container an.
- **Fügen Sie bei Objekten mit abgerundeten Ecken eine innere Füllung hinzu**: Wenn durch die abgerundeten Ecken zu viel Inhalt abgeschnitten wird, können Sie eine innere Füllung hinzufügen, um mehr Platz zu schaffen.
- **Priorisieren Sie das Styling auf Dashboardebene:** Verwenden Sie das Formatierungsmenü des Dashboards anstelle eines Stils auf Objektebene.Dies sorgt für ein saubereres, einheitlicheres Erscheinungsbild Ihres gesamten Layouts.
- **Überprüfen Sie die exportierten Dateien**: Wenn Sie Ihr Dashboard als PDF- oder Bilddatei exportieren, sollten die abgerundeten Ecken genau so aussehen wie im Browser oder auf Ihrem Desktop.

## Hinzufügen von Füllung zu einem Dashboard-Objekt

Mit Äußere Füllung schaffen Sie mehr Platz zwischen Dashboard-Objekten, sodass Sie Visualisierungen optisch trennen und das Dashboard übersichtlicher gestalten können.

Mit Innere Füllung wird Platz zwischen dem Container-Rahmen und der Visualisierung geschaffen.Dadurch wird sichergestellt, dass Markierungen nicht durch den Rand abgeschnitten oder verdeckt werden.

1. Öffnen Sie ein Dashboard in Tableau..
2. Wählen Sie das Dashboard-Objekt aus, das Sie ändern möchten.
3. Suchen Sie im Bereich „Layout“ die Einstellungen Äußere Füllung und Innere Füllung.
4. Geben Sie einen Wert für die Füllung ein, oder verwenden Sie die Pfeile, um die Werte zu erhöhen oder zu verringern.

- Um auf allen Seiten dieselbe Füllung zu erhalten, öffnen Sie das Dropdown-Menü und wählen Sie Alle Seiten entsprechen sich aus.
- Wenn Sie für jede Seite unterschiedliche Werte festlegen möchten, deaktivieren Sie Alle Seiten entsprechen sich, und geben Sie individuelle Werte für die obere, untere, linke und rechte Seite ein.  
    ![Ein Menü für die äußere Füllung mit einem Kontrollkästchen „Alle Seiten gleich“ und numerischen Eingabefeldern für den oberen, unteren, linken und rechten Abstand.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_paddingsettings.png)

### Designtipps für den Abstand zwischen Ihren Dashboard-Elementen

- **Passen Sie die Seitenpolsterung für Präzision an:** Deaktivieren Sie die Option „Alle Seiten gleich“, um den Abstand für eine einzelne Seite anzupassen, sodass Sie Objekte pixelgenau ausrichten können.
- **Beseitigen Sie Lücken für nahtlose Designs**: Setzen Sie den äußeren Abstand für angrenzende Elemente auf Null, um ein einheitliches, kontinuierliches Erscheinungsbild zwischen den Layoutelementen zu schaffen.

![](/tableau/current/de-de/public/desktop/de-de/Img/formatting_innerpadding0.png)  
Innere Füllung auf 0 eingestellt.  

![Dashboardobjekt mit auf 50 eingestelltem Innenabstand.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_innerpadding20_299x390.png)  
Innere Füllung auf 50 eingestellt.

![Dashboard-Objekte nebeneinander, wobei beide äußeren Abstände auf 0 eingestellt sind.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_outerpadding0.png)  
Äußerer Abstand, wobei alle Seiten für beide Dashboard-Objekte auf 0 eingestellt sind.

![Äußerer Abstand, wobei alle Seiten für beide Dashboard-Objekte auf 20 eingestellt sind.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_outerpadding20_-_Copy.png)  
Äußerer Abstand, wobei alle Seiten für beide Dashboard-Objekte auf 20 eingestellt sind.

## Hinzufügen von Rahmen und Hintergrundschattierungen zu einem Dashboard-Element

Während Abstände dabei helfen, Elemente auf dem Dashboard präzise zu platzieren, tragen Rahmen und Hintergrundfarben dazu bei, sie visuell hervorzuheben.

**Hinweis:** Wenn Sie den Rand oder die Hintergrundfarbe für ein bestimmtes Dashboard-Element nicht ändern können, ändern Sie die zugehörige [Formatierung auf Arbeitsblattebene](https://help.tableau.com/v0.0/pro/desktop/de-de/formatting_worksheet.htm).

1. Öffnen Sie ein Dashboard in Tableau..
2. Wählen Sie das Dashboard-Objekt aus, das Sie ändern möchten.
3. Suchen Sie im Bereich „Layout“ die Einstellungen Rahmen und Hintergrund.
    
    - Wählen Sie den gewünschten Stil, die gewünschte Stärke und die gewünschte Farbe des Rahmens aus.
    - Wählen Sie die gewünschte Hintergrundfarbe und Deckkraft aus.
    
    ![Formatierungsoption des Dashboard-Layouts für Rahmen und Hintergrund.](/tableau/current/de-de/public/desktop/de-de/Img/formatting_dashboard_border_background.png)
    
    Weitere Informationen zum Festlegen der Größe Ihrer Dashboard-Objekte und zum Erstellen eines ausgefeilten, professionellen Dashboards finden Sie unter [Festlegen der Größe und des Layouts Ihres Dashboards.](https://help.tableau.com/v0.0/pro/desktop/de-de/dashboards_organize_floatingandtiled.htm)