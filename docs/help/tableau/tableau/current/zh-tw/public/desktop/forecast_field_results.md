---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d27a58dad246a96e93e7093124d7a4a272a823564f879f4a39aa5105425c369
title: 預測欄位結果
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/forecast_field_results.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/forecast_field_results.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a43cc724705eb8da8b82b2a2e52a27919772fcf138118f6d38d8d782572f729
description: Understand the forecast result types you can display in a view.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳至主要內容](#main-content)

# 預測欄位結果

Tableau 提供了多種類型的預測結果。若要在檢視中檢視這些結果類型，請以右鍵按一下（在 Mac 上，Control + 按一下）度量欄位，選取 **\[預測結果\]** ，然後選取一個選項。

選項包括：

- 實際值與預測值 —顯示由預測資料進行擴展的實際資料。
- 趨勢 — 顯示移除了季節元件的預測值。
- 精度 - 顯示已設定信賴等級 的預測值的預測區間距離。
- 精度 % — 顯示以百分比表示的預測值精度。
- 品質 — 按 0（最差）到 100（最好）的比例顯示預測的品質。基於預測的 MASE（平均絕對標度誤差），此指標定標為 MASE，此 MASE 是預測誤差與自然預測誤差的比值，而自然預測假定當前週期的值與下一週期的值相等。用於品質的實際公式為：
    
    100 \* MAX(1 - MASE, 0)
    
    自然預測的品質為 0。與更常用的 MAPE 指標相比，MASE 指標的優點在於：MASE 是為包含零的時間系列定義的，MAPE 則不是。此外，MASE 為誤差賦予相等的權重，而 MAPE 為正誤差和/或極值誤差賦予更多權重。
- 上層預測區間—假設模型品質較高，則顯示高於預測值的 90、95 或 99 信賴等級（即，如果信賴等級為 90，則真實的未來值將在 10% 的時間高於預測區間上限）。信賴等級百分比由預測選項對話方塊中的預測區間設定控制。請參閱[設定預測選項](https://help.tableau.com/current/public/desktop/zh-tw/forecast_options.htm)。
- 較低預測區間 - 顯示低於預測值的 90、95 或 99 信賴等級 。實際區間由 \[預測選項\] 對話方塊中的 \[預測區間\] 設定控制。
- 指示器 - 對在預測處於非活動狀態時已經位於工作表上的列顯示字串 **\[實際\]** ，對在啟用預測時新增的列顯示字串 **\[估計\]** 。
- 無 — 不顯示此度量的預測資料。

預測描述資訊還包括在工作表描述中。請參閱[取得工作簿中欄位和工作表的詳細資訊](https://help.tableau.com/current/public/desktop/zh-tw/inspectdata_describe.htm)。

## 預測新度量

將新度量新增到已啟用預測的圖形時，Tableau 將嘗試預測未來值。

## 變更預測結果類型

若要變更度量的預測結果類型，請以右鍵按一下（在 Mac 上，Control + 按一下）度量欄位，選取 \[預測結果\] ，然後選取結果類型。

![下拉式功能表，其中包含編輯預測結果類型的選項。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/forecast_results_type.png)