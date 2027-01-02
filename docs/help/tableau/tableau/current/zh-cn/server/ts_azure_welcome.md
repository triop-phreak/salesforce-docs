---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8873600f47d4b5741f89e6fcbddb6fe5393ccddfdd12ccce237923bdbe601a67
title: 在 Microsoft Azure 上安装 Tableau Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/ts_azure_welcome.md
canonical_url: https://help.tableau.com/current/server/zh-cn/ts_azure_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b34d9f2a66d2e4f716bc5f69d525c17444306a42ae87e3c7418069351416a683
description: 继续支持公有云部署，但不再更新第三方公有云部署的内容。
---
[跳转到主要内容](#main-content)

# 在 Microsoft Azure 上安装 Tableau Server

## 这是存档内容

继续支持公有云部署，但不再更新第三方公有云部署的内容。

有关最新的 Tableau Server 部署内容，请参见 Tableau Server 帮助的[部署](https://help.tableau.com/current/server/zh-cn/install.htm)部分。

对于那些有权访问的客户，我们建议使用 Tableau Cloud。有关更多详细信息，请参见：

- [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)
- [适用于管理员的 Tableau Cloud 试用版](https://help.tableau.com/current/server-linux/zh-cn/install.htm)
- [Tableau Cloud：管理员入门](https://www.tableau.com/zh-cn/learn/get-started/online-admin)

## 简介

在 Microsoft Azure 虚拟机 (VM) 上安装 Tableau Server 时，您仍然拥有本地环境中 Tableau Server 的高级功能。如果您想要灵活地纵向和横向扩展，而不必购买和维护昂贵的服务器集群，则在 Microsoft Azure VM 上运行 Tableau Server 是绝佳之选。例如，您可以将 Tableau Server 配置为具备高可用性，并与许多组织所依赖的全部常用企业应用程序（例如，Active Directory）集成。

期望使用 Linux 版 Tableau Server？请参见[在 Microsoft Azure 上安装 Tableau Server](https://help.tableau.com/current/server-linux/zh-cn/ts_azure_welcome.htm "在新浏览器选项卡中打开主题")。

Tableau Server 可以利用许多原生 Azure 功能：

- [Azure SQL 数据库](Https://docs.microsoft.com/zh-cn/azure/sql-database/): 使用 Microsoft SQL Server 引擎的关系数据库即服务。
- [Azure Synapse Analytics](https://docs.microsoft.com/zh-cn/azure/sql-data-warehouse/)：（以前称为 Azure SQL 数据仓库）基于大规模并行处理 (MPP) 云的分布式数据库系统。
- [Azure HDInsight 上的 Apache Spark](https://docs.microsoft.com/zh-cn/azure/hdinsight/hdinsight-apache-spark-overview)：大数据分析应用程序的开源并行处理框架。
- [Azure Active Directory](https://docs.microsoft.com/zh-cn/azure/active-directory/)：基于云的目录和身份管理服务。

此外，您可以使用任何以下 Microsoft 功能存储用于 Tableau Server 的数据。Tableau 提供了原生数据[连接器](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#exampleconnections_overview.htm)，使您能将数据连接到以下 Microsoft 数据源中的数据：

- [Azure Synapse Analytics](https://help.tableau.com/current/pro/desktop/zh-cn/examples_azure_sql_dw.htm)：面向企业的云数据仓库。
- [Microsoft Access](https://help.tableau.com/current/pro/desktop/zh-cn/examples_access.htm)：Microsoft Office 中包括的关系数据库管理系统。
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/zh-cn/examples_msas.htm)：Microsoft SQL Server 中的联机分析和事务处理 (OLAP) 及数据挖掘工具。
- [Microsoft Excel](https://help.tableau.com/current/pro/desktop/zh-cn/examples_excel.htm)：Microsoft Office 中包括的电子表格。
- [Microsoft PowerPivot](https://help.tableau.com/current/pro/desktop/zh-cn/examples_powerpivot.htm)：使您能将数据从多个数据源导入单一工作簿、创建数据透视表和数据透视图以及分析数据的 Microsoft Excel 加载项。
- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/zh-cn/examples_sqlserver.htm)：使用结构化查询语言 (SQL) 的关系数据库管理系统。

## 此部分中的其他文章