---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4067f1c204d8fc35e5c7ccf43f8daa8c59dbd94482107f220ce6279f18c415ca
title: 生成盒形圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/buildexamples_boxplot.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/buildexamples_boxplot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3080d9994e724c8ca3ecf07d457e780823eb8fb0ecbba3f6c571ebafa8a97c0f
description: Build a box-and-whisker plot to show the distribution of values across quartiles.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 生成盒形圖

使用盒狀圖（也稱為盒鬚圖）來顯示值沿軸的分佈情況。

盒子指明中間 50% 的資料（即資料分佈的中間兩個四分位點）。您可以設定線（稱為_鬚_）以顯示四分位元距 1.5 倍內的所有點（換言之，相鄰盒寬度 1.5 倍內的所有點），或顯示資料最大範圍處的所有點，如下圖所示：

![顯示按性別劃分的平均體重的盒狀圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/boxplot1.png)

盒形圖和盒須圖的基本組件如下所示：

- **標記類型**：圓形
- **欄架**：維度
- **列架**：度量
- **細節**：維度
- **參考線**：盒狀圖。有關如何新增參考線的資訊，請參閱[參考線、區間、分佈和盒](https://help.tableau.com/current/public/desktop/zh-tw/reference_lines.htm)。

若要建立按區域和客戶細分市場顯示折扣的盒形圖，請按以下步驟進行操作：

1. 連線到範例 - 超級市場資料來源（如有需要，可從 [Tableau Public 範例資料頁面](https://public.tableau.com/app/learn/sample-data)下載）。
2. 將 \[Segment\] （細分）維度拖到 \[欄\] 。
3. 將 \[Discount\] （折扣）度量拖到 \[列\] 架。Tableau 會建立一個垂直軸並建置一個橫條圖 — 當欄架上存在維度，列架上存在度量時，這是預設的圖表類型。
4. 按一下列架上的折扣欄位並將滑鼠暫留在度量（總和）然後將彙總變更為**平均**。
5. 將 \[Region\] （區域）維度拖到 \[欄\] 架，並將其放到 \[Segment\] （細分市場）的右側。現在您在檢視中擁有一個從左到右的兩級維度階層，區域（列在底部）嵌入在細分市場（列在頂端）內。
6. 按一下工具列中的 \[顯示\] ，然後選取盒須圖圖表類型。
    
    ![選取「建立盒狀圖」選項的「顯示」圖表網格選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/boxplot_1.png)
    
    Tableau 會顯示盒狀圖：
    
    ![說明按細分市場的平均折扣的盒狀圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/boxplot_2_10.0.png)

請注意，每個盒形圖中只有幾個標記。此外，Tableau 已將 \[Region\] （區域）從 \[欄\] 架重新分配到 **\[標記\]** 卡。在您將圖表類型變更為盒形圖後，Tableau 確定了盒形圖中的各標記應表示的內容。它確定標記應表示各個區域。我們將變更這一點。

1. 將 \[Region\] （區域）從 **\[標記\]** 卡拖回到 \[欄\] ，拖到 \[Segment\] （細分市場）的右側。
    
    ![按細分和區域顯示平均折扣的盒狀圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/boxplot_3_10.0.png)
    
    這些水平線條是扁平化的盒形圖，當盒形圖基於單個標記時，就會出現這種情況。盒形圖適合用於顯示資料分佈情況，當資料是彙總資料時，可能很難實現此目的，如當前檢視中所示。
2. 要分解資料，請選取 \[分析\] \> \[彙總度量\] 。這會開啟或關閉彙總。由於 Tableau 預設會對資料進行彙總，因此首次選取此命令時，資料將被取消彙總。有關詳情，請參閱[如何分解資料](https://help.tableau.com/current/public/desktop/zh-tw/calculations_aggregation.htm#DisAggData)。
    
    現在，您將看到一系列標記，資料來源中的每個列一個標記，而不是對檢視中的各個欄使用一個標記。
    
    ![按細分市場和區域顯示折扣的盒狀圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/boxplot_4_10.0.png)
    
    檢視現在顯示了我們希望看到的資訊。其餘步驟可使檢視可讀性更強，並更具吸引力。
3. 按一下交換 ![交換軸按鈕。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/environ_swap.png)按鈕以交換軸：盒形圖現在從左到右佈置：
    
    ![按細分市場和區域顯示折扣的盒狀圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/boxplot_5_10.0.png)
4. 以右鍵按一下（在 Mac 上按住 Control 按一下）底部的軸，並選取 \[編輯參考線\] 。
5. 在 \[編輯參考線、區間、分佈和盒\] 對話方塊的 \[填充\] 下拉清單中，選取一種所需的色彩方案。
    
    ![「編輯盒狀圖」對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/boxplot_6_10.0.png)
    
    有關這些選項的詳情，請參閱**參考線、區間、分佈和盒**一文中的[新增盒形圖](https://help.tableau.com/current/public/desktop/zh-tw/reference_lines.htm#Add_a_Box_Plot)。

現在您的檢視是完整的：

![水平盒狀圖按細分市場和區域顯示折扣。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/boxplot_7_10.0.png)

有關盒形圖的詳情，請參閱[參考線、區間、分佈和盒](https://help.tableau.com/current/public/desktop/zh-tw/reference_lines.htm)。