---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b484f3a4023b7c426e9ff385045006f479d14b6ff42d3ecd4813073fd98bc53e
title: Progress OpenEdge
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_progress.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_progress.htm
source_site: help.tableau.com
content_type: documentation
content_hash: da2c411c209914c90e2fc9e6a55ba220a8edf176a977212c2bcc2eb444e24274
description: Connect Tableau to a Progress OpenEdge database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
---
[跳至主要內容](#main-content)

# Progress OpenEdge

本文介紹如何將 Tableau 連線到 Progress OpenEdge 資料庫並設定資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- 承載要連線到的資料庫的伺服器的名稱
- 資料庫名稱
- 使用者名和密碼
- （可選）要在每次 Tableau 連線時執行的初始 SQL 語句

在 Windows 電腦上將此連接器與 Tableau Desktop 配合使用。

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[\[連線\] 下選取 \[Progress OpenEdge\] 。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：
    
    1. 輸入承載要連線到的資料庫的伺服器的名稱。
    2. 輸入資料庫的名稱。
    3. 輸入使用者名和密碼。
    4. （選擇性）選取「初始 SQL」以指定要在每次連線開始時（例如開啟工作簿、重新整理擷取、登入到 Tableau Server 或發佈到 Tableau Server 時）執行的 SQL 命令。有關詳情，請參閱[執行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_initialsql.htm)。
    5. 選取 \[登入\]。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 在 \[表\] 下，選取表或使用文字方塊按名稱搜尋表。
    3. 將表拖到畫布，然後選取工作表索引標籤以開始分析。
        
        使用自訂 SQL 連線到特定查詢，而非整個資料來源。有關詳情，請參閱[連線到自訂 SQL 查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm)。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。