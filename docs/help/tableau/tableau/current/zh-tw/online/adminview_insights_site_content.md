---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d592334882c9a0174bee8dffaa2beed26687d76dbe6c87b5faa232a48d9997da
title: 站台內容資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/adminview_insights_site_content.md
canonical_url: https://help.tableau.com/current/online/zh-tw/adminview_insights_site_content.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9155a40ae519517f0779dcd03e319f550ddfa4d6e1bf3893a9cb7cac740139b7
description: Build custom views from the Site Content data source for governance of projects, data sources, and views.
---
[跳至主要內容](#main-content)

# 站台內容資料來源

站台內容資料來源提供有關站台上的專案、資料來源、流程、工作簿和檢視的控管資訊。提供關於內容項目的資料對於其項目類型，可能是唯一的。具有唯一欄位的項目類型位於標題與其項目類型相對應的資料夾中。

從 2023 年 12 月開始，Site Content 資料來源包含您站台的 Tableau Pulse 資訊。建立檢視時，可以在「指標」資料夾中找到專用於 Tableau Pulse 的欄位。

**附註：**無論為每個項目設定的權限如何，連線到站台內容資料來源的使用者會看到有關站台上所有內容項目的資料。如果您計劃分發給非管理使用者，請記住這一點。

## 建立自訂檢視

如果您是站台管理員或擁有管理員洞察專案存取權的人員，可以直接使用 Web 製作或透過 Tableau Desktop 從 Tableau Online 存取管理員洞察資料來源。有關連線至管理員洞察見解資料來源的詳情，請參閱[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)。

### 範例：站台發佈的資料來源中有多少是經過認證的？

使用下列步驟建立檢視，顯示站台上經過認證的已發佈資料來源的百分比。

1. 連線到站台內容資料來源。
2. 從「資料」窗格中，將「移轉資料（計數）」拖曳至「欄」架。
3. 從「資料」窗格，將「資料來源內容類型」拖曳至「篩選器」架，清除「全部」核取方塊，然後選取「已發佈」核取方塊。
4. 從「資料」窗格中，將「已認證資料來源」拖曳至「標記」卡的「色彩」。
5. 右鍵按一下「欄」架中的「CNT（移轉資料）」欄位，然後選取「快速表計算」\>「總計百分比」。

### 範例：如何按標記檢閱內容？

請依照下列步驟建立檢視，顯示站台上已標記的內容。

1. 連線到站台內容資料來源。
2. 建立一個包含要搜尋的標記值的參數。該參數將用於計算欄位。有關如何建立參數的詳情，請參閱 Tableau Desktop 和 Web 製作說明中的[建立參數](https://help.tableau.com/current/pro/desktop/zh-tw/parameters_create.htm)。
3. 在工具列中，按一下分析 > 建立計算欄位。
    
    1. 使用此計算可僅傳回參數值與整個標記相符的內容。
        
        1. 名稱：
            
            Tag Filter (Exact)
        2. 計算：
            
            CONTAINS(\[Tags\], "||" + <Your\_Parameter> + "||")
            
            **附註：**所有標記會合併為單一字串，並以雙豎線 (||) 字元分隔。
    2. 使用此計算可傳回參數值出現在 \[標記\] 字串內任何位置的內容。
        
        1. 名稱：
            
            Tag Filter (Wildcard)
        2. 計算：
            
            CONTAINS(\[Tags\], <Your\_Parameter>)
4. 在資料窗格中，將計算拖曳到篩選器架。

## 利用資料做更多事情

使用 Tableau Prep，可以將站台內容與以下欄位中的其他管理員洞察資料來源結合起來，以便更好地了解站台。如果要分析來自多個 Tableau Cloud 站台的資料，還必須聯結「站台 LUID = 站台 LUID」。

- 在「項目 ID = 項目 ID」和「項目類型 = 項目類型」上，將站台內容聯結至 TS 事件
- 在「所有者電子郵件 = 使用者電子郵件」或「所有者電子郵件 = 項目父專案所有者電子郵件」上，將站台內容聯結至 TS 使用者

如需更多資訊，請參閱 Tableau Prep 說明中的[彙總、聯結或聯集資料](https://help.tableau.com/current/prep/zh-tw/prep_combine.htm)。

## 日期結構描述

下表列出了站台內容資料來源中包含的欄位。每列資料都對應一個唯一的內容項目，其中項目 LUID 作為 Tableau Cloud 站台中內容的唯一識別碼。

**附註：**「站台內容」資料來源不包含虛擬連線資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>資料夾</th><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td rowspan="3">Data Source</td><td>Data Source Content Type</td><td>字串</td><td>指示資料來源是發佈的還是內嵌的。對於非資料來源的任何項目將為 NULL。</td></tr><tr><td>Data Source Database Type</td><td>字串</td><td>資料庫連線的類型（即 mysql、postgres、sqlproxy 等）。對於非資料來源的任何項目將為 NULL。</td></tr><tr><td>Data Source Is Certified</td><td>布林值</td><td>資料來源是否為經過認證的資料來源。對於非資料來源的任何項目將為 NULL。</td></tr><tr><td rowspan="14">Dates</td><td>Created At</td><td>日期-時間</td><td>項目完成的日期和時間（UTC）。</td></tr><tr><td>Created At (Local)</td><td>日期-時間</td><td>建立專案的日期和時間，由時區參數調整。</td></tr><tr><td>Extracts Incremented At</td><td>日期-時間</td><td>累加式重新整理資料來源的日期和時間（UTC）。僅適用於累加式重新整理。</td></tr><tr><td>Extracts Incremented At (Local)</td><td>日期-時間</td><td>資料來源累加式重新整理的日期和時間，由時區參數調整。</td></tr><tr><td>Extracts Refreshed At</td><td>日期-時間</td><td>上次重新整理資料來源的日期和時間（UTC）。僅適用於完整資料擷取重新整理。</td></tr><tr><td>Extracts Refreshed At (Local)</td><td>日期-時間</td><td>上次重新整理資料來源的日期和時間，由時區參數調整。</td></tr><tr><td>First Published At</td><td>日期-時間</td><td>項目首次發佈的日期和時間（UTC）。</td></tr><tr><td>First Published At (Local)</td><td>日期-時間</td><td>項目首次發佈的日期和時間，根據設定的時區參數進行調整。</td></tr><tr><td>Last Accessed At</td><td>日期-時間</td><td>上次透過存取檢視或連線到資料來源存取項目的日期和時間（UTC）。</td></tr><tr><td>Last Accessed At (Local)</td><td>日期-時間</td><td>上次存取項目的日期和時間，透過存取檢視或連線到資料來源，根據設定的時區參數進行調整。</td></tr><tr><td>Last Published At</td><td>日期-時間</td><td>項目上次發佈的日期和時間（UTC）。</td></tr><tr><td>Last Published At (Local)</td><td>日期-時間</td><td>項目上次發佈的日期和時間，根據設定的時區參數進行調整。</td></tr><tr><td>Updated At</td><td>日期-時間</td><td>項目上次更新的日期和時間（UTC）。</td></tr><tr><td>Updated At (Local)</td><td>日期-時間</td><td>項目上次更新的日期和時間，根據設定的時區參數進行調整。</td></tr><tr><td rowspan="2">Hyperlinks</td><td>Item Hyperlink</td><td>字串</td><td>站台上項目的完整 URL。（對於建立該項目的超連結很有用）。</td></tr><tr><td>Site Hyperlink</td><td>字串</td><td>Tableau Cloud 站台的根 URL</td></tr><tr><td rowspan="17">Item</td><td>Description</td><td>字串</td><td>項目的文字描述。對於檢視項目將為 NULL。</td></tr><tr><td>Has Incremental Extract</td><td>布林值</td><td>是否可以為此工作簿或資料來源執行累加式擷取。</td></tr><tr><td>Has Refresh Scheduled</td><td>布林值</td><td>工作簿或資料來源是否具有按排程重新整理的資料擷取。</td></tr><tr><td>Has Refreshable Extract</td><td>布林值</td><td><p>可重新整理擷取是否可用於工作簿或資料來源。</p><p>（例如：透過 REST API 發佈的 .hyper 檔案無法從 Tableau Cloud 重新整理，因此這些擷取將被標記為 False）</p></td></tr><tr><td>Is Data Extract</td><td>布林值</td><td>工作簿或資料來源是否包含擷取。</td></tr><tr><td>Item ID</td><td>數字</td><td>項目的 ID。該 ID 在每個項目類型和站台中都是唯一的。</td></tr><tr><td>Item LUID</td><td>字串</td><td>項目的 LUID。LUID 在每個項目類型和站台中都是唯一的。主要用於透過 REST API 引用內容。</td></tr><tr><td>Item Name</td><td>字串</td><td>項目顯示名稱</td></tr><tr><td>Item Parent Project ID</td><td>數字</td><td>包含項目的父專案的項目 ID，例如工作簿或資料來源。此項目的父專案的專案 ID。（例如：工作簿所在專案的項目 ID。）</td></tr><tr><td>Item Parent Project Level</td><td>字串</td><td>該項目的父專案的專案層級。（例如：工作簿所在專案的專案層級。）</td></tr><tr><td>Item Parent Project Name</td><td>字串</td><td>項目的父專案的名稱。例如，工作簿所在專案的項目名稱。</td></tr><tr><td>Item Parent Project Owner Email</td><td>字串</td><td>父專案擁有者的電子郵件地址</td></tr><tr><td>Item Revision</td><td>數字</td><td>項目的修訂編號。</td></tr><tr><td>Item Type</td><td>字串</td><td>此內容的項目類型。資料來源、流程、專案、檢視或工作簿。</td></tr><tr><td>Owner Email</td><td>字串</td><td>項目擁有者的電子郵件地址</td></tr><tr><td>Tags</td><td>字串</td><td>套用於項目的標記清單。所有標記會合併為單一字串，並以雙豎線 (||) 字元分隔。</td></tr><tr><td>Top Parent Project Name</td><td>字串</td><td><p>項目的頂層父專案的名稱。例如，位於該專案的專案階層的專案層級 0 的專案的專案名稱。如果是頂層專案，則為 NULL。</p></td></tr><tr><td rowspan="4">-</td><td>Size (bytes)</td><td>數字</td><td>項目的大小（以位元組為單位）(對於 GB 須 ÷1,000,000,000)</td></tr><tr><td>Size (MB)</td><td>數字</td><td>項目的大小（以 MB 為單位）（對於 GB 須 ÷1,000）</td></tr><tr><td>Total Size (bytes)</td><td>數字</td><td>項目的總計大小（以位元組為單位）（對於 GB 須 ÷1,000,000,000）</td></tr><tr><td>Total Size (MB)</td><td>數字</td><td>項目的總計大小（以 MB 為單位）（對於 GB 須 ÷1,000）</td></tr><tr><td rowspan="7">Metric</td><td>Adjustable Filter Options</td><td>字串</td><td>作為可調整的篩選器選項新增到指標定義中的欄位，或在指標上選取的篩選器選項。</td></tr><tr><td>Has Definition Filters</td><td>字串</td><td>是否套用定義篩選器。</td></tr><tr><td>Metric Definition Aggregation</td><td>字串</td><td>正在追蹤的度量彙總。</td></tr><tr><td>Metric Definition Data Source ID</td><td>字串</td><td>指標定義連線到的資料來源</td></tr><tr><td>Metric Definition ID for Related Metric</td><td>字串</td><td>與指標相關的定義</td></tr><tr><td>Metric Definition Number Format</td><td>字串</td><td>指標值的格式</td></tr><tr><td>Metric Time Granularity</td><td>字串</td><td>資料彙總的詳細資料層級</td></tr><tr><td rowspan="5">Project</td><td>Controlled Permissions Enabled</td><td>布林值</td><td>專案的資產權限設定。如果為 true，專案權限將被鎖定，資產將繼承專案權限規則。</td></tr><tr><td>Controlling Permissions Project LUID</td><td>字串</td><td>控制巢狀專案權限的專案 LUID。</td></tr><tr><td>Controlling Permissions Project Name</td><td>字串</td><td>控制巢狀專案權限的專案名稱。</td></tr><tr><td>Nested Projects Permissions Enabled</td><td>布林值</td><td>巢狀專案的資產權限設定。如果為 true，巢狀專案權限將被鎖定，且資產會繼承父專案的權限規則。</td></tr><tr><td>Project Level</td><td>數字</td><td>項目在其階層中的層級。每個層級的值遞增 1：0 = 頂層專案，1 = 父專案是頂級專案的專案，2 = 父專案的父專案是頂層專案的專案，依此類推。對於非專案的任何項目，該值為 NULL。</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>字串</td><td>與使用者關聯的站台 LUID。主要用於在 REST API 中引用站台。</td></tr><tr><td>Site Name</td><td>字串</td><td>Tableau Cloud 站台的名稱</td></tr><tr><td>-</td><td>Storage Quota (bytes)</td><td>數字</td><td>Tableau Cloud 站台的存放容量（以位元組為單位）。</td></tr><tr><td rowspan="4">View</td><td>View Title</td><td>字串</td><td>檢視的標題。對於不是檢視的項目，該值為 NULL。</td></tr><tr><td>View Type</td><td>字串</td><td>檢視的類型。故事、儀表板或工作表。對於不是檢視的項目，該值為 NULL。</td></tr><tr><td>View Workbook ID</td><td>數字</td><td>檢視的父工作簿的 ID。主要用於超連結和 REST API。對於不是檢視的項目，該值為 NULL。</td></tr><tr><td>View Workbook Name</td><td>字串</td><td>檢視的父工作簿的顯示名稱。對於不是檢視的項目，該值為 NULL。</td></tr><tr><td>Workbook</td><td>Workbook Shows Sheets As Tabs</td><td>布林值</td><td>工作簿的工作表是否顯示為索引標籤。對於非工作簿的項目，值為 NULL。</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>日期-時間</td><td>管理員洞察資料來源上次發佈的日期和時間（UTC）</td></tr><tr><td>Timezone</td><td>字串</td><td>指定顯示日期的時區。此欄位表示一個整數值，用於確定與 UTC 偏移的小時數。它不考慮日光節約時間調整。</td></tr></tbody></table>