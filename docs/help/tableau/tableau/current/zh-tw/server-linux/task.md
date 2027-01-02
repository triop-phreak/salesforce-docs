---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41525f303952953a2d0a330fbd86cd1151205041167e266929a1212c5b24edf9
title: 管理工作
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/task.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/task.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bb19dfc2c42fbb13232a809802fb7ece87715f3de220e0eb3ef6a4a018728807
description: Manage scheduled extract refreshes and flow tasks on a site.
---
[跳至主要內容](#main-content)

# 管理工作

管理員可以變更與其他伺服器工作相關的排程擷取重新整理的優先順序、手動重新整理擷取或者刪除其排程。他們還可以變更流程排程的優先順序。

## 管理重新整理工作

1. 登入到具有您想要管理的排程的網站，然後按一下 \[工作\] 。
2. 選取一個或多個排程擷取重新整理。
3. 從 \[動作\] 功能表中，執行以下任意動作：
    
    - 選取 \[變更排程\] ，並從清單中選取一個新排程。
    - 選取 \[立即執行\] 以手動重新整理。
        
        **附註：** 如果擷取沒有計劃重新整理，則您可以透過 \[資料連線\] 頁根據需求重新整理擷取。
    - 選取 \[變更優先順序\] ，並輸入介於 1 到 100 之間的一個數字，以在優先順序清單中上移或下移擷取。
        
        ![變更所選擷取重新整理優先順序的對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sched5.png)
    - 選取 \[刪除\] 以完全刪除所選資料來源的排程。

## 管理流程工作

管理員可以變更流程排程的頻率、變更優先順序，以及編輯流程的排程或手動執行流程，所有這些都可以從 「任務」 頁面完成。

1. 登入到具有您想要管理的排程的網站，然後按一下 \[工作\] 。
2. 在「流程 」索引標籤中，選取一個或多個要管理的流程。
3. 從「動作」功能表中，執行以下任意動作：
    
    - 按一下「立即執行」以手動執行流程。
    - 選取「編輯工作 」以編輯流程工作。
    - 選取「變更排程」，從清單中選擇一個新排程，然後選取「變更頻率」。
    - 選取「變更優先順序」，並輸入介於 1 到 100 之間的一個數字，以在優先順序清單中上移或下移流程。
        
        ![變更優先順序對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_schedule_tasks_change_priority.png)
    - 選取「刪除」以完全刪除所選流程的排程。

## 另請參閱

[啟用擷取重新整理排程和失敗通知](https://help.tableau.com/current/server-linux/zh-tw/schedule_enable.htm)