---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c76a55ae5400658283c035b628814d8d6c8a1efb8de902a70eb858e91e5d1675
title: 在离散和连续之间转换字段
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/datafields_typesandroles_convertdisctocont.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/datafields_typesandroles_convertdisctocont.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4db22bf9e6206c6fa35825224e50c6e5141fa29e4fe7a5d772bd856ff962eff8
description: Convert measures and date fields between discrete and continuous in Tableau.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 在离散和连续之间转换字段

您可以将度量从离散转换为连续，或从连续转换为离散。并且，您可以将日期维度和其他数值维度转换为离散或连续。有关连续和离散字段的详细信息，请参见[维度和度量（蓝色和绿色）](https://help.tableau.com/current/public/desktop/zh-cn/datafields_typesandroles.htm)。

也可参见[将度量转换为维度](https://help.tableau.com/current/public/desktop/zh-cn/datafields_typesandroles_convertdimtomeas.htm)。

## 转换度量

您可以将度量从离散转换为连续，或从连续转换为离散。单击字段并选择“离散”或“连续”。字段为连续时将显示为绿色，为离散时将显示为蓝色。

对于“数据”窗格中的度量，右键单击字段并选择“转换为离散”或“转换为连续”。字段的颜色将相应发生变化。

## 转换日期字段

您可以在离散和连续之间转换日期字段。离散日期充当标签，连续日期将有一个类似于度量的轴。

单击视图中的任何日期字段，并选择上下文菜单上的选项之一，将该字段从离散转换为连续，或从连续转换为离散。

若要转换“数据”窗格中的日期字段（并因此确定在将该字段拖到视图中时的默认结果），请右键单击该字段并选择“转换为离散”或“转换为连续”。

## 使用“放置字段”对话框

在某些用例中，作为一种快捷方式，您可以右键单击将字段从“数据”窗格拖动到视图中（在 Mac 上按住 Option 并拖动）。这将打开“放置字段”对话框，其中包含该字段的各种形式。可用的选项取决于所拖动字段的数据类型。此对话框的主要目的是选择聚合，但也可能提供从维度更改为度量或在连续和离散之间进行选择的选项。

![](/tableau/current/zh-cn/public/desktop/zh-cn/Img/dropfield_string.png "字符串维度的“放置字段”对话框")

选择您想要使用的选项，然后单击“确定”以完成拖动操作。