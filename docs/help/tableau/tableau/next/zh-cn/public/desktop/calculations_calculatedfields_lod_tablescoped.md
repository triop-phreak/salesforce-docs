---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b825512c9477d2c96ecb0ed155922e8370fcba2505bc8b5cef5d39452a4c01a6
title: 表范围详细级别表达式
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/public/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/zh-cn/calculations_calculatedfields_lod_tablescoped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee548da107a5bacb968423f01468d0b243ed8c55caf23f27e8bbb3f34aa55892
description: Understand table-scoped LOD expressions that compute across the whole table without scoping keywords.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[跳转到主要内容](#main-content)

# 表范围详细级别表达式

可以在不使用任何定界关键字的情况下在表级别定义详细级别表达式。例如，以下表达式返回整个表的最小（最早）订单日期：

`{MIN([Order Date])}`

这相当于没有维度声明的 FIXED 详细级别表达式：

`{FIXED : MIN([Order Date])}`