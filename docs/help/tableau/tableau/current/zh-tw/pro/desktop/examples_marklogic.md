---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 62f39e748344871029a18dbe45e1d3cb4af36ba99140c0a84750c63daba4eaef
title: MarkLogic
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_marklogic.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_marklogic.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 085a46351b4e6b3cac190bc65efbe42644194b1eac20123c61c61ac298db7235
description: Connect Tableau to a MarkLogic database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[跳至主要內容](#main-content)

# MarkLogic

本文介紹如何將 Tableau 連線到 MarkLogic 資料庫並設定資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- 託管要連線到的資料庫的伺服器的名稱
- ODBC 伺服器處理序的埠號
- 使用者名和密碼
- （可選）要在每次 Tableau 連線時執行的初始 SQL 語句

在 Windows 電腦上將此連接器與 Tableau Desktop 搭配使用。

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[連線\] 下選取 \[MarkLogic\] 。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：
    
    1. 輸入託管要連線到的資料庫的伺服器的名稱。
    2. 輸入要連線到的資料庫的 ODBC 伺服器處理序的埠號。
    3. 輸入您的使用者名和密碼。
    4. （選擇性）選取「初始 SQL」以指定要在每次連線開始時（例如開啟工作簿、重新整理擷取、登入到 Tableau Server 或發佈到 Tableau Server 時）執行的 SQL 命令。有關詳情，請參閱[執行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_initialsql.htm)。
    5. 選取 \[登入\]。
        
        如果連線不成功，請驗證使用者名和密碼是否正確，以及埠號是否正確標識了資料庫管理員設定的 MarkLogic 資料庫。如果連線仍然失敗，則幫助您的電腦在定位伺服器時遇到問題。請聯絡您的網路系統管理員或資料庫管理員。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 在 \[結構描述\] 下拉清單中，選取結構描述或使用文字方塊按名稱搜尋結構描述。
    3. 在 \[表\] 下，選取表或使用文字方塊按名稱搜尋表。
    4. 將表拖到畫布，然後選取工作表索引標籤以開始分析。
        
        使用自訂 SQL 連線到特定查詢，而非整個資料來源。有關詳情，請參閱[連線到自訂 SQL 查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm)。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。

[Tableau 和 MarkLogic 視覺化非結構化資料](https://www.tableau.com/zh-tw/about/blog/tableau-and-marklogic) - 閱讀 Tableau 部落格。