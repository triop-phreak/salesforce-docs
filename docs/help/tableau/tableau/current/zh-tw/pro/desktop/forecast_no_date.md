---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c65c88265033a26566d45f1dbf8acca1f8e75d78fb0fc3eaa655352d8a72f1ec
title: 在檢視中沒有日期時進行預測
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/forecast_no_date.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/forecast_no_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 890faa873cb85a3f143a0a89a488a629df9173f079c037724e99ba33cdd57fff
description: Understand how Tableau forecasts when no date dimension is in the view.
products:
  - Tableau Desktop
  - Tableau Public
---
[跳至主要內容](#main-content)

# 在檢視中沒有日期時進行預測

如果檢視中沒有有效日期，Tableau 將在檢視中查找具有整數值的維度。如果它找到此類維度，則會使用該維度來預測檢視中度量的其他值。與日期一樣，如果選取某個整數維度來對要預測的度量進行排序，則不再會使用該維度來對資料分區。如果有多個此類整數維度，Tableau 將按此順序進行：

- \[欄\] 架上的整數維度。如果有多個此類維度，它將使用第一個維度（架上最左側的維度）。
- \[列\] 架上的整數維度。
- \[頁面\] 架上的整數維度。
- \[標記\] 卡上的整數維度。

當 Tableau 使用整數維度進行預測時， \[預測選項\] 和 \[預測描述\] 對話方塊將自動指定預測按週期彙總：

![對話方塊，其中包含設定預測持續時間、來源資料彙總和預測模型的選項。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/forecast_integer1.png)