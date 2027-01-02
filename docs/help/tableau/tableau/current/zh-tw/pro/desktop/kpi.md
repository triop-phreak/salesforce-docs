---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c87ec23bf2ed5a1d8966583aba67a7cc279fbef69af767272dc146e5bc6545f3
title: 顯示關鍵進度指標
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/kpi.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/kpi.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a07bfe7b4738a967f0b1f254449180a759b9452a250f01f25955451db39e1b41
description: Create a view that visualizes Key Progress Indicators using threshold calculations and shapes.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳至主要內容](#main-content)

# 顯示關鍵進度指標

本文示範如何建立一個顯示關鍵進度指標 (KPI) 的檢視。關鍵效能指標是一個可度量的值，顯示公司實現關鍵業務目標的效率。在高層級上，該過程要求您執行以下操作：

1. 建立一個檢視，其中包括您要評估的一個或多個欄位（度量）。
2. 建立一個計算欄位，用於建立界定成功與失敗的閾值。
3. 更新檢視以使用特定於 KPI 的形狀標記，以顯示哪些值高於閾值，哪些值低於閾值。

**附註：**連線到 Microsoft Analysis Services 時，多維資料集中定義的任何 KPI 計算在 Tableau 中都不可用。但是，如以下過程所示，您可以直接在 Tableau 中編寫自己的 KPI 計算，然後使用 Tableau 參數建立高度靈活的假設 KPI 分析。有關多維資料集資料來源的特殊注意事項的詳細資料，請參閱[多維資料集資料來源](https://help.tableau.com/current/pro/desktop/zh-tw/cubes.htm)。

該方案使用 Tableau Desktop 附帶的範例 - 超級市場資料來源示範如何組建一個 KPI 檢視，該檢視為超過 $25,000 的任何銷售額數字顯示綠色核取記號，並為低於 $25,000 的任何銷售額數字顯示紅色 X。

## 建立一個檢視，其中包括您要評估的欄位

在本例中，該欄位為 \[Sales\] （銷售額）。

1. 連線到\[範例 - 超級市場\]資料來源。
2. 從「資料」窗格中，將「子類別」拖曳至「列」，並將「區域」拖曳至「欄」。
3. 從「資料」窗格中，將「銷售額」拖曳至「標記」卡的「文字」中。

## 建立一個計算欄位，用於建立界定成功與失敗的閾值。

1. 在「分析」功能表中，選取「建立導出欄位」，以開啟導出編輯器。為計算 KPI 命名，並在公式區域中鍵入或貼上以下內容
    
    `IF SUM ([Sales]) > 25000 THEN "Above Benchmark" ELSE "Below Benchmark" END`
2. 按一下 \[OK\] （確定）。

## 更新檢視以使用特定於 KPI 的形狀標記

1. 在 \[標記\] 卡上，從檢視的下拉清單中選取 \[形狀\] ：
    
    ![從「標記」卡上的檢視下拉式功能表中選取的形狀。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/kpi1.png)
2. 將 \[KPI\] 欄位從 \[資料\] 窗格的 \[度量\] 區域拖到 \[標記\] 卡上的 \[形狀\] 。
3. 在 \[標記\] 卡上按一下 \[形狀\] ，開啟 \[編輯形狀\] 對話方塊。
    
    有關形狀的詳細資料，請參閱[變更檢視中標記的類型](https://help.tableau.com/current/pro/desktop/zh-tw/viewparts_marks_marktypes.htm)中的 \[形狀\] 。
4. 從 \[選取形狀調色盤\] 下拉清單中，選取 \[KPI\] 。
    
    現在您已準備好將 KPI 欄位的特定值與特定形狀關聯。
5. 在 \[選取資料專案\] 下按一下 \[Above Benchmark\] （高於基準），然後在調色盤中按一下綠色核取記號。
6. 在 \[選取資料專案\] 下按一下 \[Below Benchmark\] （低於基準），然後在調色盤中按一下紅色 X。
    
    \[編輯形狀\] 對話方塊現在應如下所示：
    
    ![「編輯圖形」對話方塊，其中包含用於設定所選 KPI 形狀的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/kpi2.png)
7. 按一下 \[確定\] 關閉 \[編輯形狀\] 對話方塊。
    
    檢視中的形狀將顯示正確的指標。現在，您只需隱藏銷售額數字。
8. 將 \[標記\] 卡上的 \[SUM(Sales)\] 拖到 \[詳細資料\] 。
    
    ![落在「標記」卡的「詳細資料」部分的銷售維度總和。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/kpi3.png)

現在即有了一個完整的檢視，其中顯示各個產品（子類）在全部四個區域中的業績：

![顯示四個區域的多個產品子類別效能的視覺效果。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/kpi4.png)

檢視本身可能不是非常令人興奮，但它對顯示其他業績指標的儀表板進行了很好的補充。