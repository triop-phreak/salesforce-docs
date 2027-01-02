---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4e4c7852c286ed60d71ca1fa12a051bfc2261a6a4d3e36fec7452165e6e3da5
title: 完善的資料透視
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/zh-tw/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6505f01243e6e10861e9ac67aba3393fe600f407ec625f5c9b5f90f20c145cdf
description: Understand perfect pivoting to work with cube hierarchy levels across worksheet shelves.
products:
  - Tableau Desktop
---
[跳至主要內容](#main-content)

# 完善的資料透視

**附註**：以下內容僅適用於某些多維資料來源。

在 Tableau 中，完善的資料透視指透過以下方式使用階層：

- 使用各種詳細資料層級，包括跳過的層級（例如， \[國家/地區\] 和 \[城市\] ，而不包含 \[市/縣\] ）。
- 同時在不同工作表架上使用不同詳細資料層級（例如，在 \[欄\] 架上使用 \[Product Family\] ，在 \[色彩\] 架上使用 \[Product Department\] ）。
- 不按順序使用各種詳細資料層級（例如， \[季度\] 在 \[年份\] 之前）。

例如，在以下檢視中， \[Market\] 階層進行了細分，從而在 \[列\] 中顯示 \[Sate\] 層級，在 \[色彩\] 中顯示 \[Region\] 層級。

![按州和產品顯示利潤並按市場細分的圖表。](/tableau/next/zh-tw/pro/desktop/zh-tw/Img/pivot1.png)