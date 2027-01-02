---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8932a893710dc074dbc97560c2966ceb2d36296176cab2e39f5d9984d38f27e9
title: 關於 Tableau Catalog
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/dm_catalog_overview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/dm_catalog_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b87a18e654d86d3b8b292136f0b67e9511473cbcbe70ac3ed523893eb8ad66ce
description: Overview of Tableau Catalog for data discovery, lineage, and curation across your site.
products:
  - Tableau Data Management
---
[跳至主要內容](#main-content)

# 關於 Tableau Catalog

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

資料數量、格式以及重要性的增加會導致環境更加複雜。隨著資料的快速變化，很難追蹤資料以及資料在如此複雜的環境中的使用方式。同時，更多使用者需要在更多地方存取更多資料，這樣使用者就很難找到正確的資料。最後，這會導致缺乏對資料的信任，因為人們會質疑使用的來源是否正確或者來源是否為最新狀態。

Tableau Catalog 整合了如歷程、影響分析、資料字典、資料品質警告以及 Tableau 應用程式搜尋等功能，協助以不同於獨立目錄的方式解決這些問題。它既著重 IT，也注重終端使用者，以便使用 Tableau Server 或 Tableau Cloud 的每個人都能更清楚地檢視資料並且更加信任資料，同時也提高了可探索性。Tableau Catalog 會在您的組織使用的 Tableau 內容之外組建一個目錄，實現如下的全面功能：

- **影響分析與歷程**。
    - 您可以查看相依於您所管理的表格或資料來源的特定欄或欄位的工作簿及其他 Tableau 內容。當您需要變更資料時，可以使用電子郵件通知受影響的 Tableau 作者。
    - 作為工作簿作者，您可以使用歷程追蹤您的工作簿所相依於的欄位。
    - 身為使用者，當您使用 Tableau 可視化引擎時，您可以看到用於建立檢視的資料來自於哪裡。
- **策展和信任**。身為資料專員，您可以新增有用的中繼資料，例如說明和憑證，讓使用者找到正確的資料。您可以設定資料品質警告、檢視位於資料詳細資訊窗格上的資料詳細資訊、認證資產，以及從目錄中移除資產。
- **資料發現**。在 Tableau Desktop 或 Tableau Web 製作中，可以使用 Tableau Catalog 搜尋要在 Tableau 中分析的資料庫、表、資料來源和虛擬連線，並從搜尋結果進行連線。

從 2019.3 開始，Tableau Server 和 Tableau Cloud 的 資料管理 中提供 Tableau Catalog。當產品金鑰在使用中且已啟用，上述的目錄功能就會與您正在使用的產品整合在一起，以便您可以在找到資料的位置使用該資料。

## Tableau Catalog 的工作方式

Tableau Catalog 會發現站台上的所有內容（工作簿、資料來源、工作表、虛擬連線和流程）並為其編制索引，以收集有關內容的中繼資料。根據中繼資料，可以識別外部資產（資料庫、資料表和其他物件）。瞭解內容與外部資產之間的關係，可讓 Tableau 顯示內容和外部資產的歷程。使用者也可使用 Tableau Catalog 透過 Tableau Server 或 Tableau Cloud 連線至外部資產。

站台上的使用者可以發佈或刪除內容，可以附加資料品質警告或認證，或者執行任何其他變更站台上的內容或其中繼資料的動作，Tableau Catalog 將相應地更新其資訊。

有關如何使用 Tableau Catalog 來支援組織資料控管的詳情，請參閱 Tableau Blueprint 說明中的 [Tableau 中的控管](https://help.tableau.com/current/blueprint/zh-tw/bp_governance_in_tableau.htm)。

## 主要 Tableau Catalog 術語

- 中繼資料 - 資料的相關資訊。
- Tableau 內容 - 在 Tableau 中建立的內容，例如工作簿、資料來源、虛擬連線和流程。
- 外部資產 - Tableau 內容使用的資料庫（包括資料檔案）和表（包括類似表的物件），發佈到 Tableau Server 或 Tableau Cloud。

## 授權 Tableau Catalog

Tableau Catalog 通過 資料管理 授權。有關 資料管理 授權如何工作的資訊，請參閱[授權 資料管理](https://help.tableau.com/current/server-linux/zh-tw/dm_license.htm)。

## 啟用 Tableau Catalog

在 Tableau Server 或 Tableau Cloud 取得 資料管理 功能授權後，可以透過執行下列工作之一來啟用 Tableau Catalog：

- **對於 Tableau Cloud**，除非您的站台是從 Standard 升級，否則無需任何動作。Tableau Catalog 預設為開啟，設定為使用衍生權限，而且隨時可以使用。若您的站台是從 Standard 升級，站台管理員必須先開啟 Catalog。有關詳情，請參閱[啟用 Tableau Catalog](https://help.tableau.com/current/server-linux/zh-tw/dm_catalog_enable.htm)。有關衍生權限的詳情，請參閱[中繼資料上的權限](https://help.tableau.com/current/server-linux/zh-tw/dm_perms_assets.htm#perms)主題。
- **對於 Tableau Server**，伺服器管理員必須先使用 `tsm maintenance metadata-services` 命令啟用 Tableau 中繼資料 API。有關詳情，請參閱[啟用 Tableau Catalog](https://help.tableau.com/current/server-linux/zh-tw/dm_catalog_enable.htm)。
    
    啟用中繼資料 API 之後，Tableau Catalog 預設為開啟，設定為使用衍生權限，而且隨時可以使用。有關衍生權限的詳情，請參閱[中繼資料上的權限](https://help.tableau.com/current/server-linux/zh-tw/dm_perms_assets.htm#perms)主題。

## 特性與功能

若要深入了解可搭配 Tableau Catalog 使用的功能，請參閱下列說明文章：

### 資料發現

- 在 Tableau Desktop 上的連線窗格中，在「搜尋資料」下選取 Tableau Server，以[使用 Tableau Server 或 Tableau Cloud 連線到資料](https://help.tableau.com/current/pro/desktop/zh-tw/examples_tableauserver.htm)。啟用 Tableau Catalog 後，除了搜尋要連線的已發佈資料來源之外，現在還可以搜尋並連線到 Tableau Server 或 Tableau Cloud 站台上已發佈資料來源和工作簿所使用的特定資料庫、資料表和物件。
- 啟用 Tableau Catalog ，[搜尋](https://help.tableau.com/current/pro/desktop/zh-tw/search.htm)會擴展為包括基於欄、資料庫、資料表和其他物件的結果。
- 若在 Web 上製作，除了已發佈資料來源，還可以[連線到資料庫和資料表](https://help.tableau.com/current/pro/desktop/zh-tw/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets)。
- 若在 Web 上使用 Tableau Prep，則可以[基於外部資產建立新流程](https://help.tableau.com/current/prep/zh-tw/prep_startflow.htm#start-a-new-flow)，例如資料庫和資料表。
- 如果[連線到 Salesforce Data Cloud](https://help.tableau.com/current/pro/desktop/zh-tw/examples_data_cloud.htm)，您將看到對 Tableau Catalog 中內建原生 Data Cloud 物件的支援。資料湖物件 (DLO)、資料模型物件 (DMO) 和已計算洞察在搜尋、連線和歷程頁面中顯得截然不同，這使得發現、連線和重複使用它們變得更加簡單。

### 策展和信任

- [認證您的資料資產](https://help.tableau.com/current/server/zh-tw/datasource_certified.htm)以協助使用者尋找受信任和建議的資料。
- 設定[資料品質警告](https://help.tableau.com/current/server/zh-tw/dm_dqw.htm)，以提醒使用者資料品質問題，例如陳舊或已棄用的資料。
- 新增[敏感度標籤](https://help.tableau.com/current/server/zh-tw/dm_labels_sensitivity.htm)以警告使用者需要小心處理的資料。
- 新增[自訂標籤](https://help.tableau.com/current/server/zh-tw/dm_labels_custom_categories.htm)以適合組織需求的方式對資料進行分類
- [管理資料標籤](https://help.tableau.com/current/server/zh-tw/dm_labels_manage.htm)以擴展使用者可用的標籤名稱和類別。
- 使用[標籤](https://help.tableau.com/current/pro/desktop/zh-tw/tags.htm)對 Tableau Server 和 Tableau Cloud 上的項目進行分類，以幫助使用者篩選外部資產。
- 使用[「資料詳情」](https://help.tableau.com/current/pro/desktop/zh-tw/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information)索引標籤進一步瞭解已發佈的視覺效果，以瞭解有關所使用資料的資訊。
- [新增描述](https://help.tableau.com/current/pro/desktop/zh-tw/qs_content_page.htm#add-or-edit-descriptions)至資料庫、資料表及欄，以協助使用者尋找其所尋找的資料。

### 歷程和影響分析

- 使用[歷程](https://help.tableau.com/current/server/zh-tw/dm_lineage.htm)追蹤您的資料來源，以及分析資料變更的影響，並找出哪些使用者可能受到影響。
- 工作簿、資料來源或流程相關更新的[電子郵件擁有者](https://help.tableau.com/current/server/zh-tw/dm_lineage.htm#email)。對資料庫、資料表或物件聯絡人執行相同的動作。

### 開發人員資源

您可以在 Tableau REST API 中使用中繼資料方法，以程式設計方式更新特定中繼資料。有關中繼資料方法的詳情，請參閱 Tableau Server REST API 中的[中繼資料方法](https://help.tableau.com/current/api/rest_api/zh-tw/REST/rest_api_ref_metadata.htm)。

除了 REST API 外，還可以使用 [Tableau 中繼資料 API](https://help.tableau.com/current/api/metadata_api/zh-tw/index.html)，以程式設計方式查詢發佈至 Tableau Server 或 Tableau Cloud 之內容的中繼資料。中繼資料 API 快速且靈活，且在您想要找出關於中繼資料與其結構之間的關係之特定資訊時，它是最適合的途徑。使用名為 [GraphiQL](https://help.tableau.com/current/api/metadata_api/en-us/docs/meta_api_start.html#explore-the-metadata-api-schema-using-graphiql) 的互動式瀏覽器中工具探索與測試中繼資料 API 與查詢。

（附註：Tableau Cloud 需要 資料管理 才能存取中繼資料 API 和 GraphiQL，但 Tableau Server 不需要。這項要求開始於 Tableau Cloud 2026 年 10 月版本。若您當時使用的是沒有 資料管理 的中繼資料 API，您可以繼續使用至 2027 年 6 月。）