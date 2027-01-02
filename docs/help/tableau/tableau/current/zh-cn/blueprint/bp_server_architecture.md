---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d7c291f05f6af9baa54af295b9632526e9bb6c64b51c0336832f2af33f7b5890
title: Tableau 平台架构
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_server_architecture.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_server_architecture.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e8dc4aa7b89204635fda4d6e0ce33e75feb54361579c89923437f252bac153ab
description: Blueprint overview of the Tableau platform architecture for Tableau Server and Tableau Cloud.
---
[跳转到主要内容](#main-content)

# Tableau 平台架构

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

## Tableau Server

Tableau Server 为您的用户提供了一个全方位的现代分析平台。Tableau 的架构十分灵活，让您在几乎任何位置都能运行该平台。您可以将 Tableau Server 安装在本地、您的私有云或数据中心、Amazon EC2、Google Cloud Platform、MS Azure 或阿里云中。Tableau Server 还可以在虚拟化平台上运行。

多个 Server 进程协同工作，可以在各个层级提供服务。如需了解各个进程如何协同工作，请参阅 Tableau Public 上的 [Tableau Server 进程](https://public.tableau.com/zh-cn/s/profile/technical.product.marketing#!/vizhome/TableauServerProcessScenarios/ServerArchitectureFlow?publish=yes)。由于 Tableau Server 与您的 IT 基础架构中的很多组件集成在一起，因此一定要了解 Tableau Server 与您的 IT 基础架构是如何集成的。有关进程的更多信息，请参阅“Tableau Server 进程”([Windows](https://help.tableau.com/current/server/zh-cn/processes.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-cn/processes.htm))。如需了解关于部署在参考架构中 Tableau Server 流程的更多信息，以实现最适合企业的 Tableau Server 部署，请访问“Tableau Server 企业部署指南”的第 2 部分：[第 2 部分 - 了解 Tableau Server 部署参考体系结构](https://help.tableau.com/current/guides/enterprise-deployment/zh-cn/edg_part2.htm)。

## Tableau Cloud

Tableau Cloud 是一种采用“软件即服务”(SaaS) 方式部署的平台，它可以在多租户（共享计算）环境中，通过扩展来大规模地为数千个站点中分散在不同地理位置的众多用户提供服务。Tableau Cloud 利用产品内提供的高可用性功能以及云架构方面的最佳做法来提供可靠的体验。Tableau Cloud 支持采用多种不同网络的混合数据架构，包括本地、私有云和公有云。下图简要描绘了 Tableau 内部部署的 Tableau Cloud：

![图表说明了数据请求从客户端通过各种数据库和云平台到达 Tableau Cloud 服务器的路径。](/tableau/current/zh-cn/blueprint/zh-cn/Img/bp_tol_architecture.png)

Tableau 可跨多种不同的网络管理众多不同数据源，包括 SQL Server、PostgreSQL、MySQL、Redshift、Snowflake、Google BigQuery 和平面文件。公有云数据连接通常是直接建立的。对于私有连接，则由 Tableau Bridge 服务池协助实现实时的本地或 VPC 数据库查询功能，以及定期执行的数据提取刷新。

有关详细信息，请参见：

- [Tableau Cloud 可扩展性白皮书](https://www.tableau.com/zh-cn/learn/whitepapers/tableau-online-scalability-overview-proof-points)
- [直接连接到云数据](https://help.tableau.com/current/online/zh-cn/to_connect_live_sql.htm)
- [Tableau Bridge 入门指南](https://help.tableau.com/current/online/zh-cn/qs_refresh_local_data.htm)
- [计划 Bridge 部署](https://help.tableau.com/current/online/zh-cn/to_bridge_scale.htm)