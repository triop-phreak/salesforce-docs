---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7e8486a2f507ab43f3a85f7456b08378d8cadbd3f10a83f4b87dafc80aef34d
title: 組建突出顯示表或熱度圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/buildexamples_highlight.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/buildexamples_highlight.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f441dbb7126141fc724bfc7a3dea2d88a489ed9aa2af80b5e31749bdcfec208f
description: Build a highlight table or heat map to compare categorical data using color and cell size.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 組建突出顯示表或熱度圖

使用突出顯示表用色彩比較分類資料。

要在 Tableau 中建立突出顯示表，可將一個或多個維度分別放在 \[欄\] 或 \[列\] 架上。然後選取 \[方形\] 作為標記類型並將相關度量放在 \[色彩\] 架上。

可透過設定表儲存格的大小和形狀來增強這種基本突出顯示表以建立熱度圖。

若要建立突出顯示表瞭解利潤如何隨地區、產品子類和客戶細分市場變化，請按以下步驟進行操作：

1. 連線到範例 - 超級市場資料來源（如有需要，可從 [Tableau Public 範例資料頁面](https://public.tableau.com/app/learn/sample-data)下載）。
2. 將 \[Segment\] （細分）維度拖到 \[欄\] 。
    
    Tableau 將使用從維度成員名稱派生的標籤建立標題。
3. 將 \[Region\] （區域）和 \[Sub-Category\] （子類）維度拖到 \[列\] 架，同時將 \[Sub-Category\] （子類）放在 \[Region\] （區域）的右側。
    
    現在，您具有分類資料的巢狀表格（即， \[Sub-Category\] （子類）維度嵌套在 \[Region\] （區域）維度內）。
4. 將 \[Profit\] （利潤）度量拖到 \[標記\] 卡的 \[色彩\] 上。
    
    Tableau 將此度量彙總為總和。色彩圖例反映出連續資料範圍。
    
    ![顯示跨細分市場、區域和子類別的利潤的熱度圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/heat_6.png)
    
    在此檢視中，您只能看到中部地區的資料。向下捲動以查看其他區域的資料。
    
    在中部區域，影印機顯示為利潤最高的子類別（深藍色），而裝訂機和電器則是利潤最低的（深橘色）。
5. 按一下 \[標記\] 卡上的 \[色彩\] 以顯示設定選項。在邊框下拉式清單中為儲存格邊框選取中灰色，如下圖所示：現在更容易看到檢視中的各個儲存格：
    
    ![更新儲存格邊框的中灰色熱度圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/heat_8.png)
6. 預設調色板為 \[橙色-藍色發散\] 。紅色-黑色發散調色盤可能更適合於利潤。若要變更調色板並使色彩更鮮明，請執行以下操作：
    
    - 將滑鼠指標暫留在 \[SUM(Profit)\] 色彩圖例上，然後按一下出現的下拉箭頭並選取 \[編輯色彩\] 。
    - 在編輯色彩對話方塊的調色盤欄位中，從下拉式清單中選取紅色-黑色發散。
    - 選中 \[使用完整色彩範圍\] 核取方塊，按一下 \[套用\] ，然後按一下 \[確定\] 。
        
        ![具有紅色-黑色發散色標的色彩調色盤視窗。色階範圍從負 5,300 美元到 12,790 美元。選取「使用全色彩範圍」選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/heat_10.png)
        
        選取此選項時，Tableau 會為起始數位和結束數位都指定全色濃度。如果範圍為 -10 到 100，則與表示正數的色彩相比，表示負數的色彩在深淺上的變化要快得多。
        
        如果未選取 \[使用完整色彩範圍\] ，則 Tableau 會按範圍 -100 到 100 這樣的範圍分配色彩濃度，因此零兩側的色彩濃度變化相同。這樣，您的檢視中的色彩對比度將會更加鮮明。
        
        有關色彩選項的詳情，請參閱[調色盤和效果](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_markproperties_color.htm)。
    
    ![具有紅色-黑色發散色彩調色盤的已更新檢視。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/heat_11.png)

## 修改大小以建立熱度圖

1. 將 \[Sales\] （銷售額）度量拖到 \[標記\] 卡上的 \[大小\] 以便透過 \[Sales\] （銷售額）度量控制框的大小。您可以比較絕對銷售額（按框的大小）和利潤（按色彩）。
    
    剛開始時標記如下：
    
    ![顯示初始方塊大小的檢視。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/heat_12.png)
2. 若要放大標記，請按一下 \[標記\] 卡上的 **\[大小\]** 來顯示大小滑塊：
    
    ![包含顏色、尺寸、標籤、細節和滑桿選項的功能表。有兩個按鈕，標籤有「SUM（利潤）」和「SUM（銷售額）」。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/heat_13.png)
3. 將滑塊向右拖動直到檢視中的框達到最佳大小。現在您的檢視是完整的：
    
    ![帶有調整大小方塊的檢視。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/heat_14.png)