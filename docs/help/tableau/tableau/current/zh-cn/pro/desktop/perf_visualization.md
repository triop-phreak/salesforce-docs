---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b84df18ea038d044c5b52ad02d904ff85bd386249efba652ce4318d311391e8
title: 加快可视化项的速度
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/perf_visualization.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/perf_visualization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fa6370ddb81725c9292c0e01fa787213ba1a0da54a5118404fec54635a02654b
description: Make visualizations faster by reducing scope, filters, and marks.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 加快可视化项的速度

您做了大量的工作以制作您的可视化项 - 视图、仪表板或故事 - 阐明一个观点或讲述一个故事。您不想在等待加载可视化项时失去您的受众群体。通过遵循本主题中的准则，您可以提高可视化项的速度。

## 缩小范围

无论您是创建视图、仪表板还是故事，往往会将很多信息打包到您的可视化项中，因为向视图添加更多字段和计算以及向工作簿添加更多工作表非常轻松。但结果是呈现可视化项可能会变得越来越慢。

请记住，每个工作表都会针对数据运行一个或多个查询，所以工作表越多，呈现可视化项需要的时间就越长。

利用 Tableau 旨在为您的用户提供交互式可视化项这一事实，如果可以的话，请将数据分配给多个可视化项。设计您的可视化项时要讲究策略 - 工作表和数据源越少，可视化项的执行速度就越快。

## 限制视图中显示的筛选器数

视图中所显示的筛选器（以前称为快速筛选器）是 Tableau 的非常强大的一项功能，您可以使用此功能为您的用户创建大量的交互式可视化项。查看以下屏幕截图中右边突出显示的筛选器：

![“选定值”筛选器。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/perf_interactive_filters.png)

将交互式筛选器添加到视图时，视图中的每个筛选器都需要一个查询以填充选项。如果您将大量的交互式筛选器添加到您的仪表板，则可能会导致仪表板需要较长时间来呈现。

而且，如果您对筛选器使用“显示相关值”，那么每次更改其他筛选器时，筛选器都需要一个查询以更新显示的值。请慎用此功能。

## 减少视图上的标记数量

虽然对“太多标记”的定义没有严格的规定，但是一定要知道更多标记意味着需要更多的处理能力和内存来呈现它们。通过查看 Tableau Desktop 窗口左下角的状态栏，您可以找到标记的数量。注意大型交叉表和具有复杂的自定义多边形的地图。请记住，视图上的数据点太多也可能会造成信息过多，从而减少视觉分析价值。

若要避免此问题，请编译相关视图并将它们与动作筛选器连接，以便在您浏览数据时，可以从概览视图转到粒度更细的视图。确保从“详细信息”功能区中移除任何不需要的维度。您也可以尝试在不同类型的视图中显示您的数据以了解最有效的信息。

## 缩放而不筛选

当用户放大具有大量标记的可视化项时，Tableau 不会筛选出您看不见的标记。变化的是数据视图，而不是标记总数。如果只需要数据的一个子集，请筛选掉不需要的数据。