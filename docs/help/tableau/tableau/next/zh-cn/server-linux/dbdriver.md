---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0eb3a7ec3834d79a464177d2c35823b9e183623d3cedce74975634f9c8636f9f
title: 数据库驱动程序
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/dbdriver.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e9b3b35c4eb004030d728e7064e22ba6afa87fea3f7317ce89aab2c93e50d606
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[跳转到主要内容](#main-content)

# 数据库驱动程序

Tableau 连接器需要驱动程序来与数据库通信。您必须安装要连接到的数据源的驱动程序，然后才能从 Tableau Server 连接到数据源。您可以在 [Tableau Server 技术规范页面](https://www.tableau.com/zh-cn/products/techspecs#server)上找到有关 Linux 版 Tableau Server 支持的数据源的信息。您可以在[驱动程序下载页面](https://www.tableau.com/zh-cn/support/drivers)上找到所有支持的连接器的驱动程序链接和安装说明。

**重要信息：**如果要使用内置[管理视图](https://help.tableau.com/current/server-linux/zh-cn/adminview.htm)，则必须安装 PostgreSQL 驱动程序。您可以在[驱动程序下载页面](https://www.tableau.com/zh-cn/support/drivers)上找到此驱动程序。

## 在多节点服务器中安装驱动程序

您需要在 Tableau Server 群集中的初始节点上安装数据源的驱动程序。如果您在多个节点上安装 Tableau Server，则还必须在运行以下任何进程的每个节点上安装驱动程序：

- 应用程序服务器 (Vizportal)
- 后台程序
- Data Server
- VizQL Server

## 在更新驱动程序之前停止服务器

更新驱动程序时，我们建议您在安装新驱动程序版本并卸载旧版本之前停止 Tableau Server。并非所有驱动程序都需要这样做，但停止服务器可确保所有连接都使用更新的驱动程序而不会发生冲突。