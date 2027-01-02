---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d625e9df9787c012729745ad72f12bb47f9372e7c2cfd91630b7559968c6082f
title: 阿里云拓扑上的 Tableau Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ts_alibaba_topology.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ts_alibaba_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 468e943849d813301cfd979d57361134c27b3ffd946b48ddbcb3111f85b15b96
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 阿里云拓扑上的 Tableau Server

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[](https://help.tableau.com/current/server-linux/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

在阿里云上部署 Tableau Server 时，您可以选择 Tableau Desktop 和 Tableau Server 在阿里云弹性计算服务 (ECS) 实例上的集成程度和深度。您可以使用 Tableau Desktop 及其从数据源中提取数据的能力来充当数据和 Tableau Server 之间的纽带。根据您的需求，或者如果您的阿里云中已经有大量数据，您可能会改为选择将全部阿里云服务与 Tableau Server 结合使用。下图显示了与 Tableau Desktop 和 Tableau Server 的数据源集成。

![通过 Tableau Desktop 和基于云的虚拟机将原始数据转换为用户访问数据的流程图。](/tableau/current/zh-cn/server-linux/zh-cn/Img/tableau_cloud_topology.png)

在下图中，您的所有数据都托管在阿里云上。您可以分析以安全、可扩展的方式管理的结构化和非结构化数据。您可以利用仅位于阿里云上的数据、位于阿里云外部的非托管数据或者两者的组合。这种灵活性可以大大改善组织为本地数据向云的迁移提供支持的能力，因为两种数据可受到平等的支持。

![该图表说明了使用来自阿里云的数据进行数据收集、存储、分析和可视化的过程。。](/tableau/current/zh-cn/server-linux/zh-cn/Img/tableau_alibaba_data_sources.png)