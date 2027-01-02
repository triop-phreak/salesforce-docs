---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97e82d1d9fff9cbf09fd2b9ec47da1578833b9d8c9034a9bdbee63eea369538e
title: Spatiala funktioner
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/public/desktop/functions_functions_spatial.md
canonical_url: https://help.tableau.com/current/public/desktop/sv-se/functions_functions_spatial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 331f82ddcc6fefa8525fc23af25a5f8379a925c393b619ded4df5483f64b28d3
description: Reference for spatial functions such as BUFFER, DISTANCE, and INTERSECTS.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Spatiala funktioner

Med spatiala funktioner kan du utföra avancerade spatiala analyser och kombinera spatialfiler med data i andra format, som textfiler och kalkylblad. Exempelvis kan du ha en spatialfil med lokala kommundelar och en textfil som innehåller latitud- och longitudkoordinater för rapporterade väggropar. Du kan använda en spatial beräkning när du skapar datakällan för att sammanfoga dessa filer och analysera i vilken kommundel det tar längst tid att reparera väggropar.

Du kan även skapa en linje som förbinder två datapunkter för startpunkts- och destinationskartorna. Du kan till exempel ha ett kalkylblad med data för kollektivtrafik som visar var pendlare påbörjade och avslutade sina resor. Du kan använda en spatial beräkning för att se vilka vägar pendlare tar.

## Spatiala funktioner i Tableau

### AREA

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>AREA(Spatial Polygon, 'units')</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar den totala ytan för en <code>&lt;spatial polygon&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">AREA([Geometry], 'feet')</pre></td></tr><tr><td>Obs!</td><td><p>Enhetsnamn som stöds (måste stå inom citattecken i beräkningen, t.ex. <code>'miles'</code>):</p><ul><li><i>meter</i>: meter, m</li><li><i>kilometer</i>: kilometer, km</li><li><i>miles</i>: miles, mi</li><li><i>fot</i>: fot</li></ul><p></p></td></tr></tbody></table>

### BUFFER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>BUFFER(Spatial point, distance, 'units')</code><p><code>BUFFER(Spatial linestring, distance, 'units')</code></p><p><code>BUFFER(Spatial polygon, distance, 'units')</code></p><ul><li><i>meter</i>: meter, m</li><li><i>kilometer</i>: kilometer, km</li><li><i>miles</i>: miles, mi</li><li><i>fot</i>: fot</li></ul></td></tr><tr><td>Utdata</td><td>Geometri</td></tr><tr><td>Definition</td><td><p>För spatiala punkter returneras en polygonform centrerad över en <code>&lt;spatial point&gt;</code>, med en radie som bestäms av värdena på <code>&lt;distance&gt;</code> och <code>&lt;unit&gt;</code>.</p><p>För linjesträngar beräknas polygonerna som bildas genom att inkludera alla punkter inom radieavståndet från linjesträngen.</p><p>För polygoner beräknas en polygon som antingen är infälld (negativt avstånd) eller utfälld (positivt avstånd) för varje given polygon.</p></td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">BUFFER([Spatial Point Geometry], 25, 'mi')</pre><pre xml:space="preserve">BUFFER(MAKEPOINT(47.59, -122.32), 3, 'km')</pre><pre xml:space="preserve">BUFFER(MAKELINE(MAKEPOINT(0, 20),MAKEPOINT (30, 30)),20,'km'))</pre></td></tr><tr><td>Obs!</td><td><p>Enhetsnamn som stöds (måste stå inom citattecken i beräkningen, t.ex. <code>'miles'</code>):</p><ul><li><i>meter</i>: meter, m</li><li><i>kilometer</i>: kilometer, km</li><li><i>miles</i>: miles, mi</li><li><i>fot</i>: fot</li></ul></td></tr></tbody></table>

### DIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td></tr><tr><td>Utdata</td><td>Spatial polygon</td></tr><tr><td>Definition</td><td>Beräknar de delar av regioner som återstår när alla regioner i det andra argumentet är utskurna från det första argumentet i områden som överlappar varandra.Kasserar regioner från det andra argumentet i områden som inte överlappar varandra.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">DIFFERENCE(Spatial Polygon1, Spatial Polygon2)</pre></td></tr><tr><td>Anmärkningar</td><td><p>Stöder spatiala polygoner och multipolygoner, inte spatiala punkter eller linjer.</p></td></tr></tbody></table>

### DISTANCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar avståndet mellan två punkter i angiva <code>&lt;unit&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre>DISTANCE([Origin Point],[Destination Point], 'km')</pre></td></tr><tr><td>Obs!</td><td><p>Enhetsnamn som stöds (måste stå inom citattecken i beräkningen, t.ex. <code>'miles'</code>):</p><ul><li><i>meter</i>: meter, m</li><li><i>kilometer</i>: kilometer, km</li><li><i>miles</i>: miles, mi</li><li><i>fot</i>: fot</li></ul></td></tr><tr><td>Databasbegränsningar</td><td>Den här funktionen kan endast skapas med en liveanslutning, men fortsätter att fungera om datakällan konverteras till ett extrakt.</td></tr></tbody></table>

### INTERSECTION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>INTERSECTION (spatial, spatial)</code></td></tr><tr><td>Utdata</td><td>Polygon</td></tr><tr><td>Definition</td><td>Beräknar och returnerar de delar av regioner i det andra argumentet som överlappar regioner i det första argumentet.</td></tr><tr><td>Exempel</td><td><tt>KORSNING (Spatial Polygon1, Spatial Polygon2)</tt></td></tr><tr><td>Anmärkningar</td><td>Stöder spatiala polygoner och multipolygoner, inte spatiala punkter eller linjer.</td></tr></tbody></table>

### INTERSECTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>INTERSECTS (geometry1, geometry2)</code></td></tr><tr><td>Utdata</td><td>Booleskt</td></tr><tr><td>Definition</td><td>Returnerar sant eller falskt och anger om två geometrier överlappar varandra i rymden.</td></tr><tr><td>Obs!</td><td>Kombinationer som stöds: point/polygon (punkt/polygon), line/polygon (linje/polygon) och polygon/polygon.</td></tr></tbody></table>

### LENGTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>LENGTH(geometry, 'units')</code></td></tr><tr><td>Utdata</td><td>Nummer</td></tr><tr><td>Definition</td><td>Returnerar den geodetiska längden för linjesträngen eller -strängarna i <code>&lt;geometry&gt;</code> med hjälp av givna <code>&lt;units&gt;</code>.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">LENGTH([Spatial], 'metres')</pre></td></tr><tr><td>Obs!</td><td>Resultatet är <code>&lt;NaN&gt;</code> om geometriargumentet inte har några linjesträngar, även om andra element tillåts.</td></tr></tbody></table>

### MAKELINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td></tr><tr><td>Utdata</td><td>Geometri (linje)</td></tr><tr><td>Definition</td><td>Genererar en linjemarkering mellan två punkter</td></tr><tr><td>Exempel</td><td><pre>MAKELINE(MAKEPOINT(47.59, -122.32), MAKEPOINT(48.5, -123.1))</pre></td></tr><tr><td>Obs!</td><td>Användbart för att ta fram ursprung-destinationskartor.</td></tr></tbody></table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td></tr><tr><td>Utdata</td><td>Geometri (punkt)</td></tr><tr><td>Definition</td><td><p>Konverterar data från <code>&lt;latitude&gt;</code>- och <code>&lt;longitude&gt;</code>-kolumner till spatiala objekt.</p><p>Om det valfria argumentet <code>&lt;SRID&gt;</code> läggs till kan indata bestå av andra projicerade geografiska koordinater.</p></td></tr><tr><td>Exempel</td><td><pre>MAKEPOINT(48.5, -123.1)</pre><pre xml:space="preserve">MAKEPOINT([AirportLatitude], [AirportLongitude])</pre><pre xml:space="preserve">MAKEPOINT([Xcoord],[Ycoord], 3493)</pre></td></tr><tr><td>Obs!</td><td><p><code>MAKEPOINT</code> kan inte använda de automatiskt genererade latitud- och longitudfälten.Koordinaterna måste vara inbyggda i datakällan från början.</p><p><code>SRID</code> är ett koordinatreferens-ID där koder ur <a href="https://epsg.io/" target="_blank">referenssystemet ESPG</a> används för att specificera koordinatsystem.Om <code>SRID</code> inte anges antas WGS84 och parametrarna behandlas som latitud/longitud i grader.</p><p>Med <code>MAKEPOINT</code> kan du aktivera en datakälla spatialt, så att du kan koppla den till en spatialfil med hjälp av en spatial koppling.Mer information finns i <a href="https://help.tableau.com/current/public/desktop/sv-se/maps_spatial_join.htm" class="xref">Koppla spatialfiler i Tableau</a>.</p></td></tr></tbody></table>

### NO\_CUTOUTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>NO_CUTOUTS (spatial)</code></td></tr><tr><td>Utdata</td><td>Korrigerad spatial polygon</td></tr><tr><td>Definition</td><td>Returnerar en korrigerad spatial polygon om en planär tolkning kräver polygoninversioner; annars returneras originalvärdet.</td></tr><tr><td>Anmärkningar</td><td><p>Spatiala filformat som .kml (Keyhole Markup Language) kräver att polygongränser följer en viss koordinatriktning.Om en datauppsättning ritar gränser baklänges tolkar Tableau det yttre utrymmet som formen.<code>NO_CUTOUTS</code> ordnar om de här koordinaterna så att rätt layout återställs.</p></td></tr></tbody></table>

### OUTLINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>OUTLINE(spatial polygon)</code></td></tr><tr><td>Utdata</td><td>Geometri</td></tr><tr><td>Definition</td><td>Konverterar en polygongeometri till linjesträngar.</td></tr><tr><td>Obs!</td><td><p>Användbart för att skapa ett separat lager för en kontur som kan formateras på ett annat sätt än fyllningen.</p><p>Stöder polygoner i multipolygoner.</p></td></tr></tbody></table>

### PARSE\_WKT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>PARSE_WKT (String)</code></td></tr><tr><td>Utdata</td><td>Spatial (geografi)</td></tr><tr><td>Definition</td><td>Konverterar ett textsträngsfält som innehåller WKT-representationer (Well-Known Text) av geografiska enheter (som punkter, radsträngar eller polygoner) till ett spatialt värde.</td></tr><tr><td>Anmärkningar</td><td><p>Koordinaterna antas använda latitud och longitud i WGS-84.Mer information om WKT finns i <a href="https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry">WKT-representation av geometri</a> (på engelska).</p></td></tr></tbody></table>

### SHAPETYPE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SHAPETYPE(geometry)</code></td></tr><tr><td>Utdata</td><td>Sträng</td></tr><tr><td>Definition</td><td>Returnerar en sträng som beskriver strukturen för spatial <code>&lt;geometry&gt;</code>, som Empty, Point, MultiPoint, LineString, MultiLinestring, Polygon, MultiPolygon, Mixed och sådana som inte stöds.</td></tr><tr><td>Exempel</td><td><pre xml:space="preserve">SHAPETYPE(MAKEPOINT(48.5, -123.1)) = "Point"</pre></td></tr></tbody></table>

### SYMDIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td></tr><tr><td>Utdata</td><td>Geometri</td></tr><tr><td>Definition</td><td>Beräknar alla delar av regioner från det andra argumentet som överlappar med regioner i det första argumentet och kasserar från båda.Returnerar de återstående delarna av regioner från båda argumenten.</td></tr><tr><td>Exempel</td><td><p><code>SYMDIFFERENCE(Spatial Polygon1, Spatial Polygon2)</code></p></td></tr></tbody></table>

### UNION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>UNION(spatial 1, [spatial 2])</code></td></tr><tr><td>Utdata</td><td>Geometri</td></tr><tr><td>Definition</td><td>Kombinerar spatiala geometrier genom att lösa upp intill varandra liggande eller överlappande gränser till en enda spatial geometri.</td></tr><tr><td>Anmärkningar</td><td><p>När detta används med ett argument (<code>UNION(spatial)</code>) fungerar <code>UNION </code>som en aggregeringsfunktion som slår samman alla spatiala objekt i ett fält över flera rader.</p><p>När detta används med två argument (<code>UNION(spatial1, spatial2)</code>) slår <code>UNION </code>samman två distinkta spatiala fält eller geometrier.</p><p>För punkter och linjesträngar kombinerar <code>UNION </code>alla element i en enda samling.För polygoner löses överlappande former och former som vidrör varandra upp i en enda polygon eller multipolygon.</p></td></tr></tbody></table>

### VALIDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntax</td><td><code>VALIDATE(spatial geometry)</code></td></tr><tr><td>Utdata</td><td>Geometri</td></tr><tr><td>Definition</td><td>Bekräftar geometrins topologiska korrekthet i ditt spatiala värde.Om värdet inte kan användas för analys på grund av problem, som att en polygons kantlinje korsar sig själv, blir resultatet null.Om geometrin är korrekt blir resultatet den ursprungliga geometrin.</td></tr><tr><td>Exempel</td><td><p><code>UNION(VALIDATE([Geometry]))</code></p></td></tr></tbody></table>

## Använda en spatial beräkning

### Skapa en spatial datakälla med MAKEPOINT

Med MAKEPOINT kan du aktivera en datakälla spatialt, så att du kan koppla den till en spatialfil med hjälp av en spatial koppling. För att använda MAKEPOINT måste dina data innehålla latitud- och longitud-koordinater.

1. Öppna Tableau Desktop och anslut till en spatial datakälla.
2. Under Anslutningar klickar du på Lägg till för att lägga till en andra datakälla som inte är spatial.
    
    De två datakällorna läggs till i arbetsytan.
    
    > [!TIP]
    > 
    > Tips: Dubbelklicka (kontroll-klicka på Mac) på en datakälla på arbetsytan för att få dialogrutan Koppla att visas.
3. Dra den icke spatiala datakällan till dialogrutan Koppla.
4. Klicka på ikonen Koppla.
5. I dialogrutan Koppla gör du följande:
    - Välj en kopplingstyp.
    - Under Datakälla väljer du ett spatialt fält från spatialfilen som du skapa kopplingen till. En globikon visas bredvid spatiala fält.
6. För den icke-spatiala datakällan väljer du Skapa kopplingsberäkning som kopplingssats.  
    ![Dialogrutan för kopplingar med alternativet Skapa kopplingsberäkning.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_spatialcalcs_csvspatial.png)
    
    Beräkningen bör se ut så här:
    
    `MAKEPOINT(Latitude,Longitude)`
7. Välj OK.
8. Välj operatorn Korsa kopplingssatsen för att skapa en datakälla för spatial analys.
9. När du är klar stänger du dialogrutan Koppla.

Mer information om spatiala kopplingar finns i [Koppla spatialfiler i Tableau](https://help.tableau.com/current/public/desktop/sv-se/maps_spatial_join.htm).

### Skapa en visualisering med MAKELINE

I Tableau Desktop laddar du ner arbetsboken Flight Path från Tableau Public, som du hittar[här](https://public.tableau.com/views/UseSpatialFunctionsMakeLineExampleWorkbook/FinishedFlightpaths?:embed=y&:display_count=yes&publish=yes&:origin=viz_share_link).

1. Navigera till ett nytt arbetsblad.
2. Välj Analys > Skapa beräknat fält.
3. I beräkningen som öppnas gör du följande:

- Ge det beräknade fältet namnet Flygvägar
- Ange följande formel

`MAKELINE(MAKEPOINT([Lat],[Lng]),MAKEPOINT([Dest Lat],[Dest Lng]))`

Denna formel tar latitud- och longitudkoordinater från dina startpunkts- och destinationsorter och omvandlar dem till geografiska punkter för spatial analys. Dessa koordinater används för att bygga upp tvåpunktslinjer mellan startpunkt och destination.

7. Klicka på OK när du är klar.

Det nya beräknade fältet visas under Dimensioner i rutan Data. Precis som med de andra fälten kan du använda detta i en eller flera visualiseringar.

9. I rutan Data dubbelklickar du på Flygvägar för att lägga till den i visualiseringen, som automatiskt ska visas som en karta.

![En karta som visar flygvägar inom USA och Mexiko.](/tableau/current/sv-se/public/desktop/sv-se/Img/maps_spatialcalcs_flight.png)

Beräkningen ger automatiskt böjda geodesiska linjer när linjerna sträcker sig över längs avstånd på jordklotet.

### Visualisera ett område med BUFFER

I Tableau Desktop laddar du ner arbetsboken Flight Path från Tableau Public, som du hittar[här](https://public.tableau.com/views/UseSpatialFunctionsMakeLineExampleWorkbook/FinishedFlightpaths?:embed=y&:display_count=yes&publish=yes&:origin=viz_share_link).

1. Navigera till ett nytt arbetsblad.
2. Högerklicka på rutan Data och välj Skapa parameter.
3. Konfigurera alternativen nedan i dialogrutan Parameter som öppnas:
    
    - Ge parametern namnet Buffertavstånd
    - Ställ in datatyp på heltal
    - Ställ in tillåtna värden på intervall
    - Ställ in minimiintervallet till 100, maximumintervallet på1 000 och stegstorleken på 100.
    
    ![Dialogrutan Skapa parameter med namn inställt på Buffertavstånd, datatyp inställt på heltal, tillåtna värden inställt på intervall, minimiintervall inställt på 100, maximumintervall inställt på 1 000 och stegstorlek inställt på 100.](/tableau/current/sv-se/public/desktop/sv-se/Img/map_buffer_2.png)
4. Klicka på OK när du är klar.

Med den här parametern kan vi anpassa buffertens radie, från 100 till 1000 miles. Högerklicka på parametern och välj Visa parameter.

6. Välj Analys > Skapa beräknat fält.
7. I beräkningen som öppnas gör du följande:

- Ge det kalkylerade fältet namnet Buffert
- Ange följande formel

`BUFFER(MAKEPOINT([Dest Lat],[Dest Lng]),[Buffer Distance],"miles")`

BUFFER-beräkningen tar spatiala punktdata och omvandlar dem till former med en radie i miles som bestäms av parametern Buffertavstånd.

Obs! Då BUFFER endast kan användas med spatiala punktdata konverterar vi latitud- och longituddata till en punkt med Makepoint, vilket visas i föregående exempel.

12. Klicka på OK när du är klar.

Det nya beräknade fältet visas i rutan Data. Precis som med de andra fälten kan du använda detta i en eller flera visualiseringar.

14. Dubbelklicka på Buffer i rutan Data för att lägga till den i visualiseringen, som automatiskt ska visas som en karta.
15. Dra Destination till färgpanelen på kortet Markeringar för att slutföra visualiseringen.

![En buffertkarta med karttypmarkeringar.](/tableau/current/sv-se/public/desktop/sv-se/Img/map_buffer_1.png)

Obs**!** Om vyn inte ser ut som bilden ovan ska du kontrollera att markeringstypen är satt till Karta och inte Cirkel. Mer information om markeringstyper finns i [Ändra typ av markering i vyn](https://help.tableau.com/current/public/desktop/sv-se/viewparts_marks_marktypes.htm).