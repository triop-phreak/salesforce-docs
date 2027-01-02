---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 97094d78af59f6e310dccd617593807c8df7e661a9c24259c0dcc4ca19d6086a
title: 快速表計算
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/calculations_tablecalculations_quick.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/calculations_tablecalculations_quick.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8b2bc5ba3b289cd5f7c556e2b03240f36495355399ee9736109fdf229e703996
description: Apply quick table calculations to a visualization using common default settings.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳至主要內容](#main-content)

# 快速表計算

快速表計算允許您使用某個常用表計算類型的最典型設定將該計算應用於視覺效果。本文使用一個示例示範如何將快速表計算應用於視覺效果。

您可以在 Tableau 中使用以下快速表計算：

- 匯總
- 差異
- 百分比差異
- 總額百分比
- 排名
- 百分位
- 移動平均
- 年初至今總額
- 複合增長率
- 年同比成長
- 年初至今增長

有關其中一些表計算的詳細資訊，請參閱[表計算類型](https://help.tableau.com/current/public/desktop/zh-tw/calculations_tablecalculations_definebasic_runningtotal.htm)。

## 快速表計算與表計算有何不同？

快速表計算是可快速應用於 Tableau 中的視覺效果的表計算。它們將應用於具有所選計算類型最典型設定的視覺效果，因此您可以繼續進行分析。對於傳統表計算，您可以應用相同的設定，但是必須手動應用。

## 將快速表計算應用於視覺效果

執行下面的步驟，瞭解如何將快速表計算套用於視覺效果。

### 設定視覺效果

1. 開啟 Tableau Desktop 並連線到 Tableau 附帶的**「範例 - 超級市場」**資料來源，並巡覽到新工作表。
2. 從**「資料」**窗格中，將「訂單日期」拖曳至「欄」資料架。
3. 將「州/省」拖曳至「列」架。
4. 將「銷售額」拖曳至「標記」卡中的文字。
5. 將「利潤」拖曳到「標記」卡中的「色彩」 ：
6. 在 \[標記\] 卡上，按一下 \[標記類型\] 下拉清單，並選取 \[方塊\] 。
    
    ![標記卡下拉式清單。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/quicktablecalc1.png)

視覺效果將更新為如下所示：

![熱度圖，包含按州和年份劃分的銷售資料。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/quicktablecalc2.png)

### 套用快速計算

1. 在 \[標記\] 卡上，以右鍵按一下 \[SUM(Profit)\] ，並選取 \[快速表計算\] \> \[移動平均\] 。
    
    **附註**：您只能對視圖中的度量執行快速表計算。
    
    欄位上將出現一個三角符號，指明正在將快速表計算套用於欄位。視覺效果中的顏色將更新，以顯示跨年度的利潤移動平均值。

![快速資料表計算。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/quicktablecalc3.gif)

### （可選）自訂快速表計算

1. 在 \[標記\] 卡上，以右鍵按一下 \[Sum(Profit)\] ，並選取 \[編輯表計算\] 。
2. 在開啟的對話方塊中，您可以設定以下選項：

- 計算類型
- 值的彙總方式
- 計算的運算方式（如何對計算進行定址和分區）

有關這些選項的詳細資訊，請參閱[表計算類型](https://help.tableau.com/current/public/desktop/zh-tw/calculations_tablecalculations_definebasic_runningtotal.htm)和[基礎知識：定址和分區](https://help.tableau.com/current/public/desktop/zh-tw/calculations_tablecalculations.htm#Basics)。

在您對計算進行變更時，視覺效果將更新。將使用反白顯示和編號來示範計算的運算方式。例如，在下圖中，計算是針對每個市/縣跨表進行運算的。

![資料表計算對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/quicktablecalc4.png)

如果變更此設定，視覺效果和反白顯示的內容將更新以指明變更。

![資料表計算對話方塊。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/quicktablecalc5.png)

## 另請參閱

[瞭解計算：表計算](https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_understand_types.htm#Table)

[使用表計算轉換值](https://help.tableau.com/current/public/desktop/zh-tw/calculations_tablecalculations.htm)

[自訂表計算](https://help.tableau.com/current/public/desktop/zh-tw/calculations_tablecalculations_custom.htm)