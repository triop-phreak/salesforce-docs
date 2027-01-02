---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43a49eb5ce30618242d976c57d9a84c2a434cdc1bbe23efed632e96577cf58fa
title: 在 Tableau 中使用圓形圖建立填充地圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/maps_howto_filledpiechart.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/maps_howto_filledpiechart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a151c81880f28f95ce8a60d3064cd657233ac2679f4a5e519f67d97c65c11eb2
description: Create filled maps with pie charts to show proportions by geographic location.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 在 Tableau 中使用圓形圖建立填充地圖

圓形圖標記類型可用於顯示相對於整體的簡單比例。例如，當您想按地理位置顯示產品的利潤百分比時，圓形圖標記可能有效。

在此範例中，圓形圖標記類型與填充地圖標記類型一起使用，以顯示相對於市/縣總利潤的辦公用品、傢俱和技術的利潤百分比。它使用 Tableau Desktop 附帶的 \[Sample - Superstore\] 資料來源。

## 使用圖層構建地圖檢視

1. 在 Tableau 中，開啟新的工作簿，並連線到 \[Sample - Superstore\] 資料來源。
2. 在 \[資料來源\] 頁面上，按一下 \[工作表 1\] 以轉到新工作表。
3. 在「資料」窗格的「訂單」表中，開啟「位置（Location）」資料夾並連按兩下「縣市（State）」。
    
    Tableau 會建立一個符號地圖，其中包含 Sample-Superstore 資料來源中每個市/縣的資料點。
4. 在「標記」卡上，按一下「標記類型」下拉式功能表，並選取「**地圖**」標記類型。
    
    ![已展開「標記」卡片中的下拉式功能表，並已選取地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/filled_pie1.png)
5. 從「資料」窗格中，將**「利潤」**拖曳至「標記」卡片的**「色彩」**中。
6. 在「資料」窗格的訂單表下，開啟「位置」資料夾，並將「縣市」拖到地圖上。當該欄位在地圖上方時，您會看到「新增標記圖層」選項。將「縣市」放在此處，創建一個新圖層。  
    ![將地理欄位拖曳到已包含地圖的畫布上時出現的「新增標記層」方塊。 ](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_marks_layer.png)  
    
    您現在有一個包含兩圖層的地圖：填充縣市多邊形顯示**「利潤」**以及每個縣市中間的點位置。在接下來的步驟中，我們將把這些點變成圓形圖。
7. 如果要規劃和命名圖層，請按一下圖層名稱右側的下拉箭頭，選取「重命名」，然後將該圖層重命名為反映其內容的名稱，例如「圓形圖」。
8. 在「圓形圖」圖層中，按一下「標記類型」下拉式功能表，並選取「圓形」標記類型。  
    ![選取了餅圖標記類型的「標記」卡下拉清單。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/maps_marks_pie_mark.png)
9. 從 「資料」 窗格的「訂單（Orders）」表中，將「Sales」（銷售額）拖到圓形圖圖層「標記」卡上的「大小」。
    
    每個市/縣的總銷售額會顯示為圓形比例圖。
10. 在「資料」 窗格的「訂單（Orders）」表中，開啟「產品」資料夾並將「類別」拖到標記卡上的「色彩」中。  
    提示：如果圓形圖太小，請按一下「標記」卡上的「大小」以調整大小。  
    地圖會更新，為每個類別及縣市顯示利潤總和以及總銷售額。

![按類別顯示美國各地銷售額的地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/filled_pie4.png)

## 使用雙軸構建地圖檢視

1. 在 Tableau 中，開啟新的工作簿，並連線到 \[Sample - Superstore\] 資料來源。
2. 在 \[資料來源\] 頁面上，按一下 \[工作表 1\] 以轉到新工作表。
3. 在「資料」窗格的「訂單」表中，開啟「位置（Location）」資料夾並連按兩下「縣市（State）」。
    
    Tableau 會建立一個符號地圖，其中包含 Sample-Superstore 資料來源中每個市/縣的資料點。
4. 在「標記」卡上，按一下「標記類型」下拉式功能表，並選取「**地圖**」標記類型。
    
    ![已展開「標記」卡片中的下拉式功能表，並已選取地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/filled_pie1.png)
5. 從「資料」窗格中，將**「利潤」**拖曳至「標記」卡片的**「色彩」**中。
6. 從「資料」窗格中，將**「維度（產生的」**拖到**「列」**櫃中，並將其放在其他「維度」欄位的右側。
    
    現在有了兩個完全相同的地圖檢視。
7. 在 \[列\] 架上，以右鍵按一下第二個 **\[緯度\]** 欄位，並選取 **\[雙軸\]** 。  
    ![從「列」架上的欄位展開的下拉式功能表，並選取「雙軸」選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/filled_pie3.png)  
    
    現在，第二個地圖在第一個地圖的上面。「標記」卡上現在有三個下拉式功能表：每個地圖檢視都有一個下拉式功能表，另一個下拉式功能表適用於這兩個檢視（全部）。這些是三個單獨的標記卡，您可以使用它們來控制每個地圖檢視的視覺詳細資料。
8. 在 \[標記\] 卡上，按一下其中一個 \[緯度(產生)\] 索引標籤，然後按一下 \[標記類型\] 下拉式功能表並選取 \[圓形圖\] 標記類型。
9. 從「資料」窗格的「訂單」表中，將**「Sales」（銷售額）**拖到「標記」卡上的**「維度（已產生）」**。
    
    每個市/縣的總銷售額會顯示為圓形比例圖。
10. 在「訂單」表下，開啟「產品」資料夾，並將**「類別」**拖動到同一張**「標記」**卡上的**「色彩」**。

提示：如果圓形圖太小，請按一下「標記」卡上的「大小」以調整大小。

地圖檢視現在會顯示每個市/縣的利潤總和，以及每個類別的銷售額總和。

![按類別顯示美國各地銷售額的地圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/filled_pie4.png)

## 另請參閱：

[Tableau 中的地圖概念](https://help.tableau.com/current/public/desktop/zh-tw/maps_build.htm)

[Tableau 地圖入門指南](https://help.tableau.com/current/public/desktop/zh-tw/buildexamples_maps.htm)