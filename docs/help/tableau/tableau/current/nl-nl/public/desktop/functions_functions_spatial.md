---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1ea373f6f33e41a6d0d610c6dd790ec0155ced82541fc9103a758084a8dd5c86
title: Ruimtelijke functies
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/functions_functions_spatial.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_spatial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 744c41430d5cb35cfc6330788c202ddc025a177ba570fc44dc1180e520274f60
description: Reference for spatial functions such as BUFFER, DISTANCE, and INTERSECTS.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Ruimtelijke functies

Met ruimtelijke functies kunt u geavanceerde ruimtelijke analyses uitvoeren en ruimtelijke bestanden combineren met data in andere formaten, zoals tekstbestanden of spreadsheets. U kunt bijvoorbeeld een ruimtelijk bestand met gemeenteraden hebben en een tekstbestand met de breedtegraad- en lengtegraadcoördinaten van gemelde kuilen in de weg. U kunt een ruimtelijke berekening gebruiken bij het maken van uw databron om deze bestanden samen te voegen en te analyseren in welk district de meeste tijd nodig is om gaten in de weg te repareren.

U kunt ook een lijn maken die twee datapunten met elkaar verbindt voor vertrek-/bestemmingskaarten. U kunt bijvoorbeeld een spreadsheet met data over het openbaar vervoer hebben waarin staat waar forenzen hun reis begonnen en eindigden. Met een ruimtelijke berekening kunt u zien welke routes forenzen nemen.

## Ruimtelijke functies beschikbaar in Tableau

### AREA

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>AREA(Spatial Polygon, 'units')</code></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Retourneert het totale oppervlak van een <code>&lt;spatial polygon&gt;</code>.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">AREA([Geometry], 'feet')</pre></td></tr><tr><td>Opmerkingen</td><td><p>Ondersteunde eenheidsnamen (moeten tussen aanhalingstekens staan in de berekening, zoals <code>'miles'</code>):</p><ul><li><i>meter</i>: meters, meter, m</li><li><i>kilometer</i>: kilometers, kilometer, km</li><li><i>mijlen</i>: mijlen, mijl</li><li><i>voeten</i>: voeten, voet</li></ul><p></p></td></tr></tbody></table>

### BUFFER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>BUFFER(Spatial point, distance, 'units')</code><p><code>BUFFER(Spatial linestring, distance, 'units')</code></p><p><code>BUFFER(Spatial polygon, distance, 'units')</code></p><ul><li><i>meter</i>: meters, meter, m</li><li><i>kilometer</i>: kilometers, kilometer, km</li><li><i>mijlen</i>: mijlen, mijl</li><li><i>voeten</i>: voeten, voet</li></ul></td></tr><tr><td>Uitvoer</td><td>Geometrie</td></tr><tr><td>Definitie</td><td><p>Bij ruimtelijke punten wordt een polygoonvorm geretourneerd die is gecentreerd over een <code>&lt;spatial point&gt;</code>, met een straal die wordt bepaald door de waarden <code>&lt;distance&gt;</code> en <code>&lt;unit&gt;</code>.</p><p>Bij lijntekenreeksen worden de polygonen berekend die worden gevormd door alle punten binnen de straalafstand van de lijntekenreeks op te nemen.</p><p>Bij polygonen wordt een polygoon berekend die een 'inset' (negatieve afstand) of 'outset' (positieve afstand) is van elke gegeven polygoon.</p></td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">BUFFER([Spatial Point Geometry], 25, 'mi')</pre><pre xml:space="preserve">BUFFER(MAKEPOINT(47.59, -122.32), 3, 'km')</pre><pre xml:space="preserve">BUFFER(MAKELINE(MAKEPOINT(0, 20),MAKEPOINT (30, 30)),20,'km'))</pre></td></tr><tr><td>Opmerkingen</td><td><p>Ondersteunde eenheidsnamen (moeten tussen aanhalingstekens staan in de berekening, zoals <code>'miles'</code>):</p><ul><li><i>meter</i>: meters, meter, m</li><li><i>kilometer</i>: kilometers, kilometer, km</li><li><i>mijlen</i>: mijlen, mijl</li><li><i>voeten</i>: voeten, voet</li></ul></td></tr></tbody></table>

### DIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>DIFFERENCE(Spatial, Spatial)</code></td></tr><tr><td>Uitvoer</td><td>Ruimtelijke veelhoek</td></tr><tr><td>Definitie</td><td>Berekent de delen van regio's die overblijven wanneer alle regio's in het tweede argument uit het eerste argument worden gehaald in overlappende gebieden.Verwijdert regio's uit het tweede argument in gebieden die niet overlappen.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">DIFFERENCE(Spatial Polygon1, Spatial Polygon2)</pre></td></tr><tr><td>Opmerkingen</td><td><p>Ondersteunt ruimtelijke veelhoeken en meerdere polygonen, geen ruimtelijke punten of lijnen.</p></td></tr></tbody></table>

### DISTANCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>DISTANCE(SpatialPoint1, SpatialPoint2, 'units')</code></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Retourneert de afstandsmeting tussen twee punten in de opgegeven <code>&lt;unit&gt;</code>.</td></tr><tr><td>Voorbeeld</td><td><pre>DISTANCE([Origin Point],[Destination Point], 'km')</pre></td></tr><tr><td>Opmerkingen</td><td><p>Ondersteunde eenheidsnamen (moeten tussen aanhalingstekens staan in de berekening, zoals <code>'miles'</code>):</p><ul><li><i>meter</i>: meters, meter, m</li><li><i>kilometer</i>: kilometers, kilometer, km</li><li><i>mijlen</i>: mijlen, mijl</li><li><i>voeten</i>: voeten, voet</li></ul></td></tr><tr><td>Beperkingen van de database</td><td>Deze functie kan alleen worden gemaakt met een live verbinding, maar blijft werken als de databron wordt omgezet naar een extract.</td></tr></tbody></table>

### INTERSECTION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>INTERSECTION (spatial, spatial)</code></td></tr><tr><td>Uitvoer</td><td>Veelhoek</td></tr><tr><td>Definitie</td><td>Berekent en retourneert de delen van regio's in het tweede argument die overlappen met regio's in het eerste argument.</td></tr><tr><td>Voorbeeld</td><td><tt>SNIJPUNT (Ruimtelijke polygoon1, Ruimtelijk polygoon2)</tt></td></tr><tr><td>Opmerkingen</td><td>Ondersteunt ruimtelijke veelhoeken en meerdere polygonen, geen ruimtelijke punten of lijnen.</td></tr></tbody></table>

### INTERSECTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>INTERSECTS (geometry1, geometry2)</code></td></tr><tr><td>Uitvoer</td><td>Booleaanse waarde</td></tr><tr><td>Definitie</td><td>Retourneert true of false om aan te geven of twee geometrieën elkaar in de ruimte overlappen.</td></tr><tr><td>Opmerkingen</td><td>Ondersteunde combinaties: punt/veelhoek, lijn/veelhoek en veelhoek/veelhoek.</td></tr></tbody></table>

### LENGTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>LENGTH(geometry, 'units')</code></td></tr><tr><td>Uitvoer</td><td>Getal</td></tr><tr><td>Definitie</td><td>Retourneert de geodetische padlengte van de lijntekenreeks of tekenreeksen in de <code>&lt;geometry&gt;</code> met behulp van de gegeven <code>&lt;units&gt;</code>.</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">LENGTH([Spatial], 'metres')</pre></td></tr><tr><td>Opmerkingen</td><td>Het resultaat is <code>&lt;NaN&gt;</code> als het geometrie-argument geen lijntekenreeksen bevat, hoewel andere elementen wel zijn toegestaan.</td></tr></tbody></table>

### MAKELINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>MAKELINE(SpatialPoint1, SpatialPoint2)</code></td></tr><tr><td>Uitvoer</td><td>Geometrie (lijn)</td></tr><tr><td>Definitie</td><td>Retourneert een lijnmarkering tussen twee punten</td></tr><tr><td>Voorbeeld</td><td><pre>MAKELINE(MAKEPOINT(47.59, -122.32), MAKEPOINT(48.5, -123.1))</pre></td></tr><tr><td>Opmerkingen</td><td>Handig voor het maken van vertrek-bestemmingskaarten.</td></tr></tbody></table>

### MAKEPOINT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>MAKEPOINT(latitude, longitude, [SRID])</code></td></tr><tr><td>Uitvoer</td><td>Geometrie (punt)</td></tr><tr><td>Definitie</td><td><p>Converteert data van de kolommen <code>&lt;latitude&gt;</code> en <code>&lt;longitude&gt;</code> naar ruimtelijke objecten.</p><p>Als het optionele argument <code>&lt;SRID&gt;</code> wordt toegevoegd, kunnen de invoerdata andere geprojecteerde geografische coördinaten zijn.</p></td></tr><tr><td>Voorbeeld</td><td><pre>MAKEPOINT(48.5, -123.1)</pre><pre xml:space="preserve">MAKEPOINT([AirportLatitude], [AirportLongitude])</pre><pre xml:space="preserve">MAKEPOINT([Xcoord],[Ycoord], 3493)</pre></td></tr><tr><td>Opmerkingen</td><td><p><code>MAKEPOINT</code> kan de automatisch gegenereerde velden voor breedtegraad en lengtegraad niet gebruiken.De databron moet standaard de coördinaten bevatten.</p><p><code>SRID</code> is een ruimtelijke referentie-identificatie die gebruikmaakt van <a href="https://epsg.io/" target="_blank">ESPG-referentiesysteemcodes</a> om coördinatensystemen te specificeren.Als <code>SRID</code> niet is gespecificeerd, wordt de WGS84-code aangenomen en worden parameters behandeld als breedtegraad/lengtegraad in graden.</p><p>Met <code>MAKEPOINT</code> kunt u een databron ruimtelijk inschakelen, zodat deze met behulp van een ruimtelijke join kan worden gekoppeld aan een ruimtelijk bestand.Zie <a href="https://help.tableau.com/current/public/desktop/nl-nl/maps_spatial_join.htm" class="xref">Een join maken van bestanden met ruimtelijke data in Tableau</a>voor meer informatie.</p></td></tr></tbody></table>

### NO\_CUTOUTS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>NO_CUTOUTS (spatial)</code></td></tr><tr><td>Uitvoer</td><td>Gecorrigeerde ruimtelijke polygoon</td></tr><tr><td>Definitie</td><td>Retourneert een gecorrigeerde ruimtelijke polygoon als voor een platte-aarde-interpretatie polygooninversies vereist zijn; anders wordt het origineel geretourneerd.</td></tr><tr><td>Opmerkingen</td><td><p>Voor ruimtelijke bestandsindelingen zoals Keyhole Markup Language (.kml) moeten polygoongrenzen een specifieke coördinaatrichting volgen.Als een dataset in omgekeerde richting grenzen trekt, interpreteert Tableau de buitenruimte als de vorm.<code>NO_CUTOUTS</code> herschikt deze coördinaten om de juiste lay-out te herstellen.</p></td></tr></tbody></table>

### OUTLINE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>OUTLINE(spatial polygon)</code></td></tr><tr><td>Uitvoer</td><td>Geometrie</td></tr><tr><td>Definitie</td><td>Converteert een polygoongeometrie naar lijntekenreeksen.</td></tr><tr><td>Opmerkingen</td><td><p>Handig voor het maken van een aparte laag voor een omtrek die anders kan worden vormgegeven dan de vulling.</p><p>Ondersteunt polygonen binnen multipolygonen.</p></td></tr></tbody></table>

### PARSE\_WKT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>PARSE_WKT (String)</code></td></tr><tr><td>Uitvoer</td><td>Ruimtelijk (geografie)</td></tr><tr><td>Definitie</td><td>Converteert een teksttekenreeksveld met bekende tekstrepresentaties (WKT) van geografische entiteiten (zoals punten, lijntekenreeksen of polygonen) naar een ruimtelijke waarde.</td></tr><tr><td>Opmerkingen</td><td><p>Er wordt aangenomen dat de coördinaten de breedte- en lengtegraad van WGS-84 gebruiken.Zie <a href="https://en.wikipedia.org/wiki/Well-known_text_representation_of_geometry">Bekende tekstweergave van geometrie</a> voor meer informatie over WKT.</p></td></tr></tbody></table>

### SHAPETYPE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>SHAPETYPE(geometry)</code></td></tr><tr><td>Uitvoer</td><td>Tekenreeks</td></tr><tr><td>Definitie</td><td>Retourneert een tekenreeks die de structuur beschrijft van de ruimtelijke <code>&lt;geometry&gt;</code>, zoals Leeg (Empty), Punt (Point), Meerdere punten (MultiPoint), Lijntekenreeksen (LineString), Meerdere lijntekenreeksen (MultiLinestring), Polygoon (Polygon), Meerdere polygonen (MultiPolygon), Gemengd (Mixed) en Niet-ondersteund (Unsupported).</td></tr><tr><td>Voorbeeld</td><td><pre xml:space="preserve">SHAPETYPE(MAKEPOINT(48.5, -123.1)) = "Point"</pre></td></tr></tbody></table>

### SYMDIFFERENCE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>SYMDIFFERENCE(spatial, spatial)</code></td></tr><tr><td>Uitvoer</td><td>Geometrie</td></tr><tr><td>Definitie</td><td>Berekent alle delen van regio's uit het tweede argument die overlappen met regio's in het eerste argument en verwijdert deze uit beide.Retourneert de resterende delen van regio's uit beide argumenten.</td></tr><tr><td>Voorbeeld</td><td><p><code>SYMDIFFERENCE(Spatial Polygon1, Spatial Polygon2)</code></p></td></tr></tbody></table>

### UNION

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>UNION(spatial 1, [spatial 2])</code></td></tr><tr><td>Uitvoer</td><td>Geometrie</td></tr><tr><td>Definitie</td><td>Combineert ruimtelijke geometrieën door aangrenzende of overlappende grenzen op te lossen in één ruimtelijke geometrie.</td></tr><tr><td>Opmerkingen</td><td><p>Bij gebruik met één argument (<code>UNION(spatial)</code>) fungeert <code>UNION </code>als een aggregatiefunctie die alle ruimtelijke objecten in een veld in alle rijen samenvoegt.</p><p>Bij gebruik met twee argumenten (<code>UNION(spatial1, spatial2)</code>) voegt <code>UNION </code> twee afzonderlijke ruimtelijke velden of geometrieën samen.</p><p>Voor punten en lijntekenreeksen combineert <code>UNION </code>alle elementen in één verzameling.Voor polygonen lossen overlappende of elkaar rakende vormen op in één polygoon of multipolygoon.</p></td></tr></tbody></table>

### VALIDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Syntaxis</td><td><code>VALIDATE(spatial geometry)</code></td></tr><tr><td>Uitvoer</td><td>Geometrie</td></tr><tr><td>Definitie</td><td>Bevestigt de topologische juistheid van de geometrie in uw ruimtelijke waarde.Als de waarde niet voor analyse kan worden gebruikt vanwege problemen zoals de omtrek van een polygoon die zichzelf snijdt, dan is het resultaat nul.Als de geometrie juist is, is het resultaat de oorspronkelijke geometrie.</td></tr><tr><td>Voorbeeld</td><td><p><code>UNION(VALIDATE([Geometry]))</code></p></td></tr></tbody></table>

## Een ruimtelijke berekening gebruiken

### Een ruimtelijke databron maken met gebruik van MAKEPOINT

Met MAKEPOINT kunt u een databron ruimtelijk inschakelen, zodat deze met behulp van een ruimtelijke join kan worden gekoppeld aan een ruimtelijk bestand. Om MAKEPOINT te kunnen gebruiken, moeten uw data breedtegraad- en lengtegraadcoördinaten bevatten.

1. Open Tableau en maak verbinding met een ruimtelijke databron.
2. Klik onder Verbindingen op Toevoegen om een tweede, niet-ruimtelijke databron toe te voegen.
    
    De twee databronnen worden toegevoegd aan het canvas.
    
    > [!TIP]
    > 
    > Tip: om het dialoogvenster Een join maken te openen, dubbelklikt u (control-klik op Mac) op een databron op het canvas.
3. Sleep de niet-ruimtelijke databron naar het dialoogvenster Een join maken.
4. Klik op het pictogram Een join maken.
5. Doe het volgende in het dialoogvenster Een join maken dat wordt getoond:
    - Selecteer een join-type.
    - Selecteer onder Databron een ruimtelijk veld uit uw ruimtelijk bestand waarvoor u een join wilt maken. Naast ruimtelijke velden staat een pictogram met een wereldbol.
6. Selecteer voor de niet-ruimtelijke databron 'Joinberekening maken' als JOIN-component.  
    ![Het dialoogvenster Join met de optie om een joinberekening te maken.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_spatialcalcs_csvspatial.png)
    
    De berekening zou er ongeveer als volgt moeten uitzien:
    
    `MAKEPOINT(Latitude,Longitude)`
7. Selecteer OK.
8. Selecteer de JOIN-componentoperator Intersects (Kruist) om een databron voor ruimtelijke analyse te maken.
9. Als u klaar bent, sluit u het dialoogvenster Een join maken.

Zie [Een join maken van bestanden met ruimtelijke data in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_spatial_join.htm)voor meer informatie over ruimtelijke joins.

### Een visualisatie maken met MAKELINE

Download in Tableau Desktop de Flight Path-werkmap van Tableau Public. Deze is [hier beschikbaar](https://public.tableau.nl/views/UseSpatialFunctionsMakeLineExampleWorkbook/FinishedFlightpaths?:embed=y&:display_count=yes&publish=yes&:origin=viz_share_link).

1. Navigeer naar een nieuw werkblad.
2. Selecteer Analyse > Berekend veld maken.
3. Doe het volgende in de berekening die wordt geopend:

- Geef het berekende veld de naam: Flight Paths (vluchtroutes)
- Voer de volgende formule in

`MAKELINE(MAKEPOINT([Lat],[Lng]),MAKEPOINT([Dest Lat],[Dest Lng]))`

Deze formule neemt de breedtegraad- en lengtegraadcoördinaten van uw plaats van vertrek en die van aankomst en zet ze om in geografische punten voor ruimtelijke analyse. Deze coördinaten worden gebruikt om tweepuntslijnen te bouwen tussen oorsprong en bestemming.

7. Klik op OK als u klaar bent.

Het nieuwe berekende veld wordt getoond onder Dimensies in het deelvenster Data. Net als uw andere velden kunt u deze in een of meer visualisaties gebruiken.

9. Dubbelklik in het deelvenster Data op Flight Paths om deze toe te voegen aan uw visualisatie. Deze zou automatisch als kaart moeten worden weergegeven.

![Een kaart met vliegroutes binnen de Verenigde Staten en Mexico.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_spatialcalcs_flight.png)

De berekening produceert automatisch gebogen geodetische lijnen wanneer de lijnen grotere delen van de aardbol beslaan.

### Een gebied visualiseren met BUFFER

Download in Tableau Desktop de Flight Path-werkmap van Tableau Public. Deze is [hier beschikbaar](https://public.tableau.nl/views/UseSpatialFunctionsMakeLineExampleWorkbook/FinishedFlightpaths?:embed=y&:display_count=yes&publish=yes&:origin=viz_share_link).

1. Navigeer naar een nieuw werkblad.
2. Klik met de rechtermuisknop op het deelvenster Data en selecteer Parameter maken.
3. Stel in het dialoogvenster Parameter dat wordt geopend de onderstaande opties in:
    
    - Noem de parameter Buffer Distance (bufferafstand)
    - Stel het datatype in op geheel getal
    - Stel Toegestane waarden in op Bereik
    - Stel het minimum bereik in op 100, het maximum bereik op 1.000 en de stapgrootte op 100.
    
    ![Het dialoogvenster Parameter maken met de naam Bufferafstand, het datatype op geheel getal, toegestane waarden op bereik, minimumbereik op 100, maximumbereik op 1000 en stapgrootte op 100.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/map_buffer_2.png)
4. Klik op OK als u klaar bent.

Met deze parameter kunnen we de straal van onze buffer aanpassen, van 100 tot 1.000 mijl. Klik met de rechtermuisknop op de parameter en selecteer Parameter tonen.

6. Selecteer Analyse > Berekend veld maken.
7. Doe het volgende in de berekening die wordt geopend:

- Geef het berekende veld de naam Buffer
- Voer de volgende formule in

`BUFFER(MAKEPOINT([Dest Lat],[Dest Lng]),[Buffer Distance],"miles")`

De BUFFER-berekening neemt puntruimtelijke data en zet deze om in vormen met een straal in mijlen, bepaald door de parameter Bufferafstand.

Opmerking: omdat BUFFER alleen kan worden gebruikt met puntruimtelijke data, converteren we de breedtegraad- en lengtegraaddata naar een punt met Makepoint, zoals gedemonstreerd in het vorige voorbeeld.

12. Klik op OK als u klaar bent.

Het nieuwe berekende veld wordt getoond in het deelvenster Data. Net als uw andere velden kunt u deze in een of meer visualisaties gebruiken.

14. Dubbelklik in het deelvenster Data op Buffer om deze toe te voegen aan uw visualisatie. Die zou automatisch als kaart moeten worden weergegeven.
15. Sleep Bestemming naar het paneel Kleur op de kaart Markeringen om de visualisatie te voltooien.

![Bufferkaart met markeringen van het kaarttype.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/map_buffer_1.png)

**Opmerking:** als uw weergave er niet uitziet zoals op de afbeelding hierboven, controleer dan of het type Markering is ingesteld op Kaart en niet op Cirkel. Zie [Het type markering in de weergave wijzigen](https://help.tableau.com/current/public/desktop/nl-nl/viewparts_marks_marktypes.htm) voor meer informatie.