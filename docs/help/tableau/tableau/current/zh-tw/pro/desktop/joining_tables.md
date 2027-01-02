---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: db1bd903353f1df48f43da42859864222052b9f755bf112949750dcd03d4629b
title: 聯結資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/joining_tables.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/joining_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd5b9ed44fe636d740e8e36217efeb0ee687e952464b18b2e0b40ec91ce1982e
description: Join data from multiple tables or data sources, including join types and clauses.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[跳至主要內容](#main-content)

# 聯結資料

通常需要合併來自多個位置（不同的資料表，甚至不同的資料來源）的資料，以執行所需的分析。根據資料的結構和分析的需要，有幾種合併資料表的方法。若要詳細了解整合資料集的不同方式，請觀看[在 Tableau Desktop 中合併資料](https://www.tableau.com/zh-tw/learn/tutorials/on-demand/combining-data-tableau-desktop?playlist=509089)訓練影片（4 分鐘）。

## 關係與聯結

Tableau Desktop 中的預設方法是使用關係。在合併資訊時，關係會保留原始資料表的詳細資料層級。關係還允許對工作表逐個執行基於內容的聯結，從而讓每個資料來源更具有彈性。在大多數情況下，建立使用關係來合併資料。有關詳情，請參閱[關係與聯結的不同之處](https://help.tableau.com/current/pro/desktop/zh-tw/datasource_relationships_learnmorepage.htm)。

但是，有時可能想要直接建立聯結，以進行控制，或比較聯結與關係的所需方面，例如有意篩選或複製。

**附註**：關係最終會利用聯結（只是在幕後）。例如，視覺效果使用不同資料來源中表的欄位時，跨資料來源的關係將產生跨資料庫聯結。因此，[改善跨資料庫聯結的效能](https://help.tableau.com/current/pro/desktop/zh-tw/joins_xbd_perf.htm)可能具有相關性。

## 常見問題

- 若要檢視、編輯或建立聯結，必須在關係畫布（即首次開啟或建立資料來源時看到的區域）中開啟邏輯資料表，並存取聯結畫布。
- **無法聯結已發佈的 Tableau 資料來源。**若要合併已發佈的資料來源，請使用關係。
- 聯結資料表時，聯結的欄位必須具有相同的資料類型。如果在聯合資料表之後變更資料類型，聯接將中斷。
- 無法在不中斷聯結的情況下移除聯結子句中使用的欄位。若要聯結資料並能夠清理重複的欄位，請使用 Tableau Prep Builder，而不是 Tableau Desktop。

> [!TIP]
> 
> **提示**：雖然 Tableau Desktop 具有建立聯結和執行一些基本資料調整的功能，但 Tableau Prep Builder 是為準備資料而設計的。若需要執行多個聯結、清理欄位名稱、變更資料類型、執行多個樞紐分析或其他涉及的資料準備工作，請考慮使用 [Tableau Prep Builder](https://help.tableau.com/current/prep/zh-tw/prep_combine.htm#join-your-data)。

## 建立聯結

1. 若要建立聯結，請連線到一個或多個相關的資料來源。請參閱[連線到資料](https://help.tableau.com/current/pro/desktop/zh-tw/basicconnectoverview.htm)。
    
    聯結可以位於相同的資料來源（例如資料庫中的資料表或 Excel 試算表中的工作表）中，也可以位於不同的資料來源中（這稱為跨資料庫聯結）。若使用跨資料庫聯結合併資料表，Tableau 會對畫布中的資料表和資料網格中的欄著色，以向您顯示資料來自哪個連線。
    
    **附註**：並非所有資料來源均支援跨資料庫聯結，包括已發佈的 Tableau 資料來源。若要合併已發佈的資料來源，請編輯原始資料來源，以原生方式包含聯結或使用資料混合。
2. 將第一個資料表拖到畫布上。
    
    ![具有單一資料表的資料模型。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/data_model_single_tablewjoin1.gif)
    
    請注意，若此時拖出第二個資料表，將形成關係。
3. 從功能表中選取「開啟」，或按兩下第一個資料表，以開啟聯結畫布（實體層）。
    
    ![展開資料表以檢視選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/data_model_single_tablewjoin2.gif)
    
    按兩下關係畫布上的資料表可開啟聯結畫布
4. 按兩下另一個資料表或將另一個資料表拖到聯結畫布上。
    
    ![具有兩個聯結的資料模型。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/data_model_single_tablewjoin3.gif)
    
    若下一個資料表完全來自另一個資料來源，請在左側窗格中的連線下，按一下新增按鈕（在 Web 製作中為 ![新增資料來源圖示。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/add_web_datasource.png)），以將新連線新增到 Tableau 資料來源。選取該連線後，將所需的資料表拖到聯結畫布上。
5. 按一下聯結圖示，以設定聯結。從資料來源中使用的其中一個可用資料表中選取一個欄位，然後選擇聯結運算子，並從新增的資料表中選取一個欄位，以新增一個或多個聯結子句。
    
    ![編輯資料聯結。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/data_model_single_tablewjoin4.gif)
    
    **附註：**透過按一下將滑鼠指標暫留在聯結子句右側時顯示的「x」，您可以刪除不需要的聯結子句。
6. 完成後，關閉聯結對話方塊和聯結畫布。

建立聯結後，請[聯結資料](#results)。若要對聯結進行疑難排解，請參閱[聯結資料](#troubleshoot)。

## 剖析聯結

聯結由其類型以及聯結子句定義。

### 聯結類型

通常，您在 Tableau 有四種聯結類型可用：內聯結、左聯結、右聯結和完全外部聯結。如果您在合併多個表格中的資料時，不確定要使用哪種聯結類型，請使用「關係」。

<table class="table--plain"><colgroup><col style="width: 10%;"><col></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">聯結類型</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="font-weight: bold;">結果</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>內聯接</p><p><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/join_type_inner.png" alt="內部聯結的圖示。"></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>使用內部聯結來合併表時，產生的表將包含與兩個表均相符的值。</p><p>若值在兩個資料表中不相符，會將該值完全丟棄。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>左聯結</p><p><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/join_type_left.png" alt="左聯結的圖示。"></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>使用左聯接來合併表時，產生的表將包含左側表中的所有值以及右側表中的對應相符項。</p><p>當左側表中的值在右側表中沒有對應相符項時，您將在資料網格中看到 null 值。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>右聯結</p><p><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/join_type_right.png" alt="右聯結的圖示。"></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>使用右聯接來合併表時，產生的表將包含右側表中的所有值以及左側表中的對應相符項。</p><p>當右側表中的值在左側表中沒有對應相符項時，您將在資料網格中看到 null 值。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>完全外部聯結</p><p><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/join_type_fullouter.png" alt="完整外部聯結的圖示。"></p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>使用完全外部聯結來合併表時，產生的表將包含兩個表中的所有值。</p><p>當任一表中的值在另一個表中沒有相符項時，您將在資料網格中看到 null 值。</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><i>聯集</i><p><img src="https://help.tableau.com/current/pro/desktop/zh-tw/Img/join_type_union.png" alt="聯集的圖示。"></p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>儘管聯集不是一種聯接，但聯集是透過將一個表中的幾列資料附加到另一個表來合併兩個或更多表的另一種方法。理想情況下，您聯集的表必須具有相同的欄位數，並且這些欄位必須具有相符的名稱和資料類型。有關聯集的詳情，請參閱<a href="https://help.tableau.com/current/pro/desktop/zh-tw/union.htm" class="xref">聯集資料</a>。</p></td></tr></tbody></table>

並非所有資料庫都支援所有聯結類型。若聯結對話方塊中的選項不可用，則可能是由於資料來源中的條件約束所致。

### 聯結子句

可透過設定一個或多個聯結子句來執行聯結。聯結子句可告知 Tableau 資料表之間共用哪些欄位以及如何比對對應的列。例如，具有相同 ID 的列會在結果資料表中對齊。

聯結子句最常使用等號比較運算子 (=)，該運算子會比對具有相同值的列。還可以執行非等號比較聯結，如小於 (<) 和不等於 (<>)。

聯結也可以有多個聯結子句。例如，若「名字」和「姓氏」儲存在單獨的欄中，則只有當「名字 = 名字」和「姓氏 = 姓氏」時，才可能方便進行聯結。若要聯結列，兩個條件都必須為 true。或者，若目標是在共用姓氏但不共用名字時傳回結果，則聯結子句可以是「名字 <> 名字」和「姓氏 = 姓氏」。

聯結子句也可以包含計算。例如，聯結子句可以是名稱欄位的串連「\[名字\] + \[姓氏\] = \[名字\] + \[姓氏\]」。請注意，並非所有資料來源連線都支援聯結子句中的計算。

### 關於聯接鍵中的 Null 值

通常，會在資料庫層級執行聯接。如果用於聯合資料表的欄位包含 Null 值，則大多數資料庫返回的資料不存在包含 Null 值的列。但是，對於某些單一連線的資料來源，Tableau 會提供附加選項，以允許將包含 Null 值的欄位與包含 Null 值的其他欄位進行聯結。

設定了資料來源後，在資料來源頁面上選取「資料」\>「將 Null 值聯結到 Null 值」。

若該選項顯示為灰色，則對資料來源不可用。請注意，若向使用此選項的資料來源新增第二個連線，聯結會還原為預設行為，即排除具有 Null 值的列。

## 跨資料庫聯結

Tableau 允許聯結不同資料來源中的資料表，雖然資料庫方面對相容的平台有一些限制。跨資料庫聯結需要多連線資料來源，即在聯結資料表之前，需要與每個資料庫建立新_連線_。

1. 連線到第一個資料來源後，請使用資料窗格中的「新增」選項來新增另一個連線。
    
    ![資料來源頁面上的新增連線按鈕。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/add_connection.png)
    
    **附註：**若在嘗試新增另一個連線時，「連線」清單中沒有可用的所需連接器，則不支援使用跨資料庫聯結合併要聯結的資料來源。這包括與 Cube 資料（如 Microsoft Analysis Services）、大部分純擷取資料（如 Google Analytics (分析) 和 OData）和已發佈的 Tableau Server 資料來源的連線。
2. 這會建立第二個連線，而不是一個完全不同的資料來源。在「資料來源」索引標籤上時，可以在兩個（或多個）連線之間切換。
    
    ![資料窗格中的多個連線。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/multiple_connections.png)
3. 移至工作表並開始分析後，資料來源會作為合併的單一資料來源運作。這與工作表上可以進行切換的兩個獨立的資料來源不同。
    
    ![具有兩個資料來源的資料窗格。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/multiple_datasources.png)
    
    **Book+** 資料來源包含具有跨資料庫聯結的兩個連線。其會作為單一的資料來源運作。**影片改編**資料來源是一個獨立的資料來源。

**附註**：通常，聯結來自同一資料庫的資料表會產生更好的效能。這是因為查詢存放在同一資料庫中的資料需要的時間較短，並且會利用資料庫的本機功能來執行聯接。有關跨資料庫聯結效能的詳情，請參閱[改善跨資料庫聯結的效能](https://help.tableau.com/current/pro/desktop/zh-tw/joins_xbd_perf.htm)。

## 此區段的其他文章