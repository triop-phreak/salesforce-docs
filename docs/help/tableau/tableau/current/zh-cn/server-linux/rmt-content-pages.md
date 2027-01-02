---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb85a9a2f4129f701e309ce3d6662e7d8362b0be57d4be88cc9b98d4c79c15ae
title: Tableau Resource Monitoring Tool 内容页面
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/rmt-content-pages.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/rmt-content-pages.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 873aa910439390af31de483d21c306724fb2b911ef046ca1dd28af0b841cf1c4
description: Understand the Resource Monitoring Tool content pages for sites and workbooks.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Resource Monitoring Tool 内容页面

Tableau Resource Monitoring Tool 包括可帮助您监控和分析各种性能指标（例如硬件资源使用情况、用户活动和 Tableau Server 进程的状态）的仪表板。它们可用于识别性能瓶颈和 Tableau Server 的整体运行状况。

本主题介绍**“内容”**页面上的图表相关信息。此页面是查看特定内容项详细信息的主要方式。当您需要调查特定工作簿或视图的性能时，这是一个有用的起点。

内容页面包含有关以下各项的详细信息：

- Tableau 站点
- 每个 Tableau 站点中的项目
- 工作簿
- 视图

您可以查看与项目、工作簿或视图相关的 VizQL 会话、数据查询的性能指标。您还可以查看特定于工作簿或视图的任何相关事件。

![Tableau Resource Monitoring Tool 内容菜单。](/tableau/current/zh-cn/server-linux/zh-cn/Img/rmt-content-page-tabs.png)

## 站点

向您显示 Tableau Server 环境中的站点列表，包括项目、工作簿和 VizQL 会话的总数。

## 项目

向您显示站点上所有项目的列表。单击项目以查看所有工作簿、视图和相关 VizQL 会话以及数据查询的列表。

## 工作簿

向您显示站点上所有工作簿的列表。单击工作簿以查看加载时间、VizQL 会话信息、相关数据查询以及任何特定于此工作簿的已报告事件。

## 视图

向您显示站点上所有视图的列表。单击视图以查看视图的加载时间、VizQL 会话信息、相关数据查询以及特定于视图的任何已报告事件。

## 谁可以执行此操作

任何 Resource Monitoring Tool 用户都可以查看图表。

## 相关主题

- [使用 Tableau Resource Monitoring Tool 监视 Tableau Server 性能](https://help.tableau.com/current/server-linux/zh-cn/rmt-charts.htm)
- [Tableau Resource Monitoring Tool 性能图表](https://help.tableau.com/current/server-linux/zh-cn/rmt-performance-charts.htm)
- [Tableau Resource Monitoring Tool 活动页面](https://help.tableau.com/current/server-linux/zh-cn/rmt-activity-charts.htm)