---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f3c2f006e69bfcc0aa1b206442065602d233a7f07b73de5e1a5f7b0b51c4d55a
title: Tableau Next 概觀
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/tableau-next/tableau_next_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e6682e2710c30a77549919507f0097d924ae64107e6dcd4ab1f9f59944c3b76
description: Overview of Tableau Next, workspaces, and analytic assets.
products:
  - Tableau Next
---
[跳至主要內容](#main-content)

# Tableau Next 概觀

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

Tableau Next 是一個靈活的 API 優先的分析平台，它採用統一的資料層和可信任語意建置，並將 Salesforce 與 Agentforce 進行整合。想瞭解 Tableau Next 如何適配 Tableau？請參閱 [Tableau 的產品與功能](https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_tableau_product_overview.htm)。

**提示：**有關 Tableau Next 的詳情，請查看 Salesforce 說明中心的 [Tableau Next 文件](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5)。

Tableau Next 採用以[工作區](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5)為[資產](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&type=5)組織單元的核心架構設計。資產是用以進行分析的「片段」，以資料開始，經語義層增強處理，然後使用視覺效果與指標進行分析，最後呈現在儀表板上。

資產類型以及在哪裡可以建立並找到它們：

- **[資料](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)**永遠是 Data 360 物件：DMO、DLO、CIO 或者儲存為 DLO 的 CSV。有關詳情，請參閱[基本資料術語和概念](https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_sf_datacloud_terms.htm#data-terms-essentials)。
- **[語意模型](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5)**可以在 Data 360 或 Tableau Next 中建立。可使用語義模型構建程式建立。
- **[指標](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)**是使用語意模型建立，可以是 Data 360 或者 Tableau Next。
- **[視覺效果](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)**建立於 Tableau Next。可使用視覺化構建程式建立視覺效果。
- **[儀表板](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)**建立於 Tableau Next。可使用儀表板構建程式建立儀表板。

![](/tableau/current/zh-tw/tableau-next/zh-tw/Img/tab_next_data.png)

分析只有經可視化解讀並驅動決策方有價值。[共用與內嵌](https://help.salesforce.com/s/articleView?id=analytics.tua_embed.htm&type=5) Tableau Next 資產出現在工作流程中，包括 [Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm)。憑藉內建 [Agentforce](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5)，代理程式可幫助您輕鬆建立或消費分析。

## 用來規劃、組建並與分析資產分享的工作區

工作區可直接包含這些資產或者包含某項資產的引用。資產可以位於工作區本身、其他工作區或 Data 360 中。某項資產的引用是位於該工作區以外的資產連結。工作區的資產清單是可組合分析要素的集成清單。

![顯示不同資產類型的工作區](/tableau/current/zh-tw/tableau-next/zh-tw/Img/tableau_next_workspace.png)

一般規則是，為每個需要獨立資產集的不連續專案建立新工作區。如果相關分析需要相同的資產，則可使用相同的工作區。分析問題不同時，即使有些相同資產可能相關，也最好使用不同工作區。

資產必須位於單一工作區中。為現有資產新增引用即可在多個工作區中使用它們。作為引用新增後，不是將資產複製到其他工作區中，只是作為書籤儲存以方便存取。

## 工作區中的資產類型

**資料**可以位於 Data 360 中，也可以是外部資料，並由 Data 360 物件引用。Tableau Next 工作區僅保留與資料的連線資訊。

- Tableau Next 可從 Data 360 連線至 DMO（資料模型物件）、DLO（資料湖物件）以及 CIO（已計算洞察物件）。
- CSV 檔案可以連線到 Tableau Next 工作區，資料可以上傳並作為 DLO 儲存在 Data 360 中。

若要深入探索 Tableau 和 Tableau Next 內容中的資料，請參閱[基本資料術語和概念](https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_sf_datacloud_terms.htm#data-terms-essentials)。

**語義模型**構成語義層，並由一個資料模型（DMO 使用的內容以及彼此之間的關係）以及該資料的商業定義（欄位名稱、集合、計算等）組成。在核心中，語義透過為原始資料提供上下文以新增意義。語意模型使用語意模型建立器建置，該建立器可在 Tableau Next 和 Data 360 中找到。Tableau Semantics 是支撐語義模型的技術，同時控制分析所需查詢。

若要深入瞭解 Tableau 和 Tableau Next 內容中的語意模型，請參閱[資料語意的要點](https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_sf_datacloud_terms.htm#semantics-essentials)。

**指標**是在 Tableau Next 或 [Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5) 中的語意模型中構建，是追蹤一段時間內度量變更的簡化方法。指標可以分組並按照不同維度篩選。與視覺效果不同，指標具有一致的格式，可對關鍵資料趨勢提供一目了然的見解。

**視覺效果**是分析單元。視覺效果是單一圖表或圖形，內建拖曳式 Visualization Builder。例如，這些可以是橫條圖、折線圖或者散佈圖。

**儀表板**可以包含來自 Tableau Next 的指標、來自 Tableau Next 的視覺效果以及儀表板特定的小工具，例如文字、篩選器和按鈕。儀表板還可整合 Salesforce 流程驅動的動作。因為您可以設定儀表板格式，並新增比單一視覺效果更豐富的上下文，商業使用者應使用儀表板分析結果，而不是視覺效果。

## 使用 Tableau Next

### 您的資料與語義，您在其中可以

隨著 [Tableau Next 和 Tableau](https://help.tableau.com/current/online/zh-tw/tableau_next_tableau_product_overview.htm) 不斷建置更強大的整合，我們的新增功能可讓您無論資料儲存在何處，都能隨時隨地進行分析。

為什麼您在一個位置的資料要在另一個位置進行分析？您可能想要在與資料所在位置不同的環境中完成分析，理由如下：

- 您想要在一個更熟悉的環境中工作。
- 您需要只有特定平台提供的功能。
- 您想要在客戶所在位置完成分析。

### 互通性

Tableau Cloud、Tableau Server 與 Tableau Desktop 擁有 [Tableau 語意連接器](https://help.tableau.com/current/pro/desktop/zh-tw/examples_tableau_semantics.htm)，可用來存取並使用 Tableau 語意中的語意模型。

Tableau Next 能夠在 Tableau Cloud 站台中建立[來自已發佈資料來源 (PDS) 的語意模型](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5)。

- **附註**：要從已發佈資料來源建立語意模型，Salesforce 使用者和 Tableau Cloud 使用者之間需要建立連結。有關詳情，請參閱 Salesforce 說明中的[在 Salesforce 和 Tableau 之間設定信任](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&type=5)。

### 適用於 Google Analytics (分析) 的 Agentforce

Agentforce 是 Tableau Next 不可或缺的一部分。使用 [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&type=5)，可以使用 Data Pro、Concierge 和 Inspector 更快地將資料轉化為見解。

### 站台管理員的 Tableau Next 設定

Tableau Next 與 Data 360 深度整合。讓分析員以及分析取用者使用 Tableau Next 需要完成以下步驟：

1. 為 Tableau Next 設定 Data 360
2. 設定 Tableau Semantics
3. 建立 Tableau Next 管理員
4. 啟用 Tableau Next
5. 為使用者指派 Tableau Next 權限集

有關詳情，請參閱在 Tableau Next 說明或 Tableau 說明中的 [Tableau Next 設定指南](https://help.tableau.com/current/tableau-next/zh-tw/tableau_next_setup_guide.htm)中的[管理員：設定 Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5)。