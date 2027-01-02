---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 065bded4bed6978d5bbc96e92dfb1af225ea9425393c4843ae46ab8fa040c015
title: 建立或修改排程
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/schedule_manage_create.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/schedule_manage_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1586b3bb4cde71c0f44588b338664e49dfbe6505ee179e6da8231bf38b27c6ac
description: Create or modify schedules for extract refreshes and subscriptions on Tableau Server.
products:
  - Tableau Server
---
[跳至主要內容](#main-content)

# 建立或修改排程

只有 Tableau Server 管理員可存取「排程」頁面。該頁面會顯示排程清單，內容包括名稱、類型、作用範圍、工作數、行為（同時或連續處理）以及排程執行的時間。

**附註：**如果在一個或多個網站上為訂閱啟用自訂排程，使用者會在這些網站上控制其訂閱的排程。若要瞭解詳情，請參閱[啟用自訂訂閱排程](https://help.tableau.com/current/server-linux/zh-tw/schedule_enable_custom.htm)。

## 建立新排程

1. 在網站中，按一下 \[排程\] 。
2. 按一下 **\[新建排程\]** 。

![包含站台狀態、分析和設定的建立排程對話方塊。站台狀態選項清單包括後台儀表板、未使用內容的統計資訊以及基於登入的權限使用情況。](/tableau/current/zh-tw/server-linux/zh-tw/Img/new-schedule-create.png)

4. 為排程指定一個描述性的 \[名稱\] 。
5. 選取排程將處理的 **\[工作類型\]** — 重新整理擷取、執行流程或交付訂閱。
6. 您必須定義從 1 到 100 的優先順序，其中 1 為最高優先順序。這是預設情況下將指派給工作的優先順序。如果佇列中有兩個工作擱置，則背景程式將評估工作優先順序，以進行擷取重新整理和流程，並評估訂閱的排程優先順序，以確定哪個優先執行。有關詳情，請參閱[如何劃分排程伺服器作業的優先順序](https://help.tableau.com/current/server-linux/zh-tw/task_prioritization.htm)。
7. 執行：選擇排程將並行執行或串列執行。並行執行的排程將在所有可用背景程式處理序上執行，以便它們能更快完成。
    
    **附註：**即使您將此選項設定為並行，同一工作簿的排程還是會一律以串列方式執行。
8. 完成定義排程的操作。您可以定義每小時、每天、每週或每月排程。將根據您所做的選擇自動填入**頻率**。
    
    ![包含站台狀態、分析和設定的巡覽功能表。站台狀態選項清單包括後台儀表板、未使用內容的統計資訊以及基於登入的權限使用情況。](/tableau/current/zh-tw/server-linux/zh-tw/Img/new-schedule-monthly.png)
9. 按一下 \[建立\]。

## 修改現有排程

1. 巡覽到 \[排程\] 頁面。
2. 選取一個現有排程，按一下 \[動作\] 下拉箭頭，然後選取 **\[編輯設定\]** 。
    
    ![排定的擷取重新整理清單，包含編輯設定、立即執行、重新命名或刪除選項。](/tableau/current/zh-tw/server-linux/zh-tw/Img/sched8.png)
3. 完成編輯排程的操作，並按一下 \[儲存\] 。

## 建立或修改排程的規則

以下是新建或修改現有排程時必須遵循的規則。

**附註：**如果您有未遵循這些規則的現有排程，您必須視情況修改這些排程。否則，可能會導致意外行為，而且可能無法在排程的時間執行工作。

- 每 15 或 30 分鐘執行一次的排程必須具有整點開始和整點結束時間。整點時間範例：上午 5 點到下午 6 點。

- 任何重複的每日排程必須具有相同的開始和結束分鐘時間。例如，上午 10：35 到下午 4：35。整點時數可能不同。但是，如果每日排程設為每天只發生一次，則只需要開始時間，而不需要結束時間。

## 另請參閱

[管理工作](https://help.tableau.com/current/server-linux/zh-tw/task.htm)

[擷取重新整理排程](https://help.tableau.com/current/server-linux/zh-tw/publish.htm)

[排定流程工作](https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_schedule_flow_task.htm)