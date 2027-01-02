---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eee7af771d4deef5d8217da8bbbd7d582554f38e596900a73c9d49d40888b2ef
title: INCLUDE 詳細層級運算式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/calculations_calculatedfields_lod_include.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_lod_include.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e7c8a8461803fd7bbda76f4a0f6dbe726800f13f78d63b197db66c31055c0a89
description: Use INCLUDE LOD expressions to compute at a finer level and re-aggregate in the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[跳至主要內容](#main-content)

# INCLUDE 詳細層級運算式

除了檢視中的任何維度之外，INCLUDE 詳細層級運算式還將使用指定的維度計算值。

如果您想要在資料庫中以精細詳細層級計算，然後重新彙總並在檢視中以粗略詳細層級顯示，則 INCLUDE 詳細層級運算式可能非常有用。當您在檢視中新增或移除維度時，基於 INCLUDE 詳細層級運算式的欄位將隨之變更。

## 範例 1

以下 INCLUDE 詳細層級運算式計算每個客戶的總銷售額：

`{ INCLUDE [Customer Name] : SUM([Sales]) }`

將該計算放在「列」架上（以 AVG 形式彙總），並將「地區」維度放在「欄」架上時，檢視將顯示每個區域的平均客戶銷售額：

![按地區顯示每位客戶的平均銷售額的長條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calculations_lod_include_ex1.png)

如果隨後將「銷售額」量值拖到「列」架，則結果會顯示售額總和（每個區域大約介於 $390K 和 $700K 之間）與每個客戶的平均銷售額（每個區域介於 $750 和 $1100 之間）的差異：

![顯示按地區劃分的每個客戶平均銷售額與總銷售額的長條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calculations_lod_include_ex1part2.png)

## 範例 2

以下 INCLUDE 詳細層級運算式計算每個縣/市的銷售額總和：

`{ INCLUDE [State] : SUM(Sales)}`

在「列」架上直接鍵入計算，然後使用欄位的上下文功能表將彙總變更為「AVG」。產生的檢視將按省/市/自治區跨類別計算銷售額總和的平均值。

![按類別顯示平均銷售額的長條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calculations_lod_include_ex2a.png)

可透過將「Segment」（細分）新增到「欄」然後將臨時計算從「列」複製到「標籤」（使用 Ctrl + 拖動）來進一步增強檢視。在下圖中，我們也將「Segment」（細分）拖到「色彩」中，然後為審美效果而編輯了色彩。現在我們可以看到各個市/縣的平均銷售額總和在類別和細分之間如何變化。

![按細分市場和類別顯示平均銷售額的長條圖。](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calculations_lod_include_ex2.png)