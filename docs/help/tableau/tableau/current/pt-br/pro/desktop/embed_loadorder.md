---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f740f9065f3794ad1615d36ac112f8d9bc53921b127adb9f5edeceb74ef56218
title: Controlar a ordem de carregamento para várias exibições inseridas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/embed_loadorder.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/embed_loadorder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 278ec62bcc1d944bd4f43832b21517a5d6c74177c64052b76b54385e5e44e314
description: O código de incorporação do Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Controlar a ordem de carregamento para várias exibições inseridas

> [!TIP]
> 
> O código de incorporação do Tableau Server 2022.3 e posterior e Tableau Cloud mudou para usar a Embedding API v3. Para obter informações atuais sobre incorporação, consulte a [ajuda da Embedding API](https://help.tableau.com/current/api/embedding_api/en-us/index.html). As informações neste tópico são para versões anteriores de incorporação (usando a API JavaScript do Tableau v1 e v2).

Controle a ordem de carregamento usando versões anteriores da incorporação

Você pode controlar a ordem em que várias exibições são carregadas para que as pessoas trabalhem com suas exibições. Este recurso pode ser acessado apenas usando o código inserido que depende do arquivo JavaScript do Tableau.

No exemplo a seguir, duas exibições são inseridas. A segunda exibição é carregada primeiro, seguida pela primeira. Se você inseriu várias exibições e fornecer a elas o mesmo valor de ordem de carregamento ou se não especificar os parâmetros de ordem de carregamento, elas serão carregadas na ordem em que aparecem na página.

**Exemplo de marca de script**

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