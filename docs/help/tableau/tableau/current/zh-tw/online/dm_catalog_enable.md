---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eac6aff12f3558db214419907e38cf7821908c88fc3ddbffdece0b201c03a3a6
title: 啟用 Tableau Catalog
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/online/dm_catalog_enable.md
canonical_url: https://help.tableau.com/current/online/zh-tw/dm_catalog_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b565d18ffc9ca80f992a742e825b0a91ab0728d33545a0300aa0422e15dc687e
description: Enable Tableau Catalog to discover and index content and metadata on your site.
products:
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 啟用 Tableau Catalog

[Tableau Catalog](https://help.tableau.com/current/online/zh-tw/dm_catalog_overview.htm) 可探索 Tableau Cloud 站台或 Tableau Server 上的所有內容並編製索引，包括工作簿、資料來源、工作表、指標和流程。(Tableau Cloud 的舊指標功能於 2024 年 2 月在 Tableau Cloud 和 Tableau Server 版本 2024.2 中已淘汰。有關詳情，請參閱[建立指標並進行疑難排解（已淘汰）](https://help.tableau.com/current/online/zh-tw/metrics_create.htm)。) 索引用於收集有關內容的資訊，或關於內容結構描述和歷程的中繼資料。接著，Catalog 會在中繼資料中識別 Tableau Cloud 網站或 Tableau Server 上內容所使用的所有資料庫、檔案和表格。

Catalog 在具有 資料管理 授權時可用。有關詳情，請參閱[關於 資料管理](https://help.tableau.com/current/online/zh-tw/dm_overview.htm)。

除了 Catalog 之外，還可以使用[中繼資料方法](https://help.tableau.com/current/api/rest_api/zh-tw/REST/rest_api_ref_metadata.htm)從 [Tableau 中繼資料 API](https://help.tableau.com/current/api/metadata_api/zh-tw/index.html) 和 Tableau REST API 存取有關內容的中繼資料。

## Tableau Cloud 上的 Catalog

若您的 Tableau Cloud 站台具有 資料管理，Catalog 會自動啟用。

若您有 Tableau Cloud Standard 並升級至包含 資料管理 的版本，站台管理員必須開啟 Catalog 一次：

1. 使用您的管理員認證登入 Tableau Cloud。
2. 在左側瀏覽窗格中，按一下「設定」。
3. 在「一般」索引標籤中的 Tableau Catalog 下，選取「開啟 Tableau Catalog」核取方塊。

您的 Tableau Cloud 站台具有 資料管理 時，您的 Tableau Cloud 站台上存在的內容會被編製索引。編製內容索引花費的時間取決於您擁有的內容總量。在初始編製內容的索引之後，Catalog 會監視新發佈的內容及其他資產的變更，並繼續在背景編製索引。

若您的站台降級為 Standard，Catalog 會關閉。

## 疑難排解 Catalog

使用 Catalog 時，您或您的使用者可能會遇到下列其中一個問題。

#### 已超過逾時限制和節點限制的訊息

為確保必須傳回大量結果的 Catalog 工作不會佔用所有 系統資源，Catalog 會實作逾時和節點限制。

- **逾時限制**
    
    Catalog 中的工作達到逾時限制時，您和您的使用者會看到以下訊息：
    
    “_Showing partial results, Request time limit exceeded.Try again later._” 或 TIME\_LIMIT\_EXCEEDED
- **節點限制**
    
    Catalog 中的工作達到節點限制時，您和您的使用者會看到以下訊息：
    
    NODE\_LIMIT\_EXCEEDED