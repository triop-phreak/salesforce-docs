---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 155b23278e2d00010385448db470f61bc1d2842c701b2677af8680c61d736679
title: Verbinding maken met ruimtelijke data in een database
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/pro/desktop/maps_spatial_sql.md
canonical_url: https://help.tableau.com/current/pro/desktop/nl-nl/maps_spatial_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 425485744e8c8db3177b8465f0a6e1a35af5ce1bc29eecec4155e928a8a6ebdc
description: Connect to spatial data in a database and use custom SQL or RAWSQL for analysis.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Verbinding maken met ruimtelijke data in een database

U kunt ruimtelijke kolommen die in uw database zijn opgeslagen, gebruiken om kaartvisualisaties te maken in Tableau. U kunt verbinding maken met ondersteunde ruimtelijke databronnen en hiermee visualisaties maken om ruimtelijke data te analyseren. U kunt ook verbinding maken met aangepaste SQL- of RAWSQL-query's om geavanceerde ruimtelijke analyses uit te voeren.

Tableau ondersteunt directe verbindingen met ruimtelijke data via de volgende connectors:

- Amazon Redshift
- Microsoft SQL Server
- Google BigQuery (vanaf Tableau 2026.2)
- Oracle
- PostgreSQL met PostGIS
- Pivotal Greenplum met PostGIS
- Snowflake

Zie de voorbeelden van connectors voor [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/nl-nl/examples_sqlserver.htm), [PostgreSQL](https://help.tableau.com/current/pro/desktop/nl-nl/examples_postgresql.htm), [Pivotal Greenplum Database](https://help.tableau.com/current/pro/desktop/nl-nl/examples_greenplum.htm), [Oracle](https://help.tableau.com/current/pro/desktop/nl-nl/examples_oracle.htm) of[Snowflake](https://help.tableau.com/current/pro/desktop/nl-nl/examples_snowflake.htm) voor meer informatie over het gebruik van deze connectors.

## Ondersteunde ruimtelijke data en SRID's

Voor **Microsoft SQL-server** worden alleen ruimtelijke data van het type Geografie ondersteund.

**PostgreSQL met PostGIS**, Oracle en **Pivotal Greenplum met PostGIS** ondersteunen velden van het type Geografie en Geometrie. Geometrievelden moeten het geotype (bijvoorbeeld POINT, LINESTRING) en SRID verstrekken om als ruimtelijk veld te worden herkend. Geografievelden moeten het te herkennen geotype opgeven.

**Opmerking**: in PostgreSQL met PostGIS kunt u verbinding maken met tabellen met beide typen gemengde geometrie (punten, lijnen en polygonen). Maar Tableau kan deze niet tegelijkertijd weergeven.

De volgende **SRID's** worden ondersteund door deze connectors:

- NAD83 (EPSG:4269)
- ETRS89 (EPSG:4258)
- WGS84 (EPSG:4326)

In PostgreSQL PostGIS is SRID standaard altijd WGS84 (EPSG: 4326).

Tableau ondersteunt zowel live- als extractverbindingen met behulp van deze connectors.

## Verbinding maken met ruimtelijke kolommen

**Opmerking**: vanaf Tableau 2026.2 kunt u verbinding maken met ruimtelijke kolommen in [Google BigQuery](https://help.tableau.com/current/pro/desktop/nl-nl/examples_googlebigquery.htm).

1. Open Tableau en maak verbinding met uw data.  
    Zie de voorbeelden van connectors voor [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/nl-nl/examples_sqlserver.htm), [PostgreSQL](https://help.tableau.com/current/pro/desktop/nl-nl/examples_postgresql.htm), [Oracle](https://help.tableau.com/current/pro/desktop/nl-nl/examples_oracle.htm), [Pivotal Greenplum Database](https://help.tableau.com/current/pro/desktop/nl-nl/examples_greenplum.htm) of [Snowflake](https://help.tableau.com/current/pro/desktop/nl-nl/examples_snowflake.htm) voor meer informatie over hoe u verbinding kunt maken met data met behulp van ondersteunde connectors.
2. Sleep op de pagina Databron, in het linkerdeelvenster onder Tabel, een tabel met ruimtelijke data naar het canvas.  
    ![De databron Seattle Public Schools wordt naar het canvas Databron gesleept.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_sql2.png)  
    
    Ruimtelijke kolommen hebben dezelfde naam als in uw database.
    
    U bent nu klaar om een kaart in Tableau te maken met behulp van ruimtelijke data. Zie [Een kaartweergave maken op basis van ruimtelijke data](https://help.tableau.com/current/pro/desktop/nl-nl/maps_shapefiles.htm#Build) voor meer informatie over het maken van kaarten uit ruimtelijke bestanden.

## Aangepaste SQL en RAWSQL gebruiken om geavanceerde ruimtelijke analyses uit te voeren

### Verbinding maken met een aangepaste SQL-query

1. Open Tableau en maak verbinding met uw database.
2. Op de pagina Databron sleept u in het linkerdeelvenster Nieuwe aangepaste SQL op het canvas.
3. Typ of plak uw query in het dialoogvenster Aangepaste SQL bewerken dat wordt getoond. Zie [Voorbeelden van aangepaste SQL-query's](#CustomSQL) voor voorbeelden van aangepaste SQL die u met ruimtelijke data kunt gebruiken.
4. Klik op OK als u klaar bent.

Zie [Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm) voor meer informatie.

### Voorbeelden van aangepaste SQL-query's

De volgende zoekopdrachten zijn voorbeelden. Houd er rekening mee dat aangepaste SQL-query's per databron kunnen verschillen.

#### Als uw data twee puntenreeksen bevatten, zoals scholen en parken, en u wilt laten zien waar deze elkaar kruisen:

SELECTEER S.\[naam\] als SchoolNaam, P.\[naam\] als PubSpaceNaam, S.geog\_schools.STBuffer(<Parameters.Radius>) als Geog\_School, P.geog\_pub\_space als Geog\_Pub\_Space VANUIT TestSpatial.dbo.seattle\_public\_schools S JOIN LINKS TestSpatial.dbo.seattle\_pub\_space P OP S.geog\_schools.STBuffer(<Parameters.Radius>). STIntersects(P.geog\_pub\_space) = 1

Met deze voorbeeldquery wordt een rij gegenereerd voor elk geval waarin een veelhoek voor openbare ruimte zich binnen een straal (in meters) van een school bevindt. Het resultaat van de query ziet er in het dataraster als volgt uit:

![Het deelvenster Databron met twee velden waarop de geografische rol is toegepast.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_sql3.png)

**Opmerking**: in dit voorbeeld wordt verwezen naar een parameter met de naam 'Radius'. Deze meet afstand (meters) en heeft de volgende instellingen:

- Datatype: zwevend
- Huidige waarde: 600
- Toegestane waarden: bereik
- Minimum: 100
- Maximum: 2.000
- Stapgrootte: 50

Met de parameter kunt u de relatie tussen scholen en openbare ruimten dynamisch aanpassen.

Zie [Parameters in een aangepaste SQL-query gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm#parameters) voor meer informatie.

#### Als u alleen data wilt rond een bepaald punt

`SELECT * FROM [Test_spatial_<username>].[dbo].[SDOT_Collisions] C WHERE C.geom.STIntersects(geography::STGeomFromText('POINT(-122.344706 47.650388)', 4326).STBuffer(1000))=1`

Met deze voorbeeldquery worden de data beperkt tot 1.000 meter rondom het PUNT. De straal kan een parameter zijn, zoals [de parameter die in het eerste voorbeeld wordt gebruikt](#Radius).

In plaats van een punt en een straal kan ook een rechthoek worden gebruikt. Bijvoorbeeld:

`SELECT * FROM [Test_spatial_<username>].[dbo].[SDOT_Collisions] C   WHERE C.geom.STIntersects(geography::STGeomFromText('POLYGON ((-122.3625 47.6642,-122.3625 47.6493,-122.3427 47.6493,-122.3422 47.6642,-122.3625 47.6642))', 4326))=1`

De volgorde waarin de punten van de veelhoek worden gedraaid (met de klok mee of tegen de klok in) bepaalt welke puntenset u krijgt. U kunt de volgorde van het draaien omkeren met de SQL Server-functie ReorientObject().

#### Als u een foutmelding krijgt over gemengde datatypen

`SELECT *, F.geom.STGeometryType() as geomtype FROM [Test_spatial_<username>].[dbo].[us_historic_fire_perimeters_dd83] F   WHERE F.geom.STGeometryType() = 'MultiPolygon' OR F.geom.STGeometryType() = 'Polygon'`

Met deze voorbeeldquery worden de ruimtelijke data van het type Geometrie eruit gefilterd, omdat Tableau geen ruimtelijke data van het type geometrie kan weergeven voor Microsoft SQL Server-verbindingen. U kunt ook andere ruimtelijke typen selecteren.

#### Als uw data te langzaam worden weergegeven in Tableau

`SELECT [Id], [OBJECTID], [fire_num], [year_], [acres], [fire_name], [unit_id], [Shape_Leng], [Shape_Area], [geom].Reduce(500) as SimpleGeom   FROM [Test_spatial_<username>].[dbo].[us_historic_fire_perimeters_dd83]   WHERE [geom].Reduce(500).STGeometryType() = 'MultiPolygon' OR [geom].Reduce(500).STGeometryType() = 'Polygon'`

Met deze voorbeeldquery kunt u de datagrootte aanzienlijk verkleinen. (Sommige objecten worden gereduceerd tot punten, en deze worden verwijderd.)

### RAWSQL gebruiken

Als u RAWSQL met ruimtelijke data wilt gebruiken, kunt u een berekend veld maken met de functies RAWSQL\_SPATIAL of RAWSQLAGG\_SPATIAL. Bijvoorbeeld: 

`RAWSQL_SPATIAL("Select %1.STIntersection(%2.STBuffer(200))",[school_geom], [park_geom])`

Deze formule retourneert unieke ruimtelijke data op basis van de kruising van twee waarden.

`RAWSQLAGG_SPATIAL("ST_ConvexHull(ST_Collect(%1))", [Geog])`

`RAWSQLAGG_SPATIAL("ST_ConcaveHull(ST_Collect(%1), %2, false)", [Geog], [ParameterValue])`

Deze retourneren beide een begrenzingsgebied rond de geleverde datapunten. ConcaveHull is een minimaal begrenzingsgebied op basis van de precisie, die in deze functie de parameterwaarde is.

Zie [Pass-through-functies (RAWSQL)](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_passthrough.htm) voor meer informatie over het gebruik van RAWSQL met ruimtelijke data. Zie [Een berekend veld maken](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_create.htm#Create) voor meer informatie over hoe u berekende velden kunt maken.

> [!WARNING]
> 
> Opmerking: ruimtelijke RAWSQL-functies zijn niet beschikbaar wanneer verbonden met Oracle.

**Opmerking**: het is mogelijk dat er fouten ontstaan bij het specifieke gebruik van RAWSQL voor PostGIS-functies bij het gebruik van PostgreSQL met PostGIS.

## Problemen met ruimtelijke verbindingen oplossen

### Prestatieproblemen

Bij het werken met samengevoegde ruimtelijke kolommen met een groot aantal records kunnen dubbele markeringen ontstaan. Dit kan resulteren in trage prestaties.

Om de prestaties te verbeteren, extraheert u de gekoppelde databron. Zie [Uw data extraheren](https://help.tableau.com/current/pro/desktop/nl-nl/extracting_data.htm) voor meer informatie.

### Microsoft SQL Server-foutmeldingen en oplossingen

Wanneer de ruimtelijke tabel een niet-ondersteunde ruimtelijke referentie gebruikt

**Foutbericht:**

Er is een fout opgetreden tijdens de communicatie met de Microsoft SQL Server-databron '<databronnaam>'.  
Onjuiste verbinding: Tableau kon geen verbinding maken met de databron  
\[Microsoft\]\[ODBC-stuurprogramma 13 voor SQL Server\]\[SQL Server\]Operandtypeconflict: geometrie is niet compatibel met geografie  
\[Microsoft\]\[ODBC-stuurprogramma 13 voor SQL Server\]\[SQL Server\]Transactie(s) konden niet worden voorbereid.

**Oplossing:**

- Exporteer de ruimtelijke data van Microsoft SQL Server naar een Shapefile en maak hier verbinding mee in Tableau. Verbindingen met ruimtelijke bestanden doorlopen een proces voor dataveranderingen dat duizenden projecties ondersteunt.
- Exporteer de data uit Microsoft SQL Server en transformeer de data met een GIS-tool zoals QGIS of ArcGIS. Laad de tabel vervolgens opnieuw in Microsoft SQL Server. ​​

Wanneer de ruimtelijke tabel meerdere typen ruimtelijke objecten bevat

Foutberichten:

Kan actie niet voltooien  
De ruimtelijke bewerking resulteerde in een MixedGeometry of MixedGeography, wat nog niet door Tableau wordt ondersteund.  
De ruimtelijke bewerking resulteerde in een MixedGeometry of MixedGeography, wat nog niet door Tableau wordt ondersteund.

**Oplossing:**​

Gebruik aangepaste SQL om de data te filteren. Zie het aangepaste SQL-voorbeeld [Als u een foutmelding krijgt over gemengde datatypen](#mix) voor meer informatie.

Wanneer meetwaarden in de visualisatie worden samengevoegd

Foutbericht:

Er is een fout opgetreden tijdens de communicatie met de Microsoft SQL Server-databron '<databronnaam>'  
Onjuiste verbinding: Tableau kan geen verbinding maken met de databron.  
Kan geen geaggregeerde functie uitvoeren voor een expressie die een aggregatie of subquery bevat.

**Oplossing**:

Het aggregeren van meetwaarden in de visualisatie opheffen: selecteer Analyse en wis dan Meetwaarden aggregeren.

### Foutmeldingen en oplossingen voor PostgreSQL met PostGIS, Oracle en Pivotal Greenplum met PostGIS

Bij gebruik van gemengde SRID's en een van de SRID's wordt niet ondersteund

**Foutbericht:**

Er is een fout opgetreden tijdens de communicatie met de PostgreSQL-databron '<databronnaam>'.  
Onjuiste verbinding: Tableau kan geen verbinding maken met de databron.  
Fout: bewerking op gemengde SRID-geometrieën;  
Fout tijdens het uitvoeren van de query  
<query> van <databron>  
FOUT: bewerking op gemengde SRID-geometrieën;  
Fout tijdens het uitvoeren van de query  
SELECTEER ST\_ForceCollection(ST\_Collect("mixed\_SRID\_geography"."location"::geometry)) ALS "clct:location:nk"  
VAN "public"."mixed\_SRID\_geography" "mixed\_SRID\_geography"HAVING (COUNT(1) > 0)

Oplossing:

Het aggregeren van meetwaarden in de visualisatie opheffen: selecteer Analyse en wis dan Meetwaarden aggregeren. Hierdoor worden de foutmelding en de data verwijderd waarbij de SRID niet wordt ondersteund.

Wanneer de ruimtelijke tabel een niet-ondersteunde ruimtelijke referentie gebruikt

In PostgreSQL met PostGIS kunt u verbinding maken met een tabel met niet-ondersteunde SRID's. Maar de kolom Geometrie wordt dan weergegeven als 'Onbekend'.

**Oplossing:**

- Exporteer de ruimtelijke data van PostgreSQL met PostGIS naar een Shapefile en maak hier verbinding mee in Tableau. Verbindingen met ruimtelijke bestanden doorlopen een proces voor dataveranderingen dat duizenden projecties ondersteunt.
- Exporteer de data uit PostgreSQL met PostGIS en transformeer de data met behulp van een GIS-tool zoals QGIS of ArcGIS. Laad de tabel vervolgens opnieuw in PostgreSQL met PostGIS. ​​

Wanneer een queryresultaat de limiet van 1 GB overschrijdt

**Foutbericht**:

”FOUT: arraygrootte overschrijdt het maximaal toegestane (1073741823); fout tijdens uitvoeren van de query”  
SELECTEER ST\_Collect(geom) VAN <data source>

**Oplossing**:

Schrijf de berekening opnieuw om deze efficiënter te maken. Zie [Best practices voor het maken van berekeningen in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_bestpractices.htm) of [Efficiënte berekeningen maken](https://help.tableau.com/current/pro/desktop/nl-nl/perf_efficient_calcs.htm).

## Voorbeeld: een kaart van ruimtelijke data maken vanuit Microsoft SQL Server

Het volgende voorbeeld laat zien hoe u de onderstaande kaart kunt maken. Hierop worden scholen binnen 600 meter van parken in Seattle (VS) weergegeven.

![Een kaart van openbare ruimtes binnen 400 meter van een school in Seattle.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_sql10.png)

In dit voorbeeld wordt een Microsoft SQL Server-verbinding met een database met de naam TestSpatial gebruikt. De volgende tabellen uit deze database worden gebruikt:

- seattle\_schools
- seattle\_public\_space

### Stap 1: verbinding maken

1. Open Tableau Desktop en maak verbinding met Microsoft SQL Server.
2. Op de pagina Databron sleept u in het linkerdeelvenster Nieuwe aangepaste SQL op het canvas.
3. Typ of plak een query in het dialoogvenster Aangepaste SQL bewerken dat wordt getoond.
    
    Voor dit voorbeeld wordt de volgende query gebruikt:
    
    SELECTEER S.\[name\] as SchoolName, P.\[name\] als PubSpaceName, S.geog\_schools.STBuffer(<Parameters.Radius>) als Geog\_School, P.geog\_pub\_space as Geog\_Pub\_Space FROM TestSpatial.dbo.seattle\_public\_schools S VOLLEDIGE JOIN TestSpatial.dbo.seattle\_public\_space P OP S.geog\_schools.STBuffer(<Parameters.Radius>). STIntersects(P.geog\_pub\_space) = 1
    
    **Opmerking**: in dit voorbeeld wordt verwezen naar een parameter met de naam 'Radius'. Zie [Parameters in een aangepaste SQL-query gebruiken](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm#parameters) voor meer informatie.
    
    Het resultaat van de query ziet er als volgt uit:
    
    ![Het deelvenster Databron met twee velden waarop de geografische rol is toegepast.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_sql3.png)

### Stap 2: de kaart bouwen

1. Ga naar een nieuw werkblad.
2. In het deelvenster **Data** dubbelklikt u op een ruimtelijk veld.
    
    In dit voorbeeld wordt **Geog\_School** gebruikt. Wanneer u hierop dubbelklikt, wordt het automatisch toegevoegd aan Detail op de kaart Markeringen en wordt een kaartweergave gemaakt.
    
    ![Een kaart van Seattle met datapunten, weergegeven door punten.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_sql4.png)
3. Sleep vanuit het deelvenster **Data** een dimensieveld naar Label op de kaart Markeringen. In dit voorbeeld wordt **School Name** gebruikt.
4. Selecteer Analyse \> Berekend veld maken.
5. Doe het volgende in de berekeningseditor die wordt geopend:
    
    - Geef het berekende veld een naam. In dit voorbeeld heeft het berekende veld de naam Intersection (kruispunt).
    - Voer een RAWSQL-formule in. In dit voorbeeld wordt de volgende formule gebruikt:
        
        RAWSQL\_SPATIAL ("Select %1.STIntersection(%2)", \[Geog\_School\], \[Geog\_Pub\_Space\])
        
        Deze formule retourneert unieke ruimtelijke data op basis van de kruising van twee geometrieën.
    - Klik op OK als u klaar bent.
6. Selecteer Analyseen schakel dan de optie Meetwaarden aggregeren uit.
7. Sleep vanuit het deelvenster **Data** het nieuwe berekende veld (in dit geval: **Intersection**) naar een nieuwe laag op het werkblad.
    
    ![Het vak Een markeringslaag toevoegen dat verschijnt wanneer u een geografisch veld naar een canvas sleept dat al een kaart bevat.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_sql6.png)  
    De kaart wordt bijgewerkt met een nieuwe laag veelhoeken uit het veld Intersection. Dankzij de RAWSQL-formule zijn de markeringen unieke ruimtelijke vormen.  
    ![Een kaart van de wijk Montlake in Seattle, waarop verschillende parken, straten en gebouwen zijn aangegeven.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_sql11.png)
8. Sleep vanuit het deelvenster **Data** een dimensieveld naar Detail op de kaart Markeringen. Hierdoor wordt het aggregeren van de markeringen opgeheven.
    
    In dit voorbeeld wordt de dimensie PubSpaceNaam gebruikt.
9. Sleep vanuit het deelvenster **Data** hetzelfde dimensieveld naar Kleur op de kaart Markeringen.
    
    In dit voorbeeld wordt aan elke openbare ruimte nu een kleur toegewezen.
    
    ![Een kaart van Seattle met daarop de locatie van Volunteer Park en de omliggende straten en gebouwen.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_sql7.png)

1. Formatteer de kaart. Zie [De vormgeving van uw kaarten aanpassen](https://help.tableau.com/current/pro/desktop/nl-nl/maps_options.htm) voor meer informatie.
    
    In dit voorbeeld wordt de volgende opmaak toegepast:
    
    - De buffermarkeringen van School (Geog\_School) zijn grijs gekleurd.
    - De markeringslabels met de School Name zijn wit gekleurd.
    - De achtergrondstijl van de kaart is ingesteld op Donker.
    - De laag Streets and Highways wordt weergegeven op de achtergrondkaart.
    
    De kaart is nu klaar.
    
    ![Een kaart van scholen in Seattle, Washington, met een interactief paneel.](/tableau/current/nl-nl/pro/desktop/nl-nl/Img/maps_sql9.png)

## Zie ook

[Tableau-kaarten maken op basis van bestanden met ruimtelijke data](https://help.tableau.com/current/pro/desktop/nl-nl/maps_shapefiles.htm)

[Verbinding maken met een aangepaste SQL-query](https://help.tableau.com/current/pro/desktop/nl-nl/customsql.htm)

[Pass-through-functies (RAWSQL)](https://help.tableau.com/current/pro/desktop/nl-nl/functions_functions_passthrough.htm)

[Aan de slag met berekeningen in Tableau](https://help.tableau.com/current/pro/desktop/nl-nl/calculations_calculatedfields_create.htm)

[Ruimtelijke data samenvoegen is traag en retourneert omgekeerde resultaten met ruimtelijke KML- of SQL-data geïmporteerd uit Shapefile of GeoJSON](https://kb.tableau.com/articles/issue/spatial-join-slow-and-returns-inverted-results-using-kml-or-sql-spatial-data-imported-from-shapefile-or-geojson?lang=nl-nl)