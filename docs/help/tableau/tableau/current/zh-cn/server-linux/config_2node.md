---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7e80f76f4fac07f328b4d84e3fb18256511d49100e2771bba6855ae6abe4b1ab
title: 在双节点群集上安装 Tableau Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/config_2node.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/config_2node.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6448eed21b8fc05487d63dd81df5e669d47cba8c070e894a9f86f5a4dd825604
description: Install Tableau Server on a two-node cluster to spread work across machines for performance.
---
[跳转到主要内容](#main-content)

# 在双节点群集上安装 Tableau Server

在双节点群集上安装 Tableau Server 时，您可以在一个或两个节点上安装服务器进程。双节点群集可以提高 Tableau Server 的性能，因为工作分配给了多台计算机。

注意有关双节点群集的以下信息：

- 双节点群集不提供故障转移或高可用性支持。
- 您无法在双节点群集上安装多个存储库实例，并且存储库必须位于初始节点上。

如果您需要故障转移或高可用性，或者需要第二个存储库实例，请在至少三台计算机的群集上安装 Tableau Server。在至少包括三个节点的群集中，您可以配置两个存储库实例，这会为您的群集提供故障转移功能。