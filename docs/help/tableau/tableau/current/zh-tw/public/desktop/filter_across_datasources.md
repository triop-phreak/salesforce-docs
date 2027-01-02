---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e63afaac40bb9eb302935e160cb6554abd936955dfaec5df1c76c8a7afad0fcb
title: 跨多個資料來源篩選資料
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/filter_across_datasources.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/filter_across_datasources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 97c48d93d2b9fba6056634e723111e2d2c41722f758cb03a19b02848fc904ec4
description: Filter data across multiple data sources using a common field and relationships.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 跨多個資料來源篩選資料

在工作簿中使用多個資料來源時，您可能想要使用它們共有的欄位比較它們的資料。為此，您可以跨多個主資料來源應用篩選器。

例如，以下儀表板會顯示客戶的訂單數量、平均銷售額和平均利潤。它具有三個檢視。每個檢視都使用不同的資料來源作為其主資料來源，並且這些資料來源都具有共同的欄位：客戶名稱。\[客戶名稱\] 的檢視中也有一個篩選器卡。

![條形圖、長條圖和含核取方塊的客戶名稱清單。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/cross_datasource1.png)

這是一個有趣的儀表板，其中包含大量資訊，但是您可能想要按您分析的客戶同時更新儀表板中的所有檢視。例如，或許您想要檢視從您的其中一位元客戶 Aaron Riggs 那裡獲得的平均銷售額、利潤和訂單數。

為此，您可以篩選 \[客戶名稱\] 欄位上的所有三個資料來源。

按照下面的步驟進行操作以瞭解如何跨多個資料來源篩選資料。

### 在開始之前，您可能需要瞭解以下內容：

從版本 10.0 開始，您可以在多個主資料來源中將篩選器應用於資料。您無法跨輔助資料來源將篩選器應用於資料。Tableau Desktop 中目前不支援在工作表的輔助資料來源中篩選資料。

如果想要跨輔助資料來源篩選資料，請考慮以下替代方案：

- 聯接相同的資料來源中的表，而不是混合它們。有關詳情，請參閱[聯結資料](https://help.tableau.com/current/public/desktop/zh-tw/joining_tables.htm)。
- 如果您的表在不同的資料來源中，請建立跨資料庫聯接。有關詳情，請參閱[聯結資料](https://help.tableau.com/current/public/desktop/zh-tw/joining_tables.htm)。
- 將主資料來源設定為輔助資料來源，將輔助資料來源設定為主資料來源。**附註：**考慮到最終檢視中所需的詳細資料層級，這或許並不總是可行。

**附註：**為確保在篩選器中將具有混合大小寫的資料字串視為不區分大小寫，請使用 UPPER() 字串函數建立計算欄位，然後使用該計算欄位建立篩選器關係。

關於跨資料來源篩選器的更多常見問題，請參閱 Tableau 社群中的[跨資料來源篩選的常見問題](https://community.tableau.com/docs/DOC-9111)論壇文章。

### 定義資料來源之間的關係

在建立資料來源之間的關係之前，您必須確保將要對應的資料來源之間有一個共同欄位。欄位在每個資料來源中不需要名稱相同，但它們應該具有一些共同的資料。

在標識了公共欄位後，您必須建立它們之間的關係或者相互_對應欄位_。

如果欄位碰巧具有相同的名稱，Tableau 可能會自動將它們識別為相關欄位。您可以修改由 Tableau 自動建立的現有關係，或者透過以下步驟在不同資料來源的兩個欄位之間建立新關係。

定義兩個資料來源之間的關係：

1. 選取 \[資料\] \> \[編輯關係\] 。
2. 在 \[編輯關係\] 對話方塊中，執行以下操作：

- 選取一個資料來源作為 \[主資料來源\] ，選取一個資料來源作為 \[輔助資料來源\]
- 選取 \[自訂\] 。
- 若要定義具有不同名稱的欄位之間的關係，請按一下 \[新增\] 。

若要編輯現有關係，請選取右邊的欄位，然後按一下 \[編輯\] 。

4. 在 \[新增/編輯欄位對應\] 對話方塊中，執行以下操作，然後按一下 \[確定\] ：

- 在 \[主資料來源欄位\] 下面，選取欄位。
- 在 \[輔助資料來源欄位\] 下面，選取與為主資料來源選取的欄位具有類似資料的欄位。

有關編輯關係的詳細資料，請參閱[混合您的資料](https://help.tableau.com/current/public/desktop/zh-tw/multiple_connections.htm#step4relationships)。

**附註：**定義您的關係後，您不需要啟用混合（即，您不必按一下 \[資料\] 窗格中的連結圖示）來跨資料來源進行篩選。

有關主資料來源與輔助資料來源之間的差異的詳細資料，請參閱[混合您的資料](https://help.tableau.com/current/public/desktop/zh-tw/multiple_connections.htm#primarysecondary)。

### 向檢視新增篩選器

定義了您的資料來源之間的關係後，請轉到其中一個工作表，並將維度拖到 \[篩選器\] 架上。然後選取在檢視中包含或排除資料。有關篩選資料的詳細資料，請參閱[篩選檢視中的資料](https://help.tableau.com/current/public/desktop/zh-tw/filtering.htm)。

**可選步驟**：在檢視中顯示篩選器卡。在 \[篩選器\] 架上以右鍵按一下欄位，然後選取 \[顯示篩選器\] 。檢視中將顯示該欄位的篩選器卡。

有關篩選器卡（以前稱為快速篩選器）的詳細資料，請參閱[在檢視中顯示互動式篩選條件](https://help.tableau.com/current/public/desktop/zh-tw/filtering.htm#ShowFilter)。

### 將篩選器套用於工作表

在設定了您的篩選器之後，您可以對工作簿中使用相關資料來源的所有工作表應用該篩選器，或者可以對選定的工作表應用該篩選器。

- 若要將篩選器應用於使用相關資料來源的所有工作表，請以右鍵按一下 \[篩選器\] 架上的欄位，並選取 \[應用於工作表\] \> \[所有使用相關資料來源的項\] 。

在每個使用相關資料來源的工作表上， \[客戶名稱\] 欄位將會新增至 \[篩選器\] 架。 \[篩選器\] 架上的欄位旁邊會新增一個圖示，指明正在對多個資料來源應用此篩選器。

![「篩選器」架上的欄位旁邊會新增一個圖示以提示正在對多個資料來源應用此篩選器。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/cross_datasource2.png)

如果您將游標暫留在任何工作表中 \[篩選器\] 架上的欄位上，則可以尋找有關篩選器類型、篩選器來源欄位以及該篩選器應用於的其他工作表的詳細資料。

![將游標暫留在任意篩選器架的欄位上，以顯示篩選器類型、篩選器來源欄位以及該篩選器套用於的其他工作表的詳細資料。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/cross_datasource3.png)

- 若要將篩選器應用於選定工作表，請以右鍵按一下 \[篩選器\] 架上的欄位，並選取 \[應用於工作表\] \> \[選定工作表\] 。

在您選取的工作表上， \[客戶名稱\] 欄位將會新增至 \[篩選器\] 架。 \[篩選器\] 架上的欄位旁邊會新增一個圖示，指明正在對選定工作表應用此篩選器。

![「篩選器」架上的欄位旁邊會新增一個圖示，提示正在對選定工作表套用此篩選器。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/cross_datasource12.png)

現在，在儀表板上，當您將檢視向下篩選到 Aaron Riggs 時，所有這三個檢視都會進行更新，並且您可以看到 Aaron 在 2010 年、2011 年和 2013 年下達了訂單，平均花費 3,700 美元。這些訂單的平均利潤大約是 1000 美元。

![演示訂單數量、銷售額和利潤的三個長條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/cross_datasource5.png)

## 來源欄位和目標欄位

當您將篩選器應用於多個資料來源時，您將建立來源欄位以及一個或多個目標欄位。來源欄位和目標欄位均出現在其各自工作表中的 \[篩選器\] 架上。

來源欄位是篩選將要依據的欄位。

任何給定工作表上的目標欄位是另一個資料來源中與來源欄位相關的欄位。這是實際上在該工作表上正在篩選的欄位。

來源欄位確定在目標欄位中包括或排除的資料。例如，假設您有三個工作表，這些工作表使用三個單獨的資料來源（A、B 和 C）作為其主資料來源。每個資料來源都有一個共同欄位（ \[水果\] ），資料如下所示：

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td style="font-weight: bold;" class="BodyE-Column1-Body1">資料來源 A 中的 [水果]</td><td style="font-weight: bold;" class="BodyE-Column1-Body1">資料來源 B 中的 [水果]</td><td style="font-weight: bold;" class="BodyD-Column1-Body1">資料來源 C 中的 [水果]</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">蘋果</td><td class="BodyE-Column1-Body2">蘋果</td><td class="BodyD-Column1-Body2">蘋果</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">柳丁</td><td class="BodyE-Column1-Body1">葡萄柚</td><td class="BodyD-Column1-Body1">葡萄柚</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">香蕉</td><td class="BodyE-Column1-Body2">柳丁</td><td class="BodyD-Column1-Body2">柳丁</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">&nbsp;</td><td class="BodyE-Column1-Body1">梨</td><td class="BodyD-Column1-Body1">番茄</td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">&nbsp;</td><td class="BodyB-Column1-Body2">&nbsp;</td><td class="BodyA-Column1-Body2">香蕉</td></tr></tbody></table>

如果資料來源 A 中的 \[水果\] 欄位是交叉資料來源篩選器的來源欄位，則為目標欄位顯示的資料如下所示：

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td style="font-weight: bold;" class="BodyE-Column1-Body1">資料來源 A 中的 [水果] - 來源欄位</td><td style="font-weight: bold;" class="BodyE-Column1-Body1">資料來源 B 中的 [水果] - 目標欄位</td><td style="font-weight: bold;" class="BodyD-Column1-Body1">資料來源 C 中的 [水果] - 目標欄位</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">蘋果</td><td class="BodyE-Column1-Body2">蘋果</td><td class="BodyD-Column1-Body2">蘋果</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">柳丁</td><td class="BodyE-Column1-Body1">柳丁</td><td class="BodyD-Column1-Body1">柳丁</td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">香蕉</td><td class="BodyB-Column1-Body2">&nbsp;</td><td class="BodyA-Column1-Body2">香蕉</td></tr></tbody></table>

與來源欄位中的資料不相符的任何資料會排除在目標欄位之外，並且將不會出現在您的工作表或您的篩選器卡中。

在 \[篩選器\] 架上，當來源欄位適用於具有相關資料來源的所有工作表時，來源欄位用 ![提示篩選器正在套用於多個資料來源的圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/cross_datasource7.png) 圖示來表示；或者當它適用於選定工作表時，用 ![提示來源欄位適用於選定工作表的圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/cross_datasource10.png) 圖示來表示。目標欄位用 \[篩選器\] 架中欄位上的圖示 ![篩選卡上顯示的目標欄位圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/cross_datasource8.png) 來表示。它們也用 \[篩選器\] 架上欄位旁邊的圖示 ![提示篩選器正在套用於多個資料來源的圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/cross_datasource9.png) 或 ![指示目標欄位套用於選定工作表的圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/cross_datasource11.png) 來表示。