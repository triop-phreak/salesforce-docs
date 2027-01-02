---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9904024739cb2f6b77ad2558be7e7a04031ff55f428a4b6e48807896d7e92ea5
title: Firebird 3
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_firebird.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_firebird.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e13c78779748693cc69630222cec4235e74b0504111701b2635bd3699f90df4c
description: Connect Tableau to a Firebird 3 database and set up the data source.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# Firebird 3

本文介紹如何將 Tableau 連線到 Firebird 資料庫並設定資料來源。

**附註：**在 2020.1 版本中，Firebird 3 連接器已取代 Firebird 連接器。如果您使用舊版的 Tableau，請移至 [Tableau 說明](https://www.tableau.com/zh-tw/support/help)頁面，並從左側下拉式清單選取您需要的版本。然後搜尋「Firebird」，尋找連接器的資訊。

## 開始之前

在開始之前，請收集以下連線資訊：

- 託管要連線到的資料庫的伺服器的名稱
- 資料庫的位置
- 使用者名和密碼

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在「連線」下，選取「Firebird 3」。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：
    
    1. 輸入託管資料庫的伺服器的名稱。
    2. 輸入資料庫，或瀏覽到資料庫的位置。
    3. 輸入使用者名和密碼，然後選取 \[登入\]。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 選取一個表，將其拖到畫布，然後選取工作表索引標籤以開始分析。

從 2019.2 開始，Firebird 連接器不再支援自訂 SQL 連線。

## 登入到 Mac

若在 Mac 上使用 Tableau Desktop，則在輸入伺服器名稱進行連線時，請使用完整網域名稱（例如 mydb.test.ourdomain.lan）,而不是相對的網域名稱（例如 mydb 或 mydb.test）。

或者，可以將網域新增到 Mac 電腦的「搜尋網域」的清單中，以便在您連線時，只需要提供伺服器名稱。若要更新「搜尋網域」的清單，請轉到「系統喜好設定」\>「網路」\>「進階」，然後開啟「DNS」索引標籤。

## 升級 Firebird 擷取

從版本 10.5 開始，Tableau 已將擷取的格式變更為 .hyper 格式。此格式變化要求先使用較早版本的 Tableau 開啟和儲存 Firebird 擷取，然後才能將其用於當前版本的 Tableau 或升級為 .hyper 格式。在較早版本的 Tableau 中開啟並儲存 Firebird 擷取後，Firebird 擷取將升級為 .tde 格式。若要升級 Firebird 擷取，請執行下列步驟。

1. 獲取較早版本的 Tableau Desktop。若要獲取較早版本的 Tableau Desktop，請參閱 Tableau [備用下載網站](https://www.tableau.com/zh-tw/support/esdalt)頁面。
2. 安裝較早版本的 Tableau Desktop，然後使用它開啟 Firebird 擷取。
3. 儲存擷取。
4. 使用當前版本的 Tableau Desktop 開啟升級的 Firebird 擷取。擷取應會預期方式工作。

**附註：** 從版本 10.5 開始，Tableau 使用 .hyper 格式。可以透過選取資料 > 擷取 > 升級將擷取從 .tde 升級為 .hyper 格式。有關詳情，請參閱[擷取升級為 .hyper 格式](https://help.tableau.com/current/pro/desktop/zh-tw/extracting_upgrade.htm)。對於 Tableau 版本 2024.3 及更高版本，無法再使用或升級 .tde 檔案。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。