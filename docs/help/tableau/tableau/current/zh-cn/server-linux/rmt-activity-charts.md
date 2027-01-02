---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cd984137feaeea34a6483bae022d233f382d9aa0dc9eca060f654bccde6d7bd5
title: Tableau Resource Monitoring Tool 活动页面
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-activity-charts.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-activity-charts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4d8ebf641fa2041c44bb9a86d64ab074cc64f063c09bd556dc8c2da57c25f8e7
description: Understand the Resource Monitoring Tool activity pages and performance metrics.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Resource Monitoring Tool 活动页面

Tableau Resource Monitoring Tool 包括可帮助您监控和分析各种性能指标（例如硬件资源使用情况、用户活动和 Tableau Server 进程的状态）的仪表板。它们可用于识别性能瓶颈和 Tableau Server 的整体运行状况。

本主题描述**“活动”**页面上的信息。活动页面为**“性能”**页面上的图表所显示内容提供了更高级别的详细信息。这些仪表板上的筛选器选择会转移到另一个仪表板上，因此您可以在尝试识别任何性能问题时看到对应的信息。

活动页面包含有关以下内容的详细信息：

- VizQL 会话
- 后台任务
- 数据查询
- 视图加载
- 最慢的视图

![Tableau Resource Monitoring Tool 活动选项卡。](/tableau/current/zh-cn/server-linux/zh-cn/Img/rmt-activity-tabs.png)

## VizQL 会话

显示所选时间范围内所有 VizQL 会话的列表。VizQL 会话是用户与 Tableau Server 上的工作簿进行的一组交互。

单击会话 ID 可查看摘要图表和更多详细信息，例如会话期间发出的请求、请求持续时间和相关工作簿会话。您还可以查看任何相关数据查询、已报告的事件以及筛选到与 VizQL 会话时间范围相同的时间段的环境活动。

## 后台任务

显示所选时间范围内所有后台任务的列表。

单击任务的开始时间以查看有关后台任务的更多详细信息，包括一个摘要，其中显示完成任务所用的时间与完成类似任务所用的平均持续时间的比较。您还可以查看已报告的任何相关事件以及运行此任务期间的整体环境活动。

单击站点名称可查看有关站点的详细信息，包括该站点上每个项目的工作簿、视图和 VizQL 会话的数量。

## 数据查询

显示所选时间范围内所有数据查询的列表。

单击查询可查看查询性能详细信息、完整查询文本和连接详细信息。

## 视图加载

向您显示选定时间范围内呈现的视图列表。

**“加载时间严重性类别”**筛选器允许您筛选加载时间比正常预期多得多的视图。这使用了在**“慢速视图加载请求”**图表上使用的相同基准概念和比较。基准是通过计算特定工作簿呈现的前 10 次的中值来建立的。建立基准后，以后每次呈现相同的工作簿时，都会将加载工作簿所需的时间与其自己的基准进行比较。

加载时间严重性的类别如下：

- **正常：**<=2 倍基准
- **长：**\>=2 倍基准
- **很长：**\>=4 倍基准
- **失败：**加载失败或导致错误
- **处理中：**基准计算正在进行中，尚未建立。

## 慢速视图

按降序显示花费时间最长的所有视图的列表。此列表基于平均加载持续时间，而不是与基准的比较。您可以通过按持续时间、发布者、站点或特定视图筛选来缩小此列表的范围。

- 单击视图以查看有关加载时间的更多详细信息。您还可以查看已报告的任何相关事件以及此任务运行期间的整体环境活动。
- 单击工作簿以查看有关特定工作簿的更多详细信息。

## 谁可以执行此操作

任何 Resource Monitoring Tool 用户都可以查看图表。

## 相关主题

- [使用 Tableau Resource Monitoring Tool 监视 Tableau Server 性能](https://help.tableau.com/current/server-linux/zh-cn/rmt-charts.htm)
- [Tableau Resource Monitoring Tool 性能图表](https://help.tableau.com/current/server-linux/zh-cn/rmt-performance-charts.htm)
- [Tableau Resource Monitoring Tool 内容页面](https://help.tableau.com/current/server-linux/zh-cn/rmt-content-pages.htm)