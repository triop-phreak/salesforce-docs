---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8dce2ff429fc620538acbaed4ce243cf448ff0ce3e055e2b28c7f3554c279c8
title: 完善的转置
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1733a738dbf7067c4652883adfb57171debdc0776e6c101f854d997e9e4e74cc
description: Understand perfect pivoting to work with cube hierarchy levels across worksheet shelves.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 完善的转置

**注意**：以下内容仅适用于某些多维数据源。

在 Tableau 中，完善的数据透视指通过以下方式使用分层结构：

- 使用各种详细级别，包括跳过的级别（例如，“国家/地区”和“城市”，而不包含“省/市/自治区”）。
- 同时在不同工作表功能区上使用不同详细级别（例如，在“列”功能区上使用“Product Family”，在“颜色”功能区上使用“Product Department”）。
- 不按顺序使用各种详细级别（例如，“季度”在“年份”之前）。

例如，在以下视图中，“Market”分层结构进行了细分，从而在“行”中显示“Sate”级别，在“颜色”中显示“Region”级别。

![按州和产品显示按市场细分的利润的图表。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/pivot1.png)