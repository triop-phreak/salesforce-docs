---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 435974a46a67326adf874ef764c63d23e7e738896aec7bee618ae8b5f34972b7
title: 规划您的迁移
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/guides/migration/cloud_migration_part1.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 90e0f2b7d44487b6aea9e0914e32c41ba8fd100dcff950624bc64e9f79cae9bf
description: 您正在阅读 Tableau Cloud 手动迁移指南。本指南介绍如何将用户少于 100 人的 Tableau Server 部署手动迁移到 Tableau Cloud。
---
[跳转到主要内容](#main-content)

# 规划您的迁移

您正在阅读 [Tableau Cloud 手动迁移指南](https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm)。本指南介绍如何将用户少于 100 人的 Tableau Server 部署手动迁移到 Tableau Cloud。

本主题将引导您完成迁移前应完成的两项重要规划任务：数据连接策略和建立身份验证机制。您可以在 Tableau Server 帮助主题_“从 Tableau Server 迁移到 Tableau Cloud 的技术注意事项”_ ( [Windows](https://help.tableau.com/current/server/zh-cn/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-cn/migrate_server_to_cloud_overview.htm)) 中找到功能差异的汇总列表。运行 [Tableau Cloud 迁移技术就绪性评估](https://exchange.tableau.com/zh-cn/products/921)，了解在迁移到 Tableau Cloud 之前是否有任何可能需要调整的用例。

## 了解 Tableau Cloud

如果您是 Tableau Cloud 的新手，我们建议您在线注册[自学课程](https://www.tableau.com/zh-cn/learn/training/elearning)了解有关该平台的更多信息。这些课程可以作为 Tableau Cloud 的介绍，并在您计划迁移时为您提供一些背景信息。

如果您现在熟悉 Tableau Server 的管理，您会发现许多任务在 Tableau Cloud 中大体相同。不过，随着迁移到 Tableau Cloud，与部署和管理软件相关的任务将由 Tableau 作为托管服务处理。您可以将升级交由我们完成。前往博客文章[我应该将我的分析迁移到 Tableau Cloud 吗？](https://www.tableau.com/zh-cn/blog/should-i-move-my-analytics-cloud)了解更多详细信息。借助 Tableau Cloud，您将能够将更多精力集中在确保顺畅的数据连接、为用户提供最佳实践和发展分析社区上。有关管理 Tableau Cloud 站点涉及的内容的更多详细信息，以及帮助您以管理员身份入门的大量资源，请访问 [Tableau Cloud 站点管理员](https://www.tableau.com/zh-cn/learn/get-started/online-admin)页面。

## 规划您的 Tableau Cloud 数据策略

Tableau Cloud 可以连接到数十个数据源，但您必须在开始迁移之前制定数据连接计划。在本部分中，我们将向您介绍执行此操作的最佳方式，并且我们将描述 Tableau Cloud 连接到数据的两种方式。

此时的目标是验证您在迁移到 Tableau Cloud 后是否可以支持当前的数据要求。

### 大扫除：您的内容给您带来快乐吗？

在您开始评估各种数据类型以及如何将您的所有数据源、工作簿和项目迁移到 Tableau Cloud 之前，我们建议您将此迁移作为一次大扫除的机会。大多数运行 Tableau Server 超过一两年的组织都会收集一些过时的内容：工作簿、数据源、项目和流程。我们建议您在迁移之前采取以下步骤：

- 您可以使用 Tableau Server 中的_“过时内容”_([Windows](https://help.tableau.com/current/server/zh-cn/adminview-stale-content.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-cn/adminview-stale-content.htm)) 管理视图来识别不再使用的内容。将陈旧的存档内容迁移到 Tableau Cloud 通常没有意义。放手吧！
- 与大多数已经运行 Tableau Server 一段时间的组织一样，您的内容层次结构和权限结构可能已经有机地“进化”了，而且可能有点混乱。在规划迁移时，制定一个策略来优化新 Tableau Cloud 站点中的项目、组和权限结构。
- 如果您是 Tableau Data Management 客户，请使用这些工具来管理待处理迁移的数据清理、合并和处理。

### 优化仪表板性能

谈到性能，一个很好的经验法则是，如果您的仪表板在 Tableau Server 上运行缓慢，那么它们在 Tableau Cloud 上运行也可能很慢。迁移之前，请使用[优化工作簿性能](https://help.tableau.com/current/pro/desktop/zh-cn/performance_tips.htm)中的步骤解决仪表板性能问题。迁移之前进行调整可确保您在 Tableau Cloud 上享受同样改进的性能。

### 建立清单并创建数据源策略

清理现有内容后，就该清点数据源了。本练习的目的是确定您将如何使用用户当前使用的数据源来支持您组织中的用户。

对于每个数据源：

- 使用以下部分中的 Tableau Cloud 连接器表对其进行交叉检查。如果它受支持，您就有了一条直接的前进道路。如果它不在表中...
- 使用[与 Bridge 的连接](https://help.tableau.com/current/online/zh-cn/to_sync_local_data.htm)对其进行交叉检查，以确定 Tableau Bridge 是否支持您的数据类型。
- 如果数据源是静态文件，Tableau Cloud 支持直接从浏览器或 Tableau Desktop 上载 Excel 或基于文本的数据源（.xlsx、.csv、.tsv）。您可以上载的最大文件大小为 1 GB。更有可能的是，您的用户正在连接到共享的公共目录中这些类型的文件。如果是这种情况，您可以将这些文件上载到公共云空间，例如 Google Drive、Dropbox 或 OneDrive。或者，您可以使用 Bridge。然后，您（或您的用户）可以将 Tableau Cloud 配置为连接到这些空间以进行实时数据连接。
- 运行 [Tableau Cloud 迁移技术就绪性评估](https://exchange.tableau.com/zh-cn/products/921)，了解在迁移到 Tableau Cloud 之前是否有任何可能需要调整的用例。

#### 支持的 Tableau Cloud 连接器

Tableau Cloud 中支持以下连接器

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive‡</p><p>Amazon Redshift‡</p><p>Apache Drill‡</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics（兼容 SQL Server）</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri 连接器‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL（兼容 MySQL）‡§</p><p>Google 云端硬盘‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP HANA（仅适用于虚拟连接）‡</p><p>Sharepoint 列表‡</p><p>SingleStore（前身为 MemSQL）‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\* 有关在 Tableau Cloud 中对 Google BigQuery、OneDrive 和 Dropbox 连接使用 OAuth 2.0 标准的详细信息，请参见 [OAuth 连接](https://help.tableau.com/current/online/zh-cn/protected_auth.htm)。

\*\*Teradata Web 制作当前不支持查询分段功能。有关详细信息，请参见 [Teradata](https://help.tableau.com/current/pro/desktop/zh-cn/examples_teradata.htm)。

‡支持虚拟连接（如果您有 Data Management）。有关详细信息，请参见 Tableau Cloud 帮助中的[关于虚拟连接和数据策略](https://help.tableau.com/current/online/zh-cn/dm_vconn_overview.htm)。

§Tableau Cloud 不支持使用 Google Cloud SQL 的 SSL。

## 用户帐户和身份验证

第二个基本规划步骤是确定您希望用于 Tableau Cloud 用户的身份验证机制。

Tableau Cloud 上的默认用户帐户名为 TableauID。TableauID 需要多重身份验证 (MFA) 以确保安全访问 Tableau Cloud。请参见 Tableau Cloud 文档中的[关于多重身份验证和 Tableau Cloud](https://help.tableau.com/current/online/zh-cn/security_auth.htm#mfa_requirement)。

如果您的组织使用身份提供程序 (IdP) 来启用身份验证，您可能可以将其用于 Tableau Cloud。我们原生支持 Salesforce 身份验证和 Google OpenID。您还可以为 Azure、Okta、OneLogin、AD FS、PingOne 或任何支持标准 SAML 2.0 身份验证的 IdP 配置 SAML。

在继续之前，请查看 Tableau Cloud[身份验证](https://help.tableau.com/current/online/zh-cn/security_auth.htm)选项以制定计划。

如果您的组织使用 Azure AD、Okta 或 OneLogin 管理身份，那么您还可以在 Tableau Cloud 中自动预置用户和组。请参见[通过外部身份提供程序自动进行用户配置和组同步](https://help.tableau.com/current/online/zh-cn/scim_config_online.htm)。

## 迁移工作流程

本指南根据迁移到 Tableau Cloud 的分步过程进行组织：

1. **您在此处**：规划您的迁移
2. [创建和配置 Tableau Cloud 站点](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2.htm)
3. [迁移虚拟连接](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2-5.htm)
4. [将数据源、工作簿和 Prep 流程迁移到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part3.htm)
5. [为 Tableau Cloud 重新创建刷新计划](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part4.htm)
6. [为迁移的用户配置权限和内容访问](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part5.htm)
7. [将剩余用户添加到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part6.htm)
8. [最终用户迁移检查清单](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part7.htm)