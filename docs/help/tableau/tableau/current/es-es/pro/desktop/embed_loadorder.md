---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62e7770510e7402ce6d4e8fd301dbe9c8c75414dfe58e6c9b8cb2edd1aeaea68
title: Controlar el orden de carga de varias vistas incrustadas
collection: tableau
version: current
locale: es-es
portal_url: https://docs.salesforce.com/tableau/current/es-es/pro/desktop/embed_loadorder.md
canonical_url: https://help.tableau.com/current/pro/desktop/es-es/embed_loadorder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 82c8696abd6a8392b1171bdabedb88e1a6adda142482d964185bb507f6965237
description: El código para insertar de Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[Saltar al contenido principal](#main-content)

# Controlar el orden de carga de varias vistas incrustadas

> [!TIP]
> 
> El código para insertar de Tableau Server 2022.3 y versiones posteriores y Tableau Cloud ha cambiado para usar la API de inserción 3. Para obtener información actualizada sobre la incorporación, consulte la [ayuda de la API](https://help.tableau.com/current/api/embedding_api/es-es/index.html) de inserción. La información de este tema es para versiones anteriores de inserción (usando la API de JavaScript de Tableau 1 y 2).

Controle el orden de carga utilizando versiones anteriores de inserción

Puede controlar el orden en que se cargan vistas múltiples para las personas que trabajan con sus vistas. Solo se puede acceder a esta función mediante un código incrustado basado en el archivo de JavaScript de Tableau.

En el siguiente ejemplo, se incrustan dos vistas. La segunda vista carga primero, seguida por la vista superior. Si incrusta múltiples vistas y les proporciona el mismo valor de orden de carga, o si no especifica parámetros de orden de carga, se cargan en el orden en que aparecen en la página.

**Ejemplo de categoría de comando**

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