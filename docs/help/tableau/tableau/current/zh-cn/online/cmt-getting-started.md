---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5fb3890296d1ec74a4a6c3ab5e925a8b5a54c56ba0173c0be3450249c4410c8a
title: Tableau Content Migration Tool 入门
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/cmt-getting-started.md
canonical_url: https://help.tableau.com/current/online/zh-cn/cmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f5f23e2b2ccb35c18aa05d0f98fdbc5294753641b0db9de61db327dfd5644b66
description: Get started with the Content Migration Tool, including requirements and compatibility.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# Tableau Content Migration Tool 入门指南

本文将帮助您开始使用 Tableau Content Migration Tool。它包含指向安装 Content Migration Tool 之前需要准备的信息的其他文章的链接，以及设计迁移计划和升级现有安装的步骤。

## 安装之前

### 安装要求

Content Migration Tool 只能安装在 Windows 操作系统上。在安装之前，您必须能够从安装了 Content Migration Tool 的计算机连接到 Tableau 源站点（您从中进行迁移的站点）和目标站点（您迁移到的站点）。源站点和目标站点都必须具有有效的 [Advanced Management](https://help.tableau.com/current/online/zh-cn/itm_intro.htm) 许可证。有关安装和升级 Content Migration Tool 的详细信息，请参见[安装 Tableau Content Migration Tool](https://help.tableau.com/current/online/zh-cn/cmt-install.htm)。

### 与 Tableau Cloud 的兼容性

Content Migration Tool 版本 2022.2.1 及更高版本支持所有 Tableau Cloud 部署的内容迁移。我们建议从 [Tableau Advanced Management](https://www.tableau.com/zh-cn/support/releases/advanced-management) 下载页面安装最新版本以利用最新的功能和修复。

### 与 Tableau Server 的兼容性

Content Migration Tool 支持 Tableau Server 版本 2019.3 及更高版本的内容迁移。

该表根据已安装的 Content Migration Tool 版本列出了 Tableau Server 的兼容版本。

| CMT 版本 | Tableau Server 版本 |
| --- | --- |
| 2025.2x | 2023.3x - 2025.1.x |
| 2025.1x | 2023.3x - 2025.1.x |
| 2024.3x | 2022.3x - 2024.2.x |
| 2024.2x | 2022.3x - 2024.2.x |
| 2024.1x | 2022.1x - 2024.1.x |
| 2023.3.x | 2021.4.x - 2023.3.x |
| 2023.2.x | 2021.3.x - 2023.2.x |
| 2023.1.x | 2021.2.x - 2023.1.x |
| 2022.4.x | 2021.1.x - 2022.4.x |
| 2022.3.x | 2020.4.x - 2022.3.x |
| 2022.2.x | 2020.3.x - 2022.2.x |
| 2022.1.x | 2020.2.x - 2022.1.x |
| 2021.4.x | 2020.1.x - 2021.4.x |
| 2021.3.x | 2019.4.x - 2021.3.x |
| 2021.2.x | 2019.3.x - 2021.2.x |
| 2021.1.x | 2019.3.x - 2021.1.x |
| 2020.4.x | 2019.3.x - 2020.4.x |
| 2020.3.x | 2019.3.x - 2020.3.x |

**注意：**如果您有 Tableau Server 部署，您可以在 Tableau Server 安装和 Tableau Cloud 站点上的项目之间迁移内容。两个站点都必须具有有效的 Advanced Management 许可证。

### 与 Tableau 内容的兼容性

Content Migration Tool 支持迁移工作簿和保存在 Tableau 的八个最新版本中的已发布数据源。尽管您可以迁移现有数据源，但在迁移过程中只能更改和修改使用下表中的连接类型的数据源。有关详细信息，请参见[迁移计划：工作簿](https://help.tableau.com/current/online/zh-cn/cmt-plan_workbooks.htm)和[迁移计划：已发布数据源](https://help.tableau.com/current/online/zh-cn/cmt-plan_datasources.htm)中的“数据源转换”。

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix</p><p>Actian Vectorwise</p><p>Amazon Athena</p><p>Amazon Aurora</p><p>Amazon EMR</p><p>Amazon Redshift</p><p>Apache Drill</p><p>Aster Database</p><p>Box</p><p>Cloudera Hadoop</p><p>Delimited Text File</p><p>EXASOL</p><p>Firebird</p><p>Google Analytics（分析）</p><p>Google BigQuery</p><p>Google Cloud SQL</p></td><td><p>Google 云端硬盘</p><p>HortonWorks Hadoop Hive</p><p>HP Vertica</p><p>IBM DB2</p><p>IBM Netezza</p><p>Map R Hadoop Hive</p><p>Microsoft Access</p><p>Microsoft Analysis Services</p><p>Microsoft Excel</p><p>Microsoft Excel Direct</p><p>Microsoft OneDrive</p><p>Microsoft SQL Server</p><p>MySQL</p><p>OData</p><p>Oracle</p><p>Oracle Essbase</p></td><td><p>Pivotal Greenplum Database</p><p>PostgreSQL</p><p>Progress OpenEdge</p><p>Salesforce</p><p>SAP HANA</p><p>SAP Sybase ASE</p><p>SAP Sybase IQ</p><p>Snowflake</p><p>Spark SQL</p><p>统计文件</p><p>Tableau 数据提取</p><p>Tableau 已发布数据源</p><p>Teradata</p><p>文本文件</p><p>Web 数据连接器</p><p>其他数据库 (ODBC)</p></td></tr></tbody></table>

## 安装之后

### 迁移内容时的限制

在开始之前，请确保了解使用 Content Migration Tool 迁移内容时的限制。有关详细信息，请参见[迁移限制](https://help.tableau.com/current/online/zh-cn/cmt-migration_limitations.htm)。

### 创建迁移计划

Content Migration Tool 将引导您跨单个站点上的项目迁移内容、将内容迁移到同一 Tableau Server 实例上的新站点，以及迁移到存在于不同 Tableau Server 实例上的站点。可以保存您创建的计划，并再次用于将来的迁移。有关详细信息，请参见[迁移规划概述](https://help.tableau.com/current/online/zh-cn/cmt-depl_plan_overview.htm)。