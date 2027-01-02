---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 75cf1b4807d1ca5c685c6e3590f20bce6824625b63a21adf134781d21528fdb8
title: 堆疊標記
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/viewparts_marks_stacking.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/viewparts_marks_stacking.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 47b27f7dae2fa5a0c5c93bc863b90e375d67e1539ad352711ed972ed57a82738
description: Understand how marks are stacked along a numeric axis.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 堆疊標記

當資料檢視中包含數位軸時適合使用堆疊標記。也就是說，至少已將一個度量放在 \[列\] 或 \[欄\] 架上。堆疊的標記沿軸合併繪製。未堆疊的標記沿軸單獨繪製。也就是說，它們是重疊的。

堆疊標記尤其適用於橫條圖，因此 Tableau 自動堆疊條。您可能發現堆疊標記對於線等其他標記同樣非常適用。

透過選取 \[分析\] \> \[堆疊標記\] 功能表項目，您可以在任何給定檢視中控制標記是堆疊還是重疊。

您可以允許 Tableau 自動選取是否堆疊標記，或者您可以指定 \[開啟\] 或 \[關閉\] 。預設設定為 \[自動\] 。處於自動模式時， \[堆疊標記\] 功能表將顯示堆疊的標記是開啟還是關閉。

如果在 \[堆疊標記\] 功能表上選取 \[開啟\] 或 \[關閉\] ，則會切換到手動模式。無論如何修改檢視，您的選取將保持不變。

堆疊標記的範例如下。

## 範例：堆疊條

請看下面顯示的堆疊條檢視。它是透過將一個維度放置在 \[欄\] 架，將一個度量放置在 \[列\] 架，並按維度對資料進行顏色編碼（即，將維度放置在 \[標記\] 卡的 \[顏色\] 上）進行建立的。

![按客戶細分市場和運輸模式劃分的利潤堆疊橫條圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/stackmarks_4.png)

## 範例：堆疊線

請看下面顯示的資料檢視。它是透過將一個日期維度放置在 \[欄\] 架，將一個度量放置在 \[列\] 架，並按維度對資料進行顏色編碼（即，將維度放置在 \[標記\] 卡的 \[顏色\] 上）進行建立的。因為標記類型是線，所以不會自動堆疊標記。而是獨立于水準軸進行繪製。

![按客戶細分市場劃分的利潤折線圖。](/tableau/current/zh-tw/pro/desktop/zh-tw/Img/stackmarks_2.png)