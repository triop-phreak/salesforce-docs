---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 52a6b0526c6696f6fc587a7d7469a80dbdb9d96a8b9e591c9e4b43b28d0166ee
title: 安装和配置 Tableau Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/install_config_top.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 684f2e00839e67331f5152d4a9af66f3aed3dfcd98ffe9047eb9629836c5377b
description: Install and configure Tableau Server, including the initial node setup.
---
[跳转到主要内容](#main-content)

# 安装和配置 Tableau Server

此页面底部引用的主题介绍安装和配置 Tableau Server 的步骤。如果要安装分布式部署（群集），请使用本主题中的步骤安装初始节点。然后，若要安装其他节点，请参见[分布式和高可用性 Tableau Server 安装](https://help.tableau.com/current/server-linux/zh-cn/distrib_ha.htm)。

运行安装之后，您随后必须通过激活许可证、注册 Tableau Server 和配置包括身份验证在内的各种设置来继续进行设置。

## 其他安装方法

您可以使用一些其他方法来安装 Tableau Server。

- 如果要使用快速开始过程在非生产环境中安装 Tableau Server，请参见[快速启动安装](https://help.tableau.com/current/server-linux/zh-cn/jumpstart.htm)。
- 有关描述如何在分层数据中心中部署企业就绪型四节点参考架构的端到端过程，请参见 [Tableau Server 企业部署指南](https://help.tableau.com/current/guides/enterprise-deployment/zh-cn/edg_intro.htm)。
- 如果在无 Internet 连接的环境中安装 Tableau Server，请参见[在断开连接（无网络连接）的环境中安装 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/install_air_gapped.htm)。
- 您也可以将 Tableau Server 安装到各种云平台上。请参见[在公共云服务中自托管 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/ts_tableau_server_cloud_overview.htm)。

## 验证您的服务器部署计划

在您承诺在组织中安装新的 Tableau Server 部署之前，请务必仔细评估您的选项。对于大多数组织来说，与自托管 Tableau Server 相比，Tableau Cloud 将提供更可靠、更高性能和更具成本效益的分析解决方案。有关您组织的 Tableau Cloud 可行性的信息，请查看这篇博客文章：[我是否应该将我的分析转移到云中？](https://www.tableau.com/zh-cn/blog/should-i-move-my-analytics-cloud)

已经在运行 Tableau Server 并想要迁移到 Tableau Cloud？请参见 [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)。

## 开始之前

若要安装 Tableau Server，您的计算机必须满足硬件要求。如果您的计算机满足最低要求，但不满足推荐的最低要求，您将收到信息性消息。在这种情况下，您的计算机硬件可以应对 Tableau 的试用安装，但不足以用于生产环境。有关详细信息，请参见[安装之前...](https://help.tableau.com/current/server-linux/zh-cn/requ.htm)。

## 安装步骤

以下步骤描述如何在单一计算机上安装 Tableau Server。使用这些步骤在单一服务器部署中安装 Tableau Server。使用这些步骤在多节点 Tableau Server 部署中安装初始节点。按顺序运行步骤。

1. [安装和初始化 TSM](https://help.tableau.com/current/server-linux/zh-cn/setup.htm)
2. [激活并注册 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/activate.htm)
3. [配置初始节点设置](https://help.tableau.com/current/server-linux/zh-cn/config_general.htm)
4. [添加管理员帐户](https://help.tableau.com/current/server-linux/zh-cn/startup.htm)
5. [验证安装](https://help.tableau.com/current/server-linux/zh-cn/validate_install_linux.htm)

## 此部分中的其他文章