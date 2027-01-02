---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0d4b56e40b420a5ecd3ef40cb7f84cab78beeeb41afcff1100a37a684bf7fe85
title: 產生圓形圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/buildexamples_pie.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/buildexamples_pie.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 17afd7a74a39174cb4a5d309555d0c1d2b0289cfb514fb4b12541bd4c4b93d75
description: Build a pie chart to show proportions of a whole using a small number of slices.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[跳至主要內容](#main-content)

# 產生圓形圖

使用圓形圖可顯示相對於整體的比例。最佳做法是僅使用具有少量切片的圓形圖。

圓形圖的基本組件如下所示：

- **標記類型**：圓形圖
- **顏色**：維度。
    - 維度的每個成員都表示為圓形圖中的一個切片或扇形。嘗試使用不超過 5 個唯一值的維度。
- **角度**：度量。當標記類型設定為圓形圖時，**角度**屬性將顯示在「標記」卡上。

若要建立一個顯示不同產品類別對總利潤的貢獻的圓形圖檢視，請按以下步驟進行操作：

1. 連線到範例 - 超級市場資料來源（如有需要，可從 [Tableau Public 範例資料頁面](https://public.tableau.com/app/learn/sample-data)下載）。
2. 將「利潤」度量拖曳到「欄」，並將「類別」維度拖到「列」。

Tableau 會將「銷售額」度量彙總為總和。預設情況下，Tableau 顯示橫條圖。

![按類別劃分的利潤橫條圖](/tableau/current/zh-tw/public/desktop/zh-tw/Img/pie_1_10.0.png)5. 按一下工具列上的 \[向我顯示\] ，然後選取圓形圖類型。圓形圖至少需要一個維度和一個或兩個度量。諸如利潤率之類的彙總欄位不會滿足這些要求。

![顯示多種圖表類型的\[向我顯示\]功能表](Img/pie_2.png)

在「顯示」中按一下橫條圖圖示之後，將會發生三件事：

- 標記類型變更為**圓形**。
- 放置在「**欄**」架上的「**利潤**」度量（已彙總為「SUM」）將會移至「標記」卡上的「**大小**」和「**角度**」屬性。
- 放置在「**列**」架上的「**類別**」維度將會移至「標記」卡上的「**色彩**」屬性。

![圓形圖](/tableau/current/zh-tw/public/desktop/zh-tw/Img/pie_3_10.0.png)

結果是相當小的一個圓形圖。要使圖表更大：

1. 請巡覽至工具列中的「適合」功能表，然後選取「整個檢視」。
2. 按一下**大小**屬性，然後拖曳滑桿，直到圓形圖達到想要的大小。

12. 將類別維度從資料窗格拖曳到標記卡上的標籤，以新增標籤。

![具有子類別標籤的圓形圖](/tableau/current/zh-tw/public/desktop/zh-tw/Img/pie_4.png)

**附註：**圓形圖還可用作直觀顯示中的一種標記類型。有關詳情，請參閱[圓形圖標記](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_marktypes.htm#PieMark)。