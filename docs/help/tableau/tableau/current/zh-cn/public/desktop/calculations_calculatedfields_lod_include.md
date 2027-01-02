---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6077a6c180a89a1f568fc24867a9fc6cf88397ec641a892df555b31cf3b3fbb
title: INCLUDE 详细级别表达式
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/calculations_calculatedfields_lod_include.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/calculations_calculatedfields_lod_include.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0d7ed132b32293020bb8d80ff91d2b81d15879246828e70c3715743577d3ffa0
description: Use INCLUDE LOD expressions to compute at a finer level and re-aggregate in the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[跳转到主要内容](#main-content)

# INCLUDE 详细级别表达式

除了视图中的任何维度之外，INCLUDE 详细级别表达式还将使用指定的维度计算值。

如果您想要在数据库中以精细详细级别计算，然后重新聚合并在视图中以粗略详细级别显示，则 INCLUDE 详细级别表达式可能非常有用。当您在视图中添加或移除维度时，基于 INCLUDE 详细级别表达式的字段将随之更改。

## 示例 1

以下 INCLUDE 详细级别表达式计算每个客户的总销售额：

`{ INCLUDE [Customer Name] : SUM([Sales]) }`

将该计算放在“行”功能区上（以 AVG 形式聚合），并将 \[Region\] 维度放在“列”功能区上时，视图将显示每个区域的平均客户销售额：

![显示按地区划分的每位客户的平均销售额的条形图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calculations_lod_include_ex1.png)

如果随后将“\[Sales\]（销售额）”度量拖到“行”功能区，则结果将阐明总销售额（每个区域大约介于 $390K 和 $700K之间）与每个客户的平均销售额（每个区域介于 $750 和 $1100 之间）的差异：

![每位顾客的平均销售额和各地区总销售额的条形图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calculations_lod_include_ex1part2.png)

## 示例 2

以下 INCLUDE 详细级别表达式计算每个州/省/市/自治区的销售额总和：

`{ INCLUDE [State] : SUM(Sales)}`

在“行”功能区上直接键入计算，然后使用字段的上下文菜单将聚合更改为“AVG”。生成的视图将按省/市/自治区跨类别计算销售额总和的平均值。

![显示按类别划分的平均销售额的条形图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calculations_lod_include_ex2a.png)

可通过将“\[Segment\]”（细分）添加到“列”然后将临时计算从“行”复制到“标签”（使用 Ctrl + 拖动）来进一步增强视图。在下图中，我们也将“Segment”（细分）拖到了“颜色”中，然后为审美效果而编辑了颜色。现在我们可以看到各个州的平均销售额总和在类别和细分之间如何变化。

![显示按细分市场和类别划分的平均销售额的条形图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/calculations_lod_include_ex2.png)