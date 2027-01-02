---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cee8ec45d50f96558600537c1945bcfa5c99b68d4e03b96c1f923e95d33d7f32
title: Koppla spatialfiler i Tableau
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/maps_spatial_join.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/maps_spatial_join.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7af4612753a5647389c432b628774636c4f93776af7f4303d7745b46e85472cb
description: Join spatial files using their geometry or with spatial calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Koppla spatialfiler i Tableau

Du kan använda spatiala data för att skapa kartor eller andra diagramtyper i Tableau. Om du har två spatiala datakällor kan du ansluta dem med hjälp av deras spatiala egenskaper (geografi eller geometri). Du kan antingen koppla ihop två spatialfiler eller använda en spatial beräkning för att koppla samman en spatialfil med icke spatiala data med latitud- och longitudfält.

Tableau stöder anslutning till följande spatiala datakällor:

- Shapefiler
- MapInfo-tabeller
- Keyhole Markup Language-filer (KML-filer)
- GeoJSON-filer
- TopoJSON-filer
- Esri File-geodatabaser

Om du har WKT (well known text – välkänd text) i en CSV- eller Excel-fil kan du importera data och sedan översätta dem till spatiala data på sidan Datakälla. Du kan också använda MAKEPOINT för att konvertera data som har latitud- och longitudkoordinater till spatiala data. Se [Skapa en spatial datakälla med MAKEPOINT](https://help.tableau.com/current/public/desktop/sv-se/functions_functions_spatial.htm#Create).

Mer information om vilka typer av spatiala filer som går att ansluta till i Tableau och hur du kopplar dem finns i kopplingsexemplet [Spatialfil](https://help.tableau.com/current/public/desktop/sv-se/examples_spatial_files.htm).

**Viktig anmärkning:** I Tableau 2021.3 eller senare kan du skapa spatiala kopplingar mellan punkt/polygon, polygon/linje, polygon/polygon och linje/polygon. I Tableau 2021.2 och tidigare versioner kan du bara skapa spatiala kopplingar mellan punkter och polygoner.

## Koppla spatialfiler

> [!TIP]
> 
> Tips: För att skapa, redigera eller visa spatiala kopplingar måste du först öppna en logisk tabell på relationsarbetsytan – det område du ser när en datakälla först öppnas eller skapas – och komma åt kopplingsarbetsytan.

1. Öppna Tableau och anslut till den första spatiala datakällan.
2. Öppna kopplingsarbetsytan (fysiskt lager) för din datakälla genom att dubbelklicka på tabellen på arbetsytan.
3. Klicka på Lägg till högst upp till vänster på sidan Datakälla.
4. Anslut till den andra datakällan i menyn Lägg till en anslutning som visas. Dra den andra datakällan till kopplingsarbetsytan.  
    ![Ett diagram över en spatial koppling mellan spatiala datauppsättningar.](/tableau/current/sv-se/public/desktop/sv-se/Img/spatial_join1.png)

1. Klicka på ikonen Koppla.
2. I dialogrutan Koppla gör du följande:

- Välj en kopplingstyp.
    
    Mer information om dessa olika typer finns i [Koppla dina data](https://help.tableau.com/current/public/desktop/sv-se/joining_tables.htm#jointypes).
- Välj ett spatial fält att koppla till under Datakälla.
    
    Obs! Geometri är standardnamnet på fält för spatiala datakällor, förutom i SQL Server där användare skapar egna fältnamn. En globikon ![Ikonen för att den geografiska rollen tillämpas på fältet.](/tableau/current/sv-se/public/desktop/sv-se/Img/globe.png) visas bredvid spatiala fält.
- Välj ett annat spatial fält för den andra datakällan. Om den andra datakällan inte är en spatialfil och innehåller latitud- och longitudfält väljer du Skapa kopplingsberäkning som kopplingssats för att använda dina data i spatiala kopplingar. Mer information finns i [Spatiala funktioner](https://help.tableau.com/current/public/desktop/sv-se/functions_functions_spatial.htm).
- Klicka på tecknet \= och välj Korsar i listrutemenyn. Det går bara att korsa två spatiala fält.
    
    ![Dialogrutan Tableau-koppling med alternativ för inre kopplingar, vänsterkopplingar, högerkopplingar och fullständiga yttre kopplingar.](/tableau/current/sv-se/public/desktop/sv-se/Img/spatial_join2.png)

4. När du är klar stänger du dialogrutan Koppla.
    
    Kartan uppdateras för att visa antalet observationer av sjöfåglar i varje damm, och du är redo att börja analysera dina spatiala data.
    
    ![En karta över Japan med varierande gröna nyanser som indikerar medelvärde för lutning.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_spatial_analysis.png)
    
    Mer information om hur du skapar olika typer av diagram finns i [Skapa diagram och analysera data](https://help.tableau.com/current/public/desktop/sv-se/design_and_analyze.htm).

## Felsöka spatiala kopplingar

### SQL Server-fel: Geometrin är inkompatibel med geografin

Även om SQL Server har stöd för både geografiska och geometriska datatyper, har Tableau endast stöd för geografiska datatyper från SQL Server från följande geografier: EPSG:WGS84 = 4326, EPSG:NAD83 = 4269, EPSG:ETRS89=4258. Ett felmeddelande visas om du försöker att lägga till annan geografi eller ett geometrifält från SQL Server i analysen.

### Vertexordning

Vertexordningen kan variera beroende på vilket spatialsystem som används. Två spatiala filer med olika vertexordning kan leda till analysproblem. Tableau tolkar ordningen baserat på den i spatialdatakällan.

Mer information finns i [Spatiala kopplingar sakta ner och returnera inverterade resultat med KML eller SQL spatiala data importerade från shapefil eller GeoJSON](https://kb.tableau.com/articles/issue/spatial-join-slow-and-returns-inverted-results-using-kml-or-sql-spatial-data-imported-from-shapefile-or-geojson?lang=en-gb) och [Stöd för avancerad spatial analys med ändringar av linjer och polygonkanter i Tableau](https://www.tableau.com/about/blog/2018/8/supporting-advanced-spatial-analytics-changes-lines-and-polygon-edges-tableau?_ga=2.102831876.545437502.1654528953-1215196164.1596129853) i Tableaus kunskapsbas.

## Se även:

[Spatialfil](https://help.tableau.com/current/public/desktop/sv-se/examples_spatial_files.htm)

[Koppla dina data](https://help.tableau.com/current/public/desktop/sv-se/joining_tables.htm)

[Skapa Tableau-kartor från filer från spatialfiler](https://help.tableau.com/current/public/desktop/sv-se/maps_shapefiles.htm)

[Skapa kartor med dubbla axlar (i lager) i Tableau](https://help.tableau.com/current/public/desktop/sv-se/maps_dualaxis.htm)