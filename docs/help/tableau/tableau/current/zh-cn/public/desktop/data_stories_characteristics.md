---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc15235c9206fff69c6230c50148e22e7ee8af202ec5ae3413282262b87bcf25
title: 配置 Tableau 数据故事设置：特征
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/data_stories_characteristics.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/data_stories_characteristics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 724d49cf76e31136b1d3d1614b2b083ec512cf4674d8a329ef4bbfdcc4c72460
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 配置 Tableau 数据故事设置：特征

**Tableau 数据故事的重要变化**

Tableau 数据故事将于 2025 年 1 月 (2025.1) 在 Tableau Desktop、Tableau Cloud 和 Tableau Server 中停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见[由 Tableau AI 支持的 Tableau Pulse 如何重塑数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-ai)。

在您的 Tableau 数据故事中，您可以配置特征设置来为您的数据提供上下文，从而获得更有洞察力的故事。例如，在您的故事中，您可以指定在销售情境中，数字越大越好。但在客户投诉情境中，更高的数字是不好的。

## 使用维度和度量特征

您的故事和数字格式会根据度量值进行调整。默认情况下，您的故事作者都以数字形式测量值，您的故事不会执行任何额外的计算或应用任何特殊的呈现规则。

1. [将 Tableau 数据故事添加到仪表板](https://help.tableau.com/current/public/desktop/zh-cn/data_stories_create.htm)。
2. 从仪表板中，单击“数据故事”对象左上角的“设置”图标。
3. 在“数据故事”对话框中，单击“特征”选项卡。
4. 配置格式设置，例如数字类型、小数位和负值。
5. 单击“保存”。

## 了解有关度量特征的详细信息

### 格式设置

如果将值的格式设置为“百分比”，那么故事会写出百分比差异，而不是像故事中数字值那样的百分比变化。当您在“特征”选项卡中将数字格式设置为“百分比”时，数据故事会将数字的值乘以 100，以创建在您的故事中显示的百分比。

如果值的格式设置为“货币”，那么您可以指定您的首选货币。您还可以指定您希望如何设置大值（大于一百万的数字）的格式，例如“$1.3 million”而不是“$1,300,000.00”。

对于“数字”和“货币”，您可以指定您希望如何写出大值和负值。如果您选择将负值写在括号中，当负值写在括号中时，您可能会在故事中看到嵌套括号。

当您选择“数字”格式时，您还可以指定是否要在故事中拼写小于或等于 10 的数字（而不是使用数字）。

对于小数位，“动态”为默认选项。这意味着故事会根据数字的大小四舍五入到不同的小数位。如果百分比值小于 10，则该数字有两位小数。如果百分比值大于 10，则数字四舍五入到最接近的整数。您还可以指定要使用的小数位数，将在整个故事中一致地使用该小数位数。

### 内容

您可以为较大的值赋予意义。例如，较大的销售额值是好的，但较大的损失值是不好的。

此外，您可以选择如何按总和或平均值聚合值。最佳做法是选择您在可视化项中使用的相同聚合方法。对于比率度量，选择“平均值”，然后通过选择该比率度量的分量度量来定义比率。作为比率组成部分的度量必须是可累加的。

![“设置”菜单将打开到“特征”选项卡，聚合设置为平均值，比率打开，并为利润和销售创建一个比率。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/data_stories_ratio.png)

对于累积度量（仅适用于连续故事），选择**“总和”**，然后指定度量已经是累积的。连续故事描述了整个系列的度量总计。

### 排序

若要对维度值进行排序，请单击向上/向下箭头图标以根据维度中最早或最新的时间值进行排序。

**注意：**维度值排序仅适用于连续故事。