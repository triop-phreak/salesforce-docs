---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 008fbc7bf8ca9291623f835975e2ee9d265e761668f41d5d86884427e5f8ecb0
title: Teradata OLAP 連線
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_teradata_olap.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_teradata_olap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ed5787876b46bb378b96399d1f7c98293c12c165e2f4a3e0127efc3a5a23232
description: Establish a Teradata OLAP connection in Tableau and set up the data source.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# Teradata OLAP Connector

本文介紹如何建立 Teradata OLAP 連線。

## 開始之前

在開始之前，請收集以下連線資訊：

- 連線名稱
- 使用者名和密碼

在 Windows 電腦上將此連接器與 Tableau Desktop 搭配使用。

連線到 Teradata OLAP 資料時，您將從連線的清單中進行選取，其中每個連線都代表一個系統資料來源名稱 (DSN)。一個連線將出現在下拉清單中（如果存在適用於該連線的系統 DSN）。您可以使用 Windows ODBC Data Source Administrator 公用程式建立系統 DSN，或與資料庫管理員聯絡。

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[連線\] 下選取 \[Teradata OLAP 連接器\]。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：
    
    1. 從下拉清單中選取連線。
    2. 輸入用於登入伺服器的使用者名和密碼。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
    3. 選取 \[登入\]。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 搜尋或選取目錄。
    3. 從目錄中搜尋或選取多維資料集。
    4. 選取工作表索引標籤以開始分析。

## 使用 Teradata OLAP 資料

來自 Teradata OLAP 資料來源的命名集顯示在 Tableau 的 \[資料\] 窗格的 \[集\] 區域中。您可與這些命名集進行交互，對話模式與您同 Tableau 中的其他自訂集交互的方式相同。有關詳情，請參閱[建立集合](https://help.tableau.com/current/pro/desktop/zh-tw/sortgroup_sets_create.htm)。您可以檢視 Teradata OLAP 資料來源的基礎資料，前提條件是資料庫管理員已啟用此功能。有關詳情，請參閱[檢視基礎資料](https://help.tableau.com/current/pro/desktop/zh-tw/inspectdata_viewdata.htm)。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。