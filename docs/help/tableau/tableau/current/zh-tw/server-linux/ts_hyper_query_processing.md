---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 599b7b4d0023c298fe2e14211ed506105856261bd51045d60b27ed531dc830ca
title: Hyper 查詢處理（Beta 版）
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/ts_hyper_query_processing.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/ts_hyper_query_processing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2537ee49deaafe4db71860dadfac10d3bf3621d98c8bd28e48623c8489cbdb9a
description: Understand and enable Hyper Query Processing (Beta) for the CDP connector.
---
[跳至主要內容](#main-content)

# Hyper 查詢處理（Beta 版）

**請注意：**由於 Hyper 查詢處理是 Beta 版本，因此名稱可能會在正式發佈之前變更。

客戶資料平台 (CDP) 連線器現在由 Hyper 查詢處理引擎提供支援。它支援具有快速資料查詢處理的互動式分析，並簡化連線到資料的體驗，以加快資料探索。在使用即時連線和 Tableau 資料擷取從 Tableau 查詢客戶資料平台資料時，Hyper 查詢處理引擎加快查詢時間。

> [!IMPORTANT]
> 
> **Beta 功能：**Hyper 查詢處理 Beta 功能免費提供額外功能。可以自行決定選擇試用此服務。對 Beta 服務的任何使用均受[協議與條件](https://www.salesforce.com/company/legal/agreements/)中規定的適用 Beta 服務條款約束。

## 在 Tableau Server 中啟用 Hyper 查詢處理

完成以下步驟以啟用 Hyper 查詢處理。

1.連線至 Salesforce CDP。

2.按照螢幕上的說明安裝 hyper jdbc 驅動程式。

`-Salesforce-cdp-hyper-beta-1.15.0.jar` 或從[此處](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases)下載 .jar 檔。

3.根據系統將下載的檔案移動到以下任一目錄路徑。

Windows - `C:\Program Files\Tableau\Drivers`

macOS - `/Users/[user]/Library/Tableau/Drivers`

4.將驅動程式移動到正確的路徑後，再次連線。客戶資料平台連線器已準備好在 Tableau Server 中使用。

**請注意：**Hyper 查詢處理支援是 Beta 版。它適用於 Tableau Server。Tableau Desktop 和 Tableau Online 將從 2022 年 12 月開始提供支援。這些日期可能會發生變更。

### 另請參閱

- Tableau 說明：[將 Tableau Server 連線到客戶資料平台](https://help.tableau.com/current/server-linux/zh-tw/config_oauth_sfdc_cdp.htm)
- Salesforce 說明：[在客戶資料平台中設定 Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=zh_TW)
- Salesforce 說明：[在 Tableau 中啟用客戶資料平台](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=zh_TW)
- Salesforce 說明：[在 Tableau 中使用客戶資料平台資料](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=zh_TW)