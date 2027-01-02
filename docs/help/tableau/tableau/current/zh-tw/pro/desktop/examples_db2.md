---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc9b9e6918c412df39092e4cc5192fdddf4321378210c5180e7d165a6799f686
title: IBM DB2
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_db2.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_db2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb93a38a605050745f6d7454bc61d94b8e847076fb4002d6f4689daf4a6756ed
description: 本文介紹如何將 Tableau 連線到 IBM DB2 資料庫並設定資料來源。您也可以使用此連接器來連線到 IBM DB2 for z/OS 資料庫。請參閱技術規格來確認支援哪些 DB2 資料庫。
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[跳至主要內容](#main-content)

# IBM DB2

本文介紹如何將 Tableau 連線到 IBM DB2 資料庫並設定資料來源。您也可以使用此連接器來連線到 IBM DB2 for z/OS 資料庫。請參閱[技術規格](http://www.tableau.com/zh-tw/products/techspecs)來確認支援哪些 DB2 資料庫。

**附註：**Tableau 支援除了「i」系列之外的所有版本的 IBM 作業系統平台。

## 開始之前

在開始之前，請收集以下連線資訊：

- 託管要連線到的資料庫的伺服器的名稱（主機名稱）以及埠號
- 資料庫名稱
- 使用者名（使用者 ID）和密碼
- 是否要連線到 SSL 伺服器？
- （可選）要在每次 Tableau 連線時執行的初始 SQL 語句

在 Windows 電腦上將此連接器與 Tableau Desktop 搭配使用。

### 埠設定

埠號取決於要連線到的伺服器的類型以及是否要連線到加密埠。通常，對非加密埠使用 50000，對加密埠使用 60000。可以將伺服器設定為使用非標準埠。如果您不知道要連線到哪個埠，請與管理員聯絡。

### SSL 要求

此連接器使您能夠使用 SSL 驗證連線到您的伺服器。如果您在 SSL 環境中工作，則您的電腦可能已經設定為支援 SSL。如果在與 Tableau 進行 SSL 連線時遇到問題，請確保在您的電腦上安裝了以下 IBM 軟體：

- IBM Data Server Runtime Client v10.5fp3 或更高版本

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[連線\] 下選取 \[IBM DB2\]。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：
    
    1. 輸入託管資料庫的伺服器的名稱（主機名稱）、埠號，以及要連線到的資料庫的名稱。
    2. 輸入您的使用者名（使用者 ID）和密碼。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
    3. （選擇性）選取「初始 SQL」以指定要在每次連線開始時（例如開啟工作簿、重新整理擷取、登入到 Tableau Server 或發佈到 Tableau Server 時）執行的 SQL 命令。有關詳情，請參閱[執行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_initialsql.htm)。
    4. 選取 \[登入\]。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 在 \[結構描述\] 下拉清單中，選取結構描述或使用文字方塊按名稱搜尋結構描述。
    3. 在 \[表\] 下，選取表或使用文字方塊按名稱搜尋表。
    4. 將表拖到畫布，然後選取工作表索引標籤以開始分析。
        
        使用自訂 SQL 連線到特定查詢，而非整個資料來源。有關詳情，請參閱[連線到自訂 SQL 查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm)。

**附註：**Tableau 不支援 DECFLOAT 資料類型。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。

[將 Tableau 連線到 Db2 資料庫](https://www.ibm.com/support/knowledgecenter/SS6NHC/com.ibm.swg.im.dashdb.doc/connecting/connect_connecting_tableau.html) - 在 IBM 網站上檢閱連線說明。