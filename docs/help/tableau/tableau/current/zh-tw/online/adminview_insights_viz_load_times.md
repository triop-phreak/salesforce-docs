---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69a097ddb3d1c0e7dc0090c1d0e63e9bd25d43afa9cb068c99852c059dab2d07
title: 視覺效果載入時間資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/adminview_insights_viz_load_times.md
canonical_url: https://help.tableau.com/current/online/zh-tw/adminview_insights_viz_load_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d757a628c3f1833f6522622fc193da21e3fdcfde78a846526aaf37ee44d3ab90
description: Build custom views from the Viz Load Times data source to analyze how long site views take to load.
---
[跳至主要內容](#main-content)

# 視覺效果載入時間資料來源

視覺效果載入時間包含站台上檢視的載入時間資訊，以幫助內容作者更好地瞭解載入檢視時的使用者體驗。

## 建立自訂檢視

如果您是站台管理員或擁有管理員洞察專案存取權的人員，可以直接使用 Web 製作或透過 Tableau Desktop 從 Tableau Online 存取管理員洞察資料來源。有關連線至管理員洞察見解資料來源的詳情，請參閱[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)。

### 範例：哪些檢視載入時間最長？

使用下列步驟建立顯示載入時間的檢視，以協助確定哪些檢視載入時間最長。

1. 連線到視覺效果載入時間資料來源。
2. 從「資料」窗格中，將「項目名稱」拖曳到「列」架，將「持續時間」拖曳到「欄」架。
3. 從「資料」窗格中，將「狀態碼類型」拖曳到「篩選器」架，然後選取「成功」核取方塊。
4. 在「欄」架中，以右鍵按一下「維度」，並選取「度量（計數）」\>「中位數」。

## 利用資料做更多事情

使用 Tableau Prep，可以將視覺效果載入時間與下列欄位上的其他管理員洞察資料來源進行聯結，以便更深入瞭解站台。如果要分析來自多個 Tableau Cloud 站台的資料，還必須聯結「站台 LUID = 站台 LUID」。

- 在「項目存放庫 URL = 項目存放庫 URL」上將視覺效果載入時間聯結至 TS 事件和站台內容
- 在「項目類型 = 項目類型」上將視覺效果載入時間聯結至 TS 事件和站台內容

如需更多資訊，請參閱 Tableau Prep 說明中的[彙總、聯結或聯集資料](https://help.tableau.com/current/prep/zh-tw/prep_combine.htm)。

## 日期結構描述

下表列出了視覺效果載入時間資料來源中包含的欄位。每列資料對應於對內容項目的請求和載入持續時間（以秒為單位）。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>資料夾</th><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td rowspan="6">Item</td><td>Item Hyperlink</td><td>字串</td><td>站台上項目的完整 URL</td></tr><tr><td>Item Luid</td><td>字串</td><td>所請求的項目（資料來源或檢視）的 LUID。</td></tr><tr><td>Item Name</td><td>字串</td><td>項目顯示名稱</td></tr><tr><td>Item Owner Email</td><td>字串</td><td>項目擁有者的電子郵件地址</td></tr><tr><td>Item Repository URL</td><td>字串</td><td>與請求相關的項目（資料來源或檢視）的唯一名稱，該名稱源自名稱中的 ASCII 字元，可以在 URL 中使用該名稱來引用它。</td></tr><tr><td>Item Type</td><td>字串</td><td>項目的類型，資料來源或檢視。</td></tr><tr><td rowspan="2">Project</td><td>Project Name</td><td>字串</td><td><p>包含該項目的專案名稱</p></td></tr><tr><td>Project Owner User Name</td><td>字串</td><td>專案擁有者的電子郵件地址</td></tr><tr><td rowspan="7">Request</td><td>HTTP Request URI</td><td>字串</td><td>請求的 URI</td></tr><tr><td>HTTP User Agent</td><td>字串</td><td>用戶端提供的代理程式字串</td></tr><tr><td>Request ID</td><td>字串</td><td>請求的主索引鍵</td></tr><tr><td>Request Time</td><td>日期-時間</td><td>請求開始的日期和時間（UTC）。</td></tr><tr><td>Request Time (local)</td><td>日期-時間</td><td>請求開始的日期和時間，由時區參數調整。</td></tr><tr><td>Status Code</td><td>數字</td><td>傳回到用戶端的狀態</td></tr><tr><td>Status Code Type</td><td>字串</td><td>狀態碼的類型。值 1 = 訊息回應、2 = 成功、3 = 重新導向、4 = 用戶端錯誤、5 = 伺服器錯誤。</td></tr><tr><td rowspan="2">Workbook</td><td>Workbook Name</td><td>字串</td><td>對於檢視，是包含所要求項目的父工作簿的名稱。</td></tr><tr><td>Workbook Owner User Name</td><td>字串</td><td>對於檢視，包含所要求項目的父工作簿擁有者的電子郵件地址。</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>日期-時間</td><td>管理員洞察資料來源上次發佈的日期和時間（UTC）</td></tr><tr><td>Timezone</td><td>字串</td><td>指定顯示日期的時區。此欄位表示一個整數值，用於確定與 UTC 偏移的小時數。它不考慮日光節約時間調整。</td></tr></tbody></table>