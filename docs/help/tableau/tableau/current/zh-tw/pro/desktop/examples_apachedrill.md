---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ddbb72f280bfc7adf6a41fd6c32e3defebd424060f4ef2cf24914e194ac430d
title: Apache Drill
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_apachedrill.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_apachedrill.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5c8682aaae543ec5679f19c501be897c2c3af25ade5764dfdb338742af625270
description: Connect Tableau to Apache Drill data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[跳至主要內容](#main-content)

# Apache Drill

本文介紹如何將 Tableau 連線到 Apache Drill 資料並設定資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- 連線類型：
    
    - 直接：伺服器名稱
    - Zookeeper：仲裁和叢集 ID
- 驗證：
    
    - 無驗證
    - 使用者名和密碼

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[連線\] 下選取 \[Apache Drill\] 。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：
    
    1. 選取 \[連線\] 方法：
        
        - Direct - 輸入 \[伺服器\] 名稱。
        - Zookeeper - 輸入 \[仲裁\] 和 \[叢集 ID\] 。
    2. 選取 \[驗證\] 方法：
        
        - 無驗證
        - 使用者名和密碼 - 輸入使用者名和密碼。
    3. 選取 \[登入\]。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 從 \[結構描述\] 下，從下拉清單中選取一個結構描述。
    3. 在 \[表\] 下，選取一個表並將其拖到畫布上。
        
        有關連線到多個表的資訊，請參閱[聯結資料](https://help.tableau.com/current/pro/desktop/zh-tw/joining_tables.htm)。
    4. 選取工作表索引標籤以開始分析。
        
        使用自訂 SQL 連線到特定查詢，而非整個資料來源。有關詳情，請參閱[連線到自訂 SQL 查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm)。

## 登入到 Mac

若在 Mac 上使用 Tableau Desktop，則在輸入伺服器名稱進行連線時，請使用完整網域名稱（例如 mydb.test.ourdomain.lan）,而不是相對的網域名稱（例如 mydb 或 mydb.test）。

或者，可以將網域新增到 Mac 電腦的「搜尋網域」的清單中，以便在您連線時，只需要提供伺服器名稱。若要更新「搜尋網域」的清單，請轉到「系統喜好設定」\>「網路」\>「進階」，然後開啟「DNS」索引標籤。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。