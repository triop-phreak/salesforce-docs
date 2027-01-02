---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c93c62a8ec1f666b881ec7b902aa577653960dacac44a072d4ebccb20f78206f
title: 公用程式維度
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/buildmanual_multidimensional_utilitydimension.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/buildmanual_multidimensional_utilitydimension.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a09ea0acf538d741a08ac14cb29e0095f7d363d02f6833a14eb127bdf96c49fa
description: Set a utility dimension to model comparative cube values like Actual vs. Budgeted in Essbase.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 公用程式維度

**附註**：以下內容僅適用於某些多維資料來源。

Oracle Essbase 資料庫有時包含用於對比較值（如 \[實際與預算\] 或 \[當前年份與以前年份\] ）進行建模的特殊維度。這些維度是公用程式維度，並經常被設定為 \[方案\] 或 \[年度\] 。例如， \[方案\] 維度的成員如下所示。

![演示 Gen2 場景銷售額的實際值、預算、差異和差異百分比的水平長條圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/utility_dimension1.png)

在上述檢視中，您可以看到 \[實際銷售額\] 、 \[預算銷售額\] 等等。但是，如果要在標靶圖中對 \[實際銷售額\] 與 \[預算銷售額\] 進行比較，該怎麼辦？在此情況下，需要將要使用的 \[方案\] 維度設定為公用程式維度。將維度設定為公用程式維度時，可以指定對檢視中的每個度量使用公用程式維度的哪個成員。例如，下面是一個按地區顯示實際銷售額與預算銷售額的標靶圖。

![按地區比較銷售額的水平長條圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/utility_dimension2.png)

您會看到， \[Sales\] 度量在檢視中使用了兩次：一次用於顯示實際銷售額，一次用於顯示預算銷售額。

**要將維度用作公用程式維度，請執行以下操作：**

1. 在 \[資料\] 窗格中以右鍵按一下維度，並選取 **\[設定為公用程式維度\]** 。
    
    ![選取「設定為實用維度」選項的下拉式功能表。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/utility_dimension3.png)
    
    \[資料\] 窗格中的維度（本例中為 \[Scenario\] （方案））不能再用作檢視中的維度欄位。 \[資料\] 窗格中的 \[度量\] 區域指示存在一個公用程式維度（在本例中， \[(by Scenario)\] 指示公用程式維度）。
    
    ![含場景資料表和場景測量的資料窗格。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/utility_dimension4.png)
2. 將一個度量拖到檢視上。
3. 在檢視中開啟該度量的欄位功能表，然後選取要將該度量錨定到的公用程式維度成員。
    
    ![「銷售」欄位的選項功能表，遊標停留在「預算」選項上。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/utility_dimension5.png)

**要刪除公用程式維度，請執行以下操作：**

開啟 \[資料\] 窗格頂端的下拉式功能表，然後選取 **\[清除公用程式維度\]** 。

![維度內容功能表，含清除實用維度（場景）的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/utility_dimension6.png)

刪除公用程式維度時，檢視中引用該維度的度量將不再有效。