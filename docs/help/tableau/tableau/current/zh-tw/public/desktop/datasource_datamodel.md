---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f06006bc85af9848463eb02e65d0858a89c4c25ce5c59a3dfdca2e811543db5c
title: Tableau 資料模型
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/datasource_datamodel.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/datasource_datamodel.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f20f1fdca07882be35408f2c6db00531db0c15e00c7640ec6c9c8f8948330048
description: Understand the Tableau data model's logical and physical layers and build single- or multi-table models.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# Tableau 資料模型

您在 Tableau 中建立的每個資料來源都有一個資料模型。可以將資料模型視為一個圖表，它會向 Tableau 指出應如何在已連線的資料庫表中查詢資料。

您在「資料來源」頁面中新增到畫布的表會建立資料模型的結構。資料模型可能很簡單，例如單一表。或者，也有可能包含多個表而較為複雜，每個表分別使用關係、聯結和聯集的不同組合。

資料模型分成兩層：

- 您最初在「資料來源」頁面畫布中看到的預設檢視，是資料來源的_邏輯層_。您可以使用關係（或關聯線）將邏輯層中的資料合併起來。請將這一層視為「資料來源」頁面中的「關係」畫布。有關詳情，請參閱[使用關係進行多資料表資料分析](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_multitable_normalized.htm)。
- 下一層是實體層。可以使用[聯結](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_relationships_learnmorepage.htm#where-did-joins-go)和聯集將實體層的表之間的資料合併起來。每個邏輯資料表都至少包含此層中的一個實體資料表。請將實體層視為「資料來源」頁面中的「聯結/聯集」畫布。按兩下邏輯資料表即可檢視或新增聯結和聯集。

<table style="width: 865px; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 413px;"><col style="width: 15px;"><col style="width: 437px;"></colgroup><thead><tr><th>邏輯層</th><th>&nbsp;</th><th>實體層</th></tr></thead><tbody><tr><td style="text-align: center;">關聯線 = 關係</td><td>&nbsp;</td><td style="text-align: center;">文氏圖表 = 聯結</td></tr><tr><td style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/data_model_logicallayer_ex1_sm.png" alt="資料來源的上層檢視，包含多個關聯資料表。"></td><td style="text-align: center;">&nbsp;</td><td style="text-align: left;"><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/data_model_physlayer_ex1_sm.png" alt="資料模型中書籍、獎項和資訊表之間的關係圖。"></td></tr><tr><td class="caption">具有多個相關表之資料來源的上層檢視。這是邏輯層。邏輯資料表可使用關係（關聯線）進行合併。不會使用聯結類型。它們就像實體表的容器。</td><td>&nbsp;</td><td class="caption">按兩下邏輯資料表加以開啟，並查看其實體資料表實體資料表可使用聯結或聯集進行合併。在此範例中，Book 邏輯資料表由三個聯結的實體資料表 (Book、Award、Info) 組成。</td></tr></tbody></table>

| 邏輯層 |   | 實體層 |
| --- | --- | --- |
| 「資料來源」頁面中的「關係」畫布 |   | 「資料來源」頁面中的「聯結/聯集」畫布 |
| 您在此處拖動的表稱為邏輯資料表 |   | 您在此處拖動的表稱為實體資料表 |
| 邏輯資料表可以與其他邏輯資料表建立關聯 |   | 實體資料表可以與其他實體資料表建立聯結或聯集 |
| 邏輯資料表類似於實體資料表的容器 |   | 按兩下邏輯資料表即可查看其實體資料表 |
| 詳細程度取決於邏輯資料表的列層級 |   | 詳細程度取決於合併實體資料表的列層級 |
| 邏輯資料表會保有差異性（標準化），不會合併到資料來源中 |   | 實體資料表會合併到定義邏輯資料表的一個二維資料表中 |

## 資料模型層

您在資料來源中看到的上層檢視就是資料模型的[邏輯層](#dm_log_phys)。您也可以將其視為「關係」畫布，因為您在此是使用關係而非聯結來合併表。

合併來自多個表的資料時，拖曳至邏輯層畫布上的每個表，都必須與另一個表有關係。不需要為關係指定聯結類型；Tableau 會在分析期間依據工作表中的分析欄位和內容自動選取適當的聯結類型。

資料模型的[實體層](#dm_log_phys)是指您可以使用聯結和聯集進行資料合併之處。您在此畫布中只能使用樞紐。您可以將其視為「聯結/聯集」畫布。在先前版本的 Tableau 中，實體層是資料模型中唯一的層。每個邏輯表都可以含有一或多個_實體表_。

> [!TIP]
> 
> **重要資訊**：您仍可在 Tableau 中建立使用聯結和聯集的單一表資料來源。Tableau 中的單一表分析行為並未變更。您的工作簿在升級之後，運作方式將會與 2020.2 之前相同。

**瞭解詳情**：有關使用關係合併資料的相關資訊，另請參閱以下主題和部落格文章：

- [關係與聯結的不同之處](https://help.tableau.com/current/public/desktop/zh-tw/datasource_relationships_learnmorepage.htm)
- [使用關係進行多資料表資料分析](https://help.tableau.com/current/public/desktop/zh-tw/datasource_multitable_normalized.htm)
- [與您的資料建立關聯](https://help.tableau.com/current/pro/desktop/zh-tw/relate_tables.htm)
- [關係，第 1 部分：在 Tableau 中導入新的資料建模](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)
- [關係，第 2 部分：提示和技巧](https://www.tableau.com/about/blog/2020/5/relationships-part-2-tips-and-tricks)
- [關係，第 3 部分：在多個關聯資料表中提問](https://www.tableau.com/about/blog/2020/6/relationships-part-3-asking-questions-across-multiple-related-tables)

另請參閱[「動作分析」](https://action-analytics.com/library/)中有關關係的影片播客，例如 [Tableau 為何發明關係？](https://action-analytics.com/ep-1-why-did-tableau-invent-relationships/)按一下[內容庫](https://action-analytics.com/library/)中的「影片播客」以查看更多資訊。

## 瞭解資料模型

資料模型有邏輯（語意）層和實體層。此提供更多選項，讓您可使用架構來合併資料，以符合您的分析。

![資料模型圖顯示一個邏輯層（包含由關係連結的兩個資料表）和一個實體層（說明如何從實體資料表建立邏輯資料表）。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_model_layers_sm.png)

每個邏輯資料表都包含實體層中的實體資料表。

在舊版的 Tableau（2020.2 之前）中，資料來源中的資料模型是由單一實體層組成，可以在其中指定聯結與聯集。新增到實體層（透過聯結或聯集）的表會建立單一扁平表（非標準化）以進行分析。

<table style="width: 850px; margin-left: 0; margin-right: auto;"><colgroup><col style="width: 350px;"><col style="width: 20px;"><col style="width: 465px;"></colgroup><thead><tr><th>實體層資料來源</th><th>&nbsp;</th><th>邏輯層資料來源</th></tr></thead><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/data_model_physical_layer.png" alt="資料模型中四個實體資料表之間的連線圖。"></td><td>&nbsp;</td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/data_model_logical_physical.png" alt="具有邏輯層和實體層的資料模型圖。"></td></tr></tbody></table>

邏輯層的表不會合併到資料來源中，而會保有差異性（標準化），並保有其原生的詳細程度。

邏輯資料表的作用類似於合併實體資料表的容器。邏輯表可以包含單一實體表。或者，它可以包含透過聯結或聯集合併在一起的多個實體表。

### 新增描述至邏輯資料表

邏輯資料表可以具有顯示在其工具提示中的描述。這些工具提示僅出現在「資料來源」索引標籤中。

要新增描述：

1. 在畫布中選取一個表
2. 在底部窗格中，按一下**「描述」**旁的編輯圖示（鉛筆）
3. 在 RTF 編輯器中輸入描述

**附註**：僅在 Web 製作中，描述中的任何連結都是即時的，可以按一下以直接開啟。

![含欄位描述以及底部窗格的描述區段周圍的醒目提示的表工具提示](/tableau/current/zh-tw/public/desktop/zh-tw/Img/environ_workspace_datasource_tabledescriptions.png)

## 建置新模型

當您將一或多個表新增至邏輯層時，您實質上將會為資料來源建置資料模型。資料來源可以由單一邏輯資料表組成，您也可以將多個表拖曳至畫布以建立更複雜的模型。

- 拖曳至畫布的第一個表將成為資料來源中的資料模型的根表。
- 拖出根表後，即可按任意順序拖出其他表。您必須考量哪些表應相互關聯，以及您為每個關係定義的相符欄位配對。
- 如果您要建立星型架構，建議您先將事實資料表拖出，然後再建立維度表與該表的關聯。
- 刪除畫布中的表後，也將自動刪除其相關的下級。如果刪除根表，則模型中所有其他的表也將移除。
- 每個關係都必須至少由一個相符的欄位對組成。新增多個欄位對可建立複合關係。相符的對必須具有相同的資料類型。變更「資料來源」頁面中的資料類型，並不會變更此需求。Tableau 仍將使用基礎資料庫中的資料類型進行查詢。
- 關係可以基於計算欄位。
- 定義關係時，可以透過使用運算子指定應如何比較關係中使用的欄位。

如需關係的詳細資訊，請參閱[建立和定義關係](https://help.tableau.com/current/pro/desktop/zh-tw/relate_tables.htm#create-and-define-relationships)和[與您的資料建立關聯](https://help.tableau.com/current/pro/desktop/zh-tw/relate_tables.htm)。

### 多表模型

- 要建立多表模型，請將表拖曳至「資料來源」頁面畫布的邏輯層上。  
      
    ![要建立多表模型，請將表拖曳至「資料來源」頁面畫布的邏輯層上。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_model_multitableanalysis.gif)

您拖曳至「資料來源」頁面畫布的邏輯層上的表必須相互關聯。當您將其他表拖曳至邏輯層畫布時，Tableau 會根據現有的索引鍵約束和相符欄位自動嘗試建立關係，以定義關係。若 Tableau 無法確定相符欄位，就必須由您選取。

如果未偵測到約束，則會建立**多對多**關係，且參考完整性會設定為**「部分記錄相符**」。這些預設設定是安全的選項，並且可為您的資料來源提供最大的彈性。預設設定支援完整外部聯結，並可藉由在分析期間形成聯結之前彙總表資料，來優化查詢。每個表中的所有欄和列資料將可用於分析。  

您可以按兩下任何邏輯資料表，藉以在該表內新增更多資料。這會開啟「資料來源」頁面畫布的實體層。若您需要使用聯結或聯集，您可以將要建立聯結或聯集的表拖曳至實體層畫布中。實體資料表會合併到其邏輯資料表中。

若要合併多個表，請依照[建立和定義關係](https://help.tableau.com/current/pro/desktop/zh-tw/relate_tables.htm#create-and-define-relationships)中的步驟操作。

### 單一表模型

- 要建立單一表模型，請將表拖曳至「資料來源」頁面的邏輯層畫布中。然後，您可以在「資料」窗格中使用該表中的欄位進行分析。  
      
    ![採用單一資料表分析的資料模型。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_model_singletableanalysis.gif)

#### 包含其他表的單一表模型

您可以按兩下單一邏輯資料表，藉以在該表內新增更多資料。這會開啟「資料來源」頁面畫布的實體層。若您需要使用聯結或聯集，您可以將要建立聯結或聯集的表拖曳至實體層畫布中。實體資料表會合併到其邏輯資料表中。

![具有兩個聯結的資料模型。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_model_singletable_joins.gif)

此範例顯示資料來源的「關係」畫布（邏輯層）中的 Book 表。按兩下 Book 邏輯資料表，會開啟「聯結/聯集」畫布（實體層）。

在此範例中，聯結會將 Award 和 Info 這兩個表與 Book 表合併。在此情況下，Book 與 Award 之間的聯結將是一對多的聯結，而詳細程度取決於 Award。這將會複製 Book 和 Info 的度量值。為了避免重複，您可以將 Award 和 Info 與 Book 建立關聯，而不是將前二者聯結至 Book 邏輯資料表中。

## 支援的資料模型架構

Tableau（版本 2020.2 及之後的版本）推出的資料建模功能旨在簡化常見多表資料方案（包括星型與雪花型資料模型）的分析。Tableau 資料來源支援以下類型的模型。

### 單一表

對包含維度和度量混合的單一邏輯資料表進行分析的運作方式，與 Tableau 2020.2 預發行版本的運作方式相同。您可以使用聯結、聯集、自訂 SQL 等機制的組合來建置邏輯資料表。

![標示為「客戶」的物件，其中包含三個藍色橫條，堆疊在兩個綠色橫條之上。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_model_schema1.png)

### 星型和雪花型

在企業資料倉儲中，常會在星型或雪花型架構中結構化資料，其中，度量包含在中央事實資料表中，而維度則單獨存放在獨立的維度表中。此資料組織支援許多常見的分析流程，包括彙總和向下切入。

![客戶物件，其中包含顯示與維度 1、維度 2 和維度 3 物件之間關係的線條。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_model_schema2.png)

這些模型可以直接使用 Tableau 2020.2 以及之後版本中提供之資料建模功能中的關係來表示。

請先將事實資料表拖曳至模型中，然後建立維度表與事實資料表（在星型架構中）的關聯，或建立與其他維度表（在雪花型架構中）的關聯。

通常，在建模良好的星型或雪花型架構中，事實資料表和維度表之間的關係會是多對一。如果此資訊已在您的資料倉儲中編碼，Tableau 會自動使用該編碼來設定關係的效能選項。如果沒有，您可以自行設定此資訊。有關詳情，請參閱[使用效能選項最佳化關係查詢](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_relationships_perfoptions.htm)。

在妥善建模的星型或雪花型架構中，事實資料表中的每一列在每個維度表中都有一個相符項目。如果此情況為真，並且侷限於資料倉儲完整性限制，Tableau 將自動使用此資訊，在「效能選項」中設定參考完整性設定。如果某些事實資料表列在維度表（有時稱為「延遲到達維度」或「提早到達事實」）中沒有相符列，則 Tableau 會預設為在計算度量時保留所有列，但在顯示維度標頭時可能會捨棄值。有關詳情，請參閱[使用效能選項最佳化關係查詢](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_relationships_perfoptions.htm)。

### 在多個表中具有度量的星型和雪花型

在某些星型或雪花型架構中，您分析的所有度量會包含在事實資料表中。但是，通常其他感興趣的度量可能與分析中的維度表相關。即使維度表不包含度量，分析中也常需計數或彙總維度值。在這類情況下，事實資料表和維度表之間的差異較不明顯。若想清楚檢視您的資料模型，建議您先將最精細的表新增至資料來源畫布，然後再將所有其他表關聯至第一個表。

![資料模型說明如何將客戶細分為三個維度。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_model_schema3.png)

如果要將這些表聯結到單一邏輯表中，則會複製維度表中的度量，造成彙總失真，除非您採取預防措施，否則無法使用 LOD 計算或 COUNT DISTINCT 來刪除重複的值。但是，如果改為在這些表之間建立關係，Tableau 會先彙總度量，然後再執行聯結，以避免不必要的重複問題。這樣做可讓您不必仔細追蹤度量的詳細層級。

### 多事實分析

在版本 2024.2 及之後版本中，Tableau 的資料建模功能可透過使用多重要素關係支援多事實分析。有關如何建立多重要素關係資料模型的深入資訊，請參閱：

- [關於多事實關係資料模型](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_mfr_multiple_base_tables.htm)
- [何時使用多事實關係模型](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_mfr_when_to_use.htm)
- [建置多事實關係資料模型](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_mfr_build.htm)

多事實關係模型（具有多個基底資料表的資料模型）在當模型中還存在共用資料表時，允許模型中存在非關聯資料表。在分析過程中，共用資料表中的欄位根據其共有的共用維度（例如發生在同一地點或同一時間）將原本非關聯資料表「拼接」在一起。這樣可以保留關係的所有好處，包括保留每個資料表的粒度或原生詳細資料層級。

與單一基底資料表資料模型類似，Tableau 根據視覺效果的結構來確定在幕後使用的最佳聯結類型。但在多事實關係模型中，聯結選項已擴展為包括外部聯結和交叉聯結，以處理不同層級的關聯性。有關詳情，請參閱[關於多事實關係資料模型](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_mfr_multiple_base_tables.htm)。

**附註**：從版本 2020.2 到 2024.1，僅當事實資料表（包含度量）與單一維度資料表關聯時才可以將事實資料表（包含度量）新增至星型和雪花模型。

例如，您可以將兩個或更多事實資料表放在一起，以分析共用維度，例如 Customer 360 之類的分析。這些事實資料表的詳細程度可以與維度表不同，或彼此不相同。這些資料表也可具有與維度表之間的多對多關係。在這類情況下，Tableau 可確保值在彙總之前不會進行複製。

![資料模型說明如何將客戶細分為三個維度，並顯示銷售額和行銷活動之間的連線。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_model_schema5.png)

如果您沒有與事實資料表相關的共用維度表，您可以偶爾使用自訂 SQL 或使用其他維度表的聯結或聯集，來動態建置一個維度表。

兩個事實資料表可以在通用的維度上直接互相關聯。當其中一個事實資料表包含常用維度的超集合時，這種類型的分析效果最好。

![資料模型顯示銷售額和行銷活動之間的關係。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/data_model_schema6.png)

有多種情境可能表明您應該使用多個基底資料表而不是單一基底資料表資料來源來建置多事實關係模型：

- **循環關係**。不支援循環關係。如果嘗試建立含循環的資料來源，請使用多重要素關係並將下游資料表設為另一個基底資料表。
- **符合尺寸**與**上下文或關係**。如果您有一系列與同一組關係子句（比如日期和位置）關聯的資料表，則應將這些維度拉出並製作為共用資料表。
    - 這特別有用，因為多個關係子句必須全部為 true（邏輯上為 AND）才能使資料表與這些記錄關聯。
    - 相反，若想分析的記錄中每次有一筆記錄可能為 true（關聯式 OR），則可以透過設定具有共用維度資料表的資料模型來提供這種彈性。
- **等效混合**。如果要使用混合，但想要使用等效混合，即沒有主資料來源與從屬資料來源，請組建一個資料模型，在其中將混合中的資料來源與其在共用資料表中的連結欄位組合起來。

## 資料模型中的關係需求

- 建立表關聯時，定義關係的欄位必須具有相同的資料類型。變更「資料來源」頁面中的資料類型，並不會變更此需求。Tableau 仍將使用基礎資料庫中的資料類型進行查詢。
- 您無法根據地理欄位來定義關係。
- 資料模型中不支援循環關係。

### 導致使用相關表的效益受限的因素

- 表中的混雜資料（亦即，表在建立之初未考量模型結構的妥善性，且混雜了多個表中的度量和維度）可能致使多資料表分析更為複雜。
- 使用資料來源篩選條件時，Tableau 在資料中執行聯結挑選的能力將會受限。「聯結挑選」一詞是指 Tableau 藉由移除不必要的聯結來簡化查詢的機制。
- 表中包含許多在各關係間不相符的值。