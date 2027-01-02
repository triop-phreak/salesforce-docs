---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f1def6c53c729891ca1f48cab85f7467119e4167f7be74d623843f75a6ab4bd
title: 安装和配置 Tableau Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/install_config_top.md
canonical_url: https://help.tableau.com/current/server/zh-cn/install_config_top.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e5a04c80a121fdf7f230132a723d62620132122495991f23353d4157d01e2ce5
description: Install and configure Tableau Server, including the initial node setup.
---
[跳转到主要内容](#main-content)

# 安装和配置 Tableau Server

此页面底部引用的主题介绍安装和配置 Tableau Server 的步骤。如果要安装分布式部署（群集），请使用本主题中的步骤安装初始节点。然后，若要安装其他节点，请参见[分布式和高可用性 Tableau Server 安装](https://help.tableau.com/current/server/zh-cn/distrib_ha.htm)。

运行安装之后，您随后必须通过激活许可证、注册 Tableau Server 和配置包括身份验证在内的各种设置来继续进行设置。

## 您要安装或升级到什么版本？

从 Windows 版 Tableau Server 版本 2019.4.0开始，使用了新的安装程序来安装和升级 Tableau Server。如果要安装或升级**到**版本 2019.3.x 或更低版本，请参见 2019.3 Server 帮助了解相关说明。

## 其他安装方法

您可以使用一些其他方法来安装 Tableau Server。

- 如果要使用快速开始过程在非生产环境中安装 Tableau Server，请参见[快速启动安装](https://help.tableau.com/current/server/zh-cn/jumpstart.htm)。
- 此安装部分中包括的主题介绍如何使用交互式安装程序来安装 Windows 版 Tableau Server。如果要使用命令行安装 Tableau Server，请参见[Tableau Server 的自动安装](https://help.tableau.com/current/server/zh-cn/automated_install_windows.htm)。
- 如果在无 Internet 连接的环境中安装 Tableau Server，请参见[在断开连接（无网络连接）的环境中安装 Tableau Server](https://help.tableau.com/current/server/zh-cn/install_air_gapped.htm)。
- 您也可以将 Tableau Server 安装到各种云平台上。请参见[在公共云服务中自托管 Tableau Server](https://help.tableau.com/current/server/zh-cn/ts_tableau_server_cloud_overview.htm)。

## 验证您的服务器部署计划

在您承诺在组织中安装新的 Tableau Server 部署之前，请务必仔细评估您的选项。对于大多数组织来说，与自托管 Tableau Server 相比，Tableau Cloud 将提供更可靠、更高性能和更具成本效益的分析解决方案。有关您组织的 Tableau Cloud 可行性的信息，请查看这篇博客文章：[我是否应该将我的分析转移到云中？](https://www.tableau.com/zh-cn/blog/should-i-move-my-analytics-cloud)

已经在运行 Tableau Server 并想要迁移到 Tableau Cloud？请参见 [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)。

## 开始之前

若要安装 Tableau Server，您的计算机必须满足硬件要求。如果您的计算机满足最低要求，但不满足推荐的最低要求，您将收到信息性消息。在这种情况下，您的计算机硬件可以应对 Tableau 的试用安装，但不足以用于生产环境。有关详细信息，请参见[安装之前...](https://help.tableau.com/current/server/zh-cn/requ.htm)。

## 安装步骤

以下步骤描述如何在单一计算机上安装 Tableau Server。使用这些步骤在单一服务器部署中安装 Tableau Server。使用这些步骤在多节点 Tableau Server 部署中安装初始节点。按顺序运行步骤。

1. [安装 TSM](https://help.tableau.com/current/server/zh-cn/setup.htm)
2. [激活并注册 Tableau Server](https://help.tableau.com/current/server/zh-cn/activate.htm)
3. [配置初始节点设置](https://help.tableau.com/current/server/zh-cn/config_general.htm)
4. [添加管理员帐户](https://help.tableau.com/current/server/zh-cn/startup.htm)

## 此部分中的其他文章