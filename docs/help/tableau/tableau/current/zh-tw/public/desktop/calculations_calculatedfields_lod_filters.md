---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 979941d2d2e539444e0ef74e277f4b072c6dfa6abe61d592ef678ce78d87a7d2
title: 篩選條件和詳細層級運算式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/public/desktop/calculations_calculatedfields_lod_filters.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-tw/calculations_calculatedfields_lod_filters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: db493c4ed2b93884d967d5a22fc93389d1ddf3f8d0a036345c07eabf081aadea
description: Understand where Level of Detail expressions are evaluated in Tableau's order of filters.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[跳至主要內容](#main-content)

# 篩選條件和詳細層級運算式

Tableau 中有幾種不同種類的篩選器，它們將按以下順序從上至下執行。

![篩選器類型清單包括擷取、資料來源、內容、維度、度量和資料表計算篩選器。 ](/tableau/current/zh-tw/public/desktop/zh-tw/Img/calculations_lod_filters.png)

右側的文字顯示在此序列中的何處執行詳細層級運算式。

如果要依據資料來源建立 Tableau 資料擷取，則資料擷取篩選器（顯示為橙色）是唯一相關的篩選器。表計算篩選器（深藍色）在計算執行之後應用，因此會隱藏標記，而不篩選掉計算中使用的基礎資料。

如果您熟悉 SQL，您可以將度量篩選器想像為相當於查詢中的 HAVING 子句，並將維度篩選器想像為相當於 WHERE 子句。

FIXED 計算在維度篩選器之前套用，因此，除非您將 \[篩選器\] 架上的欄位提升到[使用內容篩選器](https://help.tableau.com/current/public/desktop/zh-tw/filtering_context.htm)，否則將會忽略這些計算。例如，假設檢視中的一個架上具有以下計算，而另一個架上有 \[州/縣/市\]：

`SUM([Sales]) / ATTR({FIXED : SUM([Sales])})`

此計算將為您提供縣/市的銷售額與總銷售額的比率。

如果隨後將 \[State\] 放在 \[篩選器\] 架上以隱藏某些縣/市，則篩選器將只會影響計算中的分子。由於分母是 FIXED 詳細層級運算式，因此它仍然會將仍在檢視中的州/縣/市的銷售額與所有州/縣/市（包括已從檢視中篩選掉的州/縣/市）的總銷售額相除。

INCLUDE 和 EXCLUDE 詳細層級運算式在維度篩選條件之後考慮。因此，如果您想將篩選條件應用於 FIXED 詳細層級運算式但不想使用上下文篩選條件，請考慮將它們改寫為 INCLUDE 或 EXCLUDE 運算式。