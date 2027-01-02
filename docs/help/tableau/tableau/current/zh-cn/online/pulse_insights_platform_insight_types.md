---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a523aba1b155329bc7b3a71fa2eed5a2d0666a7053c69cb56789d84dbcd474bd
title: Tableau Pulse 中的见解平台和见解类型
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/pulse_insights_platform_insight_types.md
canonical_url: https://help.tableau.com/current/online/zh-cn/pulse_insights_platform_insight_types.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6feaa8a9ded2b0cef961cd475d6991ad6a8db6fe0091e64fda91ffa6ebc78780
description: Understand the insight types detected by Tableau Pulse.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# Tableau Pulse 中的见解平台和见解类型

当您在 Tableau Pulse 中创建指标时，您将自动获取 Tableau Pulse 检测到的每个指标的见解。Tableau Pulse 中的见解平台可检测指标的驱动因素、趋势、贡献者和异常值。它使用自然语言和视觉解释主动标记和描述重要的见解。每个指标的最重要见解与该指标一起显示。

Tableau Pulse 还会针对其检测到的指标见解提出问题。这种引导式问答体验逐步揭示了指标上下文中的见解。当您点击有关数据的建议问题时，答案会显示在的图表中，其中包含有关基础数据的见解。

有关详细信息，请参见 [Tableau Pulse：通过自动化见解主动解答您的常见业务问题](https://www.tableau.com/zh-cn/blog/tableau-pulse-automated-business-insights)和 [Tableau Pulse 如何通过问答方式实现 NLP，从而帮助每个人](https://www.tableau.com/zh-cn/blog/how-tableau-pulse-approaches-nlp-with-qa)。

## Tableau Pulse 检测到的见解类型

用户通常询问的有关指标的问题可以分为众所周知的分析模式：描述性、诊断性、预测性和规范性。

- 描述性问题：我的指标发生了什么变化？
- 诊断性问题：为什么会发生这种情况？
- 预测性问题：接下来可能会发生什么？
- 规范性问题：我应该采取什么行动？

Tableau Pulse 中的见解平台专注于帮助用户回答有关其指标的基本描述性问题，例如：

- 自上一期间或去年同期以来，指标值发生了多少变化？
- 指标随时间变化的趋势如何？
- 维度的哪些成员对指标值的贡献最大？
- 还有哪些其他维度正在将指标值推向有利的方向？

Tableau Pulse 中的见解可以提醒用户 Tableau Pulse 指标中隐藏的更改或异常，以便他们更好地诊断问题。例如：

- 指标值比正常值高还是低？
- 指标值是否异常集中在某个维度的少数实体中？
- 该指标的趋势最近有变化吗？
- 是否存在影响指标值的异常大记录或异常值？

## Tableau Pulse 中的见解类型

Tableau Pulse 中使用以下见解类型：

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 40%;"><col style="width: 40%;"></colgroup><tbody class="table--plain"><tr><td><b>见解类型</b></td><td><b>描述</b></td><td><b>是否可配置？</b></td></tr><tr><td><p>期间变化</p></td><td><p>显示指标在两个时间段之间的变化情况。</p><p>这种见解显示为每个指标的一部分。</p></td><td><p>默认情况下始终开启</p><p>Tableau Pulse 将期间变化见解视为见解摘要。</p></td></tr><tr><td>相关指标（需要 Tableau+ 许可版本）</td><td>根据考虑相关的候选指标显示两个指标之间的关系。</td><td>可以在指标定义设置的“见解”选项卡中打开或关闭。需要选择最多五个可能的相关候选项与单个指标定义进行比较。有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">配置见解</a>。</td></tr><tr><td><p>记录级别异常值</p></td><td><p>在一段时间内指标的行级值的上下文中，显示指标的极高值或极低值。</p></td><td><p>可以在指标定义设置的“见解”选项卡中打开或关闭。需要选择记录标识符字段。有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm#configure-insights" target="_blank" class="xref">配置见解</a>。</p></td></tr><tr><td><p>预测（需要 Tableau+ 许可版本）</p></td><td><p>显示某个指标在该期间剩余时间的预期值，以及预测置信度范围。预测是根据历史指标数据计算的，并且只有在 Tableau Pulse 对预测有信心时才会出现在指标的概览图表上。预测置信度受数据质量、方差和新近度以及要预测的日期周期数的影响。您可以使用指标的见解探索页面上的“询问”按钮查看低置信度预测。</p></td><td><p>可以在指标定义设置的“见解”选项卡中打开或关闭。</p></td></tr><tr><td><p>当前趋势</p></td><td><p>显示当前趋势以传达指标值的变化率、方向和波动。</p></td><td><p>可以在指标定义设置的“见解”选项卡中打开或关闭。</p></td></tr><tr><td><p>趋势变化警报</p></td><td><p>显示与当前趋势显著不同的新趋势。这种见解传达了指标值的变化率、方向和波动。</p></td><td><p>可以在指标定义设置的“见解”选项卡中打开或关闭。</p></td></tr><tr><td><p>意外值</p></td><td><p>显示给定时间范围内的指标值何时高于或低于基于该指标的历史观察结果的预期范围。</p></td><td><p>可以在指标定义设置的“见解”选项卡中打开或关闭。</p><p>关闭此见解以隐藏意外值见解的文本描述和预期范围（图表中的蓝色阴影带）。</p><p>Tableau Pulse 将意外值见解视为见解摘要。</p></td></tr><tr><td><p>目标和阈值细分</p></td><td><p>在指标的细分图表上显示达到目标或阈值的进度。</p></td><td><p>可以在指标定义设置的“见解”选项卡中打开或关闭。</p></td></tr><tr><td><p>目标进度（需要 Tableau+ 许可版本）</p></td><td><p>显示具有总和或计数聚合的指标是否有望在期间结束时达到其目标。需要打开“预测”见解。</p></td><td><p>可以在指标定义设置的“见解”选项卡中打开或关闭。如果您关闭“预测”见解，“目标进度”见解也会关闭。</p></td></tr><tr><td><p>主要驱动因素</p></td><td><p>显示与观察到的指标变化方向相同的变化最大的维度成员的值。</p></td><td><p>可以在指标定义设置的“见解”选项卡中打开或关闭。</p></td></tr><tr><td><p>主要贬损因素</p></td><td><p>显示与观察到的指标变化相反方向变化最大的维度成员的值。</p></td><td><p>可以在指标定义设置的“见解”选项卡中打开或关闭。</p></td></tr><tr><td><p>集中贡献警示（风险垄断）</p></td><td><p>显示少数维度成员何时占对指标贡献的大部分（50% 或更多）。</p></td><td><p>可以在指标定义设置的“见解”选项卡中打开或关闭。</p></td></tr><tr><td><p>主要促成因素</p></td><td><p>显示给定时间范围内指标的维度最高值。</p><p>主要促成因素是在指定时间范围内对范围指标值的贡献排名中排名前 N 的维度成员。</p></td><td><p>默认情况下始终开启</p><p>Tableau Pulse 使用指标中的主要促成因素见解进行细分。</p></td></tr><tr><td><p>排名靠后的促成因素</p></td><td><p>显示给定时间范围内指标的维度最低值。</p><p>排名靠后的促成因素是在指定时间范围内对范围指标值的贡献排名中排名后 N 的维度成员。</p></td><td><p>可以在指标定义设置的“见解”选项卡中打开或关闭。</p></td></tr></tbody></table>

## Tableau Pulse 如何生成和维护可信的见解

以下是 Insights 平台生成用户可以信赖的自动化业务见解的几种方法：

- Tableau Pulse Insights Service 首先使用标准化的确定性统计模型来检测有关保证准确的指标的事实。这些事实在生成见解时充当基本事实。
- 生成的每个见解都仅限于发出请求的用户的数据安全上下文（例如 RLS 设置）。这种方法确保用户只能看到他们有权查看的数据。
- 分析师可以启用或禁用针对指标检测到的不同见解，以便他们可以控制向用户提供的内容。

Tableau Pulse 将这一切整合在一起的方式如下：见解平台统计服务使用正在关注或查看的指标的分析上下文来运行自动统计分析，生成有关指标的事实。这些事实使用用户的数据安全上下文回答不同的问题。

见解摘要是使用基于统计事实的自然语言生成的。最相关的事实由 Tableau 中的 AI 处理。这些事实被用作将语言生成情境化的基本事实。当为站点启用 Tableau 中的 AI 时，生成的结果事实会捆绑在一起并作为见解摘要显示在整个 Tableau Pulse 的多个功能中。

## 见解平台如何确定相关性

为了减少嘈杂因素，Tableau Pulse 仅显示最相关、最有用的见解，并避免显示嘈杂因素或虚假的发现。见解平台考虑以下因素，以确保用户看到的见解相关且有用：

- **见解的分析上下文基于 Tableau Pulse 指标定义**。与在数据中的所有列中寻找见解的其他解决方案不同，见解平台将其分析限制到由分析师策划的指标定义引用的度量和维度。此外，在生成见解时，仅考虑正在查看或关注的指标用户的筛选上下文。
- **见解根据对指标的影响进行排名**。见解平台检测到的每个事实都会根据其对指标值的影响进行评分。仅首先返回被确定为对指标值最具统计影响力的事实。
- **反馈进一步使见解个性化**。用户可以对他们看到的见解提供赞成或反对的反馈，以表明这些见解是否有用。见解平台从中学习，进一步个性化向用户展示的见解类型。
    
    **注意**：当您的 Tableau 站点启用个性化见解排名站点设置时，用户可以对见解提供赞同或反对的反馈。默认情况下已启用此设置。有关详细信息，请参见[关闭个性化见解排名](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#PersonalizedInsightRankingSet)。

当结合使用时，这些因素可确保在针对某个指标检测到的所有见解中，只有最有用的见解才会在 Tableau Pulse 中显示给用户。

## Tableau 中的 AI 如何在 Tableau Pulse 中突出显示见解

启用所需的 Tableau 中的 AI 设置后，Tableau Pulse 会在自然语言摘要和对话式数据探索体验中提供见解。

### 见解摘要突出显示感兴趣的指标

当见解摘要打开并且您关注两个或更多指标时，Tableau Pulse 会提供概述，帮助您查看相关指标的最新见解。此见解摘要显示在摘要顶部和 Tableau Pulse 主页中。有关启用见解摘要的信息，请参见[启用指标见解摘要](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#pulse-insight-summaries)。

Tableau Pulse 会查看您关注的指标，并利用 Tableau 中的 AI 来总结最重要的变化。期间变化和意外值是见解摘要中考虑的见解类型。

见解摘要使用大型语言模型以简单的语言提供个性化概述。Tableau 中的 AI 构建于 Einstein 信任层之上，从而能够在不损害数据安全和隐私的情况下实现可信、合乎道德且开放的 AI 驱动体验。有关详细信息，请参见[适用于 Tableau Pulse 的 Tableau 中的 AI](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#tableau-ai)和[适用于 Tableau 的 Einstein 生成式 AI](https://help.tableau.com/current/tableau/zh-cn/about_tableau_gai.htm)。

### Pulse 中的 Tableau Agent 可为指标组提供相关见解

启用“Pulse 中的 Tableau Agent”后，它会显示在 Tableau Pulse 主页上，并按数据源、定义或时间范围分组显示指标。选择一个问题将带您进入一个页面，其中包含关键见解、相关可视化项、来源参考和建议的后续问题。由于它由 Tableau 中的 AI 提供支持，因此您可以用自己的语言提出问题，以获得与您的数据相关的自然语言答案。

Pulse 中的 Tableau Agent 是 一项必须在 Tableau Cloud 站点设置中启用的 Tableau+ 功能。有关详细信息，请参见[在 Tableau Pulse 中提出问题并发现见解](https://help.tableau.com/current/online/zh-cn/pulse_ask_discover_qa.htm)和 [启用 Pulse 中的 Tableau Agent](https://help.tableau.com/current/online/zh-cn/pulse_set_up.htm#tableau-enhancedQA-discover)。