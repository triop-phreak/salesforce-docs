---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 72fca9242c5b19adabc067d6214bfc5b2657c77d518074045ceaf43db0052815
title: 关于 Resource Monitoring Tool
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/rmt-intro.md
canonical_url: https://help.tableau.com/current/server/zh-cn/rmt-intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b7b1d3af9b7362c7e5eed66fc4fd8815b94faa27f7e84365af44807a14835441
description: Overview of the Tableau Resource Monitoring Tool for monitoring server health.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 关于 Tableau Resource Monitoring Tool

本文档概述了 Tableau Resource Monitoring Tool。

## 什么是 Resource Monitoring Tool？

Resource Monitoring Tool 是可用于监视 Tableau Server 的运行状况和性能的工具。它从 Tableau Server 收集数据，以提供 Tableau Server 运行状况的全面描述。使用此工具可以确定加载较慢、数据提取失败和其他关键问题的原因。若要使用 Resource Monitoring Tool，您必须在服务器上启用 Advanced Management。有关 Advanced Management 的详细信息，请参见[关于 Tableau Server 上的 Tableau Advanced Management](https://help.tableau.com/current/server/zh-cn/itm_intro.htm)。

Resource Monitoring Tool 有两个主要组件：Resource Monitoring Tool Server (RMT Server) 和代理。

- RMT Server 是整理来自 Tableau Server 的数据并通过 Web 界面提供的地方。您还可以在此处配置、监控和分析 Tableau Server 的运行状况和性能。
- 代理在 Tableau 群集中的每个节点上运行，用于监视其性能和活动。下图说明了 Tableau Server 节点和 RMT Server 之间的交互。

![说明从主服务器到节点的数据流的图表。](/tableau/current/zh-cn/server/zh-cn/Img/rmt-data-flow.png)

## 此部分中的其他文章