---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08313449b40f0af3f95974d25109adc9d28b00ec31caf4f57edb14759ef67d57
title: 在檢視中為多個量值新增軸
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/multiple_measures.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/multiple_measures.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2dca173331e6600f9698cf6d2ca2ebc108b84db9dc419ad1ec69c49bd5c85b80
description: Add individual, blended, or dual axes to compare multiple measures in a view.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 在檢視中為多個量值新增軸

可透過多種不同方式在單個檢視中比較多個量值。您可以：

- 為每個量值建立單獨的軸。
- 混合兩個量值以共用軸。
- 新增兩個獨立的軸位於同一窗格中的雙軸。

在任何情況下，您都可以自訂每個軸的標記以使用多個標記類型，並新增不同詳細資料層級。具有自訂標記的檢視稱為群組合圖。

**附註**：有關如何編輯軸的詳情，請參閱[編輯軸](https://help.tableau.com/current/public/desktop/zh-tw/formatting_editaxes.htm)。

## 為量值新增單獨的軸

若要為每個量值新增單獨的軸，請將量值拖到「列」和「欄」架。

- 在「列」架上新增連續欄位會向表的列中新增一個附加軸。
- 在「欄」架上新增連續欄位會向表的欄中新增一個附加軸。

下面的範例顯示每個季度的銷售額和利潤。「Sales」和「Profit」軸是表中的單個列，具有獨立標度。

「欄」架上的「Order Date」（訂單日期）欄位是離散日期維度。由於它是離散欄位，因此它會建立標頭，而不是軸。有關如何編輯軸的詳情，請參閱[編輯軸](https://help.tableau.com/current/public/desktop/zh-tw/formatting_editaxes.htm)。

![「列」架上含兩個欄位的視覺效果。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/multiple_measures1.png)

## 將多個量值的軸融合為一個軸

量值可以共用一個軸，這樣，所有標記都將顯示在一個區中。

若要混合多個量值，請將一個量值或軸拖放到現有軸上。

![將欄位拖曳到視覺效果項目上。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/addfield2.gif)

在您混合量值時，將會有一列或一欄（而不是向檢視中新增列或欄），其中每個量值的所有值會沿一個連續軸顯示。例如，下面的檢視在一個共用軸上顯示每個季度的銷售額和利潤。

![「度量值」卡上的兩個度量。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/multiple_measures2.png)

**附註：** 如果將量值拖到畫布上，並且只看到單尺規指示符，而不是下圖所示的雙尺規指示符，則 Tableau 建立了雙軸，而不是混合軸。有關如何建立雙軸的詳情，請參閱[使用雙軸比較兩個量值](#Dual)。

混合量值將使用「量值名稱」和「量值」欄位，這些欄位是組建的欄位，其中包含資料來源中的所有量值名稱和所有量值。共用軸是使用「量值」欄位建立的。「量值名稱」欄位將新增到「標記」卡片上的「色彩」，以便為每個量值繪製一條線。最後，將對「量值名稱」欄位進行篩選，以便僅包括要混合的量值。

**附註：** 在比較具有相似標度和單位的量值時，混合軸最為適合。如果兩個量值的標度顯著不同，則趨勢可能會變形。

## 使用雙軸比較兩個量值

可以使用雙軸來比較多個量值，而雙軸是兩個相互層疊的獨立軸。若要分析具有不同標度的兩個量值，雙軸十分有用。

若要新增量值以作為雙軸，請將欄位拖到檢視右側並在看到黑色虛線出現時放置。

您也可以在「欄」或「列」架上以右鍵按一下（在 Mac 上，Control + 按一下）量值，並選取「雙軸」。

![將欄位拖曳到視覺效果項目上。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/addfield7.gif)

結果會是一個雙軸檢視，其中「Profit」（利潤）軸對應於藍色線，「Sales」（銷售額）軸對應於橙色線。

最多可新增四個分層軸：兩個軸位於「欄」架上，另兩個軸位於「列」架上。

## 同步軸以使用相同標度

為了使雙軸圖中的兩個軸對齊以使用相同的刻度，請以右鍵按一下（在 Mac 上， Control + 按一下）輔助軸，並選取「同步軸」。這會將輔助軸的標度與主軸的標度對齊。

在此範例中，「Sales」（銷售額）軸為輔助軸，「Profit」（利潤）軸為主軸。

**附註：** 為了使軸同步，兩個量值的資料類型必須相同。如果量值的資料類型不同，請參閱以下部分。  
  
您現在可以同步不相符的數值資料類型的雙軸。例如，您可以同步一個使用整數資料類型的軸和一個使用小數資料類型的軸。

如果希望變更主軸和輔助軸，請選取「欄」或「列」架上的輔助欄位，並將其拖到架上主欄位的前面，直至看到一個橙色三角形出現。

在此範例中，您可以在「列」架上選取「SUM(Sales)」欄位，並將其拖到「SUM(Profit)」欄位的前面。「Sales」（銷售額）軸現在是主軸，「Profit」（利潤）軸是輔助軸。

![正在將欄位新增至「列」架。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/addfield11.png)

## 將軸與資料類型不同的量值同步

**「同步軸」**選項可確保您在雙軸圖中進行成比例的正確比較。但是，此選項有時可能不可用（變為灰色）。這是因為一個軸的資料類型與另一個軸不同。

**附註：**在包含雙軸的圖表中，從版本 2018.1 開始，您可以同步不相符的數值資料類型的雙軸。例如，您可以同步一個使用整數資料類型的軸和一個使用小數資料類型的軸。

若要解決此問題，您必須變更其中一個軸的資料類型。按照下面的範例進行操作來變更軸的資料類型。

1. 按一下「新建工作表」![新增工作表圖示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/newworksheet_syncaxis.png) 圖示以開啟新工作表。
2. 將「Order Date」（訂單日期）拖到「欄」，然後按一下架中欄位上的下拉箭頭，並從上下文功能表中選取「月份」。
3. 將「Sales」（銷售額）拖到「列」，然後將「Quantity」（數量）拖到檢視右側，並在看到黑色虛線出現時放置以建立雙軸。
    
    如果以右鍵按一下「Quantity」（數量）軸，您可以看到**「同步軸」**選項為灰色
4. 在「資料」窗格中，按一下「Quantity」（數量）欄位上的下拉箭頭，然後在上下文功能表中選取「變更資料類型」\>「數字(十進位)」。這會變更此欄位的資料類型。

![含用於變更度量資料類型選項的下拉式功能表，並選取了數字（十進位）。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/changedatatype_syncaxis.png)

6. 取代檢視中的「Quantity」（數量）量值。
7. 以右鍵按一下第二個軸，然後選取**「同步軸」**。

## 自訂量值的標記

1. 選取要自訂的量值的「標記」卡片。對於每個量值，「列」和「欄」架上都有相應的「標記」卡片。
    
    ![用於兩個軸，含兩個度量的「標記」卡。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/multiple_measures5.png)
2. 為該量值選取新標記類型。
    
    ![變更多個標記卡上的標記類型。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/multiple_measures5a.gif)
    
    對標記類型、圖形、大小、色彩、詳細資料和其他標記屬性進行的任何變更都將應用於所選量值。
    
    例如，在以下的檢視中，「Sales」（銷售額）標記卡片處於活動狀態。標記類型已變更為「橫條圖」，在將「Product Type」（產品類型）放在「Sales」（銷售額）標記卡片的「色彩」上時，編碼和詳細資料層級僅應用於「Sales」（銷售額）標記。「預算銷售額」標記不按「Product Type」（產品類型）進行細分。
    
    ![顯示各種咖啡和茶產品的銷售和預算銷售額的長條圖和折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/multiple_measures7.png)

### 提示

- 在「標記」卡片中選取欄位以僅修改其屬性。
- 選取「全部」標記卡片可同時為所有量值修改屬性。
- 若要變更檢視中欄位標記的順序，請以右鍵按一下其軸，然後選取「**將標記前移**」。

## 建立組合圖（為量值指派不同的標記類型）

在檢視中使用多個量值時，可以為每個不同量值自訂標記類型。由於每個量值可具有自訂標記，因此您也可以為每個量值自訂詳細資料層級、大小、圖形和色彩編碼。

![「列」架上的兩個度量。一個是銷售總額，另一個是利潤總和。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/multiple_measures4.png)

例如，您可以建立在雙軸中使用兩個量值的檢視。一個量值使用折線標記顯示「Profit」（利潤），另一個量值使用條形標記顯示「Sales」（銷售額）。您也可以選取以單個軸或混合軸的方式顯示量值。

如何建立本範例的組合圖

1. 連線到「範例 - 超級市場」資料來源。
2. 將「Order Date」（訂單日期）量值拖到「欄」架，然後按一下「Order Date」（訂單日期），將「年」變更為「月」。
    
    ![選取「訂單日期」秘訣並展開功能表將「年」變更為「月」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/combochart_1.gif)
3. 將「Sales」（銷售額）量值拖到「列」架。
    
    ![將銷售額總和拖放到「列」架上。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/combochart_2.gif)
4. 將「Profit」利潤量值拖到檢視右側，並在看到黑色虛線出現時放置。
    
    ![將「Profit」利潤量值拖到檢視右側，並在看到黑色虛線出現時放置。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/combochart_3.gif)
5. 按一下「Sales」（銷售額）卡。將「Sales」（銷售額）標記類型變更為「橫條圖」。
    
    ![將「Sales」（銷售額）標記類型變更為「橫條圖」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/combochart_4.gif)
    
    **選用**：如何調整「銷售額」和「利潤」標記所用的顏色：
    
    1. 依序按一下**「全部」**卡片、「色彩」，然後選取「編輯色彩」。
    2. 按一下「利潤」資料項目，然後在調色盤中按一下其他顏色。按一下「銷售額」資料項目，然後在調色盤中按一下其他顏色。
    3. 按一下「應用」，然後按一下「確定」。