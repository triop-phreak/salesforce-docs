---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3a4c68a3d6c668cc5783c390218dc41638e31fc61eceefc5e345cb31b543bb7
title: 步骤 7：构建 Tableau Next
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/tableau-next/tableau_next_setup_guide_build.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_build.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d1e70ce6421d4ac88e857af41c44a8e13dfb89e40d9657dbfe7f8da37ac8331f
description: "Step 7 of Tableau Next setup: build workspaces, models, metrics, and dashboards."
products:
  - Tableau Next
---
[跳转到主要内容](#main-content)

# 步骤 7：构建 Tableau Next

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

**谁来执行此步骤？**具有“Tableau Next 管理员”、“Tableau Next 平台分析师”或“Tableau Next 自助服务分析师”权限集的任何用户。

**关于此步骤：**完成设置并启用功能后，您和您的团队即可在 Tableau Next 中分析数据并对其采取措施。

## 创建工作区

**为什么：**Tableau Next 中的所有内容都是在工作区内创建的。工作区是分析师创建和重用分析资产以回答其数据相关问题的灵活场所。

怎么做

1. 在 Tableau Next 主页上，单击“新建工作区”。
2. 为工作区命名。
3. 添加工作区的描述。

了解详细信息：[在 Tableau Next 工作区中分析数据](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm)

## 将数据连接到工作区

**为什么：**Tableau Next 依赖于来自 Data Cloud 的数据。这可以是访问 Data Cloud 中的现有资产，或者将数据（例如 CSV 或 Excel 文件）从 Tableau Next 上载到 Data Cloud。

怎么做

1. 添加现有数据资产。
    
    1. 在工作区选项卡上，单击“添加”，然后选择“现有资产”。
    2. 在“Select an Object to Add”（选择要添加的对象）窗口中，选择要上载的资产。
    3. 若要缩小搜索范围，请按类型筛选资产，或在“Search”（搜索）框中输入名称。
    4. 单击“选择”。
2. 上载一个文件。
    
    1. 从新工作区中：单击“连接到新数据”，然后单击“上载文件”。
    2. 从现有工作区中：单击“添加”，选择“新数据”，然后单击“上载文件”。

了解详细信息：[将数据添加到 Tableau Next 工作区](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm)

## 创建语义模型

**为什么：**借助语义模型，您的数据将统一为一个单一的真实来源，可在整个 Salesforce 中访问。语义模型通过将数据映射到标准化的业务术语和逻辑，提供了一种在 Salesforce 中一致地解释数据的方法。

怎么做

1. 在工作区中，单击“添加”，并选择“新建语义模型”。
2. 选择要在其上建立关系的数据模型对象，并单击“选择”。
3. 若要添加另一个数据对象，请在“Data Objects”（数据对象）下单击加号图标。
4. 如果要基于公共字段连接数据对象，则可以创建关系。您可以手动执行此操作，也可以让 Einstein 为您[建议关系](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)。
5. 单击“Show Suggestions”（显示建议），然后查看建议并根据需要应用。您可以随时使用“Suggested Relationships”（建议的关系）开关打开或关闭建议。
6. 通过添加更多数据对象、计算字段、参数和逻辑视图来继续构建模型。有关详细信息，请参见[在语义模型中构建数据结构](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)。

**注意：**如果您想通过 Concierge 使用自然语言浏览指标详细信息和仪表板，您需要在构建指标或仪表板所依据的语义模型上启用分析代理就绪性。

了解详细信息：[关于语义模型](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)

## 定义和添加指标

**为什么：**指标是一种业务 KPI，您可以随着时间的推移对其进行跟踪并使用它来评估绩效或业务流程。指标派生自一个或多个度量。您可以将情绪应用于指标（例如，向上是好是坏）、聚合（例如，总和、非累积、平均值、最小值、最大值）和其他业务上下文。

怎么做

1. 从工作区中，打开要用于定义指标的模型。
2. 若要创建新指标，请从“新建”下拉列表中选择“度量”。
3. 定义指标。有关详细信息，请参见[在 Data 360 中为语义模型创建指标](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)。

了解详细信息：[关于指标](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)

## 构建可视化项和仪表板

**为什么：**Tableau Next 是一个可视化分析平台。可视化项和仪表板对于在 Tableau Next 中分析数据至关重要。

怎么做

创建可视化项和仪表板对于本指南中的单个分步部分而言过于复杂。通读这些帮助文档，了解如何在 Tableau Next 中构建功能丰富的可视化项和仪表板。

- [在 Tableau Next 中构建见解丰富的可视化项](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
    
    可视化项以图表或图形的形式呈现数据。可视化项是探索和分析数据的有力方式。在 Tableau Next 中，您可以构建具有丰富功能、筛选器、计算和操作的可视化项。

- [使用 Tableau Next 创建有效仪表板](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
    
    Tableau Einstein 仪表板旨在通过提供您需要的所有关键信息的清晰直观概述来简化您的工作流。无论您是在跟踪性能指标、管理任务还是监视关键数据，仪表板都可将所有功能集中在一个地方。

## 共享和嵌入资产

**为什么：**与其他用户共享您的工作区和资产。将 Tableau Next 指标和仪表板嵌入 Lightning 页面。

怎么做

1. 与用户共享 Tableau Next 资产
    
    1. 在工作区、仪表板、可视化项或语义模型上，单击“共享”。
    2. 在“Manage Access”（管理访问权限）选项卡上，输入要与之共享的用户的名称，然后选择用户。
    3. 对于工作区，请为用户选择“Viewer（查看者）”或“编辑者”角色。只有“Viewer（查看者）”可用于其他资产类型。
    4. 单击“添加”。
    5. 单击“完成”关闭该共享选项。
2. 将 Tableau Next 仪表板添加到 Lightning 页面
    
    1. 在要嵌入仪表板的 Lightning 页面上，单击“Setup”（设置）图标并选择“Edit Page”（编辑页面）。
    2. 从 Lightning App Builder 组件选项板中，选择“Tableau Next Dashboard”（Tableau Next 仪表板）并将组件拖到页面上。
    3. 在组件属性面板中，使用仪表板下拉列表选择要嵌入的仪表板并配置其余属性。
    4. 嵌入组件后，保存并激活 Lightning 页面。
3. 将 Tableau Next 仪表板添加到 Lightning 页面
    
    1. 在要嵌入指标的 Lightning 页面上，单击“Setup”（设置）图标并选择“Edit Page”（编辑页面）。
    2. 从 Lightning App Builder 组件选项板中，选择“Tableau Next Metric”（Tableau Next 指标）并将组件拖到页面上。
    3. 在组件属性面板中，配置属性。
    4. 嵌入组件后，保存并激活 Lightning 页面。

了解详细信息：[共享和嵌入](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)

## 您已经完成了！

恭喜！您已在 Tableau Next 中创建了分析内容。

## 资源

- [分析 Tableau Next 工作区中的数据](https://help.salesforce.com/s/articleView?id=analytics.tua_workspace_about.htm&type=5)
- [将数据添加到 Tableau Next 工作区](https://help.salesforce.com/s/articleView?id=analytics.tua_data_add.htm&type=5)
- [使用建议的关系创建关系](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- [启用分析代理就绪性](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_agent_readiness_enable.htm)
- [在语义模型中构建数据结构](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_data_model_builder.htm)
- [关于语义模型](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm)
- [在 Data 360 中为语义模型创建指标](https://help.salesforce.com/s/articleView?id=analytics.c360_a_sl_metrics_create.htm)
- [关于指标](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_metrics.htm&type=5)
- [在 Tableau Next 中构建见解丰富的可视化项](https://help.salesforce.com/s/articleView?id=analytics.tua_create_viz.htm)
- [使用 Tableau Next 创建有效仪表板](https://help.salesforce.com/s/articleView?id=analytics.tua_create_dashboard.htm)
- [共享和嵌入](https://help.salesforce.com/s/articleView?id=analytics.tua_deploy_share.htm&type=5)