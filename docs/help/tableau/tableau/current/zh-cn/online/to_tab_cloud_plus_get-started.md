---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c7bf9597741f4f03039782412a9d71dd6faf0551a4f1d3d26b5b07cf94b957f
title: Tableau Cloud+ 入门指南
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_tab_cloud_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_tab_cloud_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d2436bd635cfe74c047b040f25aa9ee980e95bb4d540409ee14e6ae324a4b1ba
description: Get started with Tableau Cloud+ edition features.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# Tableau Cloud+ 版本入门指南

TTableau Cloud+ 版本可用于 Tableau Cloud。它专门为全面采用 AI 驱动的自助分析而量身定制。它包含针对更大或更复杂的部署定制的高级功能，例如带有 Tableau Agent 的高级 AI 功能、50 个站点限制、发布预览和 Tableau Cloud 的 Premier Success。

Tableau Cloud+ 版本包含一些需要配置的功能，本主题介绍了您需要针对每个功能执行的操作。有些功能是 Tableau Cloud+ 独有的，而其他则是 Tableau Cloud 的其他版本所共有的。一些功能需要在 Salesforce 中进行配置。

初始步骤取决于您的客户类型：

- 新 Tableau 客户
    
    作为 Tableau Cloud 的新客户，您应该在探索 Tableau Cloud+ 版本的独特功能之前熟悉 Tableau Cloud。首先，请参见[入门指南](https://help.tableau.com/current/online/zh-cn/to_get_started.htm)和[关于 Tableau Cloud+ 版本](https://help.tableau.com/current/online/zh-cn/to_tab_cloud_plus_features.htm)，然后请按照以下配置步骤进行操作。
- 现有 Tableau Cloud 客户
    
    对于升级到 Tableau Cloud+ 的现有 Tableau Cloud 客户来说，几乎不需要做任何“迁移”工作。您的现有站点仍保留（无需“迁移”它们），但独特的 Tableau Cloud+ 功能需要一些配置。

## 配置 Tableau Cloud 和 Salesforce 的 Tableau+ 功能

这些 Tableau Cloud+ 功能需要配置才能使用：

- **Tableau Pulse**： [为 Tableau Pulse 设置站点](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm)（**注意：**请务必启用 Tableau Pulse 关键指标摘要，该功能在同一主题中有介绍，如下所示：[适用于 Tableau Pulse 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#tableau-ai)。
- Prep、Catalog 和 Web 制作中的 **Tableau Agent**： [在您的 Tableau Cloud 站点中启用 AI](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm) 以启用 Tableau Agent。
    
    这需要在每个 Tableau Cloud 站点上_和_配置了 Einstein 生成式 AI 的 Salesforce 组织中进行配置。它还需要一个 Data 360 实例。
    
    - 对于没有 Data 360 实例的 Tableau Cloud+ 客户，我们会提供一个。
    - 对于那些没有 Enterprise 版级别或更高版本 Salesforce 组织的用户，我们将在 Tableau Cloud+ 许可证中提供一个。
- **Data 360** 通过设置管理员用户并打开 Data 360 来配置 Data 360：[步骤 2：设置 Data Cloud 架构师用户](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm#setup_dc_permissions)。

以下功能并非 Tableau Cloud+ 独有，但在 Tableau Cloud 实例中提供了其他重要功能：

- **Data Management**：[关于 Data Management](https://help.tableau.com/current/online/zh-cn/dm_overview.htm)（附带一个资源块。有关详细信息，请参见[资源块](https://help.tableau.com/current/online/zh-cn/to_resource_blocks.htm)。
- **Advanced Management**：[关于 Tableau Cloud 上的 Tableau Advanced Management](https://help.tableau.com/current/online/zh-cn/itm_intro.htm)
- **Tableau Cloud Manager**：使用 TCM 管理多个 Tableau Cloud 站点。Tableau Cloud+ 客户最多可获得 50 个站点。有关使用 TCM 的详细信息，请参见[使用 Tableau Cloud Manager](https://help.tableau.com/current/online/zh-cn/cloud_manager_intro.htm)。
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/)：通过专家指导和快速支持从 Tableau 获取最大价值。
- [eLearning](https://www.tableau.com/zh-cn/learn/training/elearning)：使用自定进度的在线课程按照自己的时间表学习 Tableau。