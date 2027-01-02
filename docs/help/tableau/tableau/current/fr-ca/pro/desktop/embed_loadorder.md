---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f72d5ce532560796e07d5685f38d34529c671322f13d80eef9c4b068e9b3519
title: Contrôler l’ordre de chargement de plusieurs vues intégrées
collection: tableau
version: current
locale: fr-ca
portal_url: https://docs.salesforce.com/tableau/current/fr-ca/pro/desktop/embed_loadorder.md
canonical_url: https://help.tableau.com/current/pro/desktop/fr-ca/embed_loadorder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 34a1e11772f4974854264b4d60d475ab302056972c3be5c308ee4403e20dff5f
description: Le code incorporé pour Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[Passer au contenu principal](#main-content)

# Contrôler l’ordre de chargement de plusieurs vues intégrées

> [!TIP]
> 
> Le code incorporé pour Tableau Server 2022.3 et versions ultérieures et Tableau Cloud a été modifié pour utiliser l’API d’intégration v3. Pour obtenir des informations à jour sur l’intégration, consultez l’[aide de l’API d’intégration](https://help.tableau.com/current/api/embedding_api/fr-ca/index.html). Les informations de cette rubrique concernent les versions antérieures de l’incorporation (utilisant l’API Tableau JavaScript v1 et v2).

Contrôler l’ordre de chargement à l’aide des versions antérieures de l’incorporation

Vous pouvez contrôler l’ordre dans lequel plusieurs vues sont chargées à l’intention des utilisateurs de vos vues. Pour accéder à cette fonctionnalité, il convient d’utiliser un code intégré reposant sur un fichier JavaScript Tableau.

Dans l’exemple suivant, deux vues sont intégrées. La seconde vue est chargée en premier, suivie par la vue supérieure. Si vous intégrez plusieurs vues et que vous leur attribuez à toutes la même valeur d’ordre de charge, ou encore si vous ne spécifiez aucun paramètre d’ordre de charge, ces vues sont chargées dans l’ordre dans lequel elles apparaissent dans la page.

**Exemple de balise Script**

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