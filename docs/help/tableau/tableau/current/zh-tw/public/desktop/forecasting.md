---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a98acd8993b621086387dbdea601a9b8b34a72578c9952f57a343fb295c80430
title: 預測
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/forecasting.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/forecasting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5d4d13ce34d9b6100b8fb19846b766ad31b6605d3d278198a7a256ff7ae011cb
description: Overview of adding a forecast to a view using a date dimension and measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳至主要內容](#main-content)

# 預測

當檢視中至少有一個日期維度和一個度量時，您可以向檢視中新增預測。若您對 Tableau 中的預測建模感興趣，請參閱 [預測建模函數在 Tableau 中的運作方式](https://help.tableau.com/current/public/desktop/zh-tw/predictions_overview.htm)。

若要啟用預測，請以右鍵按一下（在 Mac 上，Control+按一下）該視覺效果，並選取 \[預測\] > \[顯示預測\] ，或選取 \[分析\] > \[預測\] > \[顯示預測\]。

如果不存在日期維度，您可以在檢視中包含具有整數值的維度欄位的情況下新增預測。有關詳情，請參閱[在檢視中沒有日期時進行預測](https://help.tableau.com/current/public/desktop/zh-tw/forecast_no_date.htm)。

可以使用 Tableau Desktop 的指數平滑模型預測定量時間系列資料。使用指數平滑，為最新觀察賦予的權重比舊觀察相對要多。這些模型捕獲資料的演變趨勢或季節性，並將資料外推到未來。預測是全自動的過程，不過可以進行設定。許多預測結果都將成為圖形中的欄位。

當預測顯示時，度量的未來值顯示在實際值的旁邊。

## 預測限制

不支援對多維資料來源進行預測。在 Tableau Desktop 中，只支援 Windows 中的多維資料來源。

您可以發佈包含預測的檢視，並且當您在 Web 上查看或編輯檢視時可查看預測，但是，當您在 Web 上編輯檢視時，您無法修改或新增預測。

此外，如果檢視包含任何以下內容，則無法向檢視中新增預測：

- 表計算
- 分解的度量
- 百分比計算
- 總計或小計
- 使用彙總的日期值設定精確日期

## 此區段的其他文章