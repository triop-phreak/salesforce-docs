---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a213cdb8c717695b27f5deda035807c06ce5fd626bfc42922adcadeabe16e188
title: Tableau+ Bundle 入門
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_tab_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_tab_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47f621d3a578ab67db7c58ceccea879ac78711c76a2fdf9fa1edb3fbdeaf8b94
description: Get started with Tableau+ Bundle features.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Tableau+ Bundle 入門

Tableau+ Bundle 為完整方案，專供在 Tableau Cloud 與 Tableau Next 中全面導入自助式智慧分析。它包含專為更大或更複雜的部署量身定制的高級功能，例如版本預覽和 50 個站台限制、高級 AI 功能（例如 Tableau Agent）以及 Tableau Cloud 的 Premier Success。借助 Tableau+ Bundle，客戶還可以訪問世界上第一個代理分析平台 Tableau Next

Tableau+ Bundle 包含一些需要設定的功能，本主題介紹需要對每個功能執行的動作。有些是 Tableau+ Bundle 獨有的功能，而有些則與 Tableau Cloud 的其他版本共用。有些需要在 Salesforce 中進行設定。

初始步驟取決於客戶類型：

- Tableau 新客戶
    
    身為 Tableau Cloud 新客戶，應該先熟悉 Tableau Cloud，然後再探索 Tableau+ Bundle 的獨特功能。參閱[入門](https://help.tableau.com/current/online/zh-tw/to_get_started.htm)與[關於 Tableau+ Bundle](https://help.tableau.com/current/online/zh-tw/to_tab_plus_features.htm)以開始，請依照以下設定步驟動作。
- 現有 Tableau Cloud 客戶
    
    對於升級到 Tableau+ Bundle 的現有 Tableau Cloud 客戶來說，「移轉」方面幾乎沒有什麼可做的。現有站台仍然存在（無需「移轉」它們），但獨特的 Tableau+ Bundle 需要某些設定。

## 為 Tableau+ Bundle 功能設定 Tableau Cloud 和 Salesforce

這些 Tableau+ Bundle 功能需要先進行設定，然後才能使用：

- **Tableau Pulse**：[為 Tableau Pulse 設定站台](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm)（**附註**：請務必啟用在同一主題中進行描述的關鍵指標 Tableau Pulse 摘要，參見此處：[適用於 Tableau Pulse 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#tableau-ai)。）
- **Tableau Agent** 在 Prep、Catalog 和 Web 製作：[在 Tableau Cloud 站台中開啟 AI](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm) 以啟用 Tableau Agent。
    
    這需要在每個 Tableau Cloud 站台_與_設定 Einstein 生成式 AI 的 Salesforce 組織中進行設定。還需要一個 Data 360 執行個體。
    
    - 向沒有 Cloud 執行個體 的 Tableau+ Bundle 客戶提供 Cloud 執行個體。
    - 對於那些沒有企業版或更高版本 Salesforce 組織的使用者，將作為 Tableau+ Bundle 的一部分提供。
- **Data 360** 透過設定管理員使用者並開啟 Data 360 來設定 Data 360：[步驟 2：設定 Data Cloud 結構使用者](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm#setup_dc_permissions)。

以下功能並非 Tableau+ Bundle 所獨有，但在 Tableau Cloud 執行個體中提供額外的重要功能：

- **資料管理**：[關於 資料管理](https://help.tableau.com/current/online/zh-tw/dm_overview.htm)（將附帶資源區塊。有關詳情，請參閱[資源區塊](https://help.tableau.com/current/online/zh-tw/to_resource_blocks.htm))。
- **Advanced Management**：[关于 Tableau Cloud 中的 Tableau Advanced Management](https://help.tableau.com/current/online/zh-tw/itm_intro.htm)
- **Tableau Cloud Manager（TCM）**：使用 TCM 管理多個 Tableau Cloud 站台。Tableau+ Bundle 客戶最多可獲得 50 個站台有關使用 TCM 的詳情，請參閱[使用 Tableau Cloud Manager](https://help.tableau.com/current/online/zh-tw/cloud_manager_intro.htm)。
- [首要成功](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/)：透過專家指導和快速支援，從 Tableau 獲得最大價值。
- [eLearning](https://www.tableau.com/zh-tw/learn/training/elearning)：使用自定進度的線上課程按照自己的排程學習 Tableau。