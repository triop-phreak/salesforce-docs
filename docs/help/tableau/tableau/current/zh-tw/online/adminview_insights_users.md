---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b1fa011d80675e4ba55458cda1b806f2547c6ea74ea83e1f116c3b94bce1d8de
title: TS 使用者資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/adminview_insights_users.md
canonical_url: https://help.tableau.com/current/online/zh-tw/adminview_insights_users.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dc2d72d6db84716821d2239e09f6feef0e7eea3ff4c64812d4cafeee66de0ba4
description: Build custom views from the TS Users data source covering site roles, licenses, and product usage.
---
[跳至主要內容](#main-content)

# TS 使用者資料來源

TS 使用者包含如剩餘授權、站台角色以及使用者擁有的工作簿和檢視等使用者相關資料。從 2023 年 5 月開始，TS 使用者包含 Tableau Desktop、Tableau Prep、Web 製作和站台角色特定功能的產品啟用與使用資料。

若使用者的站台角色變更為未授權，則他們的資訊會保留在 TS 使用者資料來源中。然而，使用者從站台移除時，他們的資訊也會在 36 小時內從 TS 使用者中移除。

## 建立自訂檢視

如果您是站台管理員或擁有管理員洞察專案存取權的人員，可以直接使用 Web 製作或透過 Tableau Desktop 從 Tableau Online 存取管理員洞察資料來源。有關連線至管理員洞察見解資料來源的詳情，請參閱[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)。

### 範例：使用了多少個授權？

使用下列步驟建立顯示已使用授權數量的檢視。

1. 連線到 TS 使用者資料來源。
2. 從「資料」窗格，將「度量名稱」拖曳至「列」架，將「度量值」 拖曳至「欄」架。
3. 在「列」架中右鍵按一下「量值名稱」欄位，然後選取「顯示篩選器」。
4. 按一下「量值名稱」篩選器下拉式功能表，然後選取「自訂」\>「顯示套用按鈕」。
5. 在篩選器中，選取「允許的授權總數」和「已佔用授權總數」核取方塊，然後按一下「套用」。

## 利用資料做更多事情

使用 Tableau Prep，可以將 TS 使用者與以下欄位中的其他管理員洞察資料來源結合起來，以便更好地了解站台。如果要分析來自多個 Tableau Cloud 站台的資料，還必須聯結「站台 LUID = 站台 LUID」。

- 在「使用者 LUID = 使用者 LUID」上，聯結 TS 使用者
- 在「使用者 ID = 演員使用者 id」上，聯結 TS 使用者至 TS 事件
- 將 TS 使用者聯結至在「使用者電子郵件 = 所有者電子郵件」或「使用者電子郵件 = 項目父專案所有者電子郵件」上的站台內容

如需更多資訊，請參閱 Tableau Prep 說明中的[彙總、聯結或聯集資料](https://help.tableau.com/current/prep/zh-tw/prep_combine.htm)。

## 日期結構描述

下表列出了 TS 使用者資料來源中包含的欄位。每列資料對應於 Tableau Cloud 站台上的唯一使用者。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>資料夾</th><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td rowspan="9">License Utilization</td><td>Allowed Creators</td><td>數字</td><td>允許的 Creator 授權總數</td></tr><tr><td>Allowed Explorers</td><td>數字</td><td>已購買的 Explorer 授權總數</td></tr><tr><td>Allowed Viewers</td><td>數字</td><td>已購買的 Viewer 授權總數</td></tr><tr><td>Occupied Creator Licenses</td><td>計算欄位</td><td>已佔用的 Creator 授權數量</td></tr><tr><td>Occupied Explorer Licenses</td><td>計算欄位</td><td>已佔用的 Explorer 授權數量</td></tr><tr><td>Occupied Viewer Licenses</td><td>計算欄位</td><td>已佔用的 Viewer 授權數量</td></tr><tr><td>Total Allowed Licenses</td><td>數字</td><td><p>允許的授權總數</p></td></tr><tr><td>Total Occupied Licenses</td><td>計算欄位</td><td>已佔用授權總數</td></tr><tr><td>Total Remaining Licenses</td><td>計算欄位</td><td>剩餘授權總數</td></tr><tr><td rowspan="3">Site</td><td>Site Luid</td><td>字串</td><td>與使用者關聯的站台 LUID。主要用於在 Tableau Server API 中引用站台。</td></tr><tr><td>Site Name</td><td>字串</td><td>Tableau Cloud 站台的名稱</td></tr><tr><td>Site Version</td><td>字串</td><td>在託管站台的 Tableau Cloud Pod上執行的 Tableau Server 版本</td></tr><tr><td rowspan="4">Traffic to Content - Historical</td><td>Total Traffic - Data Sources</td><td>數字</td><td><p>使用者資料來源被存取的總次數</p></td></tr><tr><td>Total Traffic - Views</td><td>數字</td><td>使用者檢視被存取的總次數</td></tr><tr><td>Unique Visitors - Data Sources</td><td>數字</td><td><p>存取用戶資料來源的唯一使用者數量</p></td></tr><tr><td>Unique Visitors - Views</td><td>數字</td><td>存取使用者檢視的唯一使用者數量</td></tr><tr><td rowspan="8">User</td><td>User Creation Date</td><td>日期-時間</td><td>使用者帳戶的建立日期和時間（UTC）</td></tr><tr><td>User Email</td><td>字串</td><td>與使用者帳號關聯的電子郵件地址</td></tr><tr><td>User Friendly Name</td><td>字串</td><td>與使用者帳戶關聯的使用者易記名稱</td></tr><tr><td>User ID</td><td>數字</td><td>使用者的內部識別碼</td></tr><tr><td>User License Type</td><td>字串</td><td><p>與使用者關聯的基於使用者的授權：Viewer、Explorer 或 Creator。</p></td></tr><tr><td>User LUID</td><td>字串</td><td>使用者的 LUID。主要用於在 Tableau Server API 中引用使用者</td></tr><tr><td>User Name</td><td>字串</td><td>與使用者帳戶關聯的使用者名稱。</td></tr><tr><td>User Site Role</td><td>字串</td><td>使用者的站台角色。決定使用者在站台上可以擁有的最大存取層級。</td></tr><tr><td rowspan="4">User Activity - Historical</td><td>Access Events - Data Sources</td><td>數字</td><td>使用者存取已發佈資料來源的次數。</td></tr><tr><td>Access Events - Views</td><td>數字</td><td>使用者存取檢視的次數。</td></tr><tr><td>Publish Events - Data Sources</td><td>數字</td><td>使用者發佈資料來源的次數。</td></tr><tr><td>Publish Events - Workbooks</td><td>數字</td><td>使用者發佈工作簿的次數。</td></tr><tr><td rowspan="13">User Activity - Most Recent Event</td><td>Data Source - Last Access Date</td><td>日期-時間</td><td>使用者上次造訪已發佈資料來源的日期和時間（UTC）</td></tr><tr><td>Data Source - Last Publish Date</td><td>日期-時間</td><td>使用者上次發佈已發佈資料來源的日期和時間（UTC）</td></tr><tr><td>Last Login Date</td><td>日期-時間</td><td>使用者上次登入的日期和時間（UTC）。</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - Last Access Date</td><td>日期-時間</td><td>使用者上次從 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 連線到 Tableau Cloud 的日期和時間（UTC）。僅在使用基於登入的授權管理 (LBLM) 啟用 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 時記錄。</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - Last Access Date (Local)</td><td>日期-時間</td><td>使用者上次從 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 連線到 Tableau Cloud 的日期和時間（由時區參數調整）。僅在使用基於登入的授權管理 (LBLM) 啟用 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 時記錄。</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - 上次產品版本</td><td>字串</td><td>上次用於連線到 Tableau Cloud 的 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 版本。僅在使用基於登入的授權管理 (LBLM) 啟用 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 時記錄。</td></tr><tr><td>Tableau Prep - Last Access Date</td><td>日期-時間</td><td>使用者上次從 Tableau Prep 連線到 Tableau Cloud 的日期和時間（UTC）。僅在使用基於登入的授權管理 (LBLM) 啟動 Tableau Prep 時記錄。</td></tr><tr><td>Tableau Prep - Last Access Date (Local)</td><td>日期-時間</td><td>使用者上次從 Tableau Prep 連線到 Tableau Cloud 的日期和時間，由時區參數調整。僅在使用基於登入的授權管理 (LBLM) 啟動 Tableau Prep 時記錄。</td></tr><tr><td>Tableau Prep - Last Product Version</td><td>字串</td><td>上次用於連線 Tableau Cloud 的 Tableau Prep 版本。僅在使用基於登入的授權管理 (LBLM) 啟動 Tableau Prep 時記錄。</td></tr><tr><td>View - Last Access Date</td><td>日期-時間</td><td>使用者上次存取檢視的日期和時間（UTC）。</td></tr><tr><td>Web Authoring - Last Access Date</td><td>日期-時間</td><td>使用者上次存取 Web 製作環境的日期和時間（UTC）。</td></tr><tr><td>Web Authoring - Last Access Date (Local)</td><td>日期-時間</td><td>使用者上次存取 Web 製作環境的日期和時間，由時區參數調整。</td></tr><tr><td>Web Authoring - Last Publish Date</td><td>日期-時間</td><td>使用者上次發佈工作簿的日期和時間（UTC）</td></tr><tr><td rowspan="7">User Content</td><td>Certified Data Sources</td><td>數字</td><td>使用者擁有的經過認證的資料來源數量。</td></tr><tr><td>Data Sources</td><td>數字</td><td>使用者擁有的已發佈資料來源數量</td></tr><tr><td>Projects</td><td>數字</td><td>使用者擁有的專案數量。</td></tr><tr><td>Size of Data Sources (MB)</td><td>數字</td><td>使用者擁有的所有已發佈資料來源的總大小（以 MB 為單位）。</td></tr><tr><td>Size of Workbooks (MB)</td><td>數字</td><td>使用者擁有的所有工作簿的總大小（以 MB 為單位）。</td></tr><tr><td>Views</td><td>數字</td><td>使用者擁有的檢視數量。</td></tr><tr><td>Workbooks</td><td>數字</td><td>使用者擁有的工作簿數量。</td></tr><tr><td rowspan="2">User Metrics</td><td>Days Since Last Login</td><td>數字</td><td>自使用者上次登入以來的天數。</td></tr><tr><td>User Account Age</td><td>數字</td><td>自使用者帳戶建立以來的天數</td></tr><tr><td>-</td><td>Admin Insights Published At</td><td>日期-時間</td><td>管理員洞察資料來源上次發佈的日期和時間（UTC）</td></tr></tbody></table>