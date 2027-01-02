---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 00eb6ffe5fc4bc31fdea77cf19cb6e6eae3892cef2d563e912609384603acc4f
title: Ruimtelijk bestand
collection: tableau
version: current
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/current/nl-nl/public/desktop/examples_spatial_files.md
canonical_url: https://help.tableau.com/current/public/desktop/nl-nl/examples_spatial_files.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bdb79d81d786909535a725d5b893e940d4cc5d3930e770cea7e945db0f00b19e
description: Connect Tableau to spatial files such as Shapefiles, KML, GeoJSON, and Esri File Geodatabases.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# Ruimtelijk bestand

In dit onderwerp wordt beschreven hoe u Tableau verbindt met Shapefiles, MapInfo-tabelbestanden, KML-bestanden (Keyhole Markup Language), TopoJSON-bestanden, GeoJSON-bestanden en Esri File Geodatabases.

**Opmerking:** verbinding maken met ruimtelijke data wordt ondersteund in Tableau Desktop versie 10.2 en hoger.  

## Voordat u verbinding maakt

Voordat u verbinding kunt maken met ruimtelijke bestanden, moet u ervoor zorgen dat alle volgende bestanden zich in dezelfde directory bevinden:

- **Voor Esri-shapefilebestanden**: de map moet `.shp`\-, `.shx`\-, `.dbf`\- en `.prj`\-bestanden bevatten en ook `.zip`\-bestanden van het Esri-shapefilebestand.
    
    **Voor Esri File Geodatabases**: de map moet het `.gdb`\-bestand van het geodatabasebestand bevatten of het `.zip`\-bestand van het `.gdb.`\-geodatabasebestand.
- **Voor MapInfo-tabellen** (alleen Tableau Desktop): de map moet `.TAB`\-, `.DAT`\-, `.MAP`\- en `.ID`\- of `.MID`\- en `.MIF`\-bestanden bevatten.
- **Voor KML-bestanden**: de map moet de volgende informatie bevatten: `.kml`\-bestand.(Er zijn geen andere bestanden vereist.)
- **Voor GeoJSON-bestanden**: de map moet het `.geojson`\-bestand bevatten. (Er zijn geen andere bestanden vereist.)
- **Voor TopoJSON-bestanden**: de map moet het `.json`\- of `.topojson`\-bestand bevatten.(Er zijn geen andere bestanden vereist.)

**Opmerking**: bestanden zonder opmaak halen de inhoud van de hele map op.Verwijder om prestatieredenen onnodige bestanden en verminder de hoeveelheid data in de bestanden.  
  
In de huidige versies van Tableau kunt u alleen verbinding maken met puntgeometrieën, lineaire geometrieën en veelhoeken.U kunt geen verbinding maken met gemengde geometrietypen.  
  
Als uw data accenten op tekens niet juist weergeven, controleer dan of het bestand met **UTF-8** is gecodeerd.  

## Verbinding maken en de databron instellen

In Tableau Desktop: klik op het pictogram Nieuwe databron en selecteer Ruimtelijk bestand.  
In Tableau Cloud of Tableau Server (Creator-rol): selecteer Maken > Werkmap.Selecteer het tabblad Bestanden.

Ga dan als volgt te werk:

1. Ga naar de map met uw ruimtelijke data en selecteer het ruimtelijke bestand waarmee u verbinding wilt maken.
2. Selecteer Openen.

### Voorbeeld van een ruimtelijke bestandsdatabron

Hier is een voorbeeld van een ruimtelijke bestandsdatabron met Tableau Desktop op een Mac-computer:

![Voorbeeld van een ruimtelijk bestand met een datatabel met details over landzoogdieren.](/tableau/current/nl-nl/public/desktop/nl-nl/Img/examples_spatial_file1.png)

## Werken met de kolom Geometrie

Er zijn veel taken die u optioneel voor uw data kunt uitvoeren voordat u met de analyse begint, zoals het verbergen van velden of het wijzigen van veldnamen.Houd er echter rekening mee dat de volgende beperkingen van toepassing zijn bij het werken met de kolom Geometrie:

- U kunt de kolom Geometrie niet verbergen.
- U kunt de kolom Geometrie niet splitsen.
- U kunt op de pagina Databron geen berekend veld maken met de kolom Geometrie.

## Over .ttde- en .hhyper-bestanden in Tableau Desktop

Mogelijk ziet u .ttde- of .hhyper-bestanden wanneer u door de directory van uw computer navigeert. Wanneer u een Tableau-databron maakt die verbinding maakt met uw data, maakt Tableau een .ttde- of .hhyper-bestand. Dit bestand, ook wel een schaduwextract genoemd, wordt gebruikt om de snelheid waarmee uw databron in Tableau Desktop wordt geladen, te verbeteren. Hoewel een schaduwextract onderliggende data en andere informatie bevat die vergelijkbaar is met het standaard Tableau-extract, wordt een schaduwextract in een ander formaat opgeslagen en kan het niet worden gebruikt om uw data te herstellen.

**Opmerking**: .tde-bestanden worden niet langer ondersteund voor Tableau-versies na 2024.2. Alle extracten zijn nu in .hyper-indeling.

## Zie ook

[Tableau-kaarten maken op basis van bestanden met ruimtelijke data](https://help.tableau.com/current/public/desktop/nl-nl/maps_shapefiles.htm)