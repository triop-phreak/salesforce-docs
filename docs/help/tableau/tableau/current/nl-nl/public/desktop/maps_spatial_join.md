---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f65ab5b85770402414a973e3f31b338cd65f08bc3ce54bc1991be6a3ff036aab
title: Een join maken van bestanden met ruimtelijke data in Tableau
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/maps_spatial_join.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/maps_spatial_join.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01a9a72031f02d6960428745f2fbda8ebfb9396ae4efbc33ba5f08f6da4867c7
description: Join spatial files using their geometry or with spatial calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Een join maken van bestanden met ruimtelijke data in Tableau

U kunt ruimtelijke data gebruiken om kaarten of andere soorten diagrammen te maken in Tableau. Als u twee ruimtelijke databronnen hebt, kunt u deze samenvoegen met hun ruimtelijke kenmerken (geografie of geometrie). U kunt een join maken van twee ruimtelijke bestanden of een ruimtelijke berekening gebruiken om een join te maken voor een ruimtelijk bestand met niet-ruimtelijke data, waaronder velden voor breedte- en lengtegraad.

Tableau ondersteunt verbinding met de volgende ruimtelijke databronnen:

- Vormbestanden
- MapInfo-tabellen
- Keyhole Markup Language (KML)-bestanden
- GeoJSON-bestanden
- TopoJSON-bestanden
- Esri File Geodatabases

Als u WKT (Well Known Text) in een .csv- of Excel-bestand hebt, kunt u de data importeren en deze vervolgens op de pagina Databron vertalen naar ruimtelijke data. U kunt MAKEPOINT ook gebruiken om data met breedte- en lengtegraadcoördinaten om te zetten in ruimtelijke data. Zie [Een ruimtelijke databron maken met gebruik van MAKEPOINT](https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_spatial.htm#Create).

Zie het connectorvoorbeeld [Ruimtelijk bestand](https://help.tableau.com/current/public/desktop/nl-nl/examples_spatial_files.htm) voor meer informatie over de typen ruimtelijke bestanden waarmee u verbinding kunt maken in Tableau en hoe u verbinding kunt maken.

**Belangrijke opmerking:** in Tableau 2021.3 of later kunt u ruimtelijke verbindingen maken tussen functies voor punt/veelhoek, veelhoek/lijn, veelhoek/veelhoek en lijn/veelhoek. In Tableau 2021.2 en eerdere versies kunt u alleen ruimtelijke joins maken tussen punten en veelhoeken.

## Een join maken voor ruimtelijke bestanden

> [!TIP]
> 
> Tip: als u ruimtelijke joins wilt maken, bewerken of bekijken, moet u eerst een logische tabel openen in het canvas Relatie (het gebied dat u ziet wanneer u een databron voor het eerst opent of maakt). Vervolgens opent u het canvas Join.

1. Open Tableau en maak verbinding met de eerste ruimtelijke databron.
2. Open het canvas Join voor uw databron door te dubbelklikken op de tabel op het canvas. Zo opent u het canvas Join (de fysieke laag).
3. Klik op Toevoegen linksboven op de pagina Databron onder Verbindingen.
4. Maak verbinding met uw tweede databron in het menu Een verbinding toevoegen dat wordt getoond. Sleep de tweede databron naar het canvas Join.  
    ![Een diagram van een ruimtelijke verbinding tussen ruimtelijke datasets.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/spatial_join1.png)

1. Klik op het pictogram Een join maken.
2. Doe het volgende in het dialoogvenster Een join maken dat wordt getoond:

- Selecteer een join-type.
    
    Zie [Joins maken van uw data](https://help.tableau.com/current/public/desktop/nl-nl/joining_tables.htm#jointypes) voor meer informatie over enkele van deze types.
- Selecteer onder Databron een ruimtelijk veld om een join mee te maken.
    
    Let op: Geometrie is de standaard veldnaam voor ruimtelijke bestandsbronnen, behalve in SQL Server, waar gebruikers veldnamen maken. Naast ruimtelijke velden staat een pictogram met een wereldbol ![Het pictogram Wereldbol dat aangeeft dat de geografische rol op het veld is toegepast.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/globe.png).
- Selecteer voor de tweede databron een ander ruimtelijk veld. Als uw tweede databron geen ruimtelijk bestand is en breedte- en lengtegraadvelden bevat, selecteert u Joinberekening maken als join-component, zodat uw data in een ruimtelijke join kunnen worden gebruikt. Zie [Ruimtelijke functies](https://help.tableau.com/current/public/desktop/nl-nl/functions_functions_spatial.htm) voor meer informatie.
- Klik op het teken \= en selecteer vervolgens Kruist uit het keuzemenu. U kunt alleen twee ruimtelijke velden laten kruisen.
    
    ![Het Tableau-dialoogvenster voor joins met opties voor binnenste, linker, rechter en volledig buitenste joins.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/spatial_join2.png)

4. Als u klaar bent, sluit u het dialoogvenster Een join maken.
    
    De kaart wordt bijgewerkt om het aantal waarnemingen van watervogels in elk bassin weer te geven. U bent nu klaar om uw ruimtelijke data te analyseren.
    
    ![Een kaart van Japan, waarbij verschillende tinten groen hellingsgraden aangeven.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/maps_spatial_analysis.png)
    
    Zie [Diagrammen maken en data analyseren](https://help.tableau.com/current/public/desktop/nl-nl/design_and_analyze.htm) voor meer informatie over het maken van verschillende grafiektypen.

## Problemen met ruimtelijke joins oplossen

### SQL Server-fout: geometrie is niet compatibel met geografie

Hoewel SQL Server geografische en geometrische datatypes ondersteunt, ondersteunt Tableau alleen geografische datatypen van SQL Server uit de volgende geografische gebieden: EPSG:WGS84 = 4326, EPSG:NAD83 = 4269, EPSG:ETRS89=4258. Als u een ander geografie- of een geometrieveld van SQL Server aan uw analyse probeert toe te voegen, ontvangt u een foutmelding.

### Volgorde van hoekpunten

Verschillende ruimtelijke systemen kunnen hun hoekpunten anders ordenen. Als twee ruimtelijke bestanden twee verschillende volgordes voor hoekpunt bevatten, kan dit problemen met uw analyse veroorzaken. Tableau interpreteert de opgegeven volgorde op basis van de volgorde van de ruimtelijke databron.

Zie [Ruimtelijke data samenvoegen is traag en retourneert omgekeerde resultaten met ruimtelijke KML- of SQL-data geïmporteerd uit Shapefile of GeoJSON](https://kb.tableau.com/articles/issue/spatial-join-slow-and-returns-inverted-results-using-kml-or-sql-spatial-data-imported-from-shapefile-or-geojson?lang=nl-nl) en [Ondersteuning van geavanceerde ruimtelijke analyses met wijzigingen aan lijnen en veelhoekranden in Tableau](https://www.tableau.nl/about/blog/2018/8/supporting-advanced-spatial-analytics-changes-lines-and-polygon-edges-tableau?_ga=2.102831876.545437502.1654528953-1215196164.1596129853) in de Tableau-knowledgebase voor meer informatie.

## Zie ook:

[Ruimtelijk bestand](https://help.tableau.com/current/public/desktop/nl-nl/examples_spatial_files.htm)

[Joins maken van uw data](https://help.tableau.com/current/public/desktop/nl-nl/joining_tables.htm)

[Tableau-kaarten maken op basis van bestanden met ruimtelijke data](https://help.tableau.com/current/public/desktop/nl-nl/maps_shapefiles.htm)

[Kaarten met dubbele as (gelaagde kaarten) maken in Tableau](https://help.tableau.com/current/public/desktop/nl-nl/maps_dualaxis.htm)