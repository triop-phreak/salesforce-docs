---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4c27c01a84938e75c1d1e8beaa74dd00958166b756725f38006e0d6f9d7aa6d4
title: De laadvolgorde voor meerdere ingesloten weergaven beheren
collection: tableau
version: next
locale: nl-nl
portal_url: https://docs.salesforce.com/tableau/next/nl-nl/pro/desktop/embed_loadorder.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/nl-nl/embed_loadorder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3f3f4717c1443bdb4838d5ca38ee035c825fcc7b8f7ad34001422ca998b67f44
description: De insluitcode voor Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[Doorgaan naar hoofdinhoud](#main-content)

# De laadvolgorde voor meerdere ingesloten weergaven beheren

> [!TIP]
> 
> De insluitcode voor Tableau Server 2022.3 en hoger en Tableau Cloud is gewijzigd om de Embedding API v3 te gebruiken. Zie de [hulpsectie van de Tableau Embedding API](https://help.tableau.com/current/api/embedding_api/nl-nl/index.html) voor actuele informatie over insluiten. De informatie in dit onderwerp is bedoeld voor eerdere versies van insluiting (met behulp van de Tableau JavaScript API v1 en v2).

De laadvolgorde bepalen met behulp van eerdere versies van insluiting

U kunt de volgorde bepalen waarin meerdere weergaven worden geladen voor de mensen die met uw weergaven werken. Deze functie is alleen toegankelijk via een insluitcode die afhankelijk is van het Tableau JavaScript-bestand.

In het volgende voorbeeld zijn twee weergaven ingesloten. De tweede weergave wordt als eerste geladen, gevolgd door de bovenste weergave. Als u meerdere weergaven insluit en ze allemaal dezelfde waarde in de laadvolgorde geeft of als u geen parameters voor de laadvolgorde opgeeft, worden ze geladen in de volgorde waarin ze op de pagina verschijnen.

**Voorbeeld scripttag**

<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='600' height='400' style='display:none;'> 
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='MyCoSales/TopPerformers' /> 
   <param name='tabs' value='yes' /> 
   <param name='toolbar' value='yes' /> 
   <param name='filter' value='Salesperson=Top 5' /> 
   <param name='load-order' value='0' /> 
</object> 
<script type='text/javascript' src='http://myserver/javascripts/api/viz\_v1.js'> 
</script> 
<object class='tableauViz' width='600' height='400' style='display:none;'> 
   <param name='host\_url' value='http://myserver/' />  
   <param name='site\_root' value='' /> 
   <param name='name' value='MyCoSales/SalesScoreCard' /> 
   <param name='tabs' value='yes' /> 
   <param name='toolbar' value='yes' />  
   <param name='load-order' value='-1' /> 
</object>