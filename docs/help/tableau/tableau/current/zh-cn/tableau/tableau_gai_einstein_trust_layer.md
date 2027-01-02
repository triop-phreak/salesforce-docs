---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2342cfdf0556f1e92af49ec90421491c9ed46ab5d047006dbfa12cae17f9c24e
title: Tableau 中的 AI 和 Einstein 信任层
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/tableau/tableau_gai_einstein_trust_layer.md
canonical_url: https://help.tableau.com/current/tableau/zh-cn/tableau_gai_einstein_trust_layer.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 83019dfec56a4e6a7176e0f2ce0f4c23589ea45f956730212ff06e163d5bb424
description: Details the six Einstein Trust Layer security controls protecting customer data in Tableau Cloud AI features.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# Tableau 中的 AI 和 Einstein 信任层

> [!WARNING]
> 
> 自 2025 年 10 月 14 日起，Data Cloud 已更名为 Data 360。在此过渡期间，您可能会在我们的应用程序和文档中看到对 Data Cloud 的引用。虽然名称是新的，但功能和内容保持不变。

如今，将公司机密和客户数据托付给生成式 AI 并平衡其利益仍然是一个挑战。Einstein 信任层是一个安全的 AI 架构，内置于 Salesforce 平台。它是一套协议、安全技术以及数据和隐私控制，用于在您探索生成式 AI 解决方案时确保您的公司安全。

Tableau 中的 AI 建立在 Einstein 信任层之上，并继承了其所有安全、治理和信任功能。

<table style="width: auto;" class="table--stripes"><colgroup><col style="width: 158px;"><col></colgroup><tbody><tr><td><p><img src="https://help.tableau.com/current/tableau/zh-cn/Img/trust_layer_zero_data_retention_GAI.png" alt="零数据保留"></p></td><td><p><b>零数据保留策略</b></p><p>您的数据不会被第三方 LLM 保留。我们与 Open AI 和 Azure Open AI 合作实施零数据保留策略。</p><ul><li><p>没有数据会用于 LLM 模型训练或产品改进。</p></li><li><p>Tableau 之外不会保留任何数据。</p></li><li><p>没有人会查看发送至 LLM 的数据。</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/zh-cn/Img/trust_layer_secure_data_retrieval_GAI.png" alt="安全数据检索"></td><td><p><b>具有安全数据检索的动态基础</b></p><ul><li><p>Tableau 数据中的相关信息与提示合并以提供上下文。</p></li><li><p>根据执行提示的用户的权限对 Tableau 数据进行安全数据检索，以确定提示的依据。</p></li><li><p>在合并来自 Tableau 数据源的基础数据时，安全数据检索会保留所有标准的 Tableau 基于角色的用户权限和字段级安全控制。</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/zh-cn/Img/trust_layer_prompt_defense_GAI.png" alt="及时防御"></td><td><p><b>及时防御</b></p><ul><li><p>系统策略有助于限制幻觉并降低 LLM 产生意外或有害输出的可能性。</p></li><li><p>LLM 不执行任何计算来生成分析答案。</p></li><li><p>系统策略可能因不同的生成式 AI 特征和用例而异。</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/zh-cn/Img/trust_layer_data_masking_GAI.png" alt="数据屏蔽"></td><td><p><b>基于模式的数据屏蔽</b></p><ul><li><p>在将提示发送到 LLM 之前，可以检测并屏蔽敏感数据。</p></li><li><p>数据屏蔽支持多个地区和语言。</p></li></ul><p>有关数据屏蔽的详细信息，请参见 Salesforce 帮助中的 <a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_trust_lang_region.htm&amp;type=5" target="_blank">Einstein 信任层区域语言支持</a>和<a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_mask_select.htm&amp;type=5" target="_blank">选择要屏蔽的数据</a>。</p></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/zh-cn/Img/trust_layer_toxicity_GAI.png" alt="毒性评分"></td><td><p><b>毒性评分</b></p><ul><li><p>Einstein 信任层根据毒性对内容进行评分。</p></li><li><p>毒性评分被记录并存储在 Data Cloud 中作为审计跟踪的一部分。</p></li></ul></td></tr><tr><td><img src="https://help.tableau.com/current/tableau/zh-cn/Img/trust_layer_auditing_GAI.png" alt="审计"></td><td><b>审计</b><p>仅适用于 Tableau+</p><ul><li><p>提示、响应和信任信号都被记录并存储在 Data Cloud 中。</p></li><li><p>反馈可用于改进提示模板。</p></li><li><p>提供预先构建的报告和仪表板以供分析。</p></li></ul><p>有关审计跟踪的详细信息，请参见 Salesforce 帮助中的<a href="https://help.salesforce.com/s/articleView?id=sf.generative_ai_feedback.htm&amp;type=5" target="_blank">Einstein 审计和反馈数据</a>。</p></td></tr></tbody></table>