---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d22ba80034241679419f36ee8c1be7c1bc454ad5392fc500ec635485f8e572bd
title: Tableau 内容利用率
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_server_content_utilization.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_server_content_utilization.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8d511b8252abad6aca80461f18aa5e73bf7df9355e0f8b62947749ec78b2b94b
description: Blueprint guidance on interpreting content utilization beyond traffic to views for business decisions.
---
[跳转到主要内容](#main-content)

# Tableau 内容利用率

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

利用率反映了是否有效利用数据可视化来制定业务决策，但仅靠“到视图的流量”是无法窥得全貌的。查看此数据时，应结合 [Tableau Blueprint](https://mkt.tableau.com/TableauBlueprintPlanner_zh-CN.xlsx) Planner 的“用例”标签上记录的预期受众规模来进行考虑。Tableau Server 部署实例将使用 [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights)，基于 Tableau Server 存储库来[创建自定义视图](https://help.tableau.com/current/server/zh-cn/adminview_postgres.htm)。Tableau Cloud 站点管理员可以访问一组称作[在线管理见解](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)的精选数据源。

例如，如果已发布数据源的受众群体由 500 名用户组成，这些用户应该每天至少使用该数据源一次，那么“到视图的流量”仪表板就应该显示一个月（20 个工作日\*500 名用户）的查看次数大约为 10000 次。现在，如果 250 人每天查看该仪表板两次，那么您的参与度为 50％，您可以根据这条线索了解仪表板信息是否具有相关性，是否存在技能短板，或者是否有一半的受众没有意识到有这样一个仪表板可以帮助他们完成自己的工作。

对于发布到 Tableau Server 的内容，各个内容创建者只需将鼠标悬停在工作簿的缩略图上或者从菜单中选择“谁看过此视图”，即可在迷你图工具提示中看到其内容的利用率。在 Tableau Cloud 上，您可以通过使用“在线管理见解”中的“TS 事件”数据源来了解哪些人访问过某个可视化。有关 Tableau Cloud 在线管理见解的更多信息，请参阅[浏览数据源](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm#explore-the-data-sources)。

![显示内容利用率的工具提示。](/tableau/current/zh-cn/blueprint/zh-cn/Img/bp_server_content_utilization_272x170.png) ![“谁看过此视图”菜单选项，用于查看内容利用率。](/tableau/current/zh-cn/blueprint/zh-cn/Img/bp_server_content_utilization_1_257x164.png)

内容利用率

1. 在网站或项目中，视图流量是什么？（每月）- 了解网站和项目的使用趋势有助于您了解增长情况，或判断是否可以通过更多的社区活动为用户提供关于可用内容的知识。在下图中，您可以看到以红色表示的项目中的流量显著下降，而底部的其他颜色则较为平坦。在 Tableau Server Insights 和 Tableau Cloud 在线管理见解中，都请使用“TS 事件”。

![折线图显示了六个月内各个项目的查看流量。](/tableau/current/zh-cn/blueprint/zh-cn/Img/bp_server_content_utilization_2.png)

1. 最近 180 天视图流量与最近 30 天视图流量相比如何？（每月）- 应根据一段时间内的活动阈值审核和归档低流量视图。如果内容在发布后无人查看，这些内容会消耗系统资源，并可能导致用户在寻找相关度更高的内容时更加费力。在下面的示例中，过去 30 天内只访问了三个仪表板（橙色）。在 Tableau Server Insights 中，请使用“TS 内容”。注：Tableau Cloud 在线管理见解中包含 90 天的数据。对于 Tableau Cloud，您应使用“TS 事件”来衡量过去 90 天与过去 30 天访问过的视图。

![水平条形图显示过去 180 天和 30 天的浏览次数。](/tableau/current/zh-cn/blueprint/zh-cn/Img/bp_server_content_utilization_3.png)

1. 工作簿的受众群规模与访问事件数量相比如何？（每月）- 在确定新内容的用例时，您应估计特定工作簿的受众群规模。通过将使用者的非重复计数与访问事件的数量进行比较，您可以了解内容的影响。应检查左下方（低受众群体/低流量）的内容，如果这些内容不再有用，应将其移除。在 Tableau Server Insights 和 Tableau Cloud 在线管理见解中，都请使用“TS 事件”。

![可视化受众和视图之间关系的气泡图。](/tableau/current/zh-cn/blueprint/zh-cn/Img/bp_server_content_utilization_4_318x255.png)

1. 数据源的受众群规模与访问事件数量相比如何？（每月）- 与上一个示例类似，在确定新内容的用例时，您应估计特定数据源的受众群规模。通过将使用者的非重复计数与访问事件的数量进行比较，您可以了解内容的影响。应检查左下方（低受众群体/低流量）的内容，如果这些内容不再有用，应将其移除。在 Tableau Server Insights 和 Tableau Cloud 在线管理见解中，都请使用“TS 事件”。

![气泡图直观地展现了受众与数据源访问之间的联系。](/tableau/current/zh-cn/blueprint/zh-cn/Img/bp_server_content_utilization_5_304x284.png)

1. 谁创建/拥有内容？（每月）- 创建和分享内容的用户会将贵组织的现代分析愿景付诸实践。要了解谁在将内容发布到 Tableau，请查看项目、工作簿以及已认证和未认证数据源的所有者。在 Tableau Server Insights 和 Tableau Cloud 在线管理见解中，都请使用“TS 用户”。

![条形图显示每个用户拥有的项目、工作簿、认证数据源和数据源的数量。](/tableau/current/zh-cn/blueprint/zh-cn/Img/bp_server_content_utilization_6.png)