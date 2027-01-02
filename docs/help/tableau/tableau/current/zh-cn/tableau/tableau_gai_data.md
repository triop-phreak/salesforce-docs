---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1fe32e8863e47a518e6a542050d354c73b41d0efbcd820ad4aac5ce3237f75b3
title: Tableau 中的 AI 和数据使用
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/tableau/tableau_gai_data.md
canonical_url: https://help.tableau.com/current/tableau/zh-cn/tableau_gai_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e66027b659aa7bc98468da0609d66af6493ba3fbfd90152092254db0534d2ee0
description: Details what customer data each AI in Tableau feature sends to the generative AI model and how it is used.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# Tableau 中的 AI 和数据使用

Tableau 中的 AI 建立在数据之上。作为 Tableau 客户，了解您启用 AI 的功能中使用了哪些数据非常重要。

此表列出了客户数据（即客户向我们的服务提交的数据（如我们的[主要服务协议 (MSA)](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/Salesforce_MSA.pdf) 中所定义））和使用数据（即与用户与 Tableau 交互相关的数据）。

提交到启用了 Tableau 中的 AI 的功能的数据可用于改进您的服务和功能或开发您无需支付额外费用即可访问的新功能。

**注意**：此列表中的功能不使用全局模型，这些模型寻找跨多个 Tableau 客户的聚合、匿名趋势。

<table style="width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><td><b>产品</b></td><td><b>功能</b></td><td><b>使用的数据</b></td><td><b>使用的生成式 AI 模型</b></td></tr><tr><td>Tableau Cloud</td><td>Pulse 中的 Tableau Agent<p>Tableau Pulse 见解摘要</p></td><td><p>指标定义。这包括度量、时间维度、聚合、可调维度筛选器、货币单位和自定义单位名称。</p><p>客户在已发布数据源中提供的数据，用于创建 Tableau Pulse 指标。没有已发布数据源元数据用于增强 AI 上下文。</p><p>客户在 Tableau Pulse 中创建指标定义时提供的数据。</p><p>从上述数据的组合中得出的统计见解。</p></td><td><p>Azure OpenAI</p><p>（模型支持取决于地区）</p></td></tr><tr><td>Tableau Cloud、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、Tableau Server</td><td>Tableau Agent - 辅助可视化项制作</td><td>客户在Tableau Agent 文本框中输入的问题。<p>与 Tableau Agent 一起使用的数据源的元数据描述</p><p>数据源中的字段，包括标题、描述（仅用于可视化项生成）、角色、字段类型、数据类型、默认聚合、计算公式、字段表名称以及可视化项中的字段位置。</p><p>数据源元数据，例如 ID 或名称、LUID 和有效的计算函数。</p><p>来自与 Tableau Agent 一起使用的数据源的数据样本（1000 个唯一值或更少）。</p></td><td><p>Tableau Cloud：Azure OpenAI</p><p>Tableau Server：OpenAI、Azure OpenAI、自定义网关（任何模型）</p></td></tr><tr><td>Tableau Cloud、<span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>、Tableau Server</td><td>Tableau Agent - <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 可视化项制作中的 AI 辅助调色板</td><td><p>客户在文本框中键入的调色板描述。</p><p>调色板类型（分类、发散或连续）。</p></td><td><p>Tableau Cloud：Azure Open AI</p><p>Tableau Server：OpenAI、Azure OpenAI、自定义网关（任何模型）</p></td></tr><tr><td>Tableau Cloud、Tableau Server（版本 2026.3 及更高版本）</td><td><p>仪表板中的 Tableau Agent - 创建仪表板摘要和见解，并回答有关您的数据的问题。</p><p><span class="note"><b>注意</b>：Tableau Server 上的仪表板中的 Tableau Agent 目前处于测试版阶段。</span></p></td><td><p>仪表板概述：</p><ul><li><p>仪表板图像（以 base64 编码字符串形式显示）。</p></li><li><p>仪表板元数据。这包括仪表板标题和工作表元数据列表（工作表 Id、工作表标题、数据源 LUID）。</p></li></ul><p>仪表板见解：</p><ul><li><p>仪表板图像（以 base64 编码字符串形式显示）。</p></li><li><p>“数据指南”异常值。这包括维度标题、格式化度量值、度量标题和工具提示（如果作者启用）的列表。</p></li><li><p>Pulse 见解。这包括见解文本（度量和维度名称及值）和仪表板元数据，例如仪表板标题和工作表元数据列表（工作表 Id、工作表标题、数据源 LUID）。</p></li></ul><p>仪表板问答：</p><ul><li><p>应用于仪表板的筛选器名称和值。这可能包括分类选择、数值范围、日期范围、通配符模式以及应用它的工作表的名称。</p></li><li><p>数据源数据，例如表和列名称、列数据类型、列描述和表关系（联接定义）。</p></li><li><p>查询返回的数据值。将一小部分字段值样本发送到 LLM 以帮助其理解数据。然后针对整个数据源执行生成的 SQL。</p></li></ul></td><td><p>Tableau Cloud：Azure OpenAI</p><p>Tableau Server：OpenAI、Azure OpenAI、自定义网关（任何模型）</p></td></tr><tr><td>Tableau Cloud、Tableau Server、Tableau Prep Builder</td><td>Tableau Agent - Tableau Prep 中的流程助手</td><td>客户在Tableau Agent 文本框中输入的问题。<p>客户通过 Tableau Agent 提交的反馈。</p><p>与 Tableau Agent 一起使用的数据源和流程步骤的元数据描述（例如数据源中的字段和流程中的字段位置）。</p><p>字段名称（而非描述）和字段数据类型</p><p>来自与 Tableau Agent 一起使用的数据源的数据样本。数据源中未排除任何数据。</p></td><td><p>Tableau Cloud：Azure OpenAI</p><p>Tableau Server：OpenAI、Azure OpenAI、自定义网关（任何模型）</p></td></tr><tr><td>Tableau Cloud、Tableau Server、Tableau Prep Builder</td><td>Tableau Agent - 在 Tableau Prep 中创建辅助计算</td><td>客户在Tableau Agent 文本框中输入的问题。<p>包含计算字段的 Tableau Prep 流程步骤的元数据（例如字段名称和数据类型）。</p></td><td><p>Tableau Cloud：Azure OpenAI</p><p>Tableau Server：OpenAI、Azure OpenAI、自定义网关（任何模型）</p></td></tr><tr><td>Tableau Cloud</td><td>Tableau Catalog - 数据源、工作簿和表的草稿描述</td><td>数据资产（数据源、工作簿和表）的元数据描述。</td><td>Azure OpenAI</td></tr></tbody></table>