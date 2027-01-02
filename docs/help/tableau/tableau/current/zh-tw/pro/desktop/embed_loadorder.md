---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3eea54950cbafd15ab7341d1c68270622239ffe92df07117bb8da5b86d36382b
title: 控制多個內嵌檢視的載入順序
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/embed_loadorder.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/embed_loadorder.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4969b4f9226b376faa4046f7bcd39564233b5980bbc22b59859a84f3b5bf50a3
description: Tableau Server 2022
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 控制多個內嵌檢視的載入順序

> [!TIP]
> 
> Tableau Server 2022.3 及更高版本和 Tableau Cloud 的內嵌程式碼已變更為使用內嵌 API v3。有關內嵌的目前資訊，請參閱[內嵌 API 說明](https://help.tableau.com/current/api/embedding_api/zh-tw/index.html)。本主題中的資訊適用於先前版本的內嵌（使用 Tableau JavaScript API v1 和 v2）。

使用先前版本的內嵌控制載入順序

您可以針對使用您的檢視的人員，對多個檢視的載入順序進行控制。只能使用依賴於 Tableau JavaScript 檔案的內嵌代碼來存取此功能。

在以下的範例中，內嵌了兩個檢視。首先載入第二個檢視，然後載入上面的檢視。如果內嵌多個檢視並為它們指定相同的載入順序值，或者不指定載入順序參數，則這些檢視將按出現在頁面上的順序載入。

**指令碼標記範例**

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