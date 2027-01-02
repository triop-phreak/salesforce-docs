---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 58a8a58eb9a460384f0dcd749852ff066638dcc0dc1c477c837c1531045a692e
title: 堆叠标记
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/viewparts_marks_stacking.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/viewparts_marks_stacking.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0001016e4cfcc60cdf418cada7cfb7453399459101dd69c8039398f163400de0
description: Understand how marks are stacked along a numeric axis.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 堆叠标记

当数据视图中包含数字轴时适合使用堆叠标记。也就是说，至少已将一个度量放在“行”或“列”功能区上。堆叠的标记沿轴合并绘制。未堆叠的标记沿轴单独绘制。也就是说，它们是重叠的。

堆叠标记尤其适用于条形图，因此 Tableau 自动堆叠条。您可能发现堆叠标记对于线等其他标记同样非常适用。

通过选择“分析”\>“堆叠标记”菜单项，您可以在任何给定视图中控制标记是堆叠还是重叠。

您可以允许 Tableau 自动选择是否堆叠标记，或者您可以指定“打开”或“关闭”。默认设置为“自动”。处于自动模式时，“堆叠标记”菜单将显示堆叠的标记是打开还是关闭。

如果在“堆叠标记”菜单上选择“打开”或“关闭”，则会切换到手动模式。无论如何修改视图，您的选择将保持不变。

堆叠标记的示例如下。

## 示例：堆叠条

请看下面显示的堆叠条视图。它是通过将一个维度放置在“列”功能区，将一个度量放置在“行”功能区，并按维度对数据进行颜色编码（即，将维度放置在“标记”卡的“颜色”上）进行创建的。

![按客户细分和装运模式划分的利润堆叠条形图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/stackmarks_4.png)

## 示例：堆叠线

请看下面显示的数据视图。它是通过将一个日期维度放置在“列”功能区，将一个度量放置在“行”功能区，并按维度对数据进行颜色编码（即，将维度放置在“标记”卡的“颜色”上）进行创建的。因为标记类型是线，所以不会自动堆叠标记。而是独立于水平轴进行绘制。

![按客户细分划分的利润折线图。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/stackmarks_2.png)