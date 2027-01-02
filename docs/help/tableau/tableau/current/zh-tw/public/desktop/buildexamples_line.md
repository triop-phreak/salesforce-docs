---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a259c0500207a38694cc3d01ff9ea4a68cf5c75afe0c9e0c4eea2642e75bc2e9
title: 組建折線圖
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/buildexamples_line.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/buildexamples_line.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 339a13f4994f967834cf5ae768b9889cfee9387c9d50006e0598381851120cdf
description: Build a line chart to visualize a sequence of values and trends over time.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 組建折線圖

折線圖將檢視中的各個資料點連線起來。折線圖為直觀顯示一系列值提供了一種簡單方法，適合顯示資料隨時間變化的趨勢，或者預測未來的值。有關線標記類型的詳情，請參閱[線標記](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_marktypes.htm#LineMark)。

**附註：**在使用線標記類型的檢視中，您可以使用 \[標記\] 卡中的 \[路徑\] 屬性來變更線標記的類型（線性、階梯或跳躍），或透過使用特定繪製順序連線標記來對資料進行編碼。有關詳情，請參閱[控制檢視中標記的外觀](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_markproperties.htm)中的[路徑屬性](https://help.tableau.com/current/public/desktop/zh-tw/viewparts_marks_markproperties.htm#PathProp)。

若要建立一個顯示所有年份的銷售額總和及利潤總和，然後使用預測確定趨勢的檢視，請按以下步驟進行操作：

1. 連線到範例 - 超級市場資料來源（如有需要，可從 [Tableau Public 範例資料頁面](https://public.tableau.com/app/learn/sample-data)下載）。
2. 將「出貨日期」維度拖曳到「欄」。Tableau 按年份彙總日期，並建立列標題。
3. 將 \[銷售額\] 量值拖到 \[列\]。Tableau 會將 \[Sales\] 彙總為總和，並顯示一個簡單的折線圖。
4. 將 \[Profit\] （利潤）度量拖到 \[列\] 上，並將其放在 \[Sales\] （銷售額）度量的右側。Tableau 會沿左邊緣為 \[Sales\] （銷售額）和 \[Profit\] （利潤）建立單獨的軸：
    
    ![左邊邊界有單獨軸的折線圖，用來表示銷售和利潤。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/line_1.png)

請注意，這兩個軸的刻度不同 — \[Sales\] （銷售額）軸的刻度是從 $0 到 $700,000，而 \[Profit\] （利潤）軸的刻度是從 $0 到 $100,000。這會使您很難看出銷售額值遠遠大於利潤值。

可以建立具有離散或連續維度的折線圖。

- _連續_維度使用線性連續軸視覺化資料。這些圖表對於顯示趨勢和比例變化非常有用，尤其是在資料點間距不均勻的情況下。
- _離散_維度使用離散的分類標題視覺化資料。這些圖表有助於顯示累加式資料，例如會計期間。

若要詳細瞭解離散和連續資料類型，請參閱[維度和度量（藍色和綠色）。](https://help.tableau.com/current/pro/desktop/zh-tw/datafields_typesandroles.htm)

當您要在一個折線圖中顯示多個度量時，可以對齊或合併軸以便於使用者比較值。

- 有關將軸對齊的詳情，請參閱[使用雙軸比較兩個量值](https://help.tableau.com/current/public/desktop/zh-tw/multiple_measures.htm#Dual)。
- 有關強制跨多個度量使用單軸的詳情，請參閱[將多個量值的軸融合為一個軸](https://help.tableau.com/current/public/desktop/zh-tw/multiple_measures.htm#Blended)。

使用這些選項中的任何一個，您可以建立一個組合圖以便為您的某個度量變更標記類型。有關詳情，請參閱[建立組合圖（為量值指派不同的標記類型）](https://help.tableau.com/current/public/desktop/zh-tw/multiple_measures.htm#Combo)。

1. 將 \[SUM(Profit)\] 欄位從 \[列\] 拖到 \[Sales\] （銷售額）軸以建立一個混合軸。兩個淡綠色雙杠表明 \[Profit\] （利潤）和 \[Sales\] （銷售額）在您鬆開滑鼠按鈕時將使用混合軸。
    
    ![兩個淡綠色平行橫條表示利潤和銷售額將在視覺效果中使用混合軸。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/line_8.png)
    
    檢視更新為如下所示：
    
    ![使用混合軸的利潤和銷售額折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/line_9.png)
    
    檢視相當稀疏，因為我們要查看每年的值的總和。此外，由於 2025 年的資料有限，這一趨勢似乎最終會下降。
2. 按一下欄架上「YEAR(\[出貨日期\])」欄位中的下拉箭頭，然後在內容功能表的靠下部分選取「月份」，以查看四年期間值的連續範圍。
    
    ![YEAR(\[出貨日期) 度量的內容功能表，其中醒目提示月份選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/line_10.png)
    
    產生的檢視比原來的檢視更加詳細：
    
    ![顯示四年期間訂單利潤和銷售額的連續值範圍的折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/line_11.png)
    
    請注意，每年年底之前的值似乎高很多。這種模式稱為_季節性_。如果我們在檢視中啟用預測功能，可以看到是否應預期這種明顯的季節性趨勢會持續到未來。
3. 若要新增預測，請在 \[分析\] 窗格中將 \[預測\] 模型拖到檢視中，然後將其放在 \[預測\] 上。
    
    ![預測模型從「分析」窗格拖曳到檢視中。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/line_13.png)
    
    隨後我們會看到，根據 Tableau 預測，未來確實會持續這種季節性趨勢：
    
    ![顯示四年期間訂單利潤和銷售額的連續值範圍的折線圖，並應用預測來顯示未來的季節性趨勢。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/line_12.png)