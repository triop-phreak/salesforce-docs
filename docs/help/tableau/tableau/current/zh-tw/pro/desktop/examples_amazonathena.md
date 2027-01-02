---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 217d2e2355de802f3f374e2dbcf8278fbc8b3197fc1c87014089a63a1c939146
title: Amazon Athena
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_amazonathena.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_amazonathena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e57b737c355d479d4a6e93f3f40f98374c959256d232c0926efe32855bc47950
description: Connect Tableau to Amazon Athena data and set up the data source, including OAuth options.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# Amazon Athena

本文介紹如何將 Tableau 連線到 Amazon Athena 資料並設定資料來源。有關將 OAuth/OIDC 與 Amazon Athena 結合使用的資訊，請參閱[設定 Amazon Athena IAM OAuth](https://help.tableau.com/current/pro/desktop/zh-tw/amazon_athena_idp.htm)。

**附註：**要連線到 Amazon Athena，需要開啟連接埠 443 (ssl) 和 444。

## 開始之前

在開始之前，請收集以下連線資訊：

- 託管要連線的資料庫的伺服器的名稱。格式應如下所示：athena.\[region\].amazonaws.com。例如：`athena.us-east-1.amazonaws.com`
- S3 暫存目錄的名稱。例如，`s3://aws-athena-query-results-123456785678-us-eastexample-2/`
- Amazon Web Services (AWS) 存取金鑰（存取金鑰 ID 和密碼存取金鑰）。有關詳情，請參閱 AWS 網站上的[存取金鑰](http://docs.aws.amazon.com/general/latest/gr/aws-sec-cred-types.html#access-keys-and-secret-access-keys)。
- （可選）要在每次 Tableau 連線時執行的初始 SQL 語句

> [!TIP]
> 
> **提示：**為支援多個使用者與工作群組，可以在伺服器欄位中新增工作群組。例如：`athena.us-east-1.amazonaws.com:443;Workgroup=Name`

### 需要驅動程式

此連接器需要驅動程式才能與資料庫通訊。如果電腦上未安裝該驅動程式，Tableau 會在連線對話方塊中顯示一條訊息，其中包含指向[驅動程式下載](https://www.tableau.com/zh-tw/support/drivers)頁面的連結，您可在該頁面中找到驅動程式連結和安裝說明。

## 進行連線並設定資料來源

1. 啟動 Tableau，並在 \[連線\] 下選取 \[Amazon Athena\] 。有關資料連線的完整清單，請在「至伺服器」下選取「更多」。然後執行以下操作：
    
    1. 輸入伺服器名稱。
    2. 輸入 S3 暫存目錄的名稱。
    3. 在 \[使用者名\] 欄位中輸入您的 AWS 存取金鑰 ID。
    4. 在 \[密碼\] 欄位中輸入您的 AWS 密碼存取金鑰。
    5. （選擇性）選取「初始 SQL」以指定要在每次連線開始時（例如開啟工作簿、重新整理擷取、登入到 Tableau Server 或發佈到 Tableau Server 時）執行的 SQL 命令。有關詳情，請參閱[執行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-tw/connect_basic_initialsql.htm)。
    6. 選取 \[登入\]。
        
        如果 Tableau 無法建立連線，請驗證您的認證是否正確。如果仍然無法連線，則說明您的電腦在定位伺服器時遇到問題。請聯絡網路管理員或資料庫管理員以取得更多協助。
2. 在資料來源頁面上，執行下列操作：
    
    1. （選用）在**「連線**」下，選取預設資料來源。
    2. 選取要處理的目錄和資料庫。
    3. 將一或多個資料表拖曳至工作區。
    4. 選取工作表索引標籤以開始分析。
        
        使用自訂 SQL 連線到特定查詢，而非整個資料來源。有關詳情，請參閱[連線到自訂 SQL 查詢](https://help.tableau.com/current/pro/desktop/zh-tw/customsql.htm)。

> [!TIP]
> 
> **提示**：如果在 Catalog 下拉式功能表中只看到預設的 **AwsDataCatalog**，可以新增`MetadataRetrievalMethod=ProxyAPI` 行到 athena.properties 檔案來解決該問題。有關詳情，請參閱[使用屬性檔案自訂 JDBC 連線](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file)。

## 自訂 JDBC 連線

Amazon Athena 使用 JDBC 連線，您可以使用屬性檔案對其進行自訂。有關詳情，請參閱 Tableau 社群中的[使用屬性檔案自訂 JDBC 連線](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file)。

## 另請參閱

- [設定資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_prepare.htm) – 向此資料來源中新增更多資料，或者在分析資料之前準備資料。
- [組建圖表和分析資料](https://help.tableau.com/current/pro/desktop/zh-tw/design_and_analyze.htm) – 開始資料分析。

- [在 Tableau 10.3（及更高版本）中使用 Amazon Athena 連接器連線到 S3 資料](https://www.tableau.com/zh-tw/about/blog/2017/5/connect-your-s3-data-amazon-athena-connector-tableau-103-71105) - 包含 Amazon Athena 資源連結的 Tableau 部落格。
- [Tableau Desktop 無法透過 Proxy 連線到 Amazon Athena，錯誤代碼為 37CE01A3](https://kb.tableau.com/articles/Issue/Tableau-Desktop-Fails-To-Connect-to-Amazon-Athena-through-Proxy-With-Error-Code-37CE01A3?lang=zh-tw) - Tableau 知識庫文章，其中包含解決此問題的步驟。

## 此區段的其他文章