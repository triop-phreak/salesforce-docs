---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7310839cfe60b61b2c5afd24e23e97e78aee658da953311ddb302b27754efe94
title: Tableau Cloud 手动迁移指南
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/guides/migration/emg_intro.md
canonical_url: https://help.tableau.com/current/guides/migration/zh-cn/emg_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 86db51060b8bcc304eb35eaa334e047fceeb9376ba626abe14977285a7e097d3
description: 本指南介绍了如何将 Tableau Server 部署手动迁移到 Tableau Cloud。简而言之，本指南对于运行 Tableau Server，用户数少于 100 且熟悉完全手动、自助式迁移过程的管理员很有用。
---
[跳转到主要内容](#main-content)

# Tableau Cloud 手动迁移指南

本指南介绍了如何将 Tableau Server 部署手动迁移到 Tableau Cloud。简而言之，本指南对于运行 Tableau Server，用户数少于 100 且熟悉完全手动、自助式迁移过程的管理员很有用。

如果您有更多的用户并且您的数据要求更复杂，您可能会受益于与[专业服务或经验丰富的迁移合作伙伴](https://www.tableau.com/zh-cn/solutions/tableau-migration)合作来迁移到 Tableau Cloud。再往下，本主题包括有关如何规划迁移的指导。

但首先，让我们确保您了解为什么迁移到 Tableau Cloud 对您的组织来说可能是明智之举。

## 为什么迁移有意义

如果您为一小群用户运行单个 Tableau Server，那么将您的操作转移到 Tableau Cloud 几乎不可能不节省时间和金钱。迁移到 Tableau Cloud 的简单好处是节省了时间，而对于我们大多数人来说，时间往往供不应求。如果您是一名数据科学家或分析师，发现自己意外地运行了 Tableau Server 安装，请迁移并恢复您的数据！

那么更大的组织呢？如果您的组织超过 100 个用户，那么您无疑也将受益于大规模节省成本和时间。Tableau Cloud 专为处理大型组织而构建，但本指南并非如此。如果您希望迁移更大的组织，请查看 [Tableau Cloud 迁移](https://www.tableau.com/zh-cn/solutions/tableau-migration)，在这里您可以了解有关与专业服务或经验丰富的迁移合作伙伴合作的详细信息。

对于许多组织而言，Tableau Cloud 将更快、更可靠，并且比您现在为保持 Tableau Server 正常运行所做的任何工作都更省事。您将永远不需要面对另一个主要的服务器升级，甚至是维护版本更新，如您所知，这实际上只是以另一个名义偷偷进入的升级。Tableau Cloud 始终运行最新版本，具有最新的功能。服务中融入了可靠性和性能。迁移过程结束后，您使用 Tableau Cloud 的时间将花在管理用户和数据上。就是这样。您不需要对服务错误进行故障排除、梳理日志或重新启动，然后再重新启动。

与您的客户经理一起计算支持您的用户的成本。在评估总体成本时，请记住，每用户许可费用的单一指标并不能提供 SAAS 和自托管服务器之间的同类比较。如果不包括管理 Tableau Server 所花费的时间以及更新或租赁硬件的资本成本，则这种比较尤其贫乏。在云中运行单个服务器的年度成本可能超过 10,000 美元。当然，任何分析都必须包括维护、定期更新和故障排除的人员成本。

### 深入研究

- 有关迁移到 Tableau Cloud 的快速相关评估，请参阅博客文章[我应该将我的分析迁移到 Tableau Cloud 吗？](https://www.tableau.com/zh-cn/blog/should-i-move-my-analytics-cloud)
- 有关从本地或自托管迁移到 Tableau Cloud 的优势的详细信息，请参见 GigaOm 的研究文章[CxO 决策简介：SaaS 商业智能平台](https://portal.gigaom.com/report/cxo-decision-brief-saas-business-intelligence-platforms)。
- 有关详细介绍现实世界中成本节省和性能改进的案例研究，请参见 [Splunk 迁移到 Tableau Cloud 消除了服务器管理开销并提高了仪表板性能](https://www.tableau.com/zh-cn/solutions/customer/splunk-migrates-tableau-cloud-eliminates-server-admin-overhead)。

## 迁移何时没有意义

以下列表描述了可以继续管理您自己的 Tableau Server 实例而不是迁移的场景。我们致力于不断改进 Tableau Cloud，并将在发布新功能以弥补这些差距时更新此列表。但是，在您决定迁移之前，请务必验证 Tableau Cloud 是否满足您的要求。在继续迁移之前，请务必验证您的要求。

- **法规和数据驻留：**您的企业在必须遵守 Tableau Cloud 尚未满足的法规（例如 FedRAMP、PCI 等）或数据驻留要求的空间中运营。请[查看我们的当前合规性列表](https://compliance.salesforce.com/en/services/tableau-cloud)并经常回来查看以了解新认证何时可用。
- **数据源：**您的组织所依赖的数据解决方案不适用于 Tableau Cloud，不受 Tableau Bridge 支持，或者超出了您以兼容方式提取数据的所有权范围。此类数据源的示例包括多维数据集数据源、自定义连接器、打包的 Tableau 连接器 (.taco) 文件等。下一个主题[规划您的迁移](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part1.htm)将介绍 Tableau Cloud 中可用的不同受支持数据源和选项。您还可以下载免费的 [Tableau Cloud 迁移技术准备情况评估](https://exchange.tableau.com/zh-cn/products/921)，以查看您当前正在使用哪些数据源以及 Tableau Cloud 是否支持这些数据源。
- **站点容量：**如果您的数据超过 1 TB，请查看 [Tableau Cloud Advanced Management](https://help.tableau.com/current/online/zh-cn/itm_intro.htm)。否则，请查看[Tableau Cloud 站点容量](https://help.tableau.com/current/online/zh-cn/to_site_capacity.htm)以优化任何必要的整合。[Tableau Cloud 迁移技术准备情况评估](https://exchange.tableau.com/zh-cn/products/921)可以帮助您识别需要整合的资产。
- **身份验证：**如果您需要 LDAP 用于外部身份存储、Kerberos 身份验证或 Kerberos 委托身份验证。
- **数据管理：**Tableau Bridge 不支持 Tableau Prep 流程。如果您需要使用 Tableau Prep 流程对私有网络后面的数据进行自动数据更新，请参见[如何在 Tableau Cloud 中使用本地数据运行 Tableau Prep Conductor 流程](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=zh-cn)。Tableau Bridge 也不支持使用 Python 的 Tableau Prep 流程。

## 谁应阅读本指南

本指南是针对将要迁移到 Tableau Cloud 的个人或团队编写的。本指南专为拥有 100 个或更少用户的 Tableau Server 安装而设计。本指南提供了一个逐步的手动过程，在一两周内将您的组织从 Tableau Server 迁移到 Tableau Cloud 中的全功能站点。

在 Tableau Cloud 中迁移并创建核心管理功能（身份/用户、站点配置、身份验证、数据连接等）后，可以与组织中的创建者共享大部分内容迁移。“创建者”是拥有基于 Creator 角色的许可证的用户。根据您的目标，您（管理员）或您的创建者可以迁移内容。为此，我们创建了大量与迁移相关的内容，供您的 Creator 参考。迁移内容的用户需要拥有 Creator 许可证和对 [Tableau Desktop](https://www.tableau.com/zh-cn/products/desktop) 的访问权限。如果 Creator 要迁移 Tableau Prep 流程，那么他们还必须安装 Tableau Prep Builder。

## 迁移后

在本指南中，我们将尽力涵盖尽可能多的 Tableau Cloud 平台，但有些功能管理员无法代表其最终用户进行设置。迁移完成后，用户将需要对其内容进行一些更新。还有一些特性更适合在 Tableau Cloud 中重新创建，这样可以利用云的原生功能。

### Tableau Cloud 中的功能差异

如前所述，从管理角度来看，运行 Tableau Cloud 与管理自己的 Tableau Server 相比，耗费的劳动力要少得多。您可以在 Tableau Server 帮助主题_“从 Tableau Server 迁移到 Tableau Cloud 的技术注意事项”_ ( [Windows](https://help.tableau.com/current/server/zh-cn/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-cn/migrate_server_to_cloud_overview.htm)) 中找到功能差异的汇总列表。以下是一些最常见的项目。

- 在 Tableau Cloud 中，作为管理员，您无权直接访问 _Tableau Server 存储库_ ([Windows](https://help.tableau.com/current/server/zh-cn/server_process_repository.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-cn/server_process_repository.htm))。作为替代，您可以使用[在线管理见解](https://help.tableau.com/current/online/zh-cn/adminview_insights_manage.htm)来了解您的 Tableau 环境中正在发生的事情，包括当前的许可状态和性能。
- Tableau Cloud 上不提供来宾访问权限。相反，使用[已连接应用](https://help.tableau.com/current/online/zh-cn/connected_apps.htm)来扩大访问范围。
- 虽然不支持完全自定义字体功能，但有一组 Google 字体可用于发布的内容。
- Tableau Cloud 使用租户和站点模型进行管理。使用 [Tableau Cloud Manager](https://help.tableau.com/current/online/zh-cn/cloud_manager_intro.htm)，您可以在租户上创建多个站点，类似于在 Tableau Server 上的操作。默认情况下，您最多可以创建 3 个 Tableau Cloud 站点。根据您购买的 Tableau 版本，此容量将增加 — [企业版](https://help.tableau.com/current/online/zh-cn/to_tab_enterprise_features.htm)最多 10 个站点，[Tableau+](https://help.tableau.com/current/online/zh-cn/to_tab_plus_features.htm) 最多 50 个站点。

运行 [Tableau Cloud 迁移技术就绪性评估](https://exchange.tableau.com/zh-cn/products/921)，了解在迁移到 Tableau Cloud 之前是否有任何可能需要调整的用例。

### 最终用户需要完成的任务

有些功能管理员无法代表他们的最终用户进行设置，或者需要手动重新配置。我们已将完整列表作为[最终用户迁移检查清单](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part7.htm)单独提供，以便您可以直接与您的用户共享，但这些任务包括：

- Webhook
- 嵌入解决方案更新
- 更新 REST API 脚本
- 配置分析扩展程序

## 版本兼容性

 作为一般规则，我们的文档基于最新版本的 Tableau Server，但由于本指南中涵盖的过程不是程序化或自动化迁移，因此我们预计从旧版本的 Tableau Server 迁移到 Tableau Cloud 不会出现问题。严格来说，在管理配置方面，本指南中的过程更像是“移植”而不是“迁移”。

## 许可

Tableau Cloud 使用“基于角色的订阅”许可。Tableau Server 支持“基于角色的订阅”许可和旧版定价模型。如果您使用不同的（早期）许可模式，请联系您的 Tableau 客户团队，将您的许可转换为“基于角色的订阅”。

## 额外支持

阅读本材料后，您可能会决定不自己进行手动迁移，而宁愿将其交给专家。如果是这样，请联系我们[经验丰富的迁移合作伙伴](https://www.tableau.com/zh-cn/solutions/tableau-migration#partners)之一，了解他们如何帮助您加速向 Tableau Cloud 迁移。

## 迁移工作流程

本指南根据迁移到 Tableau Cloud 的分步过程进行组织：

1. [规划您的迁移](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part1.htm)
2. [创建和配置 Tableau Cloud 站点](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2.htm)
3. [迁移虚拟连接](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part2-5.htm)
4. [将数据源、工作簿和 Prep 流程迁移到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part3.htm)
5. [为 Tableau Cloud 重新创建刷新计划](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part4.htm)
6. [为迁移的用户配置权限和内容访问](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part5.htm)
7. [将剩余用户添加到 Tableau Cloud](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part6.htm)
8. [最终用户迁移检查清单](https://help.tableau.com/current/guides/migration/zh-cn/cloud_migration_part7.htm)