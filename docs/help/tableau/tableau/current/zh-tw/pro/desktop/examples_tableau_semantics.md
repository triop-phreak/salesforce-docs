---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49ff02536b66bfb687bc32110f1ee52b1966f0def51807cf967f88b6d7825a04
title: Tableau Semantics
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/examples_tableau_semantics.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/examples_tableau_semantics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01f1d9d658550a4ce092cf82a7eac275d2084011d3d01f910af66f63e9d1b5f0
description: Connect Tableau to Tableau Semantics models in Data 360 and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# Tableau Semantics

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名為 Data 360。在此過渡期間，您可能會在我們的應用程式和文件中看到對 Data Cloud 的引用。雖然名稱已變更，但功能和內容保持不變。

Data Cloud 和 Tableau Next 支援使用 [Tableau Semantics](https://www.tableau.com/zh-tw/blog/what-is-tableau-semantics) 平台建立語意模型。有關詳情，請參閱[在 Tableau 語意中建立語意模型](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5)和[關於語意模型](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_new.htm&type=5)。

這些語意模型可以在 Data Cloud 和 Tableau Next 中直接使用，也可以在 Tableau 中作為資料來源使用。

Tableau 語意連接器隨 Tableau Desktop 2025.2 發佈。此連接器可將 Tableau 無縫連線至在 Data Cloud 或 Tableau Next 中建立的 Tableau 語意模型，並可用於 Tableau Desktop 和 Tableau Cloud。

## 在 Tableau Cloud 或 Tableau Desktop 中連線

完成下列步驟，以在 Tableau Cloud 或 Tableau Desktop（版本 2025.2 及更高版本）中連線至 Tableau 語意模型。前幾個步驟與 Data Cloud 連接器相同。

1. 開啟**「資料」**功能表，然後選取**新增資料來源**。（若剛啟動 Tableau Desktop，請忽略此步驟。）
2. 在**「連線」**窗格中，**「至伺服器」**區段底下，選取「**Tableau Semantics**」。
3. 出現提示時登入並允許存取。
    
    > [!TIP]
    > 
    > 執行個體 URL 應為具名 URL，例如 `https://mycompany.my.salesforce.com`，而不是 `login.salesforce.com` 或包含「lightning」的 URL。可以在 Salesforce 設定的「我的網域」頁面上找到您的執行個體 URL。在 Salesforce 組織中：按一下**齒輪圖示**（設定）。在「快速尋找」方塊中，搜尋並選取**我的網域**。尋找**目前我的網域 URL** 欄位。
4. 選取「資料空間」。

## 在 Tableau Server 中連線

請遵循[將 Tableau Server 連線 Salesforce Data Cloud](https://help.tableau.com/current/server/zh-tw/config_oauth_sfdc_cdp.htm) 的相關步驟。

## 使用 Tableau Semantics 連接器

根據定義，語意模型不只包含資料。連接器也會使用語意中繼資料查詢來擷取模型中包含的語意資訊。語意查詢所使用的查詢語法不指定如何取得資料（例如，哪些聯結、如何彙總等），而是請求所需的資料，其餘部分交給來源語意模型處理。

由於許多功能依賴來源資料模型，因此擷取不適用於 Tableau Semantics。

語意連接器的功能與標準連接器略有不同。使用語意資料來源時，某些 Tableau 功能會受到影響。這類似於[使用多維資料集資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/cubes.htm#tableau-features-that-are-affected-when-you-use-a-cube-data-source)時的功能限制或差異，並且是由於來源技術所維護的控制所造成的。

大多數功能都能如預期運作，但也有一些地方的行為有所不同。有時，Tableau 功能可以疊加在語意模型之上，但有時 Tableau 功能會被完全封鎖。

許多語意功能正常運作，包括（但不限於）：

- 資料桶
- 計算欄位 - 存在一些限制：ATTR 和使用者函數不可用
- 自訂日期
- 複製欄位 - 存在一些限制：無法編輯副本以用於語意模型中的計算
- 欄位屬性 - 在度量和維度之間，或在連續和離散之間進行轉換
- 地理欄位
- 群組
- 隱藏欄位
- 階層
- URL 欄位的影像角色
- 按資料表或資料夾組織資料窗格
- 重新指定欄位成員的別名
- 重新命名欄位
- 排序
- 設定預設色彩和形狀
- 拆分欄位

使用 Tableau Semantics 連接器的資料來源可以發佈到 Tableau Cloud 或 Tableau Server。

### 分層功能

Tableau 功能有時可以分層於語意模型來源之上。這通常適用於在語義模型中建立但可以在 Tableau 中修改的功能。

最初在語意模型中建立但可以在 Tableau 中擴充（建立、編輯或修改）的功能包括：

- **欄位描述** 可以在本機編輯或建立。
- **預設彙總** 取自語意模型，但可以在 Tableau 中變更。這僅會影響在 Tableau viz 中使用該欄位時的預設彙總。
- **預設排序**與視覺效果中的所有排序一樣，由 Tableau 執行，而不是傳回來源。
- **數字格式** 取自語意模型，但可以在 Tableau 中變更。
- 可能允許**變更資料類型**，具體取決於欄位的來源：
    - 對於來自語意模型的欄位，使用者必須在來源端變更資料類型，而不是在 Tableau 中進行變更。
    - 對於在 Tableau 中建立的欄位，可以在 Tableau 中變更資料類型。
- 來自語意模型來源的**參數**仍然可用，並且可以在 Tableau 中本機新增參數。

如果這些語意定義在底層模型中發生變化，則更新不會傳遞到 Tableau，因為 Tableau 宣告擁有本機控制。若要重設回來源模型的定義，請清除或復原定義（例如清除排序或復原欄位名稱）。在某些情況下，例如檢索欄位描述或參數，清除欄位描述或刪除參數，然後重新整理或重新載入資料來源。

### 語意模型控制的功能

語意模型定義有時會優先並阻止 Tableau 自訂。這通常適用於特定語意的功能，例如變更資料類型。Tableau 尊重語意模型的定義，不允許進行本機修改。

使用語意連接器時不可用的功能：

- 無法在 Tableau 中建立**集合**，且在語意模型中建立的集合在 Tableau 中不可用。
- 無法在 Tableau 中建立**合併欄位**，且在語意模型中建立的合併欄位在 Tableau 中不可用。
- 可能允許**變更資料類型**，具體取決於欄位的來源：
    - 對於來自語意模型的欄位，使用者必須在來源端變更資料類型，而不是在 Tableau 中進行變更。
    - 對於在 Tableau 中建立的欄位，可以在 Tableau 中變更資料類型。
- **自訂行事曆**不可用。
- 由於語意連接器將彙總資料傳遞到 Tableau，因此無法使用**分類度量**。
- 由於語意連接器將彙總資料傳遞到 Tableau，因此無法使用**檢視完整資料。**
- **資料傳輸**功能（例如樞軸或聯結後合併不符的欄位）不可用。
- 無法建立**內容篩選器**，但可以建立其他篩選器類型。
- 無法使用特定計算，包括 **ATTR()** 函數和**使用者函數**。

資料來源的某些功能整體上也不可用，包括：

- 資料混合
- 擷取資料來源
- 取代資料來源

沒有集合會產生一些超出語意範圍或明顯與集合相關的範圍的後果。一些原生 Tableau 功能依賴幕後的設定。由於語意連接器無法使用集合，因此 Tableau 中的一些附加功能不可用。這包含：

- 篩選器動作
    - 請注意，篩選器動作可能會建立其完整集合，但它將是無效的。
- 僅保留/排除篩選器選項
- 在儀表板中使用視覺效果作為篩選器
- 工具提示篩選器中的視覺效果