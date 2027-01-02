---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53e0ff8eb9b36bae1443ac4d994f77685dbdc4e0ac0b7e7139a3f925e5fad652
title: Tableau 部署
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_deployment.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_deployment.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 513048edd551ae99a0287b0706b6b5f20eedfd324d061ace3b4e34deea91f98d
description: Blueprint overview of planning a Tableau deployment to solve business problems at any scale.
---
[跳转到主要内容](#main-content)

# Tableau 部署

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

现在就是优先考虑数据和分析的最佳时机。贵公司（无论规模如何）已经在收集数据，而且很可能只是通过分析其中一小部分数据来解决业务问题，获得竞争优势并推动企业变革。伴随着企业数据呈现爆炸性增长、数据库技术层出不穷且对分析技能的需求日益高涨，当今最高效的 IT 组织都已经将重点转移到实现自助服务；为此，它们大规模部署和运行 Tableau，并对不同的数据源进行整理、编排和统一，让业务用户和专家等都能够创作和使用内容。

Tableau 重视选择灵活性，我们要主动适应，而不是支配您的企业架构。Tableau Server 和 Tableau Cloud 可利用您现有的技术投资并集成到您的 IT 基础架构中，为您的用户提供自助式现代分析平台。我们提供本地、云和托管选项，总有一个 Tableau 版本可以满足您的需求。以下是这三种类型的比较：

<table style="width: 100%;"><colgroup><col><col><col></colgroup><thead><tr><td>类型</td><td>优点</td><td>缺点</td></tr></thead><tbody><tr><td>Tableau Server - 本地</td><td><p>完全控制硬件和软件</p><p>基础架构和数据受到防火墙保护</p></td><td><p>需要专门安排管理员来管理硬件和软件</p><p>需要通过其他基础结构来访问网络外（移动网络、外部网络）资源</p></td></tr><tr><td>Tableau Server - 公有云 (IaaS)</td><td><p>完全控制托管硬件上的软件</p><p>基础架构与数据位于同一位置（便于迁移到云）</p><p>可根据需要灵活增加或降低硬件容量</p></td><td><p>需要专门安排管理员来管理软件</p><p>需要通过其他基础结构来访问网络外（移动网络、外部网络）资源</p></td></tr><tr><td>Tableau Cloud (SaaS)</td><td><p>完全托管的解决方案（硬件、软件升级）</p><p>部署速度快</p><p>便于外部受众访问</p></td><td><p>多租户环境中的单站点</p><p>不支持多维数据集</p><p>没有来宾帐户访问权限</p></td></tr></tbody></table>

在发现阶段，IT 部门完成了相应部署类型的 [Tableau 企业架构调查](https://help.tableau.com/current/blueprint/zh-cn/bp_enterprise_architecture.htm)，并从组织内的各个部门和团队收集了 [Tableau 数据和分析调查](https://help.tableau.com/current/blueprint/zh-cn/bp_data_analytics_survey.htm)信息。企业架构调查有助于您为要与 Tableau 集成的技术和平台确定企业标准和流程。

根据组织角色和职责，Tableau Server 应由系统管理员和指定的 Tableau Server 管理员与相应的 IT 角色协同安装。对于 Tableau Cloud，您需要与您现有的技术进行集成并配置站点设置。由业务团队完成的数据和分析调查可确定数据用例、受众规模和用户并确定其优先级。您需要根据在这两项调查中收集的信息来规划部署策略，包括对 Tableau Server 进行规模评估、安装和配置，或者对 Tableau Cloud 进行集成和配置。除了安装 Tableau Server 或配置 Tableau Cloud 之外，管理员还需要视具体情况，为 Tableau Prep Builder、Tableau Desktop、Tableau Mobile 以及适用于 Tableau Cloud 的 Tableau Bridge 等客户端软件的安装做好规划。

本文档介绍了系统集成和部署最佳做法。它将帮助您规划部署策略。在安装 Tableau Server 之前，请参阅“规划”([Windows](https://help.tableau.com/current/server/zh-cn/plan.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-cn/plan.htm)) 和“基准配置”([Windows](https://help.tableau.com/current/server/zh-cn/server_baseline_config.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-cn/server_baseline_config.htm))。如需完整文档，请访问 Tableau Server 入门指南 ([Windows](https://help.tableau.com/current/server/zh-cn/get_started_server.htm) | [Linux](https://help.tableau.com/current/server-linux/zh-cn/get_started_server.htm))。企业 IT 管理员还应该访问 [Tableau Server 企业部署指南](https://help.tableau.com/current/guides/enterprise-deployment/zh-cn/edg_intro.htm)，该指南在参考架构的背景下为企业场景提供规范性的部署指导。参考架构反映了行业标准的企业部署。我们对参考架构进行了测试，以验证其是否达到安全、规模和性能基准（符合行业标准的最佳做法）。

有关 Tableau Cloud 站点配置和管理，请访问[管理站点](https://help.tableau.com/current/online/zh-cn/to_site_startup.htm)。

## 此部分中的其他文章