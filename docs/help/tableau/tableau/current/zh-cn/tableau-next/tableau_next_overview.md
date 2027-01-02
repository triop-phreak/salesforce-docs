---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 41ecb72ef5807bceab9fabeb2aeaf0afd96c4b7e149ceb544a274e1831f0f928
title: Tableau Next 概述
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/tableau-next/tableau_next_overview.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 641567d01e92165f46f8d5fffa26f8f39f18816dee30fcd5058cb795f552d4d7
description: Overview of Tableau Next, workspaces, and analytic assets.
products:
  - Tableau Next
---
[跳转到主要内容](#main-content)

# Tableau Next 概述

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

Tableau Next 是一个灵活的 API 优先分析平台，采用统一的数据层和可信语义构建，并将 Salesforce 与 Agentforce 集成。想知道 Tableau Next 如何与 Tableau 结合使用？请参见[Tableau 的产品和功能](https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_tableau_product_overview.htm)。

**提示：**有关 Tableau Next 的详细信息，请查看 Salesforce 帮助中心中的 [Tableau Next 文档](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5)。

Tableau Next 围绕作为[资产](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_asset.htm&type=5)组织单位的[工作区](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace.htm&type=5)的概念构建。资产是分析中使用的“部分”，从数据开始，用语义丰富数据，然后用可视化项和指标进行分析，最后在仪表板中呈现。

资产类型及其创建位置和所在位置：

- **[数据](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)**始终是 Data 360 对象：以 DLO 形式存储的 DMO、DLO、CIO 或 CSV。有关详细信息，请参见[基本数据术语和概念](https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_sf_datacloud_terms.htm#data-terms-essentials)。
- **[语义模型](https://help.salesforce.com/s/articleView?id=analytics.semantics.htm&type=5)**可以在 Data 360 或 Tableau Next 中创建。它们是使用语义模型生成器创建的。
- **[指标](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)**是依据语义模型创建的，无论是在 Data 360 还是 Tableau Next 中。
- **[可视化项](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm&type=5)**是在 Tableau Next 中创建的。可视化项是使用可视化项生成器创建的。
- **[仪表板](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm&type=5)**是在 Tableau Next 中创建的。仪表板是使用仪表板生成器创建的。

![](/tableau/current/zh-cn/tableau-next/zh-cn/Img/tab_next_data.png)

在看到分析并付诸行动之前，分析是没有用的。Tableau Next 资产的[共享和嵌入](https://help.salesforce.com/s/articleView?id=analytics.tua_embed.htm&type=5)发生在工作流程中，包括在 [Slack](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_slack_share.htm) 中。借助集成的 [Agentforce](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_questions.htm&type=5) ，帮助您创建或使用分析的代理触手可及。

## 用于组织、构建和共享分析资产的工作区

工作区可以直接包含这些资产，也可以包含对资产的引用。资产可以位于工作区本身、另一个工作区或 Data 360 中。对资产的引用是指指向位于工作区外部的资产的链接。工作区中的资产列表是可一起用于分析的可能部分的列表。

![显示各种资产类型的工作区](/tableau/current/zh-cn/tableau-next/zh-cn/Img/tableau_next_workspace.png)

一般情况下，每当您在处理需要自己的资产集合的离散项目时，都会创建一个新的工作区。如果相关分析需要相同的资产，则可以使用相同的工作区。当分析问题不同时（即使某些相同的资产可能相关），创建不同的工作区也可能很有用。

资产必须位于单个工作区中。它们可以通过添加对现有资产的引用来跨多个工作区使用。以引用方式添加资产时，它不会复制到另一个工作区中，它只是在该处添加书签以便于访问。

## 工作区中的资产类型

**数据**可以位于 Data 360 中，也可以位于外部并由 Data 360 对象引用。Tableau Next 工作区仅包含数据的连接信息。

- Tableau Next 可以连接到来自 Data 360 的 DMO（数据模型对象）、DLO（数据湖对象）和 CIO（计算见解对象）。
- CSV 文件可以连接到 Tableau Next 工作区，数据以 DLO 形式上载并存储在 Data 360 中。

如需更深入地了解 Tableau 和 Tableau Next 上下文中的数据，请参见[基本数据术语和概念](https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_sf_datacloud_terms.htm#data-terms-essentials)。

**语义模型**形成语义层，由数据模型（使用哪些 DMO 以及它们如何相互关联）和数据的业务定义（字段名称、聚合、计算等）组成。从本质上讲，语义通过为原始数据提供上下文来增加意义。语义模型是使用语义模型生成器构建的，语义模型生成器位于 Tableau Next 和 Data 360 中。Tableau Semantics 是为语义模型提供支持的技术，它还控制分析所需的查询。

如需详细了解 Tableau 和 Tableau Next 上下文中的语义模型，请参见[数据语义基础](https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_sf_datacloud_terms.htm#semantics-essentials)。

**指标**基于 Tableau Next 或 [Data 360](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm&type=5) 中的语义模型构建，是跟踪一段时间内度量变化的简化方法。指标可以按不同的维度进行分组和筛选。与可视化项不同，指标具有一致的格式，可以一目了然地了解关键数据趋势。

**可视化项**是分析的单位。可视化项是单个图表或图形，通过拖放可视化生成器构建。例如，这些可视化项可以是条形图、折线图或散点图。

**仪表板**可以包含来自 Tableau Next 或 Data 360 的指标、来自 Tableau Next 的可视化项，以及特定于仪表板的小部件，例如文本、筛选器和按钮。仪表板还可以拉入由 Salesforce Flows 驱动的操作。与使用可视化项相比，您可以设置仪表板格式并添加更多上下文，因此业务用户使用的大多数分析应该是仪表板，而不是可视化项。

## 使用 Tableau Next

### 您所在位置的数据和语义

随着 [Tableau Next 和 Tableau](https://help.tableau.com/current/online/zh-cn/tableau_next_tableau_product_overview.htm) 继续构建更强大的集成，我们增加了在您想要的地方进行分析的功能，而不管您的数据位于何处。

为什么您将数据放在一个地方，而想要在另一个地方进行分析？出于多种原因，您可能希望在与数据所在位置不同的环境中进行分析：

- 您希望在更熟悉的环境中工作。
- 您需要使用仅在特定平台上可用的功能。
- 您希望在使用者所在的地方进行分析。

### 互操作性

Tableau Cloud、Tableau Server 和 Tableau Desktop 有一个 [Tableau Semantics 连接器](https://help.tableau.com/current/pro/desktop/zh-cn/examples_tableau_semantics.htm)，用于访问和使用 Tableau Semantics 中的语义模型。

Tableau Next 能够在 Tableau Cloud 站点中[通过已发布数据源 (PDS) 创建语义模型](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_create_from_pds.htm&type=5)。

- **注意**：若要依据已发布数据源创建语义模型，Salesforce 用户和 Tableau Cloud 用户之间需要存在链接。请参见 Salesforce 帮助中的[在 Salesforce 和 Tableau 之间建立信任](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_models_pds_trust.htm&type=5)，了解详细信息。

### Agentforce for Analytics

Agentforce 是 Tableau Next 不可分割的一部分。借助 [Agentforce Tableau](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa.htm&type=5)，您可以使用 Data Pro、Concierge 和 Inspector 更快地将数据转化为见解。

### Tableau Next 站点管理员的设置

Tableau Next 与 Data 360 深度集成。让分析师和分析使用者进入 Tableau Next 包括以下几个步骤：

1. 为 Tableau Next 设置 Data 360
2. 设置 Tableau Semantics
3. 创建 Tableau Next 管理员
4. 启用 Tableau Next
5. 为用户分配 Tableau Next 权限集

有关详细信息，请参见 Tableau Next 帮助中的[管理员：设置 Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5)，或 Tableau 帮助中的 [Tableau Next 设置指南](https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide.htm)。