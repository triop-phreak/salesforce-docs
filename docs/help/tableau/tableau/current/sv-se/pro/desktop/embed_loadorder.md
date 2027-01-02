---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 55a9d6fc3a1df894cf4565a0e918b08e842f8b7e8dc313249578d1119869430c
title: Kontrollera inläsningsordning för flera inbäddade vyer
collection: tableau
version: current
locale: sv-se
portal_url: https://docs.salesforce.com/tableau/current/sv-se/pro/desktop/embed_loadorder.md
canonical_url: https://help.tableau.com/current/pro/desktop/sv-se/embed_loadorder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79419965b01c9e1455454e0e0b12b8804eafa27da59210317b5b2d83c93660cf
description: Inbäddningskoden för Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[Hoppa till huvudinnehåll](#main-content)

# Kontrollera inläsningsordning för flera inbäddade vyer

> [!TIP]
> 
> Inbäddningskoden för Tableau Server 2022.3 och senare och Tableau Cloud har ändrats till att använda Embedding API v3. Aktuell information om inbäddning finns i [Embedding API-hjälpen](https://help.tableau.com/current/api/embedding_api/sv-se/index.html). Informationen i det här ämnet gäller tidigare versioner av inbäddning (med hjälp av Tableau JavaScript API v1 och v2).

Styra inläsningsordning med tidigare versioner av inbäddning

Du kan styra den ordning i vilken olika vyer läses in för de som arbetar med vyerna. Den här funktionen kan bara användas via en inbäddningskod i Tableaus JavaScript-fil.

I följande exempel finns två inbäddade vyer. Den andra vyn läses in först, följd av den övre vyn. Om du bäddar in flera vyer och ger alla samma värde för inläsningsordning, eller om du inte anger några värden alls för inläsningsordning, så läses de in i den ordning de har på sidan.

**Exempel på skripttagg**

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