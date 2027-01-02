---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2351a6f1ca66bf24bd71105c049f81e398d69e604a626be01e541e6fd2acbebd
title: 建立預測
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/forecast_create.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/forecast_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73ca252a630d5be5bd8816728b09a066efda265e30d7ff94e348410ac9df0444
description: Create a forecast in a view using a date dimension and a measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳至主要內容](#main-content)

# 建立預測

若要建立預測，檢視至少必須使用一個日期維度和一個度量。

若要啟用預測，請以右鍵按一下（在 Mac 上，Control + 按一下）該視覺效果，並選取 \[預測\] > \[顯示預測\] ，或選取 \[分析\] > \[預測\] > \[顯示預測\]。

下面的每個範例指明支援建立預測的結構。

- 要預測的欄位位於 \[列\] 架上，一個連續日期欄位位於 \[欄\] 架上。
- 要預測的欄位位於 \[欄\] 架上，一個連續日期欄位位於 \[列\] 架上。
- 要預測的欄位位於 \[列\] 或 \[欄\] 架上，離散日期位於 \[列\] 或 \[欄\] 架上。至少有一個包含的日期層級必須是 \[年\] 。
- 要預測的欄位位於 \[標記\] 卡上，一個連續日期或離散日期位於 \[列\] 、 \[欄\] 或 \[標記\] 上。

**附註：**如果檢視中包含具有整數值的維度，您也可以在日期維度不存在時建立預測。請參閱[在檢視中沒有日期時進行預測](https://help.tableau.com/current/public/desktop/zh-tw/forecast_no_date.htm)。

啟用預測後，除實際的歷史記錄值外，Tableau 還將顯示該度量的未來估計值。預設情況下，估計值將由比用於表示歷史資料的色彩更淺的色彩來顯示：

![描繪 2011 年至 2016 年銷售趨勢的折線圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/forecast.png)

## 預測區間

上圖中的陰影區域顯示預測的 95% 預測區間。即，該模型已確定銷售額值將於預測週期的陰影區域內的可能性為 95%。可以使用 \[預測選項\] 對話方塊中的 \[顯示預測區間\] 設定為預測區間設定信賴等級 百分位元，以及是否在預測中包含預測區間：

![含預測區間選項的下拉式功能表：90%、95% 和 99%。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/forecast_prediction_intervals.png)

如果不想在預測中顯示預測區間，請清除該核取方塊。要設定預測區間，請選取一個值或輸入自訂值。為信賴等級 設定的百分位越低，預測區間越窄。

預測區間顯示方式取決於預測標記的標記類型：

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>預測標記類型</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>預測區域顯示方式</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">線</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">區間</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">形狀、正方形、圓形、條形或餅形</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">須線</td></tr></tbody></table>

在下面的範例中，預測資料由色彩較淺的陰影圓指示，預測區間由結束於須線的直線指示：

![顯示 2010 至 2015 財年按銷售額劃分的利潤的散點圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/forecast_scatterplot.png)

## 增強預測

對於每個預測值，請考慮驗證預測的品質或精度，方法是將預測度量的另一個執行個體從 \[資料\] 窗格拖到 \[標記\] 卡上的 \[詳細資料\] 架，然後在以右鍵按一下欄位開啟上下文功能表後選取以下可用選項之一：

![顯示用於編輯預測公式、檢視預測結果和控制工具提示選項的下拉式功能表。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/ForecastEnhance2.png)

有關這些選項的說明，請參閱[預測欄位結果](https://help.tableau.com/current/public/desktop/zh-tw/forecast_field_results.htm)。

您可重複此過程為每個預測值新增其他結果類型。有關變更結果類型的資訊，請參閱[預測欄位結果](https://help.tableau.com/current/public/desktop/zh-tw/forecast_field_results.htm)中的 \[變更預測結果類型\] 。

透過向 \[詳細資料\] 架新增此類結果類型，將有關預測的資訊新增到基於預測資料的所有標記的工具提示。

![2015 年 4 月的預測工具提示顯示銷售額為 54,753 美元。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/ForecastEnhance.png)