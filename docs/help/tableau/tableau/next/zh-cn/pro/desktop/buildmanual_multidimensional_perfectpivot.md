---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08b3f02c1f1491f8945b68ecfc67fc1dbdddd0ad8e374a9fa1ebb8478ad2225b
title: 完善的转置
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/zh-cn/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e3accff30e09c1199ca2f484be09700d7f8fb78290f0111c6f0959e2cc83fed0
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

![按州和产品显示按市场细分的利润的图表。](/tableau/next/zh-cn/pro/desktop/zh-cn/Img/pivot1.png)