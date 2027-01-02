---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1915947f0784c3918e36c8d05de12385b12c0579d8b2d7f827123c5a0f847542
title: 產生散點圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/buildexamples_scatter.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/buildexamples_scatter.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60a6cbef7540f76494996f219b0708c4da28377808ecac22989d0304a5026294
description: Build a scatter plot to visualize relationships between numerical measures.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 產生散點圖

使用散點圖可以直觀顯示數位變數之間關係。

在 Tableau 中，可以透過在 \[欄\] 架和 \[列\] 架上分別放置至少一個度量來建立散點圖。如果這些架同時包含維度和度量，則 Tableau 會將度量設定為最內層欄位，這意味著度量始終位於您同樣放置在這些架上的任何維度的右側。這裡所說的 \[最內層\] 一詞是指表結構。

<table align="center" style="margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>建立簡單的散點圖</b></td><td><b>建立散點圖矩陣</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/dataview_examples_scatter1a.png" alt="「欄」架上的銷售總額度量和「列」架上的利潤總額度量。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/dataview_examples_scatter1b.png" alt="「欄」架上的區域和銷售總額度量以及「列」架上的類別和利潤總額度量。"></td></tr></tbody></table>

散點圖可以使用多種標記類型。預設情況下，Tableau 使用形狀標記類型。根據您的資料，您可能希望使用其他標記類型，例如圓或方形。有關詳情，請參閱[變更檢視中標記的類型](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_marktypes.htm)。

若要使用散點圖和趨勢線將銷售額與利潤進行比較，請按以下步驟進行操作：

1. 開啟範例 - 超級市場資料來源（如有需要，可從 [Tableau Public 範例資料頁面](https://public.tableau.com/app/learn/sample-data)下載）。
2. 將 \[銷售額\] 量值拖到 \[欄\]。
    
    Tableau 將此度量彙總為總和並建立水準軸。
3. 將利潤度量拖曳到列。
    
    Tableau 將此度量彙總為總和並建立垂直軸。
    
    度量可由連續數值資料組成。當您根據一個數位繪製另一個數位時，您將比較這兩個數字；產生的圖表類似於笛卡爾圖表，包含 x 和 y 座標。
    
    現在，您具有單標記散點圖：
    
    ![使用一個標記顯示銷售額和利潤總和的散佈圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/scatter_16.png)
4. 將 \[Category\] （類別）維度拖到 \[標記\] 卡的 \[色彩\] 上。
    
    這會將資料分隔成三種標記 - 每個維度成員一個標記 - 然後使用色彩對標記進行編碼。
    
    ![使用三個標記顯示銷售額和利潤總和的散佈圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/scatter_18.png)
5. 將 \[Region\] （區域）維度拖到 \[標記\] 卡的 \[詳細資料\] 上。
    
    現在檢視中有更多標記。標記數量等於資料來源中不同區域的數量乘以類別的數量。（如果您很好奇，可使用工具列上的復原按鈕來看看將區域維度放在**形狀**而非詳情上會發生什麼情況。）
    
    ![按產品類別劃分的銷售額和利潤的散佈圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/scatter_19.png)
6. 若要新增趨勢線，請從 \[分析\] 窗格中將 \[趨勢線\] 模型拖到檢視中，然後將其放在模型類型上。
    
    ![在散佈圖上加入線性趨勢線的過程。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/scatter_22.png)
    
    趨勢線可以提供兩個數值之間的關係的統計定義。若要向檢視中新增趨勢線，兩個軸必須包含一個可解釋為數位的欄位 — 根據定義，散點圖的情況始終如此。
    
    Tableau 會新增三條線性趨勢線 — 您用於區分三種類別的每種色彩各有一條趨勢線。
    
    ![按產品類別劃分的銷售額和利潤的散佈圖，並有趨勢線。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/scatter_20.png)
7. 將游標暫留在趨勢線上可查看有關用於建立該線的模型的統計資訊：
    
    ![帶有趨勢線的散佈圖上的工具提示。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/scatter_21.png)
    
    有關詳情，請參閱[評估趨勢線顯著性](https://help.tableau.com/current/public/desktop/zh-tw/trendlines_add.htm#significance)。您還可以自訂趨勢線以使用其他模型類型或包括置信區間。有關詳情，請參閱[向視覺效果中新增趨勢線](https://help.tableau.com/current/public/desktop/zh-tw/trendlines_add.htm)。
    
    ### 另請參閱
    
    [範例：散佈圖、彙總和粒度](https://help.tableau.com/current/public/desktop/zh-tw/calculations_aggregation.htm#ExampleScatter)