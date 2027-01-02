---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50cb5283bf631fe7290e3bfc517d6f060a8b309cbe112d6d7041aa9d15c3f787
title: 步骤 4：启用 Tableau Next AI 功能
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/tableau-next/tableau_next_setup_guide_enable_tua_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_enable_tua_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0602927f0a9ce6bfbf25bda98d3b974d8f24a30df94828ad264afcd8130c14f9
description: "Step 4 of Tableau Next setup: enable Tableau Next AI features and Agentforce for Analytics."
products:
  - Tableau Next
---
[跳转到主要内容](#main-content)

# 步骤 4：启用 Tableau Next AI 功能

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

**谁来执行此步骤？**Tableau Next 管理员、Slack 管理员

**关于此步骤：**虽然可选，但这些功能是 Tableau Next 不可或缺的一部分。

## 设置 Agentforce for Analytics

**为什么：**Agentforce for Analytics 包含多个有用的功能。Data Pro 可帮助您在 Tableau Next 中创建和优化计算字段。Semantic Model Curation 可帮助您获取关系建议并在 Tableau Semantics 中创建关系。Concierge： Analytics Q&A 可让您在 Agentforce 面板（指标详细信息页面或仪表板视图）中提出问题以浏览您的数据。有关 Agentforce for Analytics 和设置的更深入概述，请参见 Tableau Next 帮助中的 [Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm)。

此步骤分为四个部分。

怎么做

### 激活 Agentforce for Analytics

1. 从“Setup”（设置）中的“Quick Find”（快速查找）框中，键入 `Tableau Next`，并选择“Tableau Next Features”（Tableau Next 功能）。
2. 启用 Agentforce for Analytics。
3. 打开代理功能:
    
    1. Concierge：Analytics Q&A：包括“数据分析”子代理
    2. Data Pro - 语义模型创建：包括“Data Pro - 准备和建模”子代理
    3. Inspector：Proactive Alerts：包括数据通知管理子代理

### 使用分析和可视化模板创建代理

Tableau Next 管理员只需创建此代理一次。

1. 将权限集添加到 Tableau Next 管理员用户。
    
    1. 从“Setup”（设置）中的“Quick Find”（快速查找）框中，键入并选择“用户”。
    2. 选择一个用户，然后单击“Permission Set Assignments”（权限集分配）。
    3. 单击“Edit Assignments”（编辑分配）。
    4. 为该用户选择 Tableau Next 权限集。有关 Tableau Next 权限集的信息，请参见[为用户分配 Data 360 和 Tableau Next 权限集](https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_configure_data_cloud.htm#Assign)。
    5. 选择“Data Cloud 架构师”权限集，然后单击“添加”。
    6. 选择“Tableau Next 管理员”权限集，然后单击“Add”（添加）。
    7. 保存您的工作。
2. 创建分析和可视化代理，并添加“数据分析”和“语义模型策管”子代理。
    
    1. 从“Setup”（设置）中的“Quick Find”（快速查找）框中，键入 Agent，然后选择“Agentforce Agents”。
    2. 单击“New Agent”（新建代理）。
    3. 选择“Create from a Template”（通过模板创建），选择“Analytics and Visualization”（分析和可视化）模板，然后单击“Next”（下一步）。
    4. 查看模板附带的代理的子代理和操作。
    5. 添加子代理：
        
        1. 数据分析：包括“分析数据”操作
        2. Data Pro - 准备和建模：包括“创建计算字段”和“创建语义数据模型”操作
        3. 数据通知管理：包括“创建数据通知”操作
        
        您添加的子代理将分配给您的代理，并在 Agentforce Builder 的“Subagents”（子代理）面板上可见。
    6. 单击“Next”（下一步）。
    7. 定义代理的设置，例如[系统消息](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm)和[语言设置](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm)。这些设置决定了代理在对话中的行为和表现方式。
    8. 使用“Answer Questions with Knowledge”（用知识回答问题）操作选择一个数据源作为代理响应的基础，然后单击“创建”。有关详细信息，请参见[将数据库分配到代理](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm)。
    9. 在 Agentforce Builder 中测试您的代理，以确认您的代理按预期执行并[符合您的安全标准](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm)。
    10. 准备就绪后，[激活您的代理](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm)。
3. 为代理访问创建新的权限集或配置文件。
    
    您可以创建权限集或配置文件来控制哪些用户可以访问您的新分析和可视化代理。如果您已经有一个适用于分析和可视化代理的权限集，则无需创建新的权限集。
    
    若要创建新权限集，请执行以下操作：
    
    1. 从“Setup”（设置）中的“Quick Find”（快速查找）框中，键入并选择“权限集”。
    2. 单击“新建”。
    3. 输入您的权限集信息。
    4. 向权限集中添加所需的权限和设置。有关详细信息，请参见 Salesforce 帮助中的[创建权限集](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm)和[在权限集中配置权限和访问权限](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm)。
4. 授予代理访问权限。
    
    1. 从“Setup”（设置）中的“Quick Find”（快速查找）框中，键入 `Agents`，然后选择“Agentforce Agents”。
    2. 在“Agentforce Agents Setup”（Agentforce Agents 设置）页面上，单击代理的名称以打开其“Details”（详细信息）页面。
    3. 从“Agent Details”（代理详细信息）页面中，选择“Agent Access”（代理访问权限）选项卡。
    4. “Agent Access”（代理访问权限）选项卡仅为 Agentforce 员工代理显示。
    5. 在“Permission Sets with Agent Access”（具有代理访问权限的权限集）中，单击“添加”。
    6. 搜索您在上一步中创建的权限集。
    7. 单击“添加”。

代理将分配给选定的权限集您现在可以在“Agent Access”（代理访问权限）选项卡中查看更新的访问权限。

有关详细信息，请参见[管理员工代理访问权限](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)。有关代理功能的完整列表，包括可选的语义层功能，请参见[设置 Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm) 中的“激活 Agentforce for Analytics”部分。

完成这些步骤后，用户可以选择代理，并从 Tableau Next 中的 AgentForce 中选择新代理。

![Einstein Copilot 下拉菜单将打开，“Select Agent”（选择代理）菜单突出显示“Analytics and Visualization”（分析和可视化）。](/tableau/current/zh-cn/tableau-next/zh-cn/Img/tabnext_select_agent.png)

了解详细信息：[设置 Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)

## 启用语义 AI

为什么：Tableau Semantics 中的 AI 辅助建模（包括使用 Agentforce 创建计算字段操作）所必需。

怎么做

1. 在 Tableau Next 中，单击“管理”，然后单击“设置”。
2. 在“常规”页面上，启用以下一项或多项：
    
    - 语义内置 AI：此工具可加速并简化语义模型的创建和维护。
    - 语义模型 AI 优化（测试版）：此工具启用对语义数据模型的自动检查以发现优化机会。此工具通过引导式解决方案揭示问题，以提高 AI 驱动的代理和分析的模型质量和可靠性。
    - 语义描述生成器（测试版）：此工具使用 AI 为您的语义模型实体起草描述。准确的描述可提高代理响应的准确性。请务必在保存之前查看和编辑建议。
    - 问答校准（测试版）：您可以在 Tableau Next 菜单中访问此工具，在 Concierge 中测试问题，然后验证和校准结果。

## 您已经完成了！

恭喜！您已经为 Tableau Next 配置了强大的代理功能，以便在工作流程中进行分析。

_继续执行_[步骤 5：设置和管理 Slack 和指标见解摘要](https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_slack_insights.htm)

## 资源

- [设置 Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)
- [依据 Agentforce 员工代理模板创建代理](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm)
- [使用 Einstein 创建计算字段](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm)
- [关系建议](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- Concierge：Tableau Next 中的 Analytics Q&A [限制](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm)和[最佳做法](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm)
- [管理员工代理访问权限](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)