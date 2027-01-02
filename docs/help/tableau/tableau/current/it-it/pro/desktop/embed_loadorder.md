---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d51af5b3abcc69be0887aea64b544feaefea01d0d98f1629f8f884a09b5aee11
title: Controllare l’ordine di caricamento per più viste incorporate
collection: tableau
version: current
locale: it-it
portal_url: https://docs.salesforce.com/tableau/current/it-it/pro/desktop/embed_loadorder.md
canonical_url: https://help.tableau.com/current/pro/desktop/it-it/embed_loadorder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c01ecfcaa690b22e88ae35f9ee369421a7397d6aad6309b8434ff361a5d07162
description: Il codice di incorporamento per Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[Passa al contenuto principale](#main-content)

# Controllare l’ordine di caricamento per più viste incorporate

> [!TIP]
> 
> Il codice di incorporamento per Tableau Server 2022.3 e versioni successive e Tableau Cloud è cambiato per consentire l’uso dell’API di incorporamento v3. Per informazioni aggiornate sull’incorporamento, consulta la [Guida dell’API di incorporamento](https://help.tableau.com/current/api/embedding_api/en-us/index.html). Le informazioni in questo argomento si riferiscono a versioni precedenti dell’incorporamento (con l’API JavaScript v1 e v2 Tableau).

Controllare l’ordine di caricamento con versioni precedenti dell’incorporamento

Puoi controllare l’ordine in cui vengono caricate più viste per le persone che lavorano con le tue visualizzazioni. È possibile accedere a questa funzionalità solo utilizzando il codice incorporato che si basa sul file JavaScript di Tableau.

Nell’esempio seguente vengono incorporate due viste. La seconda vista viene caricata per prima, seguita dalla vista superiore. Se incorpori più viste e assegni a tutte loro il medesimo valore di ordine di caricamento o se non specifichi i parametri dell’ordine di caricamento, queste verranno caricate nell’ordine in cui sono visualizzate nella pagina.

**Esempio di tag script**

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