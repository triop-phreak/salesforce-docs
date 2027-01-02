---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7144228eac8626e06115c36bb996d4f36dccf9a5d464131d6aeb3ab6f0ab82a1
title: 数据问答功能使用情况
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview_ask_data_usage.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview_ask_data_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 24d6f380ee275126895c0a1e7a9478b1988fdf288af2eb0f0acfd70e02c21931
description: Understand the retired Ask Data Usage pre-built dashboard that allowed admins to review Ask Data use for a site.
---
[跳转到主要内容](#main-content)

# 数据问答功能使用情况

**“数据问答”(Ask Data) 功能和指标的重要变化**

Tableau 的“数据问答”(Ask Data) 和指标功能在 Tableau Cloud 2024 年 2 月版和 Tableau Server 版本 2024.2 中已停用。随着自然语言技术的进步，我们正在开发一种改进的界面，使您可以更轻松地提出数据问题并掌握变化。有关详细信息，请参见 [Tableau AI 和 Tableau Pulse 如何重新构想数据体验](https://www.tableau.com/zh-cn/blog/tableau-pulse-and-tableau-gpt)。

“数据问答功能使用情况”视图是一个预构建的仪表板，允许站点或服务器管理员查看和了解站点的“数据问答”(Ask Data) 功能的使用模式和值。管理员可以看到与“数据问答”(Ask Data) 功能的交互度的增长，并监控内部培训或推广的结果。仪表板突出显示了顶部“数据问答”(Ask Data) 功能用户、数据源和数据源所有者，以及一些标题值指标。

![仪表板说明了“数据问答”(Ask Data) 功能的使用情况和采用情况，跟踪了一段时间内用户、查询和数据源的数量。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_ask_data_usage.png)

若要启用“数据问答”(Ask Data) 功能，请参见[为站点禁用或启用“数据问答”(Ask Data) 功能](https://help.tableau.com/current/server-linux/zh-cn/ask_data_enable.htm)。

## 浏览仪表板

“数据问答功能使用情况”视图提供有关整个站点的“数据问答”(Ask Data) 功能的信息。您可以使用以下指标来了解用户交互度，并帮助推动在组织中采用自助分析。

![22 位用户、177 个查询和 930 个数据源证明了“数据问答”(Ask Data) 的使用情况。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_ask_data_usage_top.png)

在仪表板顶部，三个主要指标提供站点上“数据问答”(Ask Data) 功能使用情况的概述。

- “数据问答”(Ask Data) 功能的用户数 - 这显示了站点上“数据问答”(Ask Data) 功能用户的总数。
- “数据问答”(Ask Data) 功能的查询数 - 这显示了站点上发出的“数据问答”(Ask Data) 功能查询总数。
- 与“数据问答”(Ask Data) 功能一起使用的数据源数 - 这显示了与“数据问答”(Ask Data) 功能一起使用的数据源总数。

![两个折线图展示了不同用户和不同数据源所有者随时间的增长情况。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_ask_data_usage_middle.png)

在仪表板的中间，两个折线图显示“数据问答”(Ask Data) 功能在一段时间内的使用情况。

- 一段时间内的不同用户 - 这显示了一段时间内不同的“数据问答”(Ask Data) 功能用户数。
- 一段时间内的不同数据源所有者 - 这显示了一段时间内不同数据源所有者数。

![三个条形图显示位居前列的数据用户、数据源和数据源所有者。](/tableau/current/zh-cn/server-linux/zh-cn/Img/adminview_ask_data_usage_bottom.png)

在仪表板的底部，三个条形图列出位居前列的“数据问答”(Ask Data) 功能用户、数据源和数据源所有者。

- 位居前列的“数据问答”(Ask Data) 功能用户 - 这列出了位居前列的“数据问答”(Ask Data) 功能用户，以及每个用户发出的查询总数。
- 位居前列的“数据问答”(Ask Data) 功能数据源 - 这列出了位居前列的“数据问答”(Ask Data) 功能数据源，以及针对每个数据源发出的查询总数。
- 位居前列的“数据问答”(Ask Data) 功能数据源所有者 - 这列出了位居前列的“数据问答”(Ask Data) 功能数据源所有者，以及每个用户拥有的数据源总数。