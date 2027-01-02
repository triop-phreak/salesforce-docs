---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9f5e80e7af8ebb6e8be9d98358c9864bcb632696eaa1ffb220346a16072e93bf
title: 用于进行测量的管理视图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_tableau_admin_views.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_tableau_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c5aa35b98cc85e0fabc1da4c3a1199d1835f7dc3d2fa45afb636527132a90524
description: Blueprint guidance on using default and custom administrative views to measure Tableau usage.
---
[跳转到主要内容](#main-content)

# 用于进行测量的管理视图

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

Tableau Server 存储库或 Tableau Cloud 在线管理见解中的数据将使用默认管理视图和自定义管理视图进行分析。管理视图是 Tableau Server 或 Tableau Cloud 包含的仪表板，可帮助您了解用户与内容的交互方式。站点管理员有权访问默认[管理视图](https://help.tableau.com/current/server/zh-cn/adminview.htm)。您可以导航至“服务器状态”或“站点状态”页面上的管理视图，如下所示。

<table style="width: 100%;"><tbody><tr><td>服务器状态</td><td>站点状态</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/zh-cn/Img/nav_status_multi_site_serveradmin.png" alt="包含“主页”、“探索”、“收藏夹”、“最近”、“用户”、“组”、“计划”、“任务”、“服务器状态”和“设置”选项的菜单。"></td><td><img src="https://help.tableau.com/current/blueprint/zh-cn/Img/nav_status_multi_site_serveradmin01.png" alt="包含“主页”、“探索”、“收藏夹”、“最近”、“用户”、“组”、“计划”、“任务”、“服务器状态”和“设置”选项的菜单。"></td></tr></tbody></table>

下文对站点默认管理视图进行了简单描述。站点管理员应每周查看这些视图以了解用户的行为。

- 到视图的流量 - 已发布视图的使用量和用户。将流量与预期的受众规模进行比较。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_serveract.htm))
- 到数据源的流量 - 已发布数据源的使用量和用户。将流量与预期的受众规模进行比较。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_datasources.htm))
- 到 Bridge 连接数据源的流量 - ([Tableau Cloud](https://help.tableau.com/current/online/zh-cn/adminview_bridge_datasources.htm))
- 所有用户的操作 - 显示所有用户的操作，以便您了解站点活动。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_users_all.htm))
- 特定用户的操作 - 特定用户的操作，包括使用的项。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_user.htm))
- 最近用户的操作 - 用户最近执行的操作，包括上次操作时间和空闲时间。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_users_recent.htm))
- 数据提取的后台任务 - 已完成、待处理和已失败的数据提取任务的详细信息，其中包含关于错误发生原因的完整详情。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/adminview_backgrnd.htm))
- Bridge 数据提取 - ([Tableau Cloud](https://help.tableau.com/current/online/zh-cn/adminview_bridge_extract.htm))
- 非数据提取的后台任务 - 已完成、待处理和已失败的非数据提取后台任务的详细信息，其中包含关于错误发生原因的完整详情。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/adminview_backgrnd_nonextract.htm))
- 加载时间统计数据 - 查看加载时间和性能历史记录。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_stats_load_time.htm))
- 空间使用情况统计数据 - 已发布的工作簿和数据源（包括数据提取和实时连接）使用的空间。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/adminview_space.htm))
- 过时内容 — ([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/adminview-stale-content.htm))

自定义管理视图对于深入分析用户行为以及专门针对组织制定的 KPI 非常有用。Tableau Server 管理员将提取并发布默认管理视图工作簿及其数据源，以便其他人可以更好地了解数据、内容和用户行为。

负责管理内容的用户和项目主管（但并非具有完全权限的管理员）应该能够查看和测量使用情况。对于 Tableau Server 管理员和站点管理员，在默认管理视图工作簿发布后，可以设置[数据驱动型通知](https://help.tableau.com/current/pro/desktop/zh-cn/data_alerts.htm)，例如在视图加载时间过长时发出通知，以识别哪些工作簿和数据源超出了预期的大小限制。这意味着，如果您设置一项标准，规定数据提取大小应小于 1 GB，那么一旦提取的数据达到或超过 1 GB，“空间使用情况统计数据”视图就会显示通知。另外，还可以从 GitHub 下载社区支持的数据源，这些数据源称为 [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights)。

下面显示了 Tableau Server Insights 数据源：

- TS 后台任务 - 主要用于分析通过后台程序进程运行的数据提取刷新和订阅任务。
- TS 内容 - Tableau Server 上每个视图、工作簿和已发布数据源的简要汇总数据。
- TS 数据连接 - 将工作簿和已发布数据源映射到其基础数据连接。可用于回答如下问题：哪些工作簿连接到哪个数据源，该数据源又连接到哪些（哪个）数据库？
- TS 事件 - 主审计数据源，显示了 Tableau Server 上发生的事件，即用户登录、访问视图、发布内容等。
- TS 用户 - 关于用户活动的汇总信息。
- TS Web 请求 - 通过 Tableau Server Web 服务器组件发出的请求。可用于了解用户与可视化的交互情况，以及进行性能监视。

Tableau Cloud 站点管理员将负责创建“在线管理见解”项目和数据源。开始时，此项目及其内容仅对站点管理员可见。Tableau Cloud 站点管理员应考虑哪些人将受益于这些数据，并相应地为他们授予访问这些数据的权限。下面显示了 Tableau Cloud 在线管理见解数据源：

- TS 事件 - 主审计数据源，显示了各种事件，即用户登录、访问视图、发布内容等。
- TS 用户 - 关于用户活动的汇总信息。