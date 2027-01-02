---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d64767d9e1ee6eeb8f7abcabe5d49e3d88af2f61607513a052410b861b6e4e80
title: 步骤 3：启用生成式 AI
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/tableau-next/tableau_next_setup_guide_enable_gen_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_enable_gen_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9f41ca905889d259c41f0fb9157f524a2df5af5483edf83b4a2e3af1ed632be6
description: "Step 3 of Tableau Next setup: enable generative AI and Einstein Trust Layer."
products:
  - Tableau Next
---
[跳转到主要内容](#main-content)

# 步骤 3：启用生成式 AI

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

**谁来执行此步骤？**Salesforce 管理员

**关于此步骤：**尽管不是必需的，但许多不可或缺的 Tableau Next 功能都使用 AI。如果您计划使用分析代理、Data Pro、Concierge、AI 辅助建模，或者您计划捕获反馈和审核数据，则应完成此步骤。

**注意：**此步骤是可选的，但强烈建议使用此步骤以获得 Tableau Next 的完整功能。

## 设置 Einstein 生成式 AI

**为什么：**启用 Einstein 以在整个 Salesforce 中使用生成式 AI 功能。

怎么做

1. 从“Setup”（设置）中的“Quick Find”（快速查找）框中，键入 Einstein Setup（Einstein 设置），并选择“Einstein Setup”（Einstein 设置）。
2. 启用“Turn on Einstein”（启用 Einstein）。

**注意：**如果您找不到 Einstein 设置，请确保您的组织满足您计划使用的任何生成式 AI 功能的先决条件。如需更多支持，请联系您的 Salesforce 客户主管 (AE)。

了解更多信息：[Einstein 生成式 AI](https://help.salesforce.com/s/articleView?id=sf.generative_ai_enable.htm)

## 设置 Einstein 信任层

**为什么：**Einstein 信任层加强了 AI 功能的隐私和安全。

怎么做

1. 从“Setup”（设置）中的“Quick Find”（快速查找）框中，键入 `Einstein`，然后选择“Einstein Trust Layer”（Einstein 信任层）。“Trust Layer setup”（信任层设置）页面包括两个选项卡，一个用于 LLM 数据屏蔽，另一个用于内容安全和保障。
2. 默认情况下已启用数据屏蔽。在“Data Masking”（数据屏蔽）选项卡上，启用数据屏蔽（如果已关闭）以允许 Einstein 信任层检测和屏蔽敏感数据。若要了解可用于数据屏蔽的不同选项，请查看页面顶部的内容。可以关闭或打开单个实体或类别。更改可能需要几分钟时间才会生效。已为代理禁用数据屏蔽。

## 启用 Einstein 生成式 AI 数据收集和存储

**为什么：**需要保存反馈和审核数据。

怎么做

1. 从“Setup”（设置）中的“Quick Find”（快速查找）框中，键入`Einstein Audit`，然后选择“Einstein Audit, Analytics, and Monitoring Setup”（Einstein 审计、分析和监控设置）。
2. 在“Einstein Audit， Analytics， and Monitoring Setup”（Einstein 审计、分析和监控设置）页面中，启用“Audit and Feedback”（审计和反馈）。
3. 选择要在其中存储审计和反馈数据的目标[数据空间](https://help.salesforce.com/s/articleView?id=data.c360_a_data_spaces.htm)。
4. 如果您使用 Data Cloud One 配套连接将您的组织连接到 Data Cloud，您将只能看到与配套组织共享的数据空间。
5. 验证[预先构建的报告和仪表板是否已安装并可用](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_install_report.htm)。安装可能需要几分钟时间才完成。
6. 如果要保护对收集的敏感数据的访问，请参见[为审计和反馈对象实施数据治理权限](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_data_governance.htm&type=5)。

您可以随时关闭数据收集和存储。当您关闭数据收集和存储时，收集数据的数据流将暂停。

有关 Einstein 生成式 AI 的详细信息，请参见[启用 Einstein 生成式 AI 数据收集和存储](https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback_enable.htm)。

## 启用 Agentforce

**为什么：**开始构建、自定义、测试和启动 AI 代理。

怎么做

1. 从“Setup”（设置）中的“Quick Find”（快速查找）框中，键入 Agent，然后选择“Agentforce Agents”。如果您在“Setup”（设置）中没有看到“Agents”，请验证是否已为您的组织启用了 Einstein 生成式 AI。

1. 若要启用 Agentforce，请启用“Agentforce”。

## 您已经完成了！

恭喜！您已经为在 Tableau Next 中配置 AI 功能奠定了基础。

_继续执行_[步骤 4：启用 Tableau Next AI 功能](https://help.tableau.com/current/tableau-next/zh-cn/tableau_next_setup_guide_enable_tua_ai.htm)

## 资源

- [为 Tableau Next 启用 Einstein 生成式 AI](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_ai.htm&type=5)
- [设置 Einstein 生成式 AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5)
- [设置 Einstein 信任层](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&type=5)
- [设置 Einstein 生成式 AI 审计和反馈](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_enable.htm&type=5)
- [启用 Agentforce](https://help.salesforce.com/s/articleView?id=ai.agent_setup_enable.htm&type=5)