---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ad0a81882a76b4493de11bbc0cd1e10c0171c51eea04588cd80bdebe6240d18
title: 在 AWS 上扩展 Tableau Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_aws_scaling.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_aws_scaling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 015ce23fca8a99577acbeb75862af43041a99c86feb73beb0d80c9014f89d68f
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 在 AWS 上扩展 Tableau Server

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

Tableau Server 设计为可使用更多 CPU 内核和内存纵向扩展，以及在添加服务器时横向扩展。这种体系结构允许您最大程度地利用计算资源，同时使您能够大幅扩展。

若要构建冗余，您需要添加其他服务器，这些服务器承载存储库、文件存储和其他进程的副本。在此方案中，您应将初始服务器隔离在其自己的节点中，并且理想情况下应尽可能少运行服务器实例。

**注意：**尽管您可将 8 核许可证拆分到两台 4 核计算机上，但我们建议您仅以 8 核计算机为增量进行扩展。

## 负载平衡

在 AWS 上，弹性负载平衡 (ELB) 可自动跨云中的多个 Amazon EC2 实例分摊传入的应用程序流量。它使您能够在应用程序中实现更高的容错级别，并无缝地提供分摊应用程序流量所需的负载平衡容量。

您可以使用 ELB，跨 Tableau Server 群集中的多个网关分摊请求。在下图中，全部三个节点都具有网关，这些网关用于将请求路由到可用的服务器进程。与存储库进程不同，不存在任何被动或备用网关进程 — 所有网关都是主动的。当您向 Tableau Server 群集中添加负载平衡器时，Tableau Server 用户访问的 URL 将属于负载平衡器，而不属于初始 Tableau Server。

![说明跨三个 Tableau Server 的负载平衡架构的流程图。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ts_aws_elb.png)

## 高可用性

由于您已通过添加其他节点为文件存储、存储库和网关提供了冗余，您可以额外为初始 Tableau Server 建立冗余。可通过创建初始 Tableau Server 的备份来达到此目的。尽管备份必须在安装期间得到许可，但它并不算作 Tableau 最终用户许可协议 (EULA) 下允许的三种环境之一。

若要配置高可用性，您需要运行故障转移群集。如果您配置高可用性，则初始 Tableau Server 可以运行很少的 Tableau Server 进程，或不运行任何 Tableau Server 进程。有关详细信息，请参见 Tableau Server 帮助中的[高可用性](https://help.tableau.com/current/server/zh-cn/distrib_ha.htm)。