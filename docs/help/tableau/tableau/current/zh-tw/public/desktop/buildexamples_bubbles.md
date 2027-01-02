---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 03074c3f61135917d271a85812a9aeb87adf289a7fca9d0ddb1bb55a210de624
title: 組建填補氣泡圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/buildexamples_bubbles.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/buildexamples_bubbles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 379a27d41ea13ddebbe8dd74763fabe959941539e33847c8e2d374d25f62df0d
description: Build a packed bubble chart to show dimensions as circles sized and colored by measures.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 組建填補氣泡圖

使用填充氣泡圖可以在一組圓中顯示資料。維度定義各個氣泡，度量定義各個圓的大小和色彩。

填充氣泡圖的基本組件如下所示：

- **標記類型**：圓形
- **細節**：維度
- **大小**：度量
- **色彩**：維度或度量
- **標籤（可選）**：維度或度量

若要建立顯示不同產品類別的銷售額和利潤資訊的基本填充氣泡圖，請按以下步驟進行操作：

1. 連線到範例 - 超級市場資料來源（如有需要，可從 [Tableau Public 範例資料頁面](https://public.tableau.com/app/learn/sample-data)下載）。
2. 將 \[Category\] 維度拖到 \[欄\] 架。水平軸顯示產品類別。
3. 將 \[銷售額\] 量值拖到 \[列\]。度量將彙總為總和並將顯示一個垂直軸。Tableau 會建立一個橫條圖－當欄架上存在維度，列架上存在度量時，這是預設的圖表類型。
4. 按一下工具列上的 \[智慧顯示\] ，然後選取填充氣泡圖圖表類型。
    
    ![具有多個視覺效果類型選項的顯示窗格。選取密集泡泡，文字顯示「對於密集泡泡，請嘗試 1 個或多個維度、1 或 2 個度量」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bubbles_1.png)
    
    Tableau 會建立壓縮泡泡圖：
    
    ![帶有三個獨立圓形的泡泡圖，標記有以下類別：家具、辦公用品和技術。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bubbles_2_10.0.png)
5. 將 \[Region\] 拖到 \[標記\] 卡上的 \[詳細資料\] 以在檢視中包括更多氣泡。
    
    ![泡泡圖，其中每個類別有四個單獨的圓形：家具、辦公用品和技術。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bubbles_3_10.0.png)

接下來，我們將向檢視中新增另一層資訊。

1. 將 \[Profit\] （利潤）拖到 \[標記\] 卡上的 \[色彩\] 中：
    
    ![帶有單獨圓形的泡泡圖，按以下每個類別分為東部、中部、南部和西部區域：家具、辦公用品和技術。泡泡色彩變化，以反映總和（利潤）度量。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bubbles_4_10.0.png)
2. 將 \[Region\] 拖到 \[標記\] 卡上的 **\[標籤\]** 以說明每個氣泡所代表的內容。
    
    ![泡泡圖，其中每個類別有四個單獨的圓形：家具、辦公用品和技術。泡泡顏色變化以反映總和（利潤）度量。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/bubbles_5_10.0.png)
    
    氣泡的大小顯示不同的地區和類別組合的銷售額。泡泡的色彩表示利潤（綠色越深，利潤越高）。
    
    有關設定標記標籤格式的資訊，請參閱[顯示、隱藏和格式化標記標籤](https://help.tableau.com/current/public/desktop/zh-tw/annotations_marklabels_showhideworksheet.htm)。

為進一步開發此檢視，可以編輯「利潤」的色彩，以不同的色彩顯示負利潤。或者，建立一個顯示利潤除以銷售額（即利潤率）的計算欄位，然後將該欄位放置在「色彩」上，而不是「絕對利潤」上。有關詳情，請參閱[調色盤和效果](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_markproperties_color.htm)。