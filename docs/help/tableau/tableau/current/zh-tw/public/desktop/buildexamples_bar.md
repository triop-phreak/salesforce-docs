---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2ab71393a7d04de6bcd55852e9fa07cd37d2f20e50da58c075b202e852cef506
title: 組建橫條圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/buildexamples_bar.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/buildexamples_bar.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0f3640ea8c1b3ba9d9c6cb99df2c1aa36bcec2a03b516c2ee4a7dabf1b5eec8a
description: Build a bar chart to compare data across categories using dimensions and measures on shelves.
---
[跳至主要內容](#main-content)

# 組建橫條圖

使用橫條圖可在各類別之間比較資料。建立橫條圖時會將維度放在 \[列\] 架上，並將度量放在 \[欄\] 架上，反之亦然。

橫條圖使用條標記類型。資料檢視與後面所示的兩種欄位排列方式之一相符時，Tableau 會選取此標記類型。您可以向這些架中新增其他欄位。有關 \[條形\] 標記類型的詳情，請參閱[條形標記](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_marktypes.htm#BarMark)。

<table align="center" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>建立垂直直條</b></td><td><b>建立平行橫條</b></td></tr><tr><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/dataview_examples_bar1a.png" alt="「欄」架上的類別度量和「列」架上的利潤總和度量。"></td><td><img src="https://help.tableau.com/current/public/desktop/zh-tw/Img/dataview_examples_bar1b.png" alt="利潤總和度量在「欄」架上，類別度量在「列」架上。"></td></tr></tbody></table>

若要建立顯示四年期間總銷售額的橫條圖，請遵循下列步驟：

**附註：**在程序結束時，可以執行一個額外步驟，在橫條的頂端顯示總計。

1. 連線到範例 - 超級市場資料來源（如有需要，可從 [Tableau Public 範例資料頁面](https://public.tableau.com/app/learn/sample-data)下載）。
2. 將「訂單日期」維度拖到「欄」，並將「銷售額」度量拖到「列」。

請注意，資料將按年份彙總，而且會顯示欄標題。「銷售額」度量會彙總為總和，並建立一個軸，同時欄標題會移至檢視的底部。由於您新增了日期維度，因此 Tableau 會使用 \[線\] 作為標記類型。

![折線圖顯示銷售額的上升趨勢。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bar_1.png)

5. 在 **\[標記\]** 卡上，從檢視下拉清單中選取 \[條形\] 。

![標記卡片上的橫條圖下拉式選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bar_2.png)

檢視會變更為橫條圖。

![顯示 2011 年至 2014 年年度銷售資料的橫條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bar_3.png)

標記（在本例中為條）是垂直的，因為軸是垂直的。每個標記的長度表示那一年的銷售總額。您在此處看到的實際數字可能與您看到的數位不匹配 — 範例資料會隨時發生變化。

![工具提示顯示選取橫條的年份和總銷售額。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bar_4.png)

11. 將 \[Ship Mode\] （裝運模式）維度拖到 **\[標記\]** 卡的 \[色彩\] 上。

檢視顯示了不同的裝運模式如何影響一段時間內的總銷售額。每年的比率似乎都一致。

![依運輸模式和年份顯示銷售額的堆疊橫條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bar_21.png)

14. 將 \[Region\] （區域）維度拖到 \[列\] 架，並將其放到 \[Sales\] （銷售額）的左側，以便為地區銷售額產生多個軸。

![按地區和年份顯示銷售額的堆疊橫條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bar_22.png)

16. 若要只查看西部區域的資料，您可以篩選掉其他區域。為此，請再次拖動 \[Region\] （區域）維度，這次是從 \[資料\] 窗格拖到 \[篩選器\] 架。

![資料窗格、頁面架、篩選器架和標記卡片。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bar_23.png)

18. 在「篩選器 \[區域\]」對話方塊中，清除中部、東部和南部核取方塊，然後按一下確定。

![堆疊橫條圖，按運輸模式和年份顯示西部地區的銷售量。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bar_25.png)

此檢視使您能深入瞭解您的資料，例如，西部的裝運模式在四年期間內發生了怎樣的變化。

## 額外步驟：為堆疊條新增合計

將合計新增到圖表中條形的頂端有時就像透過在工具列中按一下 \[顯示標記標籤\] 圖示一樣簡單。但是，當按色彩或大小分解條形時，將標記每個單獨條形段，而不是標記條形的合計。只需幾個步驟，即使橫條被細分，也可以在每個橫條的頂端新增總計標籤。在下一個程序中，您將實際新增一條參考線。但透過以特定方式設定該 \[參考線\] ，最終您將得到所需的標籤。

1. 從 \[分析\] 窗格中，將 \[參考線\] 拖到檢視中，並將其放在 \[儲存格\] 上。
    
    ![「分析」窗格顯示新增自訂參考線的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bar_26.png)
2. 在對話方塊中，將「SUM(銷售額)」的彙總設定為「總和」，將「標籤」設定為「值」，並將「格式設定」下的「線條」設定為「無」：
    
    ![用於編輯圖表的參考線、帶或方塊的對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bar_27.png)
    
    然後按一下 \[確定\] 關閉 \[編輯參考線、區間、分佈和盒\] 對話方塊。

檢視中每個橫條的頂端現在有貨幣總計。

![堆疊橫條圖按年份顯示西部地區的銷售額。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bar_28.png)

您可能需要調整檢視以使其正常顯示。如果條形太窄，數字將被截斷；若要修復這一點，請在鍵盤上按 Ctrl + 向右鍵以使條形更寬。或者，若您想要將總計居中顯示在橫條上方（預設情況下靠左對齊）。執行以下操作：

6. 以右鍵按一下橫條圖上的任意合計並選取 \[設定格式\] 。
7. 在 \[設定格式\] 視窗的 \[參考線標籤\] 區域中，開啟 \[對齊\] 控制項並為 \[水平\] 對齊選取 \[居中\] 選項。
    
    ![用於格式化參考線並設定參考線標籤的自訂對齊方式的對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bar_29.png)

## 其他資源

[建立分組橫條圖](http://kb.tableau.com/articles/howto/creation-of-a-grouped-bar-chart?lang=zh-tw)包含內嵌檢視的知識庫文章，介紹如何建立分組橫條圖，也稱為並排橫條圖。