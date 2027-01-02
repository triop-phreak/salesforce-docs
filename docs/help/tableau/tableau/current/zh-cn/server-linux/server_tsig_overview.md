---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da44be1499b3b11be3b561225c4e24d0c02c643c54a634204bf839aaa524628f
title: Tableau Server 独立网关
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/server_tsig_overview.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/server_tsig_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6f891f67571044b6da6d044f626d6c562237683f1d5ddb5c4ba32f7c63839e3
description: Overview of Tableau Server Independent Gateway reverse proxy and load balancer.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Server 独立网关

本主题概述了 Tableau Server 独立网关。

独立网关是一个基于 Apache httpd 的反向代理服务器和负载平衡器。它使用与 Tableau Server 群集内部的 Tableau Server 网关进程相同的 Apache httpd 版本，但它适合部署在网络 DMZ 中。因为独立网关是 Tableau Server 的一部分，由 TSM 管理，不需要单独配置。

其配置完全了解可从外部访问的 Tableau Server 组件的拓扑结构，并会在群集拓扑结构发生变化时进行更新。在简单的独立网关安装过程之后，可使用 Tableau 服务管理器 (TSM) 配置项集中进行配置选择。

利用这一功能，现在可以通过两种方式配置 Tableau Server：

- 将 Tableau Server 安装在一个独立的安装中。任何反向代理都需要单独安装和管理。
- 安装 Tableau Server 并将独立网关安装为由 Tableau Server 管理的反向代理（版本 2022.1 及更高版本）。

## 为什么要使用独立网关？

与安装单独的反向代理相比，使用独立网关具有以下好处：

- **完全支持：**独立网关是 Tableau Server 安装的一部分，并且受到 Tableau 的完全支持。
- **Tableau Server 感知：**使用单独的反向代理时，需要在 Tableau Server 的拓扑发生变化时对其进行更新。独立网关完全了解所有外部可调用的 Tableau Server 组件，并在发生这些更改时更新。

## 管理独立网关

### 许可证管理

若要使用独立网关，您必须拥有 Tableau Server 中的 Advanced Management 能力。在独立网关节点上不进行许可。有关详细信息，请参见[关于 Tableau Server 上的 Tableau Advanced Management](https://help.tableau.com/current/server-linux/zh-cn/itm_intro.htm)。如果您没有激活 Advanced Management 密钥或许可证已过期，您将看到以下行为：

- 如果您尝试使用独立网关配置 Tableau Server。
- 如果您已经在使用独立网关，并且 Advanced Management 许可证过期，服务器将在重新启动时失败。

### 备份和还原

使用独立网关对备份或还原没有影响。Tableau Server 的备份或还原将不包括独立网关的任何信息或配置。如果您使用备份来创建新的 Tableau 安装，则需要为新的 Tableau Server 安装单独安装、配置和启用独立网关。

### 高可用性注意事项

您可以安装多个独立网关实例，以在反向代理中提供强大的高可用性。如果您有大量客户端会话访问 Tableau，您可能还希望增加独立网关节点的数量。

所有节点都必须运行相同的操作系统。有关详细信息，请参见[多节点服务器的软件要求](https://help.tableau.com/current/server-linux/zh-cn/distrib_requ.htm#DistribPrereqOS)。

## 拓扑

使用独立网关配置 Tableau Server 时，您不再需要设置和配置单独的反向代理。独立网关将作为外部服务出现在 TSM 状态页面上。

**注意：**即使您安装了多个独立网关节点，CLI 上的状态页面和状态输出也只会显示一个独立网关实例。

## 下一个

[安装具有独立网关的 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/server_tsig_new_install.htm)

## 此部分中的其他文章