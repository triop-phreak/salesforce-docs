---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7ca8f795096baea97493474348441a663610685a3e4324951e5d2cc6ca08903a
title: 试用 Pulse 中的 Tableau Agent
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/tableau_gai_trial.md
canonical_url: https://help.tableau.com/current/online/zh-cn/tableau_gai_trial.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0659ef3d50a3a2c754e6f67cd5cdbd1d5f1b9cc37995116d0ee323d1febdd1c6
description: Try Tableau Agent in Pulse for a limited time on an existing Tableau Cloud site.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 试用 Pulse 中的 Tableau Agent

**注意：**增强型问答 (Discover) 已重命名为 Pulse 中的 Tableau Agent。功能保持不变。只是名称发生了变化。您将在即将发布的版本中看到名称更改。

Try AI 是面向现有 Tableau Cloud 站点的部分 Tableau Agent 功能的 60 天试用。此试用包含 Pulse 中的 Tableau Agent。通过 Pulse 中的 Tableau Agent，您的用户可以通过对话方式探索指标组并获得见解。试用期间，用户可以提出的问题数量没有限制。有关 Pulse 中的 Tableau Agent 的详细信息，请参见[在 Tableau Pulse 中提出问题并发现见解](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm)。

试用期之外，Pulse 中的 Tableau Agent 需要 Tableau+ 许可版本。试用期结束后，请联系您的销售代表购买 Tableau+ 许可版本，使您的用户能够继续访问。

Try AI 是在现有 Tableau 站点上测试 Pulse 中的 Tableau Agent 的唯一方法。Try AI 不提供对其他 Tableau 中的 AI 功能的访问权限，例如 Web 制作中的 Tableau Agent 或仪表板中的 Tableau Agent。测试这些 Tableau 中的 AI 功能的唯一方法是试用新的 Tableau Cloud 站点。无法在现有 Tableau 站点上测试这些功能。有关详细信息，请参见[使用 Tableau Cloud 新站点试用版启用 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm#GenAI_trial)。

Tableau Pulse 的另外两个 Tableau 中的 AI 功能是见解摘要和提问时的语义匹配。这些功能可在没有 Tableau+ 许可版本的情况下使用，因此您无需 Try AI 即可打开它们。

## Tableau 中的 AI 如何保护您的数据

Pulse 中的 Tableau Agent 建立在 Salesforce Einstein 信任层之上，可确保您的数据安全。此外，Pulse 中的 Tableau Agent 使用 Azure OpenAI 来确保数据驻留和地理缩放。Einstein 信任层可检测敏感数据，例如个人身份信息 (PII)，并在向大型语言模型 (LLM) 发送提示词之前自动屏蔽该 PII。您的数据不会被 LLM 提供商保留或用于训练 LLM。若要详细了解 Tableau 中的 AI 如何保护您的数据，请参见 [Tableau 中的 AI 和数据使用](https://help.tableau.com/current/tableau/zh-cn/tableau_gai_data.htm)、[Tableau 中的 AI 和信任](https://help.tableau.com/current/tableau/zh-cn/tableau_gai_einstein_trust.htm)以及 [Tableau 中的 AI 和 Einstein 信任层](https://help.tableau.com/current/tableau/zh-cn/tableau_gai_einstein_trust_layer.htm)。

Einstein 信任层收集提示词和响应数据以及反馈数据。此信息安全地存储在 Salesforce Data 360 中以用于审计目的，但不会与 LLM 提供商共享。若要了解 Einstein 信任层收集的数据，请参见[关于生成式 AI 审计和反馈数据](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_feedback_about.htm&type=5)。

## 开始试用 Pulse 中的 Tableau Agent

在开始试用之前，请确保您的站点上已设置 Tableau Pulse。若要了解如何启用 Tableau Pulse，请参见[为 Tableau Pulse 设置站点](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm)。

试用开始后无法暂停。即使您关闭 Pulse 中的 Tableau Agent 或完全关闭 Tableau Pulse，试用版也会继续运行。

1. 在 Tableau Cloud 导航面板上，选择“设置”。
2. 在“Tableau 中的 AI”>“Try AI”下，选择“开始免费试用”。开始试用将为您的站点启用 Pulse 中的 Tableau Agent 以及 Tableau Prep 中的 Tableau Agent。有关 Tableau Prep 中的 Tableau Agent 的详细信息，请参见 [Tableau Agent 入门](https://help.tableau.com/current/prep/zh-cn/prep_einstein.htm#launch-tableau-agent)。
3. 在设置页面的顶部，选择“保存”。

试用版不需要进一步的配置。Tableau 中的 AI 由 Salesforce 中的 Einstein 生成式 AI 提供支持，但您无需在试用期间将 Tableau 站点连接到 Salesforce。试用版会自动连接到共享的 Salesforce 组织，这与支持 Tableau Pulse 见解摘要的方法相同。

### 试用结束后的后续步骤

试用结束后，用户将失去对 Pulse 中的 Tableau Agent 的访问权限。如果用户与包含 Pulse 中的 Tableau Agent 链接的旧电子邮件摘要进行交互，这些链接将不再启动 Pulse 中的 Tableau Agent 体验。在试用期间，当 Pulse 中的 Tableau Agent 回答问题时，它会自动创建指标并建议用户关注这些指标。用户仍然可以访问在试用期间创建的任何指标。

您可以购买 Tableau+ 许可版本，以便您的用户继续访问 Pulse 中的 Tableau Agent。如果您购买 Tableau+ 许可版本，系统将为您预置一个专用 Salesforce 组织来支持 Pulse 中的 Tableau Agent。此时，您需要将 Tableau 站点连接到您的专用 Salesforce 组织。有关设置 Salesforce 组织并在试用后将其连接到 Tableau 的信息，请参见[为 AI 配置 Tableau Cloud 站点](https://help.tableau.com/current/online/zh-cn/setup_tabAI_site_setting.htm#GenAI_config_SF_Tab)。

## 将试用限制为特定用户组（可选）

默认情况下，Pulse 中的 Tableau Agent 可供您站点上的所有用户使用。如果您只希望一部分用户能够测试 Pulse 中的 Tableau Agent，请限制为只有特定用户组才能访问。

1. 在 Tableau Cloud 导航面板上，选择“设置”。
2. 在“Tableau 中的 AI”>“按功能划分的 AI 设置”下，选择“Pulse 中的 Tableau Agent：通过对话式分析发现更深入的见解”的“操作”(...) 菜单。
3. 选择“用户访问权限”。
4. 选择要仅允许其访问的用户组，然后选择“应用”。
5. 在设置页面的顶部，选择“保存”。

## 引导用户入门

为了让用户充分利用 Pulse 中的 Tableau Agent，请确保他们关注他们可以探索的指标，并帮助他们了解可以提出的问题类型。

- 有关创建指标定义和指标的信息，请参见[使用 Tableau Pulse 创建指标](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm)。
- 有关向指标添加关注者的信息，请参见[管理关注者](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#Manage)。
- 有关如何访问 Pulse 中的 Tableau Agent 的信息，请参见[使用 Pulse 中的 Tableau Agent 探索指标组](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm#Explore)。
- 有关 Pulse 中的 Tableau Agent 可回答的问题类型的信息，请参见[Pulse 中的 Tableau Agent 的示例问题](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm#example-questions)。