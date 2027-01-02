---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f901d97009c5c09026fab8af3f409aa5627bb13ae4b7a8901517fd5180668e8d
title: Tableau+ Bundle 入门指南
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_tab_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_tab_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 463867be90051f65399458c8e65ee497f288faaad35df550f6d486ca590d7d4e
description: Get started with Tableau+ Bundle features.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# Tableau+ Bundle 入门指南

Tableau+ Bundle 是一个专为在 Tableau Cloud 和 Tableau Next 中全面采用自助式代理分析而定制的综合软件包。它包含为更大或更复杂的部署定制的高级功能（如“发布预览”和 50 个站点的限制）、高级 AI 功能（如 Tableau Agent）和 Premier Success for Tableau Cloud。借助 Tableau+ Bundle，客户还可以访问全球首个代理分析平台 Tableau Next

Tableau+ Bundle 包含一些需要配置的功能，本主题介绍了您需要针对每个功能执行的操作。有些功能是 Tableau+ Bundle 独有的，而其他则是 Tableau Cloud 的各个版本所共有的。一些功能需要在 Salesforce 中进行配置。

初始步骤取决于您的客户类型：

- 新 Tableau 客户
    
    作为 Tableau Cloud 的新客户，您应该在探索 Tableau+ Bundle 的独特功能之前熟悉 Tableau Cloud。首先，请参见[入门指南](https://help.tableau.com/current/online/zh-cn/to_get_started.htm)和[关于 Tableau+ Bundle](https://help.tableau.com/current/online/zh-cn/to_tab_plus_features.htm)，然后请按照以下配置步骤进行操作。
- 现有 Tableau Cloud 客户
    
    对于升级到 Tableau+ Bundle 的现有 Tableau Cloud 客户来说，几乎不需要做任何“迁移”工作。您的现有站点仍保留（无需“迁移”它们），但独特的 Tableau+ Bundle 功能需要一些配置。

## 针对 Tableau+ Bundle 功能配置 Tableau Cloud 和 Salesforce

这些 Tableau+ Bundle 功能需要配置才能使用：

- **Tableau Pulse**： [为 Tableau Pulse 设置站点](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm)（**注意：**请务必启用 Tableau Pulse 关键指标摘要，该功能在同一主题中有介绍，如下所示：[适用于 Tableau Pulse 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#tableau-ai)。
- Prep、Catalog 和 Web 制作中的 **Tableau Agent**： [在您的 Tableau Cloud 站点中启用 AI](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm) 以启用 Tableau Agent。
    
    这需要在每个 Tableau Cloud 站点上_和_配置了 Einstein 生成式 AI 的 Salesforce 组织中进行配置。它还需要一个 Data 360 实例。
    
    - 对于没有 Data 360 实例的 Tableau+ Bundle 客户，我们会提供一个。
    - 对于那些没有企业版级别或更高版本 Salesforce 组织的用户，我们将在 Tableau+ Bundle 中提供一个。
- **Data 360** 通过设置管理员用户并打开 Data 360 来配置 Data 360：[步骤 2：设置 Data Cloud 架构师用户](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm#setup_dc_permissions)。

以下功能并非 Tableau+ Bundle 独有，但在 Tableau Cloud 实例中提供了其他重要功能：

- **Data Management**：[关于 Data Management](https://help.tableau.com/current/online/zh-cn/dm_overview.htm)（附带一个资源块。有关详细信息，请参见[资源块](https://help.tableau.com/current/online/zh-cn/to_resource_blocks.htm)。
- **Advanced Management**：[关于 Tableau Cloud 上的 Tableau Advanced Management](https://help.tableau.com/current/online/zh-cn/itm_intro.htm)
- **Tableau Cloud Manager (TCM)**：使用 TCM 管理多个 Tableau Cloud 站点。Tableau+ Bundle 客户最多可获得 50 个站点。有关使用 TCM 的详细信息，请参见[使用 Tableau Cloud Manager](https://help.tableau.com/current/online/zh-cn/cloud_manager_intro.htm)。
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/)：通过专家指导和快速支持从 Tableau 获取最大价值。
- [eLearning](https://www.tableau.com/zh-cn/learn/training/elearning)：使用自定进度的在线课程按照自己的时间表学习 Tableau。