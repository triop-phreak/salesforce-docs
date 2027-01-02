---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6d45f694c53c60a910775a41fe985adcb7cffc2677edfd9ffa32f3894d1bc3e
title: 作業效能資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/adminview_insights_job_performance.md
canonical_url: https://help.tableau.com/current/online/zh-tw/adminview_insights_job_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c09bb7a6216c8e5480954ac4aaf0257d1e622dcffba1aecd9d7a47d028a82bb6
description: Build custom views from the Job Performance data source covering extract refreshes and flow runs.
---
[跳至主要內容](#main-content)

# 作業效能資料來源

「作業效能」包含事件和站台上後台作業的執行階段資訊。從 2023 年 5 月開始，「作業效能」包括 Tableau Bridge 重新整理資料，其中包括 Bridge 用戶端名稱、集區資料以及重新整理開始和完成時間。

## 建立自訂檢視

如果您是站台管理員或擁有管理員洞察專案存取權的人員，可以直接使用 Web 製作或透過 Tableau Desktop 從 Tableau Online 存取管理員洞察資料來源。有關連線至管理員洞察見解資料來源的詳情，請參閱[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)。

### 範例：站台上發生了多少次資料重新整理和流程執行？

使用下列步驟建立檢視，顯示站台上發生的資料擷取重新整理和流程執行的總數。

1. 連線到作業效能資料來源。
2. 從「資料」窗格中，將「項目名稱」、「項目類型」、「擁有者電子郵件」及「作業類型」拖曳到「列」架中。
3. 在「列」架中，右鍵按一下「項目名稱」，並選取「排序」。
4. 在「排序」對話中，選取「排序方式」\>「欄位」和「欄位名稱」\>「作業識別碼」。關閉對話方塊。
5. 從「資料」窗格中，將「開始於（本機）」拖曳至「欄」架。
6. 在「欄」架中，右鍵按一下「開始於（本機）」並選取「精確日期」 。這會將維度轉換為度量。
7. 從「資料」窗格中，將「作業結果」拖曳到「色彩」，並將「作業執行持續時間（天數）」拖曳到「標記」卡上的「大小」。

### 範例：平均作業排隊持續時間是多少？

使用下列步驟建立一個顯示平均作業排隊持續時間的檢視。

1. 連線到作業效能資料來源。
2. 從「資料」窗格中，將「開始於」拖曳到「欄」架，並將「開始於（本機）」拖曳到「列」架。
3. 在「欄」 架中，右鍵按一下「開始於」欄位並從第二組值中選取「日期」（例如 2022 年 5 月 11 日）。這會將欄位轉換為度量。
4. 在「列」架中，右鍵按一下「開始於（本機）」，然後從第一組值中選取「更多」\>「小時」（例如 9）。
5. 在「標記」卡上，從「圖形」下拉式功能表選取「方形」。
6. 從「資料」窗格中，將「作業佇列的持續時間」拖曳至「標記」卡的「色彩」。以滑鼠右鍵按一下欄位，並選取「量值」\>「平均」。
7. 從「資料」窗格中，將「作業識別碼」拖曳至「標記」卡上的「大小」。右鍵按一下該欄位並選取量值\>計數（相異） 。

## 利用資料做更多事情

使用 Tableau Prep，可以將「作業效能」與以下欄位上的其他管理員洞察資料來源進行聯結，以便更深入瞭解站台。如果要分析來自多個 Tableau Cloud 站台的資料，還必須聯結「站台 LUID = 站台 LUID」。

- 將「作業效能」與「站台位置」在「Item ID = Item ID」中聯結

如需更多資訊，請參閱 Tableau Prep 說明中的[彙總、聯結或聯集資料](https://help.tableau.com/current/prep/zh-tw/prep_combine.htm)。

## 日期結構描述

下表列出了作業效能資料來源中包含的欄位。每列資料對應一個唯一的背景程式作業和相關內容項目，提供有關作業狀態、持續時間和錯誤詳情的資訊。

**附註：**「作業效能」資料來源不包含虛擬連線資訊。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>資料夾</th><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td rowspan="9">Bridge</td><td>代理程式已集中？</td><td>字串</td><td>指示 Bridge 用戶端是否屬於集區的一部分</td></tr><tr><td>Agent Name</td><td>字串</td><td>執行重新整理的 Bridge 用戶端名稱</td></tr><tr><td>Agent Timezone</td><td>字串</td><td>Bridge 用戶端的時區</td></tr><tr><td>Agent Version</td><td>字串</td><td>機器上部署的 Bridge 版本</td></tr><tr><td>Bridge Error Message</td><td>字串</td><td>與失敗的請求相關的錯誤訊息</td></tr><tr><td>Bridge Error Type</td><td>字串</td><td>重新整理錯誤的類型</td></tr><tr><td>Bridge Initiator User Name</td><td>字串</td><td>透過排程工作或手動執行發起重新整理請求的使用者</td></tr><tr><td>Bridge Job Result</td><td>字串</td><td>Bridge 重新整理作業的結果。不是成功就是失敗。</td></tr><tr><td>Pool Name</td><td>字串</td><td>與 Bridge 用戶端關聯的集區名稱</td></tr><tr><td rowspan="14">Dates</td><td>Bridge Completed At</td><td>日期-時間</td><td>Bridge 重新整理完成的日期和時間（UTC）</td></tr><tr><td>Bridge Completed At (Local)</td><td>日期-時間</td><td>Bridge 重新整理完成的日期和時間，由時區參數調整。未考慮日光節約時間。</td></tr><tr><td>Bridge Started At</td><td>日期-時間</td><td>Bridge 重新整理開始的日期和時間（UTC）</td></tr><tr><td>Bridge Started At (Local)</td><td>日期-時間</td><td>Bridge 重新整理開始的日期和時間，由時區參數調整。未考慮日光節約時間。</td></tr><tr><td>Completed At</td><td>日期-時間</td><td>作業完成的日期和時間（UTC）</td></tr><tr><td>Completed At (Local)</td><td>日期-時間</td><td>作業完成的日期和時間，由時區參數調整。未考慮日光節約時間。</td></tr><tr><td>Created At</td><td>日期-時間</td><td>作業建立的日期和時間（UTC）</td></tr><tr><td>Created At (Local)</td><td>日期-時間</td><td>建立作業的日期和時間，由時區參數調整。未考慮日光節約時間。</td></tr><tr><td>Overflow Queued At</td><td>日期-時間</td><td>作業進入溢位佇列的日期和時間（UTC）。這僅適用於計入並行作業容量的作業。對於其他作業，其為 Null。</td></tr><tr><td>Overflow Queued At (Local)</td><td>日期-時間</td><td>作業進入溢位佇列的日期和時間，由時區參數調整。未考慮日光節約時間。</td></tr><tr><td>Queued At</td><td>日期-時間</td><td>作業進入佇列的日期和時間 (UTC)。這僅適用於不計入並行作業容量的作業。對於其他作業，其為 Null。</td></tr><tr><td>Queued At (Local)</td><td>日期-時間</td><td>作業進入佇列的日期和時間，由時區參數進行調整。未考慮日光節約時間。</td></tr><tr><td>Started At</td><td>日期-時間</td><td>作業開始的日期和時間（UTC）</td></tr><tr><td>Started At (Local)</td><td>日期-時間</td><td>作業開始的日期和時間，由時區參數調整。未考慮日光節約時間。</td></tr><tr><td>Hyperlinks</td><td>Item Hyperlink</td><td>字串</td><td>站台上項目的完整 URL</td></tr><tr><td rowspan="7">項目</td><td>Item ID</td><td>字串</td><td>與作業相關的項目 ID。該 ID 在每個項目類型和站台中都是唯一的。</td></tr><tr><td>Item LUID</td><td>字串</td><td>項目的 LUID。LUID 在每個項目類型和站台中都是唯一的。主要用於透過 REST API 引用內容。</td></tr><tr><td>Item Name</td><td>字串</td><td>對於資料來源、流程和工作簿，是與作業相關的項目顯示名稱。</td></tr><tr><td>Item Type</td><td>字串</td><td>與作業相關的項目類型。資料來源、流程、工作簿或檢視。</td></tr><tr><td>Owner Email</td><td>字串</td><td>項目擁有者的電子郵件地址</td></tr><tr><td>Parent Project Name</td><td>字串</td><td>該項目的父專案項目名稱。</td></tr><tr><td>Parent Project Owner Email</td><td>字串</td><td>該項目所在的父專案（如果有）的擁有者電子郵件地址。</td></tr><tr><td rowspan="11">Job</td><td>Error Message</td><td>字串</td><td>與作業關聯的執行時詳情，例如 ID、狀態和錯誤訊息</td></tr><tr><td>Final Job Result</td><td>字串</td><td>背景程式作業的最終結果，成功或失敗</td></tr><tr><td>Job ID</td><td>字串</td><td>作業的 ID 已產生。每個作業類型和站台的 ID 都是唯一的。</td></tr><tr><td>Job LUID</td><td>字串</td><td>作業的 LUID。每種作業類型和站台 LUID 都是唯一的。主要用於透過 REST API 引用內容。</td></tr><tr><td>Job Result</td><td>字串</td><td>背景程式作業的結果，成功或失敗。</td></tr><tr><td>Job Type</td><td>字串</td><td>作業的類型。擷取重新整理、累加式重新整理、流程執行、訂閱、資料通知或指標。</td></tr><tr><td>Subscriber Email</td><td>字串</td><td>接收訂閱的個人電子郵件地址</td></tr><tr><td>Subscriber ID</td><td>字串</td><td>訂閱 Creator 的使用者 ID</td></tr><tr><td>Subscription Subject</td><td>字串</td><td>使用者訂閱工作簿或檢視時輸入的電子郵件主題。</td></tr><tr><td>Was Manual Run</td><td>布林值</td><td>作業是否透過在站台上選取「立即執行」選項手動啟動。</td></tr><tr><td>Was Overflow Queued</td><td>布林值</td><td>作業是否計入並行作業容量。有關更多資訊，請參閱 <a href="https://help.tableau.com/current/online/zh-tw/to_site_capacity.htm" class="xref">Tableau Cloud 容量</a>。</td></tr><tr><td rowspan="2">Schedule</td><td>Schedule LUID</td><td>字串</td><td>與背景程式工作關聯的排程 LUID</td></tr><tr><td>Schedule Name</td><td>字串</td><td>與背景程式工作關聯的排程名稱</td></tr><tr><td rowspan="8">-</td><td>Admin Insights Published At</td><td>日期-時間</td><td>管理員洞察資料來源上次發佈的日期和時間（UTC）</td></tr><tr><td>Bridge Extract Upload Duration</td><td>數字</td><td>上傳擷取所需的時間（以秒為單位）</td></tr><tr><td>Bridge Refresh Duration</td><td>數字</td><td>自重新整理開始以來經過的時間（以秒為單位）</td></tr><tr><td>Job Duration</td><td>數字</td><td>作業執行所花費的時間（以秒為單位），包括在佇列中等待的任何時間。</td></tr><tr><td>Job Execution Duration</td><td>數字</td><td>工作啟動後執行的時間（以秒為單位）。</td></tr><tr><td>Job Overflow Queued Duration</td><td>數字</td><td>在溢位佇列中等待的時間（以秒為單位）。這僅適用於計入並行作業容量的作業。對於其他作業，其為 Null。</td></tr><tr><td>Job Queued Duration</td><td>數字</td><td>在佇列中等待的時間（以秒為單位）。這僅適用於不計入並行作業容量的作業。對於其他作業，其為 Null。</td></tr><tr><td>Timezone</td><td>數字</td><td>指定顯示日期的時區。此欄位表示一個整數值，用於確定與 UTC 偏移的小時數。它不考慮日光節約時間調整。</td></tr></tbody></table>