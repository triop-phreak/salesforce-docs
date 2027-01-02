---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d569cb4b3274736ebd8a02fad74db805404bc32c0ee752e80d763485dc46da3e
title: Qubole Presto（已棄用）
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_qubole.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_qubole.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f43599ef026c77bfbf5222795d76d28ccb7ec16e70d2c271524e6f873df2ae2
description: Connect Tableau to Qubole Presto and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[跳至主要內容](#main-content)

# Qubole Presto（已棄用）

本文說明如何將 Tableau 連線至 Qubole Presto 並設定資料來源。

**重要提示：**自 2026.2 起，Qubole Presto 連接器已棄用，並將在未來的版本中淘汰。可以在其被淘汰前使用該連接器。該連接器淘汰後，會將其從 Tableau 使用者介面中移除，使用連接器的任何資料來源將不再按預期工作。通常，已棄用的連接器將在棄用後的 1-2 個版本中淘汰。

## 開始之前

在開始之前，請收集以下連線資訊：

- 結束點 - 以您具有 Qubole 帳戶的區域為基礎的結束點 URL
- 目錄名稱（預設值為 'hive'）
- 叢集標籤
- 密碼（API 權杖）
- （可選）要在每次 Tableau 連線時執行的初始 SQL 陳述式

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在「連線」下選取「Qubole Presto」。有關資料連線的完整清單，請在「至伺服器」下面選取「更多」。然後執行以下操作：
    
    1. 輸入 端點。
        
        **附註：** 進階使用者可以在**「端點」**欄位中使用其他屬性；例如：`https:/api.qubole.com; LogLevel=6;LogPath=C:\\Users\\User\\Desktop`  
        有關詳情，請參閱 Qubole 網站上[「設定 JDBC 連線字串」](https://docs.qubole.com/en/latest/connectivity-options/use-qubole-drivers/JDBC-driver/additional-properties.html)主題的「其他屬性（可選）」部分。
    2. 輸入目錄名稱。
    3. 輸入叢集標籤。
    4. 輸入密碼，即 API 權杖。
    5. （選擇性）選取「初始 SQL」以指定要在每次連線開始時（例如開啟工作簿、重新整理擷取、登入到 Tableau Server 或發佈到 Tableau Server 時）執行的 SQL 命令。有關詳情，請參閱[執行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_initialsql.htm)。
    6. 選取「登入」。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 在「架構」下，選取架構或使用文字方塊按名稱搜尋架構。
    3. 在「表」下，選取表或使用文字方塊按名稱搜尋表。
    4. 將表拖到畫布，然後選取工作表索引標籤以開始分析。
        
        使用自訂 SQL 連線到特定查詢，而非整個資料來源。有關詳情，請參閱[連線到自訂 SQL 查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm)。

## 登入到 Mac

若在 Mac 上使用 Tableau Desktop，則在輸入伺服器名稱進行連線時，請使用完整網域名稱（例如 mydb.test.ourdomain.lan）,而不是相對的網域名稱（例如 mydb 或 mydb.test）。

或者，可以將網域新增到 Mac 電腦的「搜尋網域」的清單中，以便在您連線時，只需要提供伺服器名稱。若要更新「搜尋網域」的清單，請轉到「系統喜好設定」\>「網路」\>「進階」，然後開啟「DNS」索引標籤。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。