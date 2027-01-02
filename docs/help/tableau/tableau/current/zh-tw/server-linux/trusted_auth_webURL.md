---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0abc3272147fdac32811cbf51b3270c1c51d92c8e64adffd381bbac8cf8f231a
title: 顯示檢視及票證
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/trusted_auth_webURL.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/trusted_auth_webURL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 175eef64b47abd9da225517be9cf53e16104f4bff73a18a85c1b8c405d29bf9a
description: Display an embedded view using a trusted ticket.
---
[跳至主要內容](#main-content)

# 顯示檢視及票證

在[建立 POST 請求](https://help.tableau.com/current/server-linux/zh-tw/trusted_auth_webrequ.htm)之後，您需要編寫一段代碼，以便向 Web 伺服器提供來自 Tableau Server 的檢視位置和票證。伺服器將使用此資訊來顯示檢視。如何指定取決於檢視是否為內嵌檢視以及 Tableau Server 是否執行多個網站。

**附註：**必須兌換受信任票證才能存取檢視。工作階段建立後，預設情況下，使用受信任票證進行驗證的使用者僅能存取檢視。他們無法存取工作簿、專案頁面或伺服器上託管的其他內容。可以使用 tsm `wgserver.unrestricted_ticket` 選項變更此預設。

## Tableau Server 檢視範例

下面是如何指定使用者僅透過 Tableau Server 存取的檢視的範例（該檢視不是內嵌檢視）。

http://<server\_name>/trusted/<unique\_ticket>/views/<workbook\_name>/<view\_name> 

如果 Tableau Server 正在執行[多個網站](https://help.tableau.com/current/server-linux/zh-tw/sites.htm)，並且該檢視位於 Default 網站之外的其他網站上，則需要向該路徑新增 `t/<site_id>`。例如：

http://<server\_name/trusted/<unique\_ticket>/t/Sales/views/<workbook\_name>/<view\_name> 

使用在 Tableau Server URL 中看到的相同大小寫形式。

## 內嵌檢視範例

下面是如何指定內嵌檢視的範例。您可採用兩種方法來編寫嵌入代碼，下面便提供了這兩種方法。不管使用哪種方法，您必須提供受信任的驗證所特有的一些資訊。有關詳情，請參閱[編寫內嵌代碼](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#embed_code.htm)。

**附註：**下面的範例使用內嵌代碼參數。有關詳情，請參閱 Tableau 說明中的[內嵌代碼參數](https://help.tableau.com/current/pro/desktop/zh-tw/help.htm#embed_list.htm)。

### 指令碼標記範例

**票證參數**

此範例使用 `ticket` 對象參數：

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

對於多網站 Tableau Server，以上範例為以下內容（檢視是在 `Sales` 網站上發佈的）：

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="800" height="600" style="display:none;"> 
    <param name="site\_root" value="/t/Sales" /> 
    <param name="name" value="MyCoSales/SalesScoreCard" /> 
    <param name="ticket" value="9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5" /> 
</object> 

**路徑參數**

您可以使用 `path` 參數顯式聲明檢視的完整路徑，而不是使用 `ticket`。使用 `path` 時，也不需要 `name` 參數，此參數在 Tableau JavaScript 嵌入代碼中通常是必需參數。

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
    <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/MyCoSales/SalesScoreCard" /> 
</object> 

以下是同一範例，但這次針對的是多網站伺服器。請附註：，此處使用的是 `/t/<site_id>`：

<script type="text/javascript" src="http://myserver/javascripts/api/viz\_v1.js"></script> 
<object class="tableauViz" width="900" height="700" style="display:none;"> 
     <param name="path" value="trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/t/Sales/views/MyCoSales/SalesScoreCard" /> 
</object> 

### Iframe 標記範例

<iframe src="http://tabserver/trusted/9D1ObyqDQmSIOyQpKdy4Sw==:dg62gCsSE0QRArXNTOp6mlJ5/views/workbookQ4/SalesQ4?:embed=yes" width="800" height="600"></iframe>