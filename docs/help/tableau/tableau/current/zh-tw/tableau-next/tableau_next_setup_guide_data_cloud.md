---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f659a6b074ba61f1696c0494727e25b79ca09dc991b516e153180dfd61841f52
title: 步驟 6：連線、轉換並協調 Data Cloud 中的資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/tableau-next/tableau_next_setup_guide_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_setup_guide_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e23220529a00aaf6c040f785813d0560e8c58327fdd674f0172e65a1c4ddb05
description: "Step 6 of Tableau Next setup: connect, transform, and harmonize data in Data 360."
products:
  - Tableau Next
---
[跳至主要內容](#main-content)

# 步驟 6：連線、轉換並協調 Data Cloud 中的資料

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

**誰執行此步驟？**擁有 Data Cloud 架構師權限集合的所有使用者。

**關於此步驟：** Tableau Next 依賴 Data Cloud 中的資料。在使用 Tableau Next 中的所有功能之前，您需要有資料才能進行操作。但是設定過程中不一定要執行這些步驟。

**附註：**Data Cloud 本身就是一個複雜而強大的產品。若 Data Cloud 中沒有資料，則 Data Cloud 和 Tableau Next 將無法運作，因此列出了向 Data Cloud 中新增資料的一般步驟。本頁資訊屬高階概述，其內容未達實作所需之完整度。完整的詳細資訊與步驟，請參閱更詳細的文件。

### 將流程資料儲存到 Data Cloud

**為什麼：**要開始使用 Data Cloud，請連線資料來源。擷取資料的過程中，資料將以其原始形式引入 Data Cloud 並存儲在資料湖物件 （DLO 中。

如何完成

1. [規劃您的 Data Cloud 策略](https://help.salesforce.com/s/articleView?id=data.c360_a_plan_data_strategy.htm)。
2. [連線到資料](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm)。

深入瞭解： [瞭解 Salesforce 資料術語](https://help.tableau.com/current/online/zh-tw/tableau_next_sf_datacloud_terms.htm)

### 設定資料模型物件 （DMO）

**為什麼：**建立、檢視和管理資料模型物件 （DMO）。DMO 是 Data Cloud 的基礎。建立或使用 DMO 前，請熟悉與 DMO 相關的定義、概念與資源。

如何完成

1. [準備與建模資料](https://help.salesforce.com/s/articleView?id=data.c360_a_prepare_and_model_data.htm)。
2. [建立、檢視和管理 DMO](https://help.salesforce.com/s/articleView?id=data.c360_a_data_model_objects.htm)。

## 建立語意模型

**為什麼：** Tableau Semamntics 是一個新的 Data Cloud 層，可供您在其中定義、管理與查詢所有業務指標。Tableau Semantics 在 Data Cloud 的資料來源之上運作，並為從 Data Cloud 獲取資料的所有消費體驗提供支援。它將套用至所有連線或擷取至 Data Cloud 的資料源，並作為所有消費層級的單一事實來源。

如何完成

1. 在 Data Cloud 語意層索引標籤上，按一下 **「新增模型**」。
2. 選取**「從新模型開始」**，然後按兩下**「下一步」**。
3. 為您的語意模型選取資料物件。
4. 取消選取不想包含在語意模型中的所有欄位。
5. 按一下 **「下一步** 」，然後輸入模型資訊。
6. 為模型指定描述性名稱與 API 名稱，然後輸入可選描述。建立模型後，將無法變更 API 名稱。
7. 按一下**「建立」**。
8. 建立模型後，可以新增資料物件並變更定義。

深入瞭解：[在 Tableau Next 中建立語意模型](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_create.htm&type=5)

## 啟用 Analytics 代理就緒情況

**為什麼：**可選，但 Concierge 需要。執行此任務以驗證模型的就緒情況，並將其標記為成熟且可供分析代理使用。

如何完成

1. 在 Data Cloud 語意層索引標籤上，按一下名稱選取相關的語意模型。
2. 在語意模型產生器中，按一下剪貼簿圖示 ![剪貼簿圖示。](/tableau/current/zh-tw/tableau-next/zh-tw/Img/TabNext_Analytics_Agent_Readiness.png)。此時將開啟「分析代理就緒」螢幕。
3. 閱讀清單上的每個檢查清單。根據自己的判斷，勾選每個項的方塊以確認語意模型符合推薦標準。
4. 只有在勾選所有方塊後，才會啟動「 啟用 」按鈕。
5. 語意模型產生器顯示工具提示，指示允許分析代理基於此語意模型回答問題。

瞭解詳情： [啟用 Analytics Agent 就緒情況](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)

## 完成！

恭喜！已將資料引入 Data Cloud，設定了資料模型物件，並建立了寓意模型為資料新增業務環境。

_繼續執行_[步驟 7：建置 Tableau Next](https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_setup_guide_build.htm)

## 資源

- Data Cloud 中的[連線資料](https://help.salesforce.com/s/articleView?id=data.c360_a_data_ingestion.htm)
- 影片：[Data Cloud 快速入門指南](https://salesforce.vidyard.com/watch/FgGjA1fmzSzQR2o1u1UTmA?_gl=1*1mvf48h*_gcl_aw*R0NMLjE3NTc1NDMwMzUuQ2owS0NRand3NFRHQmhDS0FSSXNBRkxYbmRURDRDMi1kTE1RNFNPVW1GcW1YWTRDTU8wckxZTmh1U2VzUmRGdGZOX1lsb25rSUZVUFI5WWFBanZrRUFMd193Y0I.*_gcl_au*MjAwMzA0MzIxMC4xNzU2OTQxMDY1*_ga*OTM4NzQ1ODI0LjE3NTY5NDEwNjQ.*_ga_H6M98GGB18*czE3NTc1NTMzOTAkbzEzJGcxJHQxNzU3NTUzMzkxJGo1OSRsMCRoMA..)
- Trailhead：[Data Cloud 系統管理員的設定](https://trailhead.salesforce.com/content/learn/modules/customer-360-audiences-for-admins)
- [開始使用 Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_product_considerations.htm)
- [Data Cloud 限制與指南](https://help.salesforce.com/s/articleView?id=data.c360_a_limits_and_guidelines.htm)
- Trailhead：[巡覽設定](https://trailhead.salesforce.com/content/learn/modules/starting_force_com/starting_tour)
- 工作表：[Data Cloud 檢查清單與注意事項](https://resources.docs.salesforce.com/rel1/doc/en-us/static/pdf/Data_Cloud_Checklist.pdf) （pdf）

- [Data Cloud：連接器與整合](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm) （原生可用連接器、連接器服務、整合和企業資料的完整清單）
- [設定與維護 Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_set_up.htm)