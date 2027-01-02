---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5a24fc5d66ed97581021c958e2d002d88bde6aed65d823a587e659bfe0cc6706
title: 檢視的部件
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/view_parts.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/view_parts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a24786f57783e727bc1969d9e9fb74069dfe8489fa2366e70bf152b1a9e51a1
description: Understand the basic parts of a Tableau view.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 檢視的部件

本節介紹可在 Tableau 中建立的基本檢視元素。您可以根據需要顯示或隱藏部分檢視（如下所述）。每個檢視都有某種格式的表，可能包括列、欄、標題、軸、窗格、儲存格和標記。檢視可以有選取性地包含工具提示、標題、說明、欄位標籤和圖例。

## 檢視區域

在每個工作表上，資料檢視顯示在表中。一個表就是列和欄的集合，由以下元件組成：標題、軸、窗格、儲存格和標記。除這些內容外，您還可以選取顯示或隱藏標題、說明、欄位標籤和圖例。

![含與以下文字描述對應標籤的視覺效果組件。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/view_parts3.png)

**A.** [欄位標籤](#FieldLabels) - 新增到列或欄架的離散欄位的標籤，用於說明該欄位的成員。例如， \[類別\] 是一個離散欄位，它包含以下三個成員： \[傢俱\] 、 \[辦公用品\] 和 \[技術\] 。

**B.** [標題](#Titles) - 為您的工作表、儀表板或故事提供的名稱。系統會為工作表和故事自動顯示標題，您可以開啟標題以在儀表板中顯示它們。

**C.** [標記](#Marks) - 表示檢視中所包括的欄位（維度和度量）交集的資料。可以用線、條、形狀、地圖等來表示標記。

**D.** [圖例](#Legends) - 描述檢視中的資料編碼方式的圖例。例如，如果您在檢視中使用形狀或色彩，則圖例會描述每個形狀或色彩所代表的項。

**E.** [軸](#Axes) - 是在將度量（包含定量數值資訊的欄位）新增到檢視時建立的。預設情況下，Tableau 會針對此資料生成連續的軸。

**F.** [標題](#Headers) - 欄位的成員名稱。

**G.** [說明](#Captions) - 描述檢視中的資料的文字。說明可以自動生成，並且可以開啟和關閉。

另請參閱關於[儲存格](#Cells)和[區](#Panes)的資訊。

## 標題

在將維度或離散欄位放在 \[列\] 架或 \[欄\] 架上時，將會建立標題。標題顯示了架上每個欄位的成員名稱。例如，在下面的檢視中，欄標題顯示了 \[Order Date\] （訂單日期）欄位的成員，列標題顯示了 \[Sub-Category\] （子類）欄位的成員。

![顯示「訂單日期」欄位成員的欄標題和顯示「子類別」欄位成員的列標題的檢視。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/headers1.png)

您可以隨時顯示和隱藏列和欄標題。

**隱藏標題：**

- 在檢視中以右鍵按一下（在 Mac 上按住 Control 按一下）標題，並選取 \[顯示標題\] 。
    
    ![選取了「顯示標頭」選項的內容功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/headers4.png)

**顯示標題：**

- 在檢視中選取要顯示其標題的欄位，然後在欄位功能表中選取 \[顯示標題\] 。
    
    ![選取了「顯示標頭」選項的下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/headers5.png)

在使用多個度量時，隱藏標題可能十分有用。例如，下面的檢視沿一個軸顯示各地區的銷售額和利潤。可以看到，該檢視顯示了 \[度量名稱\] 標題，看起來很雜亂。由於 \[度量名稱\] 也透過標記色彩來指示，因此，您可以隱藏多餘的標題以清理該檢視。

![顯示標題。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/headers6.gif)

## 軸

在將度量或連續欄位放在 \[列\] 或 \[欄\] 架上時，將會建立軸。預設情況下，度量欄位的值將沿一個連續軸顯示。

![按地區和區域顯示銷售額的堆疊長條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/axes1.png)

您可以隨時顯示和隱藏軸。

**隱藏軸：**

- 在檢視中以右鍵按一下（在 Mac 上按住 Control 按一下）軸，並選取 \[顯示標題\] 以清除此選項旁邊的核取記號。
    
    ![按地區顯示銷售數據的堆疊長條圖。選取了「顯示標頭」選項的內容功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/axes2.png)

**顯示軸：**

- 在檢視中以右鍵按一下（在 Mac 上按住 Control 按一下）要顯示其軸的度量，然後在欄位功能表上選取 \[顯示標題\] 。
    
    ![按地區顯示銷售數據的堆疊長條圖。選取了「顯示所選標頭」以及「包含在工具提示和度量中」選項的內容功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/axes3.png)

## 區

窗格是由列架和欄架上之欄位的交集所定義。

在表計算中，這會被視為屬於相同欄位的一或多個儲存格，u而且會依照計算向下或橫穿運算，如下方範例所示：

![](/tableau/current/zh-tw/public/desktop/zh-tw/Img/table_calculations5.png)

有關詳情，請參閱[使用表計算轉換值](https://help.tableau.com/current/public/desktop/zh-tw/calculations_tablecalculations.htm)。

## 儲存格

儲存格是可在 Tableau 中建立之任何表的基本組件，由列和欄的交集所定義。例如，在文字表中，儲存格是顯示文字的位置，如下方檢視所示：

![按子類別和季度描述銷售額的資料表，其中突出顯示第一季配件銷售額的儲存格。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/cells1.png)

## 標記

將欄位拖到檢視時，將使用標記來顯示資料。每個標記都表示檢視中所有維度的交叉點。

例如，在具有 \[Region\] （區域）和 \[Year\] （年度）維度的檢視中，有一個表示這兩個維度的每種組合（ \[East 2011\] 、 \[East 2012\] 、 \[West 2011\] 、 \[West 2012\] 等）的標記。在本例中，標記類型設定為 \[文字\] ，所以在將 **\[Sales\] （銷售額）**之類的度量新增到檢視後，**Abc** 將表示文字標記值將出現的位置。

![含按年份列出訂單日期的欄與按地區列出列的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/viewparts_marks1_9.2.png)

有關建立和自訂標記的詳細資訊，請參閱[\[標記\] 卡](buildmanual_shelves.htm#Marks)、[控制檢視中標記的外觀](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_markproperties.htm)、[變更檢視中標記的類型](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_marktypes.htm)、[堆疊標記](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_stacking.htm)。[堆疊標記](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_stacking.htm)

可透過多種方式來顯示標記，包括線、形狀、條、地圖等。您可以使用標記屬性（例如色彩、大小、形狀、標籤等）顯示有關資料的其他資訊。所使用的標記類型以及標記屬性由 \[標記\] 卡來控制。將欄位拖到 \[標記\] 卡可顯示更多資料。例如，下面顯示了與上面相同的檢視，但這次 \[色彩\] 上包含 \[Profit\] 。透過此附加資訊，可清楚地看到 2014 年 \[West\] （西部）地區的利潤最高。

![顯示 2011 年至 2014 年按地區劃分利潤的資料表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/viewparts_marks2_9.2.png)

可使用 \[標記\] 卡控制檢視中的標記。使用下拉式功能表可指定要顯示的標記的類型。將欄位拖到 \[標記\] 卡並使用下拉控制項向檢視新增更多資訊，並控制檢視中的色彩、形狀、大小、標籤和標記數。

## 工具提示

工具提示是將指標暫留在檢視中的一個或多個標記上時顯示的附加資料詳細資訊。選取一個或多個標記並將游標暫留于其上時，工具提示還會包括多個選項，用於篩選標記（排除或僅保持）、顯示具有相同值的標記、建立組、建立集或顯示基礎資料。如果不希望使用者能夠存取工具提示命令，您可以將這些命令停用。

![顯示檢視中所選標記的附加資訊的工具提示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/environ_workspace_tooltips1.png)

有關設定工具提示格式和其他工具提示設定的詳細資訊，另請參閱[設定檢視各別部分的格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_specific_titlecaption.htm)、[向標記中新增工具提示](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_markproperties.htm#TooltipProp)和[在工具提示中建立檢視（工具提示內部視覺效果）](https://help.tableau.com/current/public/desktop/zh-tw/viz_in_tooltip.htm)。有關工具提示中的分析選項的詳細資訊，請參閱[探索和檢查檢視中的資料](https://help.tableau.com/current/public/desktop/zh-tw/data_explore_analyze_interact.htm)

### 用於在視覺效果中瀏覽資料的工具提示命令按鈕

工具提示的頂端列出了一些命令，用於篩選資料、建立組、對所選內容進行排序，以及檢視基礎資料。例如，可以使用工具提示快速移除散佈圖中的離群點。下面介紹了每個命令。

若要查看工具提示命令，請將游標暫留在標記上並保持不動。該

- 僅保持 — 建立用於移除所有其他資料的篩選器。若要瞭解詳情，請參閱[選取以在檢視中保留或排除資料點](https://help.tableau.com/current/public/desktop/zh-tw/filtering.htm#SelectData)。
- 排除 — 建立用於移除選定資料的篩選器。若要瞭解詳情，請參閱[選取以在檢視中保留或排除資料點](https://help.tableau.com/current/public/desktop/zh-tw/filtering.htm#SelectData)。
- 群組成員 — 基於選取內容建立群組。如果選取內容包含多個維度，則可以按一個維度或所有維度進行分組。若要瞭解更多資訊，請參閱[透過將資料分組來糾正資料錯誤或合併維度成員](https://help.tableau.com/current/public/desktop/zh-tw/sortgroup_groups.htm)。
- 建立集（僅限 Tableau Desktop）— 建立包含所選成員的新集。您可以建立新集或者向現有集新增成員。若要瞭解更多資訊，請參閱[建立集合](https://help.tableau.com/current/public/desktop/zh-tw/sortgroup_sets_create.htm)。
- 檢視資料 — 開啟顯示資料的視窗。可以檢視匯總資料或基礎資料。若要瞭解詳細資訊，請參閱[檢視基礎資料](https://help.tableau.com/current/public/desktop/zh-tw/inspectdata_viewdata.htm)。

預設情況下將顯示這些命令。可以透過取消選取**包括命令按鈕**來停用編輯工具提示對話方塊中的命令。若已選取多個標記，這樣做還會隱藏彙總摘要。

### 停用工具提示命令

如果不希望使用者能夠存取工具提示命令，您可以將這些命令停用。

1. 在 \[標記\] 卡上按一下 \[工具提示\] ，或選取 \[工作表\] \> \[工具提示\] 。
2. 在 \[編輯工具提示\] 對話方塊中，清除 \[包括命令按鈕\] 核取方塊。

工具提示設定應用於當前工作表，對於工作簿中的每個工作表會有所不同。

### 工具提示中的正文文字和標記

工具提示的正文包含有關一個特定標記或所選多個標記的詳細資訊。例如，在一個按地區顯示銷售額的橫條圖中，工具提示正文可能包含實際銷售金額以及地區名稱。預設工具提示基於檢視中使用的欄位進行顯示。可以將欄位拖到 \[標記\] 卡上的 \[工具提示\] 中，從而自訂工具提示的顯示內容。

若要自訂工具提示及其格式設定，請按一下 \[標記\] 卡上的 \[工具提示\] 。

或者，可以選取 \[工作表\] > \[工具提示\] 。

### 動作連結

如果工作表包含任何動作，則將在工具提示正文的下面列出動作連結。動作會透過篩選器、反白顯示和外部資源連結為資料新增上下文和交互性。若要瞭解有關向工作簿中新增動作的更多資訊，請參閱[動作](https://help.tableau.com/current/public/desktop/zh-tw/actions.htm)。

## 標題

您可以顯示任何工作表、儀表板或故事上的標題。對於工作表和故事，標題預設會顯示但是可以移除。對於儀表板，您可以新增一個標題。預設情況下，標題是工作表的名稱，但您可以編輯標題以變更文字並包括動態值（例如，頁碼和工作表名稱）。有關如何設定標題格式的詳細資訊，請參閱[設定檢視各別部分的格式](https://help.tableau.com/current/public/desktop/zh-tw/formatting_specific_titlecaption.htm)。

### 在工作表中顯示和隱藏標題

預設情況下會為工作表顯示標題，標題將納入到工作表中並顯示在檢視的頂端。您可以將標題移到檢視的兩邊或底部。然而，當您從檢視頂端移動標題時，它會變為 \[標題\] 卡並像檢視中的任何其他卡那樣顯示。

附註**：** 如果您從頂端位置移動標題，然後隱藏它；當再次顯示標題時，它會重新出現在工作表頂端的其預設位置中。

![無縫標題範例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/SeamlessTitles.png)

**要在工作表中顯示或隱藏標題，請執行以下操作**

- 從工具列功能表中，按一下 \[工作表\] \> \[顯示標題\] 。
- 在工具列上，按一下 \[顯示/隱藏卡\] 按鈕上的下拉箭頭，然後從上下文功能表中選取 \[標題\] 。
    
    開啟或關閉核取記號以顯示或隱藏標題。

### 在儀表板中顯示和隱藏標題

您可以為儀表板開啟標題。該標題會顯示為儀表板的一部分。

若要在儀表板上顯示或隱藏標題，請從工具列功能表中選取 \[儀表板\] \> \[顯示標題\]。

![顯示按地區劃分的 2013 年銷售數據的橫條圖，旁邊是一張描繪了按州劃分的銷售業績的美國分區統計圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/title2.png)

當您向儀表板新增工作表時，將自動顯示工作表的標題，即使在工作表本身上關閉了標題也不例外。若要在儀表板上關閉工作表的標題，請執行以下步驟：

1. 在儀表板中，選取工作表以反白顯示該工作表。
2. 在反白顯示的工作表的右上角，按一下下拉箭頭並在上下文功能表中選取 \[標題\] 以清除核取記號。

### 在故事中顯示和隱藏標題

故事標題預設會顯示。若要開啟或關閉故事標題，請在頂端功能表中，選取 \[故事\] \> \[顯示標題\] 以新增或刪除核取記號。

## 說明

所有檢視都可以有自動生成或手動建立的說明。說明顯示在 \[說明\] 卡上。

若要在工作表中顯示說明，請在 \[顯示/隱藏卡\] 工具列功能表上選取標題![「顯示/隱藏卡」圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/worksheet_windows.png)，或者選取 \[工作表\] \> \[顯示說明\] 。

![說明文字框顯示「每個類別的銷售額總和。色彩顯示有關區域的詳細資訊。按區域篩選的檢視，保留中部、東部和南部。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/caption_1.png)

預設情況下，說明是自動生成的。

要編輯說明，請按兩下檢視中的 \[說明\] 區域。在 \[編輯說明\] 對話方塊中，可以使用和變更字型、大小、色彩以及對齊方式和樣式。

![顯示用於編輯標題的文字欄位的「編輯標題」對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/caption_2.png)

按一下 \[插入\] 功能表可新增自動文字，例如頁碼、工作表名稱以及欄位和參數值。

在列印、列印到 PDF 以及發佈到 Tableau Server 時，可以根據需要包含說明。可以在將檢視作為影像匯出到其他應用程式（例如，Microsoft PowerPoint）時包含說明。

## 欄位標籤

將離散欄位置於列和欄架上會在檢視中建立用於顯示該欄位成員的標題。例如，如果將一個包含產品的欄位置於列架上，則每個產品名稱都將顯示為列標題。

除顯示這些標題外，您還可以顯示作為標題標籤的欄位標籤。在本例中，列標籤為 \[Category\] （類別），用於指示離散類別名稱是 \[Category\] （類別）欄位的成員。

![視覺效果中突出顯示的類別和區域/訂單日期欄位標籤。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/field_label1.png)

欄位標籤只適用於離散欄位。當您將連續欄位新增到檢視中時，Tableau 將會建立軸。軸上標有一個標題。

預設情況下，將顯示欄位標籤。

要隱藏或顯示欄位標籤，請選取 \[分析\] \> \[表配置\] \> \[顯示列欄位標籤\] 或 \[顯示欄欄位標籤\] 。

![展開分析功能表，並選取「資料表版面配置」與「顯示列的欄位標籤」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/field_labels2.png)

可以設定字體、對齊方式、陰影和欄位標籤分隔符號的格式。

## 圖例

向 \[標記\] 卡上的 \[色彩\] 、 \[大小\] 和 \[形狀\] 新增欄位時，會顯示一個圖例，用於指示針對您的資料對檢視進行編碼的方式。

**色彩圖例**

![色彩圖例顯示四個獨立區域中每個區域的不同色彩。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/legend4.png)

**大小圖例**

![大小圖例顯示銷售值總和的不同大小圓圈，其中每個圓圈的大小與銷售值相關而增加。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/legend6.png)

**形狀圖例**

![形狀圖例顯示三個產品類別的不同形狀。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/legend5.png)

圖例不僅可以說明您瞭解編碼，而且您還可以使用圖例進行排序、篩選和反白顯示特定資料集。有關詳細資訊，請參閱[圖例反白顯示](https://help.tableau.com/current/public/desktop/zh-tw/actions_highlight_colorlegend.htm)。

## 度量值和色彩圖例

如果在檢視中包括 \[度量值\] 和 \[度量名稱\] 欄位，您可以為度量建立單一組合色彩圖例或單獨的色彩圖例。如果將 \[度量值\] 欄位拖到 \[標記\] 卡上的 \[色彩\] ，預設情況下 Tableau 會建立將一個調色盤應用於檢視中所有標記的單一色彩圖例。如果要區分檢視中的某些度量，您可以為這些度量建立單獨的色彩圖例，並為每個圖例指派唯一的調色盤。

有關度量值與度量名稱的詳細資訊，請參閱[度量值與度量名稱](https://help.tableau.com/current/public/desktop/zh-tw/datafields_understanddatawindow_meavalues.htm)。

以下範例簡報如何建立單獨的色彩圖例。此範例使用 \[Sample Superstore\] 資料集。

1. 連線到 \[Sample-Superstore\] 資料集。
2. 從「資料」窗格中：
    
    - 將「訂單日期」拖曳至「欄」架，並將「類別」和「子類」拖曳至「列」架。
    - 將「度量名稱」拖曳至欄架，放在「訂單日期」的右邊。
    - 將「度量值」拖曳至「標記」卡的「色彩」中。
3. 在 \[度量值\] 卡中，將度量從卡中拖出，僅保留 \[SUM(Sales)\] 和 \[SUM(Profit)\] 。
4. 在 \[標記\] 卡上按一下 \[標籤\] ，並選取 \[顯示標記標籤\] 以在檢視中顯示度量值。
    
    將 \[度量值\] 拖到 \[標記\] 卡上的 \[色彩\] 時，Tableau 將會建立單一色彩圖例，並將其新增到檢視。您的檢視應如下所示。
    
    ![視覺效果，其中度量值被拖曳到「標記」卡上的「色彩」，從而產生單一色彩圖例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/legends_permeasure_combined1.png)
5. 若要為檢視上的每個度量建立單獨的圖例，請在 \[標記\] 卡上按一下 \[度量值\] 欄位上的下拉箭頭，並從上下文功能表中選取 \[使用單獨圖例\] 。
    
    <table style="width: 100%;"><colgroup><col style="width: 347px;"><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 版本</b></td><td><b>Web 版本</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/legends_permeasure_separateoption.png" style="text-align: center;" alt="從「標記」卡上的「度量值」欄位中選取「使用單獨的圖例」選項的 Tableau Desktop 檢視。"></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/legends_permeasure_separateoption_web.png" alt="從「標記」卡上的「度量值」欄位中選取「使用單獨的圖例」選項的 Web 版本檢視。"></p></td></tr></tbody></table>
    
    Tableau 將使用預設調色盤為檢視中的每個度量建立單獨的色彩圖例。
    
    ![視覺效果使用預設調色盤為兩個度量值中的每一個提供單獨的色彩圖例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/legends_permeasure_separate2.png)
    
    若要為色彩圖例指派其他調色盤，請執行以下操作之一：
    
    - 在 Tableau Desktop 中，按一下每個色彩圖例右上角的下拉箭頭，並選取 \[編輯色彩\] 。然後從 \[調色盤\] 下拉清單中選取一種色彩。
    - 在 Tableau Server 或 Tableau Cloud中，按一下每個色彩圖例右上角的下拉箭頭。然後從 \[調色盤\] 下拉清單中選取一種色彩。
    
    您的檢視看起來可能類似於以下範例：
    
    ![視覺效果使用自訂調色盤為兩個度量值中的每一個提供單獨的色彩圖例。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/legends_permeasure_separate1.png)
6. 若要將單獨的圖例重新合併為單一圖例，請在 \[標記\] 卡上按一下 \[度量值\] 欄位上的下拉箭頭，並從上下文功能表中選取 \[合併圖例\] 。
    
    <table style="width: 100%;"><colgroup><col style="width: 347px;"><col></colgroup><tbody><tr><td><b><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 版本</b></td><td><b>Web 版本</b></td></tr><tr><td><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/legends_permeasure_combinedoption.png" style="text-align: center;" alt="從「度量值」欄位內容功能表中選取「合並圖例」選項的 Tableau Desktop 檢視。"></p></td><td><p><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/legends_permeasure_combinedoption_web.png" alt="從「度量值」欄位內容功能表中選取「合並圖例」選項的 Web 版本檢視。"></p></td></tr></tbody></table>