---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a2ec0177a8ffc8ff3d38c91eba38bc390ff4e2ff056924243ec9e6707c42e61
title: 將 Tableau Cloud Web 製作連線到 Salesforce Data Cloud
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/config_oauth_sfdc_cdp_online.md
canonical_url: https://help.tableau.com/current/online/zh-tw/config_oauth_sfdc_cdp_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba25b6c2c64ea3d4dbbd89b252a796d3b3e111e8e2a0a77d92b3476a94df14b2
description: Connect Tableau Cloud web authoring to Salesforce Data Cloud (Data 360) using the connector.
products:
  - Tableau Cloud
  - Data Cloud
---
[跳至主要內容](#main-content)

# 將 Tableau Cloud Web 製作連線到 Salesforce Data Cloud

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

Salesforce Data Cloud 連接器於 2023 年 10 月在 Tableau Cloud 中發佈。此連接器將 Tableau 無縫連線到 Data Cloud，並且適用於 Tableau Desktop、Tableau Cloud、Tableau Server 和 Tableau Prep。與舊版 CDP 連接器相比，Salesforce Data Cloud 連接器更易於連線，顯示物件標籤而不是 API 名稱，並且由加速查詢提供支援。

**附註**：Data Cloud 先前稱為 Customer Data Platform (CDP)。Customer Data Platform 連接器於 2023 年 10 月被棄用，於 2024 年 6 月不可用於 Tableau Cloud 中的新連線，並於 2024 年 10 月及更高版本從 Tableau Cloud 中完全移除。使用 CDP 連接器的現有資產必須使用 Salesforce Data Cloud 連接器重新建立。

完成以下步驟將 Tableau Cloud 連線到 Customer Data Platform。

1. 在 探索 頁面中選取「新建」， 然後 「工作簿」。或選取「資料」功能表，然後選取「新資料來源」。
2. 在「連線至資料」 視窗中選取「連接器」索引標籤。
3. 選取「Salesforce Data Cloud」。
4. 出現提示時登入並允許存取。
5. 選取「資料空間」。資料空間表示 Data Cloud 中資料的邏輯隔離。在 Salesforce 6 月 23 日發佈之前，資料空間並不存在。
6. 使用「物件」依 Data Cloud 物件的類型篩選，或選取 「所有物件」。