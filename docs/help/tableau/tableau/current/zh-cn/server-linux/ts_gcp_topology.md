---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 12cb0d818fb3eb4021a36cdbebdd8b33888c552fc76efd31318bf73d0b0093e8
title: Google 云平台上的 Tableau Server 拓扑
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_gcp_topology.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_gcp_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79eea3bce538fd652f9d3435619abffc454b0de2c07547911c2542fcf9891e75
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# Google 云平台上的 Tableau Server 拓扑

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

在 Google 云平台上部署 Tableau Server 时，您可以选择 Tableau Desktop 和 Tableau Server 在 Google 计算引擎 (GCE) 虚拟机 (VM) 上的集成程度和深度。您可以使用 Tableau Desktop 及其从数据源中提取数据的能力来充当数据和 Tableau Server 之间的纽带。根据您的需求，或者如果您的 Google 云平台中已经有大量数据，您可能会改为选择将全部 Google 云平台服务与 Tableau Server 结合使用。下图显示了与 Tableau Desktop 和 Tableau Server 的数据源集成。

![通过 Tableau Desktop 和基于云的虚拟机将原始数据转换为用户访问数据的流程图。](/tableau/current/zh-cn/server-linux/zh-cn/Img/tableau_cloud_topology.png)

在下图中，您的所有数据都托管在 Google 云平台上。您可以分析以安全、可扩展的方式管理的结构化和非结构化数据。您可以利用仅位于 Google 云平台上的数据、位于 Google 云平台外部的非托管数据或者两者的组合。这种灵活性可以大大改善组织为本地数据向云的迁移提供支持的能力，因为两种数据可受到平等的支持。

![该图表说明了使用来自 Google 的数据进行数据收集、存储、分析和可视化的过程。](/tableau/current/zh-cn/server-linux/zh-cn/Img/tableau_google_data_sources.png)