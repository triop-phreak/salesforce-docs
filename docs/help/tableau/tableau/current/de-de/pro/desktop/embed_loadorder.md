---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1253cda232e2b7aba60d90e2cccba0588559aa42a6002bff2a73e2ecdf742e1d
title: Steuern der Ladereihenfolge für mehrere eingebettete Ansichten
collection: tableau
version: current
locale: de-de
portal_url: https://docs.salesforce.com/tableau/current/de-de/pro/desktop/embed_loadorder.md
canonical_url: https://help.tableau.com/current/pro/desktop/de-de/embed_loadorder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6c1454306354b525173f8cbaf09c31018af827e0682fa5db2b0510cd2a620f7
description: Der Einbettungscode für Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[Zum Hauptinhalt springen](#main-content)

# Steuern der Ladereihenfolge für mehrere eingebettete Ansichten

> [!TIP]
> 
> Der Einbettungscode für Tableau Server 2022.3 und höher und Tableau Cloud wurde geändert, um Embedding API v3 zu verwenden. Aktuelle Informationen zum Einbetten finden Sie in der [Embedding API-Hilfe](https://help.tableau.com/current/api/embedding_api/de-de/index.html). Die Informationen in diesem Thema beziehen sich auf frühere Einbettungsversionen (unter Verwendung der Tableau-JavaScript-API v1 und v2).

Kontrollieren der Ladereihenfolge mit früheren Einbettungsversionen

Sie können steuern, in welcher Reihenfolge mehrere Ansichten für die Personen, die mit Ihren Ansichten arbeiten, geladen werden. Auf diese Funktion kann nur über einen Einbettungscode, der auf der Tableau JavaScript-Datei beruht, zugegriffen werden.

Im folgenden Beispiel werden zwei Ansichten eingebettet. Die zweite Ansicht wird zuerst geladen, danach wird die obere Ansicht geladen. Wenn Sie mehrere Ansichten einbetten und ihnen den gleichen Ladereihenfolgenwert zuweisen oder wenn Sie keine Ladenreihenfolgenparameter angeben, dann werden die Ansichten in der Reihenfolge geladen, in der sie auf der Seite erscheinen.

**Script-Tag-Beispiel**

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