---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b0d1d4902315abb9fbdbffedf790ba3acb8b9c57edaef6de7984782e6fada6ce
title: Presto
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_presto.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_presto.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1b8a6e2185d309526339007da04f299a7cdfe5e583733f03908f889762e7fb6
description: Connect Tableau to a Presto database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳至主要內容](#main-content)

# Presto

本文介紹如何將 Tableau 連線到 Presto 資料庫並設定資料來源。

Tableau 透過 Teradata 連線到 Presto 141t，並可連線到 Presto 版本 0.148 的 Presto 本機和 Amazon EMR Presto 執行個體。

## 開始之前

在開始之前，請收集以下連線資訊：

- 託管要連線到的資料庫的伺服器的名稱
- 目錄
- 驗證方法：
    
    - 使用者名稱
    - LDAP
        
        附註：Tableau Desktop 版本 10.3.2 及更高版本中提供了 LDAP 驗證功能。
- 登入認證。您的選取取決於您選取的驗證方法，並且可能包括以下各項：
    
    - 使用者名稱
    - 密碼
- 是否要連線到 SSL 伺服器？
- （可選）要在每次 Tableau 連線時執行的初始 SQL 語句

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

**附註：**若要連線到 PrestoDB，請從 PrestoDB 頁面下載適當的驅動程式。若要連線到 Trino（先前的 PrestoSQL），請從 Trino 頁面下載適當的驅動程式。Trino 驅動程式僅適用於 Tableau 版本 2021.3、2021.2.2、2021.1.5、2020.4.8、2020.3.12 及更高版本。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[連線\] 下選取 \[Presto\] 。有關資料連線的完整清單，請在 \[至伺服器\] 下面選取 \[更多\]。然後執行以下操作：
    
    1. 輸入要連線到的伺服器的名稱。
    2. 輸入目錄名稱。
    3. 選取 \[驗證\] 方法： \[使用者名\] 或 \[LDAP\] ，並在提示時輸入憑據。
        
        在連線到 SSL 伺服器時，選中 \[需要 SSL\] 核取方塊。
    4. （選擇性）選取「初始 SQL」以指定要在每次連線開始時（例如開啟工作簿、重新整理擷取、登入到 Tableau Server 或發佈到 Tableau Server 時）執行的 SQL 命令。有關詳情，請參閱[執行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_initialsql.htm)。
    5. 選取 \[登入\]。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
2. 在資料來源頁面上，執行下列操作：
    
    1. （可選）在頁面頂端選取預設資料來源名稱，然後輸入要在 Tableau 中使用的唯一資料來源名稱。舉例來說，使用可幫助其他資料來源使用者推斷出要連線的資料來源的資料來源命名約定。
    2. 從 \[結構描述\] 下拉清單中，選取搜尋圖示，或在文字方塊中輸入結構描述名稱並選取搜尋圖示，然後選取結構描述。
    3. 在 \[表\] 文字方塊中，選取搜尋圖示，或輸入表名稱並按一下搜尋圖示，然後選取表。
    4. 將表拖到畫布，然後選取工作表索引標籤以開始分析。
        
        使用自訂 SQL 連線到特定查詢，而非整個資料來源。有關詳情，請參閱[連線到自訂 SQL 查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm)。

## 登入到 Mac

若在 Mac 上使用 Tableau Desktop，則在輸入伺服器名稱進行連線時，請使用完整網域名稱（例如 mydb.test.ourdomain.lan）,而不是相對的網域名稱（例如 mydb 或 mydb.test）。

或者，可以將網域新增到 Mac 電腦的「搜尋網域」的清單中，以便在您連線時，只需要提供伺服器名稱。若要更新「搜尋網域」的清單，請轉到「系統喜好設定」\>「網路」\>「進階」，然後開啟「DNS」索引標籤。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。

- [用於 JDBC 連線的單向 SSL](https://help.tableau.com/current/pro/desktop/zh-tw/jdbc_ssl_config.htm) - 當您在 JDBC 連接器上使用單向 SSL 時，請為自我簽署或 CA 憑證設定信任。