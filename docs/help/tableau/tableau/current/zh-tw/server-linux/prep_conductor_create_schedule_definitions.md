---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 860c02728a9c96b51ca0bd81bc15a1eadf03af54a7e3a2e777049eb6f9b641eb
title: 步驟 3：為流程工作建立排程
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6bd35d920cdaa746e564242ce1588f525ee1ff7cf036c37b939e1e95b9b87d23
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 步驟 3：為流程工作建立排程

## 建立新排程：

1. 在**「排程」**索引標籤上，按一下**「新增排程」**。
    
    ![Tableau Server 或 Tableau Cloud 中的「排程」索引標籤，顯示「新增排程」按鈕。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_schedules.png)
2. 在**「新增排程」**對話方塊中輸入下列資訊，然後按一下**「建立」**。
    
    - **名稱：**輸入排程的說明性名稱。通常，這包括排程頻率的說明。
    - **類型：**選取流程作為工作類型。
    - **優先順序：**可以從 1 到 100 定義預設優先順序，其中 1 是最高優先順序。在預設情況下，此值將會指派給工作。如果兩個工作在佇列中掛起，則具有較高優先順序的工作先執行。如果沒有指派工作優先順序，則預設值為 0，也就是最高優先順序。只有管理員可以變更工作優先順序。有關詳情，請參閱[如何劃分排程伺服器作業的優先順序](https://help.tableau.com/current/server/zh-tw/task_prioritization.htm)。
    - **執行：**選取排程將並行執行還是串列執行。並行執行的排程將在所有可用背景程式處理序上執行，以便它們能更快完成。
    - 連結工作（版本 2021.3 及更高版本）：如果排程可用於安排流程陸續執行，請勾選此框。連結工作需要並行的執行方法。
        
        從版本 2022.1 開始，預設啟用此選項。在以前的版本中，伺服器管理員必須先為伺服器啟用連結工作，然後才能設定排程以支援連結工作。有關詳情，請參閱[步驟 2：設定 Tableau Server 的流程設定](https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_configure_server_site_settings.htm)
    - **頻率：**您可以定義每小時、每天、每週或每月排程。
        
        ![Tableau Server 上的「建立排程」對話方塊。](/tableau/current/zh-tw/server-linux/zh-tw/Img/prep_conductor_new_schedule.png)

## 後續步驟

[步驟 4：安全清單輸入和輸出位置](https://help.tableau.com/current/server-linux/zh-tw/prep_conductor_configure_network_shares.htm)

### 誰可以執行此動作

Tableau Server 管理員可以建立並修改排程。排程在伺服器層級建立，並套用到伺服器上的所有網站。