---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebe536dfab1975fdacc2f5589fd6fe4be320f7648d5712aede869e5641e1a58f
title: 为站点禁用或启用“数据问答”(Ask Data) 功能
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/ask_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd9504ecf7534fea11993804ba220f12bbc61ed8b915f0202aa5237144700b2e
description: “数据问答”(Ask Data) 功能和指标的重要变化
products:
  - Tableau Server
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 为站点禁用或启用“数据问答”(Ask Data) 功能

**“数据问答”(Ask Data) 功能和指标的重要变化**

Tableau 的“数据问答”(Ask Data) 和指标功能在 Tableau Cloud 2024 年 2 月版和 Tableau Server 版本 2024.2 中已停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见 [Tableau AI 和 Tableau Pulse 如何重新构想数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-gpt)。

默认情况下已为站点启用“数据问答”(Ask Data) 功能，但 Tableau 管理员可能会禁用它。

1. 转到“常规”站点设置。
2. （仅限 Tableau Server）在“Web 制作”部分，选择“允许用户在其浏览器中编辑工作簿”。
3. 在“‘数据问答’（Ask Data）功能的可用性”部分，从以下选项中进行选择：
    
    - “已启用”将为所有已发布的数据源创建“数据问答”(Ask Data) 功能镜头。
    - “已禁用”会在整个站点中隐藏“数据问答”(Ask Data) 功能，同时保留有关以前创建的镜头的信息，以便在重新启用“数据问答”(Ask Data) 功能的情况下可以将其还原。

**注意：**从版本 2019.4.5 开始，Tableau Server 管理员可以配置默认情况下是否启用“数据问答”(Ask Data) 功能。