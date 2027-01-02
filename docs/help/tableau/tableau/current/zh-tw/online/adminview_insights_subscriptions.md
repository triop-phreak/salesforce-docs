---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4f5add3044121061a025624015afc860fd912d4639d10453208ef8dcf19606b
title: 訂閱資料來源
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/adminview_insights_subscriptions.md
canonical_url: https://help.tableau.com/current/online/zh-tw/adminview_insights_subscriptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b781bf759c42cfef81da7064f3319b4c96e72b19df41b141dc243a852a3c9f5e
description: Build custom views from the Subscriptions data source covering recipients, schedules, and job status.
---
[跳至主要內容](#main-content)

# 訂閱資料來源

「訂閱」資料來源提供有關該站台訂閱的資訊，包括 Creator 與收件人的姓名、內容項目、作業狀態與排程。站台管理員可以使用此資料來改善透過訂閱存取內容的使用者的檢視體驗。

從 2024 年 2 月開始，「訂閱」資料來源包含站台的 Tableau Pulse 資訊。「訂閱者群組名稱」和「訂閱者群組 LUID」欄位已包含在「使用者」資料夾中。當使用者作為群組的一部分關注指標時，這些欄位會顯示群組名稱和 LUID。

## 建立自訂檢視

如果您是站台管理員或擁有管理員洞察專案存取權的人員，可以直接使用 Web 製作或透過 Tableau Desktop 從 Tableau Online 存取管理員洞察資料來源。有關連線至管理員洞察見解資料來源的詳情，請參閱[使用管理員洞察建立自訂檢視](https://help.tableau.com/current/online/zh-tw/adminview_insights.htm)。

### 範例：使用者多久收到一次訂閱？

使用下列步驟建立檢視，顯示使用者接收訂閱的頻率。

1. 連線到訂閱和 TS 事件資料來源。
2. 選取「資料」\>「編輯混合關係」。
3. 在「混合關係」對話中，將主要資料來源設定為「訂閱」，然後選取「自訂」選項按鈕。
4. 按一下「新增」。
5. 在「新增/編輯欄位對應」對話中，對應「訂閱者電子郵件」到「行動者使用者名稱」，然後按一下「確定」。
6. 按一下「確定」以結束「混合關係」對話。
7. 從「資料」窗格中，將「訂閱者電子郵件」、「主旨」和「最後傳送（本機）」拖曳到「列」架。
8. 在「資料」窗格中，將「事件數量」拖曳至「欄」架。
9. 驗證「項目 LUID」、「項目類型」和「Actor 使用者名稱」是「資料」窗格中的連結欄位。如果連結損壞，請按一下欄位名稱旁邊的圖示以連結兩個資料來源。
10. 在「資料」窗格中，將「訂閱狀態」拖曳至「標記」卡的「色彩」。

### 範例：最熱門的 Pulse 指標是什麼？

使用下列步驟建立顯示最熱門 Tableau Pulse 指標的檢視。

1. 連線至訂閱資料來源。
2. 從「資料」窗格中，將「項目類型」拖曳到「篩選器」架，然後選取對話中的「指標」核取方塊。
3. 將「項目 LUID」和「項目名稱」拖曳至「列」架。
4. 將 CNT（訂閱者使用者 LUID）拖曳到「欄」架。
5. 從工具列中，選取「遞減排序」按鈕以對 X 軸進行排序。
    
    **附註：**此視覺效果單獨顯示訂閱的使用者。若要檢視按群組訂閱的使用者，請使用「訂閱者群組名稱」和「訂閱者群組 LUID」欄位。
6. 從該功能表中按一下「分析」\>「建立計算欄位」。
    
    1. 名稱：
        
        Is Group Follow
    2. 計算：
        
        NOT ISNULL(Subscriber Group LUID)
7. 從「資料」窗格中，將「是否有群組關注」拖曳到「標記」卡上的「色彩」。
8. 將訂閱者群組名稱拖曳到「標記」卡上的「詳情」。
    
    > [!TIP]
    > 
    > **提示：**了解哪些使用者選擇自己遵循某個指標，而不是由其他人新增，可以幫助確定哪些指標本質上就很熱門。
9. 從該功能表中按一下「分析」\>「建立計算欄位」。
    
    1. 名稱：
        
        User Self-Followed
    2. 計算：
        
        NOT \[Is Group Follow\] AND \[Created By User Email\] <> \[Subscriber Email\]
10. 從「資料」窗格中，將「使用者自我關注」拖曳到「標記」卡上的「色彩」。

## 利用資料做更多事情

使用 Tableau Prep 可以將訂閱與以下欄位中的其他管理員洞察資料來源聯合起來，以便更好地了解站台。如果要分析來自多個 Tableau Cloud 站台的資料，還必須聯結「站台 LUID = 站台 LUID」。

- 使用「訂閱者電子郵件 = Actor 使用者名稱」將訂閱聯結至 TS 事件。

如需更多資訊，請參閱 Tableau Prep 說明中的[彙總、聯結或聯集資料](https://help.tableau.com/current/prep/zh-tw/prep_combine.htm)。

## 日期結構描述

下表列出訂閱資料來源中包含的欄位。每列資料對應一個訂閱和接收者組合。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>資料夾</th><th>欄位名稱</th><th>類型</th><th>描述</th></tr><tr><td rowspan="5">Content</td><td>Item LUID</td><td>字串</td><td>訂閱中包含的項目 LUID</td></tr><tr><td>Item Type</td><td>字串</td><td>訂閱中包含的項目類型，可以是工作簿或檢視。</td></tr><tr><td>Item Name</td><td>字串</td><td>訂閱中包含的項目的顯示名稱</td></tr><tr><td>Item Owner Email</td><td>字串</td><td>項目擁有者的電子郵件地址</td></tr><tr><td>Item Hyperlink</td><td>字串</td><td>站台上項目的完整 URL</td></tr><tr><td rowspan="14">Subscription</td><td>Data Conditions</td><td>字串</td><td>傳送訂閱的條件，始終或資料可用時</td></tr><tr><td>Has Image Attached</td><td>布林值</td><td>指示影像是否附加到訂閱電子郵件中</td></tr><tr><td>Has PDF Attached</td><td>布林值</td><td>指示 PDF 是否附加到訂閱電子郵件中</td></tr><tr><td>Is Extract Refresh Triggered</td><td>布林值</td><td>指示與訂閱關聯的資料擷取是否已重新整理</td></tr><tr><td>Schedule LUID</td><td>字串</td><td>排程的 LUID</td></tr><tr><td>Schedule Name</td><td>字串</td><td>排程的名稱</td></tr><tr><td>Subject</td><td>字串</td><td>訂閱的主題</td></tr><tr><td>Subscription LUID</td><td>字串</td><td>訂閱的 LUID</td></tr><tr><td>Subscription Status</td><td>字串</td><td>訂閱的狀態，可以是使用中或暫停。</td></tr><tr><td>Subscription ID</td><td>數字</td><td>訂閱的 ID</td></tr><tr><td>Created At</td><td>日期-時間</td><td>訂閱建立的日期和時間（UTC）</td></tr><tr><td>Created At (Local)</td><td>日期-時間</td><td>建立訂閱的日期和時間，由時區參數調整。</td></tr><tr><td>Last Sent</td><td>日期-時間</td><td>上次傳送訂閱的日期和時間（UTC）</td></tr><tr><td>Last Sent (Local)</td><td>日期-時間</td><td>最後傳送訂閱的日期和時間，由時區參數調整。</td></tr><tr><td rowspan="6">User</td><td>Created By User Email</td><td>字串</td><td>建立訂閱的使用者的電子郵件地址</td></tr><tr><td>Created By User LUID</td><td>字串</td><td>訂閱中包含使用者 LUID</td></tr><tr><td>Subscriber Email</td><td>字串</td><td>接收訂閱的使用者電子郵件地址</td></tr><tr><td>Subscriber User LUID</td><td>字串</td><td>接收訂閱的使用者 LUID</td></tr><tr><td>Subscriber Group Name</td><td>字串</td><td>如果使用者作為群組的一部分關注某個指標，則為該群組的名稱。</td></tr><tr><td>Subscriber Group LUID</td><td>字串</td><td>如果使用者作為群組的一部分關注某個指標，則為該群組的 LUID。</td></tr><tr><td rowspan="6">Schedule</td><td>Day of Month</td><td>字串</td><td>此排程的月度執行日期</td></tr><tr><td>Day of Week</td><td>字串</td><td>此排程的每週執行日期</td></tr><tr><td>Schedule Type</td><td>字串</td><td>代表該排程是每小時、每天、每週還是每月執行。</td></tr><tr><td>Minute Interval</td><td>字串</td><td>該排程執行的頻率，以分鐘為單位。</td></tr><tr><td>Start At Minute</td><td>字串</td><td>該排程開始的當日時間</td></tr><tr><td>End At Minute</td><td>字串</td><td>該排程結束的當日時間</td></tr><tr><td rowspan="6">Task</td><td>Task LUID</td><td>字串</td><td>工作的 LUID</td></tr><tr><td>Task ID</td><td>數字</td><td>工作的 ID</td></tr><tr><td>Task Type</td><td>字串</td><td>與此工作關聯的背景任務類型，比如擷取、訂閱或者 Bridge 重新整理。</td></tr><tr><td>Consecutive Failure Count</td><td>數字</td><td>工作失敗的次數</td></tr><tr><td>Historical Queue Time</td><td>數字</td><td>工作佇列的時間，以秒為單位。</td></tr><tr><td>Historical Run Time</td><td>數字</td><td>工作完成消耗的時間，以秒為單位。不包括佇列時間。</td></tr><tr><td rowspan="4">-</td><td>Admin Insights Published At</td><td>日期-時間</td><td>管理員洞察資料來源上次發佈的日期和時間（UTC）</td></tr><tr><td>Number of Recipients</td><td>數字</td><td>收件者的相異計數</td></tr><tr><td>Number of Subscriptions</td><td>數字</td><td>訂閱的相異計數</td></tr><tr><td>Timezone</td><td>字串</td><td>指定顯示日期的時區。此欄位表示一個整數值，用於確定與 UTC 偏移的小時數。它不考慮日光節約時間調整。</td></tr></tbody></table>