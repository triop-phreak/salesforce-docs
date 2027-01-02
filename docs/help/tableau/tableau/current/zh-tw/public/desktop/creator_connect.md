---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f7a7a75b585b4a48fe0318bc22fbdd7df58a3a1936efa53382fd559e9790bab
title: Creator：連線到 Web 上的資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/creator_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/creator_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b672186ca334bd317d9f4f0255717bec07ed6e4d94a4e0b419af9cb88594eb41
description: As a Creator, connect to published data sources and files on the web in Tableau Cloud or Server.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
  - Tableau Public
---
[跳至主要內容](#main-content)

# Creator：連線到 Web 上的資料

您需要先連線到資料，然後才能在 Web 上建立新工作簿並組建檢視來分析資料。Tableau 支援連線到透過 Tableau Desktop 發佈的 Web 上的資料來源，或者直接透過 Tableau Cloud、Tableau Server 或 Tableau Public 連線到資料。

從 2019.3 開始，Tableau Server 和 Tableau Cloud 的 資料管理 供應項目中提供 Tableau Catalog。在環境中啟用 Tableau Catalog 後，除了可從「探索」巡覽和連線到資料之外，還可以從 Tableau Catalog 巡覽和連線到更多種類的資料，例如資料庫和資料表。有關 Tableau Catalog 的更多資訊，請參閱 [Tableau Server](https://help.tableau.com/current/server/zh-tw/dm_catalog_overview.htm) 或 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/dm_catalog_overview.htm) 中的「關於 Tableau Catalog」。從 2021.4 開始，資料管理 包括虛擬連線，即資料的集中存取點。有關詳細資訊，請參閱 [Tableau Server](https://help.tableau.com/current/server/zh-tw/dm_vconn_overview.htm) 或 [Tableau Cloud](https://help.tableau.com/current/online/zh-tw/dm_vconn_overview.htm) 說明中的「關於虛擬連線和資料原則」。

## 開啟「連線至資料」頁面

在網路上，您可以使用「連線至資料」頁面存取待連線的資料。登入 Tableau Server 或 Tableau Cloud 後，您可以使用下列兩種方式開啟此頁面：

- 首頁 > 新增 > 工作簿
- 探索 > 新增 > 工作簿

若使用的是 Tableau Public，則可以從作者設定檔開啟此頁面：

- 我的設定檔 > 建立視覺效果

連線到資料對話方塊會顯示熱門混合內容的可捲動清單。若您有 資料管理 授權，則可以透過虛擬連線連線到資料，若有已啟用 Tableau Catalog 的 資料管理，還可以連線到外部資產，例如資料庫、檔案和表。

回應式搜尋欄位會顯示建議清單，該清單會在您輸入文字時更新。可以按資料類型、認證狀態或取決於所選資料類型的其他篩選器來篩選結果。例如，某些類型的資料可能允許您根據標記、連線類型、資料品質警告或其他準則進行篩選。舊版本的對話方塊的外觀和功能略有不同，但整體功能相似。

![連線到 Tableau Cloud 上的資料，其中包含連線到資料來源、虛擬連線、資料庫和檔案或資料表的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/connect_to_data.png)

在「連線至資料」頁面上，您看到的索引標籤視乎您擁有的產品而定。

在 Tableau Server 上，從下列索引標籤中選取以連線至資料：「此網站上、檔案及連接器」。

### 連線至「此網站上」的資料

1. 選取「此站台上」，以瀏覽或搜尋已發佈資料來源。
2. 選取「名稱」下方的資料來源，然後按一下「連線」按鈕。

**附註：**除了連線到資料來源之外，當您擁有 資料管理 後，可以使用「此網站上」透過虛擬連線連線到資料。啟用 Tableau Catalog 後，還可以連線到資料庫、檔案和資料表。

### 連線到檔案

Tableau 支援直接在瀏覽器中上載 Excel、文字型資料來源 (.xlsx、.csv、.tsv) 以及只需要一個檔案的空間檔案格式 (.kml、.geojson、.topojson、.json 以及 Esri shapefile 和 .zip 中封裝的 Esri 檔案地理資料庫)。在「連線到資料」窗格的「檔案」索引標籤中，透過將檔案拖放到欄位中或按一下「從電腦上載」連線到該檔案。可以上傳的最大檔案大小為 1 GB。

### 使用連接器

從「連接器」索引標籤中，您可以連線到存放於企業中的雲端資料庫中或伺服器上的資料。必須為想要進行的每個資料連線提供連線資訊。例如，對於大多數資料連線，您必須提供伺服器名稱和您的登入資訊。

[支援連線](https://help.tableau.com/current/pro/desktop/zh-tw/exampleconnections_overview.htm)包含有關如何將 Tableau 連線到其中每種連接器類型以設定資料來源的資訊。如果所需連接器未出現在「連接器」索引標籤中，則可以透過 Tableau Desktop 連線至資料，並將資料來源發佈到 Tableau Cloud 或 Tableau Server 用於 Web 製作。深入瞭解如何在 Tableau Desktop 中[發佈資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources.htm)。

Tableau 成功連線到您的資料後，「資料來源」頁面將開啟，以便您能夠準備要分析的資料並開始組建檢視。若要瞭解詳情，請參閱 [Creator：在 Web 上準備資料](https://help.tableau.com/current/pro/desktop/zh-tw/creator_data_prep.htm)。

#### Tableau Server 連接器

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix*</p><p>Alibaba AnalyticDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Alibaba MaxCompute‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Aster Database*</p><p>Azure Data Lake Storage Gen2‡</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p><p>Dropbox‡</p><p>Esri 連接器‡</p><p>Exasol‡</p></td><td><p>Google BigQuery**‡</p><p>Google BigQuery JDBC**‡</p><p>Google Cloud SQL‡</p><p>Google 雲端硬碟‡</p><p>Impala‡</p><p>Kognito*</p><p>Kyvos‡</p><p>Hortonworks Hadoop Hive</p><p>IBM BigInsights</p><p>IBM DB2‡</p><p>IBM PDA (Netezza)</p><p>Kyvos‡</p><p>MariaDB‡</p><p>MarkLogic*</p><p>Microsoft Azure SQL Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MonetDB*</p><p>MongoDB&nbsp;BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Progress OpenEdge*</p><p>Presto‡</p><p>Qubole Presto‡</p><p>SAP HANA（僅適用於虛擬連線）‡</p><p>SAP Sybase ASE</p><p>SAP Sybase IQ</p><p>Salesforce‡</p><p>SharePoint Lists‡</p><p>SingleStore（先前為 MemSQL）‡</p><p>Snowflake‡</p><p>Spark&nbsp;SQL‡</p><p>Teradata***‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*無法在Linux伺服器上聯絡。

\*\*從網路建立資料來源時，Google BigQuery 需使用 OAuth。深入瞭解伺服器管理員如何[為 Google 設定 OAuth](https://help.tableau.com/current/server/zh-tw/config_oauth_google.htm)。

\*\*\* Teradata Web 製作目前不支援查詢追蹤功能。有關詳細資訊，請參閱 [Teradata](https://help.tableau.com/current/pro/desktop/zh-tw/examples_teradata.htm)。

‡如果您有 資料管理，則支援虛擬連線。有關詳細資訊，請參閱 Tableau Server 說明中的[關於虛擬連線和資料原則](https://help.tableau.com/current/server/zh-tw/dm_vconn_overview.htm)。

#### Tableau Catalog 支援的連接器

Tableau Catalog 支援連線至 Tableau Server 支援的資料連接器的子集。如果資料來源、資料庫、檔案或表格為灰色，則無法從 Tableau Server 連線。不過，如果您具有正確權限，可以從 Tableau Desktop「連線」窗格進行連線。

在 Tableau Cloud 中，從下列索引標籤選取，以連線至資料：「此網站上」、「檔案」、「連接器」及「Dashboard Starter」。

### 連線至「此網站上」的資料

1. 選取「此網站上」瀏覽至或搜尋發行資料來源。
2. 選取「名稱」下方的資料來源，然後按一下「連線」按鈕。

**附註：**除了連線到資料來源之外，當您擁有 資料管理 後，可以使用「此網站上」透過虛擬連線連線到資料。啟用 Tableau Catalog 後，還可以連線到資料庫、檔案和資料表。

### 連線到檔案

Tableau 支援直接在瀏覽器中上載 Excel 或基於文字的資料來源（.xlsx、 csv、 tsv）。在「連線到資料」窗格的「檔案」索引標籤中，透過將 Excel 或文字檔案拖放到欄位中或按一下「從電腦上載」來連線到該檔案。可以上傳的最大檔案大小為 1 GB。

### 使用連接器

從「連接器」索引標籤中，您可以連線到存放於企業中的雲端資料庫中或伺服器上的資料。必須為想要進行的每個資料連線提供連線資訊。例如，對於大多數資料連線，您必須提供伺服器名稱和您的登入資訊。

[支援的連接器](https://help.tableau.com/current/pro/desktop/zh-tw/exampleconnections_overview.htm)具有關於如何使用連接器將 Tableau 連線至資料的資訊。如果所需連接器未出現在「連接器」索引標籤中，則可以透過 Tableau Desktop 連線至資料，並將資料來源發佈到 Tableau Cloud 或 Tableau Server 用於 Web 製作。深入瞭解如何在 Tableau Desktop 中[發佈資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/publish_datasources.htm)。

**附註：**若無法從 Tableau Cloud 連線至資料，請檢查資料庫是否可公開存取。Tableau Cloud 連線到可從公開網際網路存取的資料。如果您的資料位於私人網絡後面，您可以使用 Tableau Bridge 進行連線。若要瞭解更多資訊，請參閱[發行者：使用 Tableau Bridge 使 Tableau Cloud 資料保持最新](https://help.tableau.com/current/online/zh-tw/qs_refresh_local_data.htm)。

#### Tableau Cloud 連接器

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics（與 SQL&nbsp;Server 相容）</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri 連接器‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL（與 MySQL 相容）‡</p><p>Google 雲端硬碟‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA（僅適用於虛擬連線）‡</p><p>SharePoint Lists‡</p><p>SingleStore（先前為 MemSQL）‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*有關在 Tableau Cloud 將 OAuth 2.0 標準用於 Google BigQuery、OneDrive 和 Dropbox 連線的更多資訊，請參閱 [OAuth 連線](https://help.tableau.com/current/online/zh-tw/protected_auth.htm)。

\*\* Teradata Web 製作目前不支援查詢追蹤功能。有關詳細資訊，請參閱 [Teradata](https://help.tableau.com/current/pro/desktop/zh-tw/examples_teradata.htm)。

‡如果您有 資料管理，則支援虛擬連線。更多資訊，請參閱 Tableau Cloud 說明中的[關於虛擬連線和資料原則](https://help.tableau.com/current/online/zh-tw/dm_vconn_overview.htm)。

附註：Tableau Cloud 不支援使用 Google Cloud SQL 的 SSL。

#### Tableau Catalog 支援的連接器

Tableau Catalog 支援連線至 Tableau Cloud 的資料連接器的子集。如果資料來源、資料庫、檔案或表格為灰色，則無法從 Tableau Cloud 連線。但如果您擁有正確權限，可以從 Tableau Desktop「連線」窗格進行連線。

### 使用 Dashboard Starter

在 Tableau Cloud 中，您可以使用 Dashboard Starter 製作和分析來自 LinkedIn Sales Navigator、Oracle Eloqua、Salesforce、ServiceNow ITSM 和 QuickBooks Online 的資料。在「Dashboard Starter」索引標籤上，從預先構建的設計的清單中，選取一個選項，然後按一下「使用儀表板窗格」。有關詳細資訊，請參閱[基於雲端資料來源的儀表板樣板](https://help.tableau.com/current/pro/desktop/zh-tw/starters.htm)。

### 使用 Tableau Bridge 進行 Web 製作

在 Tableau Cloud 內製作資料檢視或直接在 Web 上工作時，Tableau Bridge 可為各種資料庫和雲端資料環境提供完整的查詢支援：

- **具名連接器**：可以在 Web 製作工作階段期間直接為 Tableau Cloud 連線窗格中公開的任何受支援的具名連接器建立全新的資料連線。
- **非命名/一般連接器**：修改已指向功能正常、預先存在的 Bridge 支援架構的內容時，Web 製作與某些非命名資料庫連接器完全相容。這包含：
    
    - 「編輯資料來源」選項可能不適用於所有未命名的連接器。
    - 在現有且正常運作的雲端工作簿中編輯內嵌資料來源。

Tableau 並非在所有方案中都支援透過 Web 製作編輯已發布資料來源。限制如下：

- **「編輯資料來源」**選項可能無法用於使用未命名（通用）連接器的已發佈資料來源。該按鈕顯示為灰色。
- 目前不支援編輯包含與 Bridge 資料來源的多個連線的即時已發布資料來源，並將導致錯誤。

有關詳情，請參閱[「與 Bridge 的連線」](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm)。

從下列索引標籤選取以連線至資料：「Tableau Public 上」、「檔案」及「連接器」。

### 連線到 Tableau Public 上的資料

1. 選取「Tableau Public 上」，以瀏覽或搜尋已發佈資料來源。
2. 在資料來源上，按一下「連線」按鈕。

### 連線到檔案

Tableau 支援直接在瀏覽器中上載 Excel 或基於文字的資料來源（.xlsx、 csv、 tsv）。在「連線到資料」窗格的「檔案」索引標籤中，透過將 Excel 或文字檔案拖放到欄位中或按一下「從電腦上載」來連線到該檔案。可以上傳的最大檔案大小為 1 GB。

若沒有資料集，請在 Tableau Public 網站上查看免費的[範例資料集](https://public.tableau.com/zh-tw/s/resources?qt-overview_resources=1#qt-overview_resources)。

### 使用連接器

從連接器索引標籤中，可以連線到存放於雲端資料庫中的資料。必須為想要進行的每個資料連線提供連線資訊。例如，對於大多數資料連線，必須提供登入資訊。

[支援的連接器](https://help.tableau.com/current/pro/desktop/zh-tw/exampleconnections_overview.htm)具有關於如何使用連接器將 Tableau 連線至資料的資訊。若需要的連接器未顯示在「連接器」索引標籤中，可以透過 Tableau Desktop 連線到資料，並建立資料擷取。

**附註：**若無法從 Tableau Public 連線到資料，請檢查資料庫是否可公開存取。Tableau Public 只能連線到可從公開網際網路存取的資料。

#### Tableau Public 連接器

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p>Google 雲端硬碟</p><p>OData</p></td></tr></tbody></table>

## 連線之後

Tableau 連線到您的資料後，「資料來源」頁面將開啟，以便您能夠準備要分析的資料並開始組建檢視。若要瞭解詳情，請參閱 [Creator：在 Web 上準備資料](https://help.tableau.com/current/pro/desktop/zh-tw/creator_data_prep.htm)。

## 在 Web 製作過程中使資料保持最新

在 **Tableau Cloud 或 Tableau Server 中更新上載的檔案**：如果手動上載檔案（Excel 或文字）進行 Web 製作，Tableau 無法自動重新整理該檔案。若要更新資料，請選取「編輯連線」來上載檔的新版本。

在 Tableau Public 中，前往視覺效果，然後按一下「請求更新」。還可以透過在 Tableau Desktop Public Edition 中選取「保持此資料同步」來自動將資料保持為最新狀態。

**在 Tableau Cloud 中更新基於檔案的已發佈資料來源**：若在 Tableau Cloud 中具有使用基於檔案之資料的已發佈資料來源（透過 Tableau Desktop 發佈），可以使用 Tableau Bridge 使其保持為最新狀態。有關詳情，請參閱[使用 Tableau Bridge 擴展資料新鮮度選項](https://help.tableau.com/current/online/zh-tw/to_sync_local_data.htm)。

並非在所有情境中都支援透過 Web 製作編輯已發佈資料來源。限制如下：

- 對於使用未命名（泛型）連接器的已發佈資料來源，「編輯資料來源」選項不可用。該按鈕可能顯示為灰色。
- 編輯即時 PDS（無論是透過 Web 製作建立還是從 Tableau Desktop 發佈）可能導致連線錯誤。Tableau Cloud 可能會嘗試直接連線到資料庫，而不是透過 Bridge 路由，從而導致請求失敗。
- 目前不支援編輯包含 Bridge 資料來源的多個連線的即時 PDS，這會導致錯誤。

瞭解使用 Bridge 進行 Web 製作期間的錯誤

Web 製作失敗期間顯示的錯誤訊息可能無法明確指示與 Bridge 相關的問題。常見情境及其含義：

- 網路或登入逾時錯誤（例如，「發生了與網路相關或特定於執行個體的錯誤」或「登入逾時已過期」）可能表示 Tableau Cloud 回退到直接連線嘗試，而不是透過 Bridge 路由。請驗證 Bridge 用戶端是否已連線並指派到正確的集區。
- NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL 錯誤表示沒有 Bridge 代理程式指派給為站台設定的命名集區。請指派一個使用中 Bridge 用戶端，以解決此問題。
- 若「編輯資料來源」按鈕顯示為灰色，則表示資料來源使用未命名連接器，目前不支援透過 Web 製作進行編輯。