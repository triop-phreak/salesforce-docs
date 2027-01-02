---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e6140a9253ec29a61a06663bdf693031b8f205780aaa1c0d43c359889bc974e
title: Tableau Resource Monitoring Tool 性能图表
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-performance-charts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-performance-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 380a9ed92ef99e187c9a47e0a734b5d94d876fdcf0a6ae2dca52921fb6b68635
description: Understand the Resource Monitoring Tool performance charts and dashboards.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Resource Monitoring Tool 性能图表

Tableau Resource Monitoring Tool 包括可帮助您监控和分析各种性能指标（例如硬件资源使用情况、用户活动和 Tableau Server 进程的状态）的仪表板。它们可用于识别性能瓶颈和 Tableau Server 的整体运行状况。

本主题介绍**“性能”**页面上的图表相关信息。性能页面提供 Tableau Server 整体运行状况的仪表板视图，包括以下选项卡：

1. **环境：**特定于所选环境的性能指标的仪表板。
2. **服务器：**侧重于硬件资源指标。
3. **见解：**突出显示最慢的视图和最长的数据提取刷新。
4. **状态：**Tableau Server 进程状态。有关节点上每个进程的信息，无论它们是活动的、忙碌的还是关闭的。这类似于您可能在 Tableau Server 的“设置”页面上看到的内容。

![Tableau Server 中的性能下拉菜单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/rmt-perf-charts-tabs.png)

## “环境”选项卡

环境选项卡上的图表为您提供了 Tableau Server 运行状况的整体视图。

- 页面左侧有与资源相关的指标：“性能”、“Tableau 进程”和“后台任务”。
- 右侧图表侧重于用户活动和影响：“并发用户”、“慢速视图加载请求”和“总视图加载请求”。

> [!TIP]
> 
> **导航提示：**  
> 在页面的左上角，您可以选择应用于此页面上所有图表的时间线。您还可以通过选择特定图表的一部分（范围选择）来选择时间范围。  
> \- 当您在硬件性能和后台任务图表中进行范围选择时，时间线将充当此选项卡上所有图表的筛选器。  
> \- 当您在慢速视图加载和用户活动图表中进行范围选择时，您将被自动导航到“活动”页面，该页面提供了所选时间范围的更多详细信息。

### “性能”图表

此图表上的信息向您显示每个 Tableau Server 节点的硬件资源的整体运行状况和使用情况。此图表中包含的硬件资源有 CPU、内存、磁盘队列和网络。

**注意：**对于在 Linux 上运行的 Tableau Server，网络信息不可用且当前不受支持。

### “Tableau 进程”图表

使用此图表可获取有关特定节点和该节点上运行的进程的更多详细信息。**从 2021.4 开始**，几乎所有 Tableau Server 进程都会被跟踪，但有一些例外，例如群集控制器和配置在 Tableau Server 群集外部的进程，例如外部存储库、外部文件存储和独立网关。此图表允许您识别在特定节点上推动 CPU 或内存利用率的进程。该图表会动态更新以突出显示选定时间段内在节点上使用最多资源的前十个进程。

**注意：**RMT Server 无法捕获某些 Tableau Server 子进程，如 tabprotosrv、postgres 和 gateway，这可能会导致性能图表与 Tableau 进程图表中所有值的总和之间出现明显差异。

### “后台任务”图表

该图表是后台任务量的概览，按任务类型分类。使用切换按钮查看任务总数、这些任务的平均持续时间，以及显示所选时间段运行时间的直方图。这可能是一种快速深入查看哪些任务需要很长时间运行的方法。

### “并发用户”图表

此图表显示在所选时间段内发送请求的用户数。

**注意：**当您选择此图表的一部分时，它会自动将您带到相关活动页面并显示该特定时间段的信息。

### “慢速视图加载请求”图表

此图表使用为每个视图建立的**基准**，然后使用它来比较呈现该视图所需的时间，以确定该视图是否比预期花费的时间更长。

**在版本 2021.4 中**，基准是通过计算特定工作簿成功呈现的前 10 次的中值来建立的。

**在版本 2021.4.1**及更高版本中，基准是通过计算特定工作簿成功呈现 50 次的第 95 个百分位来建立的。

建立基准后，以后每次呈现相同的工作簿时，都会将加载工作簿所需的时间与其基准进行比较。根据渲染视图所花费的时间是在预期范围内还是在不同程度上超出预期范围，它们分为以下几类：

- **正常：**<=2 倍基准
- **长：**\>=2 倍基准
- **很长：**\>=4 倍基准
- **失败：**加载失败或导致错误

此基准和比较仅适用于视图的初始呈现。它确实适用于筛选所选内容等后续操作。此外，当您发布工作簿的新版本时，它会触发基准的重新计算。

**注意：**当您选择此图表的一部分时，它会自动将您带到相关活动页面并显示该特定时间段的信息。

如需详细了解如何使用此图表并调查视图呈现性能，请参见[调查慢速视图加载请求](https://help.tableau.com/current/server-linux/zh-cn/rmt-slow-view-load-requests.htm)。

### “总视图加载请求”图表

此图表让您对一段时间内呈现了多少视图有一个总体感觉。此图表可用于评估特定事件的影响范围。

**注意：**当您选择此图表的一部分时，它会自动将您带到相关活动页面并显示该特定时间段的信息。

## “服务器”选项卡

此选项卡上的图表提供了**“环境”**选项卡上**“性能”**图表的更详细视图。

## “见解”选项卡

### 最慢的视图

此图表显示按平均视图加载持续时间排序的最慢的视图。橙色点指示器表示该视图的最长加载持续时间。此处表示的时间段是可用数据的全部范围，默认为 2 周。

### 最长数据提取刷新

此图表显示按持续时间排序的最慢的“刷新数据提取”任务。数据源数据提取和工作簿数据提取均会被考虑在内。可通过其名称旁边的图标来区分它们。此处表示的时间段是可用数据的全部范围，默认为 2 周。

## “状态”选项卡

此选项卡列出 Tableau Server 进程及其在 Tableau Server 群集的每个节点上的状态。这不包括在 Tableau Server 群集外部配置的 Tableau Server 进程，例如外部存储库、外部文件存储和独立网关。

## 谁可以执行此操作

任何 Resource Monitoring Tool 用户都可以查看图表。

## 相关主题

- [使用 Tableau Resource Monitoring Tool 监视 Tableau Server 性能](https://help.tableau.com/current/server-linux/zh-cn/rmt-charts.htm)
- [Tableau Resource Monitoring Tool 活动页面](https://help.tableau.com/current/server-linux/zh-cn/rmt-activity-charts.htm)
- [Tableau Resource Monitoring Tool 内容页面](https://help.tableau.com/current/server-linux/zh-cn/rmt-content-pages.htm)