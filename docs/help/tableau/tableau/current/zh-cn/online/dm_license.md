---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4813e5059772c06a3879ca062391f135199be88920ebb5acc495afb04a285507
title: 许可 Data Management
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/dm_license.md
canonical_url: https://help.tableau.com/current/online/zh-cn/dm_license.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7880355c7ffea5c05149f31dd651533f3f9fe3f558e3de94434147a4f4675f79
description: Understand Data Management licensing, including Catalog, Prep Conductor, and virtual connections.
products:
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 许可 Data Management

**重要信息：**自 2024 年 9 月 16 日起，Data Management 不再作为独立的附加选项提供。仅当您先前购买了 Data Management，或者购买了某些许可证版本：Tableau Enterprise、Tableau Cloud+ 或 Tableau+ Bundle（适用于 Tableau Cloud），或者 Tableau Enterprise 或 Tableau Server+（适用于 Tableau Server）时，Data Management 功能才可用。

Data Management 包括 Tableau Catalog、Tableau Prep Conductor、虚拟连接和数据策略。它包含在以下版本中。

- **Tableau Server：**Enterprise、Server+
- **Tableau Cloud：**Enterprise、Cloud+、Tableau+ Bundle

请与客户经理联系（或转到 Tableau [定价](https://www.tableau.com/zh-cn/pricing/teams-orgs)页面）了解详细信息。

## Tableau Prep Conductor

当您购买 Enterprise、Cloud+ 或 Tableau+ Bundle 许可证时，Prep Conductor 会在您的 Tableau Cloud 站点上自动启用。有关详细信息，请参见[在 Tableau Cloud 站点上启用 Tableau Prep Conductor](https://help.tableau.com/current/online/zh-cn/prep_conductor_configure_online.htm)。

- 至少需要一个资源块才能在 Tableau Cloud 中使用 Tableau Prep Conductor。若要详细了解资源块，请参见[资源块](https://help.tableau.com/current/online/zh-cn/to_resource_blocks.htm)。
- 当 Data Management 处于活动状态并已启用时，您可以在 Tableau Server 或 Tableau Cloud 中计划流程，以及监视流程。
- 如果 Data Management 已移除或停用，或者 Data Management 已过期，则用于计划流程的功能将被禁用。
- 如果 Tableau Server 或 Tableau Cloud 许可证仍然处于活动状态且有效，则可以使用 Tableau Server REST API 下载流程。有关详细信息，请参见[流程方法](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_flow.htm)。

## Tableau Catalog

当您购买 Enterprise、Cloud+ 或 Tableau+ Bundle 许可证时，将自动启用 Catalog。如果您的站点是从 Standard 升级的，站点管理员必须启用一次 Catalog。有关详细信息，请参见[启用 Tableau Catalog](https://help.tableau.com/current/online/zh-cn/dm_catalog_enable.htm)。

当 Data Management 处于活动状态并已启用时，您可以使用 Tableau Catalog 来发现数据、呈现数据资产、执行影响分析，以及跟踪 Tableau 内容中使用的数据的世系。

如果 Data Management 已移除、停用或许可证过期，则特定于 Catalog 的信息将被删除，并且对元数据 API 的访问权限将被移除。

## 虚拟连接和数据策略

当您购买 Enterprise、Cloud+ 或 Tableau+ Bundle 许可证时，会自动在您的 Tableau Cloud 站点上启用虚拟连接和数据策略。

- 当 Data Management 处于活动状态并启用后，您可以使用虚拟连接创建可共享资源，提供数据的中央访问点。您还可以创建数据策略，使您能够使用集中的行级安全性为用户筛选数据。
- 如果 Data Management 已移除、停用或许可证过期，信息将保留在服务器上，但无法访问。
- 重新激活 Data Management 后，信息将在服务器上恢复并变得可访问。

## 此部分中的其他文章