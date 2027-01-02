---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abbcc162d6195a6622b3f05ebc5f7e326448150e6a558dcceedb73479b2d63c0
title: 快速表计算
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/calculations_tablecalculations_quick.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/calculations_tablecalculations_quick.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 255506958c2288f92c482fc9abfe1c8407a0c18bca06ba2350e6d3ee959e31d0
description: Apply quick table calculations to a visualization using common default settings.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 快速表计算

快速表计算允许您使用某个常用表计算类型的最典型设置将该计算应用于可视化项。本文使用一个示例演示如何将快速表计算应用于可视化项。

您可以在 Tableau 中使用以下快速表计算：

- 汇总
- 差异
- 百分比差异
- 总额百分比
- 排名
- 百分位
- 移动平均
- 年初至今总额
- 复合增长率
- 年同比增长
- 年初至今增长

有关其中一些表计算的详细信息，请参见[表计算类型](https://help.tableau.com/current/public/desktop/zh-cn/calculations_tablecalculations_definebasic_runningtotal.htm)。

## 快速表计算与表计算有何不同？

快速表计算是可快速应用于 Tableau 中的可视化项的表计算。它们将应用于具有所选计算类型最典型设置的可视化项，因此您可以继续进行分析。对于传统表计算，您可以应用相同的设置，但是必须手动应用。

## 将快速表计算应用于可视化项

执行下面的步骤，了解如何将快速表计算应用于可视化项。

### 设置可视化项

1. 打开 Tableau Desktop，连接到 Tableau 附带的**“Sample - Superstore”**数据源，并导航到一个新工作表。
2. 从**“数据”**窗格中，将“Order Date”（订单日期）拖到“列”功能区。
3. 将“State”（州/省/市/自治区）拖到“行”功能区。
4. 将“Sales”（销售额）拖到“标记”卡上的“文本”。
5. 将“Profit”（利润）拖到“标记”卡上的“颜色”。
6. 在“标记”卡上，单击“标记类型”下拉列表，并选择“方块”。
    
    ![“标记”卡下拉列表：](/tableau/current/zh-cn/public/desktop/zh-cn/Img/quicktablecalc1.png)

可视化项将更新为如下所示：

![按州/省/市/自治区和年份划分的销售数据热图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/quicktablecalc2.png)

### 应用快速表计算

1. 在“标记”卡上，右键单击“SUM(Profit)”，并选择“快速表计算”\>“移动平均”。
    
    **注意**：您只能对视图中的度量执行快速表计算。
    
    字段上将出现一个三角符号，指明正在将快速表计算应用于字段。可视化项中的颜色将更新，以显示跨年度的利润移动平均值。

![快速表计算。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/quicktablecalc3.gif)

### （可选）自定义快速表计算

1. 在“标记”卡上，右键单击“Sum(Profit)”，并选择“编辑表计算”。
2. 在打开的对话框中，您可以配置以下选项：

- 计算类型
- 值的聚合方式
- 计算的运算方式（如何对计算进行寻址和分区）

有关这些选项的详细信息，请参见[表计算类型](https://help.tableau.com/current/public/desktop/zh-cn/calculations_tablecalculations_definebasic_runningtotal.htm)和[基础知识：寻址和分区](https://help.tableau.com/current/public/desktop/zh-cn/calculations_tablecalculations.htm#Basics)。

在您对计算进行更改时，可视化项将更新。将使用突出显示和编号来演示计算的运算方式。例如，在下图中，计算是针对每个州/省/市/自治区跨表进行运算的。

![“表计算”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/quicktablecalc4.png)

如果更改此设置，可视化项和突出显示的内容将更新以指明更改。

![“表计算”对话框。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/quicktablecalc5.png)

## 另请参见

[了解计算：表计算](https://help.tableau.com/current/public/desktop/zh-cn/calculations_calculatedfields_understand_types.htm#Table)

[使用表计算转换值](https://help.tableau.com/current/public/desktop/zh-cn/calculations_tablecalculations.htm)

[自定义表计算](https://help.tableau.com/current/public/desktop/zh-cn/calculations_tablecalculations_custom.htm)