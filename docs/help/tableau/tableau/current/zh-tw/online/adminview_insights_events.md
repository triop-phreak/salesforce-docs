---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ee0e6581126fb2282f2e77284911be2ffb8d7b66fc05b3709daedba37a64c901
title: TS 事件資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/adminview_insights_events.md
canonical_url: https://help.tableau.com/current/online/zh-tw/adminview_insights_events.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6e546174d3173ea450fd92c9d93a21c7f92a53c94d251ba59c237d539b9b4a92
description: Build custom views from the TS Events audit data source covering sign-in, publishing, and view access.
---
[跳至主要內容](#main-content)

# TS 事件資料來源

TS 事件會作為首要資料來源運作。它包含有關站台上發生的各種事件的資料，包括登入、發佈和存取檢視。

## 建立自訂檢視

如果您是站台管理員或擁有管理員洞察專案存取權的人員，可以直接使用 Web 製作或透過 Tableau Desktop 從 Tableau Online 存取管理員洞察資料來源。有關連線至管理員洞察見解資料來源的詳情，請參閱[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)。

### 範例：最受歡迎的檢視是什麼？

使用下列步驟建立顯示站台上最熱門檢視的檢視。

1. 連線到 TS 事件資料來源。
2. 從「資料」窗格，將「項目名稱」拖曳至「列」架，將「事件數量」拖曳至「欄」架。
3. 從「資料」窗格中，將「項目類型」拖到「篩選器」架，然後選取「檢視」核取方塊。

## 利用資料做更多事情

使用 Tableau Prep 可以將 TS 事件與以下欄位中的其他管理員洞察資料來源聯結起來，以便更了解站台。如果要分析來自多個 Tableau Cloud 站台的資料，還必須聯結「站台 LUID = 站台 LUID」。

- 在「動作項目使用者 ID = 動作項目使用者 ID」上將 TS 事件聯結至 TS 使用者
- 在「項目使用者 ID = 項目 ID」和「項目類型 = 項目類型」上將 TS 事件聯結至站台內容

如需更多資訊，請參閱 Tableau Prep 說明中的[彙總、聯結或聯集資料](https://help.tableau.com/current/prep/zh-tw/prep_combine.htm)。

## 日期結構描述

下表列出了 TS 事件資料來源中包含的欄位。每列資料都與 Tableau Cloud 站台上發生的單一事件相關。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>資料夾</th><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td rowspan="5">Who Acted</td><td>Actor License Role</td><td>字串</td><td>發起事件的使用者的授權角色；Creator、Explorer 或 Viewer 之一。</td></tr><tr><td>Actor Site Role</td><td>字串</td><td>發起事件的使用者站台角色</td></tr><tr><td>Actor User Id</td><td>數字</td><td>發起事件使用者的使用者 id。</td></tr><tr><td>Actor User Name</td><td>字串</td><td>發起事件的使用者電子郵件地址</td></tr><tr><td>Target User Id</td><td>數字</td><td>作為事件目標使用者的使用者 ID。</td></tr><tr><td rowspan="14">What Was Acted Upon</td><td>Historical Item Name</td><td>字串</td><td>執行事件時針對其執行事件的資料來源或工作簿的名稱。</td></tr><tr><td>Historical Item Repository Url</td><td>字串</td><td><p>執行事件的資料來源、工作簿或檢視的唯一 URL 樣式路徑。</p><p>該值保留事件執行期間項目的歷史路徑。</p></td></tr><tr><td>Historical Project Name</td><td>字串</td><td>發生事件專案的名稱，與事件發生時的名稱相同。</td></tr><tr><td>Item Id</td><td>數字</td><td>執行事件的資料來源、工作簿或檢視的 ID。</td></tr><tr><td>Item LUID</td><td>字串</td><td>執行事件的資料來源、工作簿或檢視的 LUID。</td></tr><tr><td>Item Type</td><td>字串</td><td>如果針對內容執行事件，則該值為「資料來源」、「工作簿」或「檢視」。如果未針對內容執行事件，則項目類型將為 NULL。</td></tr><tr><td>Item Name</td><td>字串</td><td><p>訂閱中包含的項目的顯示名稱。</p><p>執行事件的資料來源或工作簿的目前名稱。</p></td></tr><tr><td>Item Owner Email</td><td>字串</td><td><p>項目擁有者的電子郵件地址。</p><p>目前擁有執行事件的檢視、資料來源或工作簿的使用者的電子郵件。</p></td></tr><tr><td>Item Owner Id</td><td>數字</td><td>目前擁有執行事件的檢視、資料來源或工作簿使用者的 ID。</td></tr><tr><td>Item Repository Url</td><td>字串</td><td><p>執行事件的資料來源、工作簿或檢視的唯一 URL 樣式路徑。</p><p>該值描述了項目可用的當前路徑。如果未針對上面列出的三個項目之一執行事件，或者該項目已被刪除，則該事件將為 NULL。</p></td></tr><tr><td>Project Name</td><td>字串</td><td>如果事件針對內容執行，則為發生事件專案的目前名稱。</td></tr><tr><td>Site Luid</td><td>字串</td><td>發生事件的 站台 LUID</td></tr><tr><td>Site Name</td><td>字串</td><td>發生事件的站台名稱</td></tr><tr><td>Workbook Name</td><td>字串</td><td>執行事件時針對其執行事件的工作簿名稱。</td></tr><tr><td rowspan="5">What Action Was Taken</td><td>Event Date</td><td>日期-時間</td><td>相關事件發生的日期和時間（UTC）。</td></tr><tr><td>Event Date (local)</td><td>日期-時間</td><td><p>相關事件發生的日期和時間，根據設定的時區參數進行調整。</p><p><b>附註：</b>對於較舊的資料，如果時區使用夏令時，這樣的簡單調整將不準確。</p></td></tr><tr><td>Event Id</td><td>數字</td><td>事件的唯一識別碼。</td></tr><tr><td>Event Name</td><td>字串</td><td>發生的特定事件的名稱。</td></tr><tr><td>Event Type</td><td>字串</td><td>事件分組為動作類型，例如「建立」、「存取」、「更新」和「刪除」。</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>日期-時間</td><td>管理員洞察資料來源上次發佈的日期和時間（UTC）</td></tr><tr><td>Count of Distinct Actors</td><td>計算欄位</td><td>表示唯一動作項目（發起事件使用者）計數的度量。</td></tr><tr><td>Number of Events</td><td>計算欄位</td><td>表示事件總數的度量</td></tr></tbody></table>