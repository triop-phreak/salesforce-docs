---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f783c26085f7ec5a614eff2e23609b91b7e6f2b292b0d57a47dc631b140917e
title: 语言和区域设置
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: eb3f5670648f86d3cb908c2b7321fcce6ac4e44ad9970515bb8abaa3541a2f5f
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 语言和区域设置

Tableau Desktop 已本地化为多种语言。

当您首次运行 Tableau 时，它可识别您的计算机区域设置，并使用支持的相应语言。如果您使用不支持的语言，则应用程序默认使用英语。

## 设置语言

可通过从顶部菜单中选择“帮助”\>“选择语言”配置 Tableau 以显示用户界面（菜单、消息等）语言。在更改此设置后，必须重新启动应用程序才能使更改生效。无需针对每个工作簿来更改此设置。

![用于选择语言设置的“帮助”菜单。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/desktop_help_language_menu.png)

## 设置区域

若要配置日期和数字格式，请选择“文件”\>“工作簿区域设置”。默认情况下，区域设置已设置为“自动”，这意味着区域设置将与打开工作簿时的区域设置一致。如果您制作将以多种不同语言显示的工作簿，并希望日期和数字相应进行更新，则此功能十分有用。在选择一种特定区域设置时，无论是谁打开工作簿，该工作簿都不会发生改变。

Tableau 按顺序检查以下内容以确定工作簿区域设置：

1. 工作簿区域设置（显式设置）
2. Windows 区域设置或 Mac 语言
3. Tableau 语言

如果未设置以上任何内容，则工作簿区域设置默认为英语。

## 周日排序

您应该设置工作簿区域设置，以便 Tableau 可以按正确的时间顺序对一周中的几天进行排序。否则，Tableau 按字母顺序对日名称进行排序。如果区域设置适合，您可以手动对一周中的几天进行排序。请参阅[在可视化项中对数据进行排序](https://help.tableau.com/current/pro/desktop/zh-cn/sortgroup_sorting_computed_howto.htm)。