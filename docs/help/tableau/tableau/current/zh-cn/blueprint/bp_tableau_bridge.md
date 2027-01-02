---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ed969e5a734cbb541e54b48e24a9c134885f81840388a6bb096c238e22f9464d
title: Tableau Bridge 部署
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_tableau_bridge.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_tableau_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25dc8f5a8bb15dfbfd30f53af5ff3ec059a7e65f614f545221e702f23bde4a33
description: Blueprint guidance on deploying Tableau Bridge to connect Tableau Cloud to private data, with management models.
---
[跳转到主要内容](#main-content)

# Tableau Bridge 部署

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

注：此主题仅适用于 Tableau Cloud。

大多数公司都采用混合数据架构，将数据分布在公有云环境（例如 AWS Redshift、Snowflake、Google BiqQuery、Azure Synapse 等）、本地环境（例如 SQL Server、Oracle、文件等）和私有云环境 (VPC) 中。Tableau Bridge 可使您的私有数据保持可用和最新状态，让它们能随时通过 Tableau Cloud 进行分析。Tableau Bridge 是一个客户端软件，它运行在您网络中的某台计算机上；不论您完全部署在本地还是部署在虚拟私有云中，它都可以正常发挥作用。

Tableau Bridge 是一款独立的软件，可与 Tableau Cloud 配合使用，无需支付额外费用。这是一种瘦客户端，安装在防火墙之后，可在本地数据和 Tableau Cloud 之间建立连接。该瘦客户端与 Tableau Cloud 协同配合，可使连接到本地数据的数据源保持最新状态；对于这些数据，Tableau Cloud 无法通过出站加密连接直接访问。

Bridge 可用于纵向和横向扩展。在大多数情况下，您将负责对组织中的一些或一池客户端进行设置和管理。每个 Bridge 都可以同时执行多个实时查询并运行多个数据提取刷新。

## 管理模式

虽然您可以在组织中毫无限制地设置和管理 Bridge，但您的 Bridge 部署很可能属于两种标准管理模式之一。您采用什么样的管理模式，取决于您的 Bridge 部署所需支持的本地数据的类型。

对于大多数情况，我们都建议客户采取集中化模式来管理 Tableau Bridge。

- 集中化模式意味着，各客户端都作为池化资源运行，系统会在客户端之间分散使用量并进行负载平衡。这样，客户就可以轻松扩展 Bridge 的使用规模。
- 如果客户的数据源分布在多个通信受限的网段中，那么最好采取混合管理模式，因为这时需要在每个网段中部署 Bridge 才能直接与 Tableau Cloud 通信。

## 集中化管理

集中化管理模式支持对客户端进行池化处理，并能够最有效地让关系数据保持最新状态。在为客户端完成池化配置后，系统就能够通过可用的所有客户端来并行运行实时查询和刷新作业。

例如，如果您有 20 个刷新作业，并且有 5 个正在运行的可用客户端，那么就可以预期系统会为每个客户端分配 4 个刷新作业。

如果采用这种模式，就意味着：

- 作为站点管理员，您可以根据需要设置并关闭 Bridge 客户端。
- 对于数据源所有者，这意味着他们可以：
    - 通过不间断的发布工作流检测是否需要 Bridge。
    - 直接在 Tableau Cloud 中编辑或更新数据库凭据。
- 使用推荐的计划直接从 Tableau Cloud 安排刷新。
- 对于文件数据，集中化管理使您可以访问整个组织中可用的数据（例如网络共享中的文件）。如果某个文件只在特定计算机上可用，请查阅下面的部分。

## 混合管理

如果数据源连接至网络中的可用数据以及仅在某台计算机上可用的文件数据，并使用 Bridge 来帮助建立连接，那么就需要采取混合管理模式。采用此模式时，将能够获得集中化管理模式的好处，但必须单独管理“命名”或指定的客户端来支持某些文件数据。

如果采用这种模式，就意味着：

- 在设置刷新计划时，必须将连接至文件数据的数据源分配给特定的客户端。设置刷新计划时，如果数据源所有者使用同一 Tableau Cloud 帐户登录到客户端本身，那么该客户端将仅对这位所有者可见。
- 对于连接至文件数据的数据源，一次只能运行一个刷新作业。如果您需要并行运行多个刷新作业，请考虑指定额外的“命名”客户端来支持更高的吞吐量。
- 作为站点管理员，如果您希望保留客户端的所有权，您还必须拥有分配给指定客户端的数据源。

部署 Tableau Bridge 时的重要考虑事项：

- 在规划部署时，站点管理员必须了解用户当前连接到哪些数据，他们使用的是什么连接类型，以及这些连接类型如何影响数据源的管理方式。有关更多信息，请参阅“Tableau Bridge 的连接”主题。
- 了解用来运行 Bridge 的虚拟环境所适用的硬件准则。有关更多信息，请参阅“为 Tableau Bridge 推荐的硬件”主题。
- 为了充分利用最新的安全和功能更新，一定要从“Tableau Bridge 版本”页面安装 Bridge 客户端的最新版本。有关详细信息，请参见“安装 Bridge”主题。
- Bridge 的安装和设置过程很简单。不过，您必须先采取一些额外的步骤，然后才能开始部署。有关更多信息，请参阅“部署 Bridge”主题。
- 使用“并发容量”确定要为您的组织部署的 Tableau Bridge 数量。作为最佳做法，我们建议您相比所需的实际数量多设置一个 Tableau Bridge，以防某个 Bridge 或虚拟机意外停机。有关更多信息，请参阅“将容量池化”主题。

有关详细信息，请参见：

- [Tableau Bridge 主页](https://help.tableau.com/current/online/zh-cn/data_fresh_sync_section.htm)
- [Tableau Bridge 入门指南](https://help.tableau.com/current/online/zh-cn/qs_refresh_local_data.htm)
- [计划 Bridge 部署](https://help.tableau.com/current/online/zh-cn/to_bridge_scale.htm)
- [与 Tableau Bridge 的连接](https://help.tableau.com/current/online/zh-cn/to_sync_local_data.htm)
- [Tableau Bridge 安全性](https://help.tableau.com/current/online/zh-cn/to_bridge_security.htm)