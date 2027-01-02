---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d2078134c0e6a4c45696836471a533e76983abde25b8afd868c7ea75d5252a7
title: 表範圍詳細資料層級運算式
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/pro/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-tw/calculations_calculatedfields_lod_tablescoped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6b2c7e963f1068795c1d768794fb92e4635f81fdd64876d43f08e53b15cb996a
description: Understand table-scoped LOD expressions that compute across the whole table without scoping keywords.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[跳至主要內容](#main-content)

# 表範圍詳細資料層級運算式

可以在不使用任何定界關鍵字的情況下在表層級定義詳細層級運算式。例如，以下運算式返回整個表的最小（最早）訂單日期：

`{MIN([Order Date])}`

這相當於沒有維度宣告的 FIXED 詳細層級運算式：

`{FIXED : MIN([Order Date])}`