---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07b5b6a76d8054c8521a9c5e15f45714a341c8ac90d7b8445d645c22234de217
title: Door Tableau ondersteunde locatiedata voor het maken van kaartweergaven
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/maps_data.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/maps_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b62a33ad5c583f91676a4d031533295dd7f71be9835eadbb489f467384d7acbd
description: Understand the location data Tableau supports for building map views.
products:
  - Tableau Desktop
---
[Doorgaan naar hoofdinhoud](#main-content)

# Door Tableau ondersteunde locatiedata voor het maken van kaartweergaven

Tableau ondersteunt wereldwijde luchthavencodes, steden, landen, regio's, territoria, staten, provincies en sommige postcodes en administratieve districten op het tweede niveau (equivalenten van bestuurlijke gebieden). Amerikaanse netnummers, Core Based Statistical Areas (CBSA), Metropolitan Statistical Areas (MSA), congresdistricten en postcodes worden ook ondersteund door Tableau. Daarnaast worden alle breedtegraad- en lengtegraadcoördinaten ondersteund, zolang deze in decimale graden zijn.

**Opmerking:** Zie [Over Tableau Maps](https://www.tableau.com/nl-nl/mapdata#data) op de Tableau-website voor een volledige lijst met locatiedata per land die Tableau ondersteunt.

  

## Wat u moet doen als Tableau uw locatiedata niet herkent

- **Als Tableau uw locatiedata herkent en automatisch geografische rollen aan uw velden toewijst** (u weet dat dit is gebeurd omdat er een wereldbolpictogram ![Het pictogram Wereldbol dat aangeeft dat de geografische rol op het veld is toegepast.](/tableau/next/nl-nl/pro/desktop/nl-nl/Img/geoicon.png) wordt weergegeven naast de velden in het deelvenster **Data**), bent u klaar om een kaartweergave te maken. Dubbelklik op een van die geografische velden en u krijgt een kaart.
- **Als Tableau uw locatiedata niet onmiddellijk herkent** en u geen kaartweergave kunt maken, moet u geografische rollen aan uw velden toewijzen. Zie de sectie [Een geografische rol toewijzen aan een veld](https://help.tableau.com/v0.0/pro/desktop/nl-nl/maps_geographicroles.htm#AssignRole) om te leren hoe u dit kunt doen.
    
    **Opmerking**: Deze procedure werkt alleen als uw locatiedata door Tableau worden ondersteund. Als uw data niet door Tableau worden ondersteund, kunt u in de tussentijd een aantal dingen proberen om die data in Tableau in kaart te brengen:
    
    - [Locatienamen bewerken in uw databron zodat deze overeenkomen met de locatienamen in Tableau](https://help.tableau.com/v0.0/pro/desktop/nl-nl/maps_editlocation.htm)
    - [Aangepaste geocodering van uw data](https://help.tableau.com/v0.0/pro/desktop/nl-nl/custom_geocoding.htm)
    - [Uw geografisch data combineren](https://help.tableau.com/v0.0/pro/desktop/nl-nl/maps_customgeocode_ex_datablend.htm)
    - [Ruimtelijke data gebruiken om een kaartweergave te maken](https://help.tableau.com/v0.0/pro/desktop/nl-nl/maps_shapefiles.htm)
    
    **Opmerking**: Verbinding maken met ruimtelijke data wordt alleen ondersteund in Tableau Desktop versie 10.2 en hoger.

## Zie ook

[Over Tableau Maps-data](https://www.tableau.com/nl-nl/mapdata#data)

[Over Tableau Maps-partners](https://www.tableau.com/nl-nl/mapdata#vendors)

## Andere artikelen in deze sectie