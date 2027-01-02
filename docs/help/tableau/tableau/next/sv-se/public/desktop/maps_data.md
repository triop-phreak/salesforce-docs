---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 185badb705fda92e7c93b8bea3ae0bd0371fd90dbe80b0905fe2d077c29df764
title: Platsdata som Tableau stöder för att skapa kartvyer
collection: tableau
version: next
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/next/sv-se/public/desktop/maps_data.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/sv-se/maps_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fef59f0c0e3a24282bcab629ff8b43e5b5a39bcdd3163f3fbb63337ab5ad64e6
description: Understand the location data Tableau supports for building map views.
products:
  - Tableau Desktop
---
[Hoppa till huvudinnehåll](#main-content)

# Platsdata som Tableau stöder för att skapa kartvyer

Tableau har stöd för världsomspännande flygplatskoder, orter, länder, regioner, territorier, län, landskap samt vissa postnummer och administrativa distrikt på sekundär nivån (motsvarande kommuner). Amerikanska riktnummer, demografiska statistikområden (CBSA), statistiska storstadsområden (MSA), kongressdistrikt och postnummer stöds också av Tableau. Dessutom stöds alla latitud- och longitudkoordinater, så länge de är i decimalgrader.

**Obs!** Se [Om Tableau-kartor](https://www.tableau.com/sv-se/mapdata#data) på Tableau-webbplatsen för en komplett lista över platsdata per land som Tableau har stöd för.

  

## Gör följande om Tableau inte känner igen dina platsdata

- **Om Tableau känner igen dina platsdata och automatiskt tilldelar geografiska roller till dina fält** (du vet om detta utförs då det finns en jordglobsikon ![Ikonen för att den geografiska rollen tillämpas på fältet.](/tableau/next/sv-se/public/desktop/sv-se/Img/geoicon.png) bredvid dem i rutan **Data**), är du redo att skapa en kartvy. Dubbelklicka på ett av dessa geografiska fält och en karta skapas.
- **Om Tableau inte omedelbart känner igen dina platsdata** och inte skapar en kartvy måste du tilldela geografiska roller till dina fält. Se avsnittet [Tilldela en geografisk roll till ett fält](https://help.tableau.com/v0.0/public/desktop/sv-se/maps_geographicroles.htm#AssignRole) för mer information.
    
    **Obs!** Den här proceduren fungerar endast om dina platsdata stöds av Tableau. Om dina data inte stöds av Tableau finns ett par saker du kan prova på under tiden för att kartlägga dessa data i Tableau:
    
    - [Redigera platsnamn i din datakälla för att matcha Tableau-platsnamn](https://help.tableau.com/v0.0/public/desktop/sv-se/maps_editlocation.htm)
    - [Anpassa dina data med geokodning](https://help.tableau.com/v0.0/public/desktop/sv-se/custom_geocoding.htm)
    - [Kombinera dina geografiska data](https://help.tableau.com/v0.0/public/desktop/sv-se/maps_customgeocode_ex_datablend.htm)
    
    **Obs!** Att ansluta till spatiala data stöds endast på Tableau Desktop version 10.2 och senare.

## Se även

[Om Tableau-kartdata](https://www.tableau.com/sv-se/mapdata#data)

[Om Tableau-kartpartner](https://www.tableau.com/sv-se/mapdata#vendors)

## Andra artiklar i det här avsnittet