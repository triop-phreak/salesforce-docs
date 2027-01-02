---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91653066a9d00d85fd92e6d87ef16571b261d7e091c0647187898806256b45c7
title: Tableau Cloud+ 入門
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/to_tab_cloud_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/zh-tw/to_tab_cloud_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 21f742f9badfb66dbd27421aa509942114d9d7e1fa65a25d7c6351b43ac29cfc
description: Get started with Tableau Cloud+ edition features.
products:
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Tableau Cloud+ 版本入門

Tableau Cloud+ 版本僅可用於 Tableau Cloud。它專為全面採用 AI 驅動的自助服務分析而量身定制。它包含專為更大或更複雜的部署量身定制的高級功能，例如 Tableau Agent 的高級 AI 功能、50 個站台限制、版本預覽和 Tableau Cloud 的 Premier Success。

Tableau Cloud+ 版本包含一些需要設定的功能，本主題介紹需要對每個功能執行的動作。有些是 Tableau Cloud+ 版本的獨有功能，而有些則與 Tableau Cloud 的其他版本共用。有些需要在 Salesforce 中進行設定。

初始步驟取決於客戶類型：

- Tableau 新客戶
    
    身為 Tableau Cloud 新客戶，應該先熟悉 Tableau Cloud，然後再探索 Tableau Cloud+ 版本的獨特功能。請參閱[入門](https://help.tableau.com/current/online/zh-tw/to_get_started.htm)與[關於 Tableau Cloud+ 版本](https://help.tableau.com/current/online/zh-tw/to_tab_cloud_plus_features.htm) 以開始，請依照以下設定步驟動作。
- 現有 Tableau Cloud 客戶
    
    對於升級到 Tableau 的現有 Tableau Cloud+ 客戶來說，「移轉」方面幾乎沒有什麼可做的。現有站台仍然存在（無需「移轉」它們），但獨特的 Tableau Cloud+ 需要某些設定。

## 為 Tableau Cloud+ 功能設定 Tableau Cloud 與 Salesforce

這些 Tableau Cloud+ 功能需要先進行設定，然後才能使用：

- **Tableau Pulse**：[為 Tableau Pulse 設定站台](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm)（**附註**：請務必啟用在同一主題中進行描述的關鍵指標 Tableau Pulse 摘要，參見此處：[適用於 Tableau Pulse 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-tw/pulse_set_up.htm#tableau-ai)。）
- **Tableau Agent** 在 Prep、Catalog 和 Web 製作：[在 Tableau Cloud 站台中開啟 AI](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm) 以啟用 Tableau Agent。
    
    這需要在每個 Tableau Cloud 站台_與_設定 Einstein 生成式 AI 的 Salesforce 組織中進行設定。還需要一個 Data 360 執行個體。
    
    - 向沒有 Cloud 執行個體 的 TableauCloud+ 客戶提供 Cloud 執行個體。
    - 對於那些沒有企業版或更高版本 Salesforce 組織的使用者，將the作為 Tableau Cloud+ 的一部分提供授權。
- **Data 360** 透過設定管理員使用者並開啟 Data 360 來設定 Data 360：[步驟 2：設定 Data Cloud 結構使用者](https://help.tableau.com/current/online/zh-tw/setup_tabAI_site_setting.htm#setup_dc_permissions)。

以下功能並非 Tableau 所獨有，但在 Tableau Cloud+ 執行個體中提供額外的重要功能：

- **資料管理**：[關於 資料管理](https://help.tableau.com/current/online/zh-tw/dm_overview.htm)（將附帶資源區塊。有關詳情，請參閱[資源區塊](https://help.tableau.com/current/online/zh-tw/to_resource_blocks.htm))。
- **Advanced Management**：[关于 Tableau Cloud 中的 Tableau Advanced Management](https://help.tableau.com/current/online/zh-tw/itm_intro.htm)
- **Tableau Cloud Manager**：使用 TCM 管理多個 Tableau Cloud 站台。Tableau Cloud+ 客戶最多可獲得 50 個站台有關使用 TCM 的詳情，請參閱[使用 Tableau Cloud Manager](https://help.tableau.com/current/online/zh-tw/cloud_manager_intro.htm)。
- [首要成功](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/)：透過專家指導和快速支援，從 Tableau 獲得最大價值。
- [eLearning](https://www.tableau.com/zh-tw/learn/training/elearning)：使用自定進度的線上課程按照自己的排程學習 Tableau。