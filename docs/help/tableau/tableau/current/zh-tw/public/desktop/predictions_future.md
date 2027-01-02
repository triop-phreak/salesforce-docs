---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 259ac9addf6229328072cfde2869740b62323767af925c14407b4bcbf454fe5e
title: 在時間序列視覺化中的預測建模函數
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/predictions_future.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/predictions_future.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc24f841896dade1654d0da24256a2bf8dd72f7c8b279db25964c9996624abd8
description: Use predictive modeling functions to make predictions for future dates in time series.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳至主要內容](#main-content)

# 在時間序列視覺化中的預測建模函數

本文件說明延伸時間軸至未來的步驟，讓您可使用預測建模函數預測未來日期。

若要瞭解如何操作，請按照下面的範例操作。

## 步驟 1：建立視覺效果

1. 在 Tableau Desktop 中，連線到 Tableau 附帶的\[範例 - 超級市場\]已儲存資料來源。
2. 巡覽到 工作表 1 工作表。
3. 從「資料」窗格中，將\[Order Date\]（訂單日期）範圍拖曳至「欄」資料架。
4. 開啟度量值的上下文功能表，將其清單層級更改為「月」和「年」:
    
    ![度量上下文功能表](/tableau/current/zh-tw/public/desktop/zh-tw/Img/predict-pill-list-level.png)
5. 將 \[Profit\]（利潤）拖曳至「列」資料架。

## 步驟 2：建立預測計算

1. 按下以開啟頂端「分析」功能表，然後選擇「建立計算欄位」。
2. 在「計算編輯器」中，執行以下操作：
    
    - 為計算命名：**Quantile Predict Median Profit**。
    - 輸入以下公式：
    
    `MODEL_QUANTILE(0.5, SUM([Profit]),ATTR(DATETRUNC('month', [Order Date])))`
    
    MODEL\_QUANTILE 具有給定的分位數，並根據您輸入的預測變數來預測值。在這種情況下，分位數 = 0.5，它可預測中位數。我們想要預測利潤，所以目標運算式是 SUM(\[Profit\])。由於我們希望根據過去的表現進行預測，因此我們需要將日期作為預測變數。
    
    **附註：**使用預測建模函數，不能混合彙總參數和非彙總參數。因為目標運算式是彙總運算式，則預測變數也必須如此。在這種情況下，我們使用 ATTR(DATETRUNC('month', \[Order Date\]))。有關使用 ATTR 函數的詳情，請參閱[何時使用屬性 (ATTR) 函數](https://kb.tableau.com/articles/howto/when-to-use-the-attribute-attr-function?lang=zh-tw)。
3. 完成後，按一下「確定」。
    
    預測計算現在作為計算欄位新增到「資料」窗格中。

## 步驟 3：為視圖新增預測計算

1. 將預測計算拖曳到「列」資料架，SUM(Profit) 右邊。
2. 以右鍵按一下（在 Mac 上，Control+按一下）度量，並選取 「雙軸」。
3. 為了使雙軸圖中的兩個軸對齊以使用相同的刻度，請以右鍵按一下（在 Mac 上， Control + 按一下）輔助軸，在此情況下是**「Quantile Predict Median Profit」**，並選取「同步軸」。這會兩個軸的比例相符。
    
    ![帶有利潤線和預測曲線的折線圖](/tableau/current/zh-tw/public/desktop/zh-tw/Img/predict-future-rev1.png)

## 步驟 4：延伸日期範圍並將資料密集化

最後一步是將水平軸擴展到將來，以便可以新增超出目前日期範圍的標記。

1. 為此，只需開啟 MONTH(Order Date) 的操作功能表，然後選取「延伸日期範圍」。
2. 在「延伸日期範圍」對話框中，讓我們將軸延長 16 個月：
    
    ![「擴充日期範圍」對話方塊](/tableau/current/zh-tw/public/desktop/zh-tw/Img/predict-future-rev2.png)
    
    Tableau 通過延伸水平軸自動更新檢視，並包含有關這些未來日期的預測：
    
    ![日期軸延伸到未來的折線圖](/tableau/current/zh-tw/public/desktop/zh-tw/Img/predict-future-rev3.png)
    
    請注意， 藍色 Profit 線不會延伸到圖表的末尾但是，表示預測計算的橙色線 Quantile Predict Median Profit，_確實_延伸到圖形的末尾運算未來日期的預測利潤是資料密集化的範例，當 Tableau 在檢視中建立其他標記以補償[遺失數值時](https://help.tableau.com/current/pro/desktop/zh-tw/missing_values.htm)，這稱為資料密集化，基礎資料來源新增了資料；輕鬆產生標記並新增至檢視。

**附註：** 將日期範圍擴展到將來時間後，Tableau 會自動在「 分析」選單中啟用「Infer Properties from Missing Values」 選項。這可確保您的預測計算對遺失數值有效。有關此功能表選項的更多詳細資訊，請參閱[具有產生標記的預測模型](https://help.tableau.com/current/public/desktop/zh-tw/predictions_generated_marks.htm)。  
  
有關資料緻密化的詳情，請參閱 [Data Plus Science](https://www.dataplusscience.com/index.html) 的[資料緻密化貼文](https://www.dataplusscience.com/DataDensification.html)。