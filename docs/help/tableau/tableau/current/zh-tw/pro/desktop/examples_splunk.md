---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12ebb528d6d29d58a37ada4c26447f4692eff9a5749d2076a24c19af7e64e005
title: Splunk（已淘汰）
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_splunk.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_splunk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a26c62961edc444b7588dc62084315560117d0af65ccc35ad21bb44e0fae3c96
description: Connect Tableau to Splunk data using the ODBC connector and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳至主要內容](#main-content)

# Splunk（已淘汰）

**附註：**Splunk 連接器已淘汰。我們建議您使用 [Tableau Exchange 上的 Splunk 連接器](https://exchange.tableau.com/products/931 "Tableau Exchange 中有關 Dremio JDBC 連接器的資訊連結")來取代此連接器。請按照 Exchange 頁面上的說明使用 Splunk 連接器進行連線。

**附註：**Splunk ODBC 連接器與 Splunk Enterprise 6 相容。

不過，您可以在 Splunk 資料和不同資料庫（或檔案）中的資料之間建立一個跨資料庫聯接，但有一個例外。向 Tableau 資料來源中新增新連線之後，您必須按兩下左側窗格中的表，將其新增到畫布。在建立跨資料庫聯接時，您無法將像平常一樣將表從左側窗格拖到畫布。有關跨資料庫聯接的詳細資訊，請參閱[聯結資料](https://help.tableau.com/current/pro/desktop/zh-tw/joining_tables.htm#integration)。

附註：在不支援的 Splunk 表之間建立跨資料庫聯接。Splunk 表中的跨資料庫聯接會導致 Tableau 資料來源中除最後一個 Splunk 連線外的所有連線消失。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。