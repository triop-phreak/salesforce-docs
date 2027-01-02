---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b152b4fda66a18acd7d8ace2eb988369e2f5e65d8aefeca58a6aeaab427aab8a
title: 仪表板中的 Tableau Agent
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/dashboard_narratives_overview.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/dashboard_narratives_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6ec3a21e59baded83d83012e280a2eac691dc2c14aeee3f774d8da9c093764fb
description: Create AI-generated dashboard narratives and insights with Tableau Agent (beta).
products:
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# 仪表板中的 Tableau Agent

**注意**：仪表板中的 Tableau Agent 可在 Tableau Server 版本 2026.3 及更高版本中使用。如果您使用采用 OAuth 身份验证的自定义网关连接到您的 LLM 提供商，则不支持仪表板中的 Tableau Agent。若要将仪表板中的 Tableau Agent 与 Tableau Server 一起使用，您必须选择加入测试版。有关详细信息，请参见[在 Tableau Server 站点中启用 AI](https://help.tableau.com/current/server/zh-cn/sites_gai_server.htm)。

作为数据分析师，您需要努力为业务用户构建仪表板，帮助他们快速找到数据见解，从而对最重要的事情采取行动。但是，这些使用者可能需要一些时间才能找到正确的见解，浏览仪表板以找到要关注的正确数据，甚至需要时间才能知道此仪表板是否适合他们。

此外，他们可能有疑问或想要更深入地了解某些数据点。这可能会给作者带来额外的工作量。

认识一下仪表板中的 Tableau Agent，它是仪表板使用者的 AI 助手。Tableau Agent 可以在仪表板中提供数据概览，只需单击一个按钮即可快速获得相关见解。用户还可以提出有关基础数据的深入问题，只需使用自然语言在文本框中键入他们的问题。

Tableau Agent 无法帮助您构建仪表板。但它可以提供有关仪表板的简短摘要、图表见解，并使用文本和表格回答问题。

![Tableau 仪表板，其中 Tableau Agent 窗格打开，显示概述、见解和问题答案。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_all_264.1.png)

## 包含的内容

仪表板中的 Tableau Agent 包括 3 项功能：

- 仪表板概述
- 仪表板见解
- 仪表板问答

所有这些功能都严格遵守您的所有现有 Tableau 权限、访问控制和行级安全性，从而始终将您的安全放在首位。用户将只能访问您希望他们看到的数据。若要充分使用所有这些功能，必须为用户分配“AI 访问”和“完整数据查询”权限。有关详细信息，请参见[先决条件](#Prerequisites)。

### 仪表板概述

_在 Tableau Cloud（带有 Tableau Cloud+ 或 Tableau+）和 Tableau Server 版本 2026.3 及更高版本（带有 Tableau Server+）中受支持_

“仪表板概述”扫描仪表板中的可视化项并返回摘要以告知查看者仪表板的内容。这有助于仪表板使用者获取有关仪表板的上下文，帮助他们快速上手，并知道仪表板适合他们。

作为仪表板作者，您可以为每个仪表板打开或关闭此功能。Tableau Desktop 以及 Tableau Cloud 和 Tableau Server 的 Web 上提供了配置仪表板中的 Tableau Agent 功能的选项。

![Tableau 仪表板，其中 Tableau Agent 打开并显示仪表板摘要。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_overview_264.1.png)

### 仪表板见解

_在 Tableau Cloud（带有 Tableau Cloud+ 或 Tableau+）和 Tableau Server 版本 2026.3 及更高版本（带有 Tableau Server+）中受支持_

“仪表板见解”基于仪表板中的可视化项创建一组摘要见解。它不会在其创建的见解中访问或包含数据源中任何未使用的字段。借助“仪表板见解”，仪表板使用者可以逐个可视化项快速专注于最重要的见解。

作为作者，您可以为每个仪表板的使用者打开或关闭仪表板叙述。您还可以配置仪表板叙述以包括或排除某些工作表，或仅关注某些类型的见解。

Tableau Desktop 以及 Tableau Cloud 和 Tableau Server 的 Web 上提供了配置仪表板中的 Tableau Agent 功能的选项。

![Tableau 仪表板，其中 Tableau Agent 打开并显示每个可视化项的见解。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_insights_264.1.png)

Tableau Agent 可以创建以下类型的见解：

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td><b>见解类型</b></td><td><b>定义</b></td></tr><tr><td>集中贡献</td><td>显示少数维度成员何时占对指标贡献的大部分（50% 或更多）。</td></tr><tr><td>主要驱动因素</td><td>显示与观察到的指标变化方向相同的变化最大的维度成员的值。</td></tr><tr><td>当前趋势</td><td>显示当前趋势以传达指标值的变化率、方向和波动。</td></tr><tr><td>趋势变化</td><td>显示与当前趋势显著不同的新趋势。这种见解传达了指标值的变化率、方向和波动。</td></tr><tr><td>排名靠后的促成因素</td><td>显示给定时间范围内指标的维度最低值。</td></tr><tr><td>主要贬损因素</td><td>显示与观察到的指标变化相反方向变化最大的维度成员的值。</td></tr><tr><td>意外值（异常值）</td><td>显示给定时间范围内的指标值何时高于或低于基于该指标的历史观察结果的预期范围。</td></tr></tbody></table>

### 仪表板问答

在 Tableau Cloud（带有 Tableau Cloud+ 或 Tableau+）和 Tableau Server 版本 2026.3 及更高版本（带有 Tableau Server+）中受支持

当您对仪表板有疑问或只是想更深入地研究数据时，“仪表板问答”就是答案。有了适当的权限，即使是 Viewer（查看者）也可以键入有关其数据的问题，Tableau Agent 将查询基础数据源。

通过“仪表板问答”，您可以使用自然语言提出“什么”和“为什么”问题。例如，“加利福尼亚州哪些被分类为紧急护理的设施的平均等待时间超过 90 分钟？”。“为什么‘客户 A’有很大的负利润？”。

Tableau Agent 可以使用工作簿的数据源（无论是已发布数据源还是嵌入式数据源）回答这些问题。

Tableau Agent 可以使用文本、表格甚至可视化进行回复，您可以更深入地研究回复，看看它是如何得出答案的。“仪表板问答”显示了 Tableau Agent 为找到答案而采取的所有推理步骤，以及它使用的数据的摘要，因此您可以确信回复是准确的。

作为仪表板作者，您可以为每个仪表板打开或关闭此功能。Tableau Desktop 以及 Tableau Cloud 和 Tableau Server 的 Web 上提供了配置仪表板中的 Tableau Agent 功能的选项。

您还可以通过上载组织的业务首选项（例如您的业务如何使用特定数据，或您业务的独特术语）来提高 Tableau Agent 的响应质量。目前仅 Tableau Cloud 支持上载业务首选项。

此外，如果您的组织使用 Tableau Knowledge，仪表板问答中的 Tableau Agent 会直接连接到您的知识图谱。它会评估在整个图谱中定义的全局业务首选项以指导其答案，同时自动摄取您上载的任何工作簿级别业务首选项。有关详细信息，请参见[提高仪表板问答的响应质量](https://help.tableau.com/current/pro/desktop/zh-cn/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A)和[关于 Tableau Knowledge](https://help.tableau.com/current/online/zh-cn/tableau_knowledge_about.htm)。

**注意**：Tableau Knowledge 目前在 Tableau Cloud 中受支持，但在连接到 Tableau Server 时不可用。

![显示 Tableau Agent 回复的 Tableau 仪表板。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/tab_gai_dashboard_Q_A_264.1.png)

## Tableau Agent 和信任

_仅适用于 Tableau Cloud_

Tableau Agent 建立在 [Einstein 信任层](https://help.tableau.com/current/tableau/zh-cn/tableau_gai_einstein_trust_layer.htm)之上，并继承了其所有安全、治理和信任功能。当您与 Tableau Agent 交互时，发送到大型语言模型 (LLM) 的任何数据都不会保存到 LLM，并且绝不会使用任何客户数据来训练模型。

Einstein 信任层可用于在将个人身份信息 (PII) 发送到 LLM 之前使用基于模式的数据屏蔽对其进行屏蔽。使用机器学习和模式匹配技术，提示中的 PII 会替换为通用标记，然后在响应中使用原始值解除屏蔽。有关如何配置数据屏蔽的详细信息，请参见 Salesforce 帮助中的[选择要屏蔽的数据](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_select.htm&type=5)。为了提供额外的保护，Einstein 信任层保证在 LLM 处理提示和答复之后，LLM 会忘记提示和答复。

### Tableau Server（版本 2026.3 及更高版本）

连接到 Tableau Server 时，Tableau中的 AI 功能不会经过 Einstei n信任层。相反，您的请求会直接发送到自己的 LLM 提供商，无论是直接发送还是通过自定义网关发送。这包括针对不同语言的 PII 屏蔽。您有责任确保他们的服务和您的协议能够有效检测和保护 Tableau Agent 支持的语言的 PII。

## Tableau Agent 计费注意事项

**注意**：从 2025 年 10 月开始，Tableau 中的 AI 不再消耗 Einstein Request 积分来使用 AI。其他服务（如 Data 360 服务）仍可能消耗其他类型的积分。Data 360 积分包括数据服务积分和 Flex 积分。消耗的积分类型和数量因您为 Salesforce 组织选择的积分模型而异。有关详细信息，请参见 Salesforce 帮助中心中的 [Einstein Request & Flex Credit Rate Card Updates 常见问题解答](https://help.salesforce.com/s/articleView?id=005197697&type=1)和[审计和反馈的计费注意事项](https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&type=5) 。

当您在连接到 Tableau Cloud 时使用生成式 AI 功能时，如果您使用 Einstein 数据收集和存储（也称为审核跟踪）功能作为 Tableau 中的 AI 设置的一部分，它可能会消耗 Data 360 积分。有关详细信息，请参见 [Tableau 中的 AI 应用](https://help.tableau.com/current/tableau/zh-cn/tableau_gai_usage.htm)。

您可以使用预先构建的仪表板和数字钱包在 Salesforce 组织中查看您的积分消耗情况，或者从 Tableau 连接到您的 Data 360 数据并使用数字钱包表中的数据构建可视化项。有关详细信息，请参见[“查看积分消耗情况”](https://help.tableau.com/current/tableau/zh-cn/tableau_gai_usage_view.htm)。

在 Tableau Server 中连接到 Tableau Agent 时，您将使用自己的 LLM 提供商实例。由于您的数据通过此专用连接流动，因此您的请求不会经过 Einstein 信任层或产生任何相关计费。您的使用将根据您的特定 LLM 提供商协议直接计费。

## 先决条件

必须满足以下先决条件，然后才能在 Tableau 仪表板中使用 Tableau Agent：

- 连接到 Tableau Cloud+、Tableau+ Cloud 站点、Tableau Cloud 试用站点或具有 Server+ 的 Tableau Server（版本 2026.3 及更高版本）。
- （管理员）确保仪表板中的 Tableau Agent 的 Tableau 中的 AI 站点设置已启用。有关详细信息，请参见[在 Tableau Cloud 站点中启用 AI](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm)。
- （管理员、项目主管或内容所有者）为仪表板用户授予工作簿权限“AI 访问”和“完整数据查询”。如果启用，Tableau Cloud 用户还可以直接从工作簿中的 Tableau Agent 请求访问权限。有关详细信息，请参见[配置 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm#configure-ai-in-tableau) 和[权限](https://help.tableau.com/current/online/zh-cn/permissions.htm#DashboardAgent)。
- （作者）使用 Tableau Agent [最佳做法检查清单](https://help.tableau.com/current/online/zh-cn/web_author_einstein_best_practice.htm)以确保您的数据源、工作簿和仪表板针对 Tableau Agent 进行了优化。
- （作者）创建业务首选项 .txt 或 .md 文件，以帮助 Tableau Agent 更好地了解您的业务数据、实践和术语。有关详细信息，请参见[提高仪表板问答的响应质量](https://help.tableau.com/current/pro/desktop/zh-cn/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A)。

## 谁可以执行此操作

您的站点角色将影响您在仪表板中使用 Tableau Agent 执行的操作。

- **Creator** 和**站点管理员 Creator**：在制作和查看模式下查看和使用仪表板中的 Tableau Agent。在制作模式下配置设置。
- **Explorer（可发布）**和**站点管理员 Explorer**：在制作和查看模式下查看和使用仪表板中的 Tableau Agent。在制作模式下配置设置。
- **Explorer**：在查看模式下查看和使用仪表板中的 Tableau Agent。
- **Viewer（查看者）**：在查看模式下查看和使用仪表板中的 Tableau Agent。需要“AI 访问”和“完整数据查询”工作簿权限。

## 此部分中的其他文章