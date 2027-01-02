---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 98a62a7ad87678eb941084a1a83d58e3cc2bce9f4da4558f986acb8c3b9f86a8
title: IBM Informix
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_informix.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_informix.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a70dce0098f72f6ed2782a5f9a2c5e51de0b64087574251826722f9b2918c2f7
description: Connect Tableau to an IBM Informix database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[跳至主要內容](#main-content)

# IBM Informix

本文會介紹如何將 Tableau 連線到 IBM Informix 資料庫並設定資料來源。

## 開始之前

在開始之前，請收集以下連線資訊：

- 託管要連線到的資料庫的伺服器的名稱（主機名稱）以及埠號
- 資料庫名稱
- 使用者名（使用者 ID）和密碼
- 是否要連線到 SSL 伺服器？

### 連接埠設定

埠號取決於要連線到的伺服器的類型以及是否要連線到加密埠。通常，對非加密埠使用 50000，對加密埠使用 60000。可以將伺服器設定為使用非標準埠。如果您不知道要連線到哪個埠，請與管理員聯絡。

### SSL 要求

此連接器使您能夠使用 SSL 驗證連線到您的伺服器。如果您在 SSL 環境中工作，則您的電腦可能已經設定為支援 SSL。如果在與 Tableau 進行 SSL 連線時遇到問題，請確保在您的電腦上安裝了以下 IBM 軟體：

- IBM Data Server Runtime Client v10.5fp3 或更高版本
- GSK8 SSL 庫

**附註：**IBM 資料伺服器執行階段用戶端和 GSK8 程式庫必須具有相同的位元數。舉例來說，二者必須都是 32 位或 64 位。有關詳情，請參閱 IBM 網站上的[安裝 GSK8 SSL 庫](https://www.ibm.com/support/knowledgecenter/SSEPGG_11.1.0/com.ibm.db2.luw.admin.sec.doc/doc/t0053518.html)。

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。若您的電腦上未安裝驅動程式，請前往[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面以取得說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，然後在「連線」下選取 Informix。有關資料連線的完整清單，請在「至伺服器」下面選取「更多」。然後執行以下操作：
    
    1. 輸入託管資料庫的伺服器的名稱（主機名稱）、埠號，以及要連線到的資料庫的名稱。
    2. 輸入您的使用者名（使用者 ID）和密碼。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
    3. 選取 \[登入\]。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 在 \[結構描述\] 下拉清單中，選取結構描述或使用文字方塊按名稱搜尋結構描述。
    3. 在 \[表\] 下，選取表或使用文字方塊按名稱搜尋表。
    4. 將表拖到畫布，然後選取工作表索引標籤以開始分析。
        
        使用自訂 SQL 連線到特定查詢，而非整個資料來源。有關詳情，請參閱[連線到自訂 SQL 查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm)。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。