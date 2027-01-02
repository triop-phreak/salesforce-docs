---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da69cadc0fdef4fbfa312946516670795ce326d18bdd72fb98e793ef833adfb3
title: 语言和区域设置
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6d96803a1b6d04868ae17bb923bd1df137b0bee159d945634d840c8ef7ab7464
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 语言和区域设置

若要配置日期和数字格式，请选择“文件”\>“工作簿区域设置”。默认情况下，区域设置已设置为“自动”，这意味着区域设置将与打开工作簿时的区域设置一致。如果您制作将以多种不同语言显示的工作簿，并希望日期和数字相应进行更新，则此功能十分有用。在选择一种特定区域设置时，无论是谁打开工作簿，该工作簿都不会发生改变。

Tableau 按顺序检查以下内容以确定工作簿区域设置：

1. 工作簿区域设置（显式设置）
2. Windows 区域设置或 Mac 语言
3. Tableau 语言

如果未设置以上任何内容，则工作簿区域设置默认为英语。

## 周日排序

您应该设置工作簿区域设置，以便 Tableau 可以按正确的时间顺序对一周中的几天进行排序。否则，Tableau 按字母顺序对日名称进行排序。如果区域设置适合，您可以手动对一周中的几天进行排序。请参阅[在可视化项中对数据进行排序](https://help.tableau.com/current/public/desktop/zh-cn/sortgroup_sorting_computed_howto.htm)。