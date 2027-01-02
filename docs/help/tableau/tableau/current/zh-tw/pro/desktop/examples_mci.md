---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0c9b074de6d6bed6b0be920490d3a2f14965c5312bbf3a9a66954c7100cc15de
title: Marketing Cloud Intelligence
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_mci.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_mci.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 49b21fc403c3648174129362154d819357eedf47c309363f4bc595c148d74e33
description: Connect Tableau to Marketing Cloud Intelligence (formerly Datorama) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# Marketing Cloud Intelligence

**附註：**Marketing Cloud Intelligence 連接器已取代 Datorama 連接器。

本文會介紹如何將 Tableau 連線到 Marketing Cloud Intelligence。

## 開始之前

在開始之前，請收集以下連線資訊：

- 要連線到的環境名稱與工作場所 ID
- 使用者名稱和密碼
- （可選）要在每次 Tableau 連線時執行的初始 SQL 語句

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在「連線」下選取「Marketing Cloud Intelligence」。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：

1. 選擇您要工作的環境。
2. 輸入工作場所 ID。
3. 在[「Marketing Cloud Intelligence」](https://help.salesforce.com/s/articleView?id=sf.datorama.htm&language=en_US&type=5)中輸入存取權杖。
4. 選取 \[登入\]。
    
    如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。

3. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 從 \[資料庫\] 下拉清單中，選取資料庫。
    3. 在資料表下，選取資料表或使用搜尋欄位按名稱搜尋資料表。
    4. 將表拖到畫布，然後選取工作表索引標籤以開始分析。
        
        使用自訂 SQL 連線到特定查詢，而非整個資料來源。有關詳情，請參閱[連線到自訂 SQL 查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm)。

## 登入到 Mac

若在 Mac 上使用 Tableau Desktop，則在輸入伺服器名稱進行連線時，請使用完整網域名稱（例如 mydb.test.ourdomain.lan）,而不是相對的網域名稱（例如 mydb 或 mydb.test）。

或者，可以將網域新增到 Mac 電腦的「搜尋網域」的清單中，以便在您連線時，只需要提供伺服器名稱。若要更新「搜尋網域」的清單，請轉到「系統喜好設定」\>「網路」\>「進階」，然後開啟「DNS」索引標籤。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。