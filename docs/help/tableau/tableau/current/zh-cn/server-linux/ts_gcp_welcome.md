---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2a3ec48fb4a68daa33b4639cbb29f300031d855f9eee306c127eb75afe1bee3
title: 在 Google 云平台上安装 Tableau Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_gcp_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_gcp_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce54d442a00a9e4068b04cdadcd16294e0840b10e0f153ab1df845ee416209e2
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 在 Google 云平台上安装 Tableau Server

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

在 Google 计算引擎 (GCE) 虚拟机 (VM) 上安装 Tableau Server 时，您仍然拥有本地环境中 Tableau Server 的高级功能。如果您想要灵活地纵向和横向扩展，而不必购买和维护昂贵的服务器集群，则在 GCE VM 上运行 Tableau Server 是绝佳之选。例如，您可以将 Tableau Server 配置为具备高可用性，并与许多组织所依赖的全部常用企业应用程序（例如，Active Directory）集成。

期望使用 Windows 版 Tableau Server？请参见[在 Google 云平台上安装 Tableau Server](https://help.tableau.com/current/server/zh-cn/ts_gcp_welcome.htm "在新浏览器选项卡中打开主题")。

Tableau Server 可以利用许多原生 Google 云服务：

- [Google Persistent Disk](https://cloud.google.com/persistent-disk/)：用于虚拟机 (VM) 的云端块存储。
- [Google Cloud Storage](https://cloud.google.com/storage/)：用于数据存档的云端统一对象存储。
- [Google Cloud Dataflow](https://cloud.google.com/dataflow/)：用于流式和批数据处理的云端服务。
- [Google Cloud Dataproc](https://cloud.google.com/dataproc/)：用于运行 Spark 和 Hadoop 群集的云端服务。

此外，您可以使用任何以下 Google 云服务存储用于 Tableau Server 的数据。Tableau 提供了原生数据[连接器](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#exampleconnections_overview.htm)，使您能将数据连接到以下 Google 数据源中的数据：

- [Google Analytics](https://help.tableau.com/current/pro/desktop/zh-cn/examples_googleanalytics.htm)：用于跟踪和报告网站流量的 Web 分析工具。
- [Google BigQuery](https://help.tableau.com/current/pro/desktop/zh-cn/examples_googlebigquery.htm)：用于分析的托管企业数据仓库。
- [Google Cloud SQL](https://help.tableau.com/current/pro/desktop/zh-cn/examples_googlecloudsql.htm)：托管 SQL 数据库服务。
- [Google Sheets](https://help.tableau.com/current/pro/desktop/zh-cn/examples_googlesheets.htm)： Google 文档中包括的电子表格。

## 此部分中的其他文章