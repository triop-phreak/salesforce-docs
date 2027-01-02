---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 883d1cd0dcdf05acadab174bbc4c13ac3090da975a505f632f7a1fc163760976
title: 用于进行监视的管理视图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/blueprint/bp_administrative_views.md
canonical_url: https://help.tableau.com/current/blueprint/zh-cn/bp_administrative_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e225449f94b0df76818cba355e89c6f4c2559be051594ef552122ad0e5842391
description: Blueprint guidance on monitoring Tableau with default and custom administrative views and Accelerators.
---
[跳转到主要内容](#main-content)

# 用于进行监视的管理视图

> [!TIP]
> 
> 此内容是T ableau Blueprint 的一部分，这是一个成熟度框架，允许您放大并改进组织使用数据来推动影响的方式。若要开始您的旅程，请参加我们的[评估](https://www.tableau.com/zh-cn/learn/webinars/tableaus-blueprint-self-assessment)。

对于 Tableau Server 或 Tableau Cloud 中的数据，可以使用默认管理视图 ([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview.htm)[| Tableau Cloud](https://help.tableau.com/current/online/zh-cn/adminview.htm))、自定义管理视图和 [Tableau 加速器](https://help.tableau.com/current/pro/desktop/zh-cn/accelerators.htm)加以分析。

管理视图是 Tableau Server 或 Tableau Cloud 自带的仪表板，有助于您了解系统使用情况以及用户是如何与内容交互的，以便您可以主动监视系统活动及其他计划执行的任务。

要在 Tableau Server 或 Tableau Cloud 中访问管理视图，您的[站点角色](https://help.tableau.com/current/server/zh-cn/users_site_roles.htm)必须设置为 Server 管理员或站点管理员。Tableau Server 管理员可以查看所有 Server 活动的管理视图；Tableau 站点管理员可以访问各自站点的 Tableau Server 默认管理视图。对于 Tableau Cloud，站点管理员可以访问各自站点的默认管理视图以及 Tableau Cloud 在线管理见解，包括一个起始工作簿和一些精选数据源。

导航至“Server 状态”或“站点状态”页面上的管理视图，如下所示。

<table style="width: 100%;"><tbody><tr><td>服务器状态</td><td>站点状态</td></tr><tr><td><img src="https://help.tableau.com/current/blueprint/zh-cn/Img/nav_status_multi_site_serveradmin.png" alt="包含“主页”、“探索”、“收藏夹”、“最近”、“用户”、“组”、“计划”、“任务”、“服务器状态”和“设置”选项的菜单。"></td><td><img src="https://help.tableau.com/current/blueprint/zh-cn/Img/nav_status_multi_site_serveradmin01.png" alt="包含“主页”、“探索”、“收藏夹”、“最近”、“用户”、“组”、“计划”、“任务”、“服务器状态”和“设置”选项的菜单。"></td></tr></tbody></table>

  

最佳做法建议：

时常花些时间了解 Tableau 的使用规律和系统使用情况。

- Tableau Server：了解这款应用程序在全天各个时段的运行情况。密切关注后台任务（如数据提取刷新和订阅），确保这些任务能按时执行并尽量错开高峰时段。对于较大的数据提取工作负载，建议将后台程序进程隔离在它们各自的节点中。
- Tableau Cloud：了解按计划执行的任务的成功/失败情况以及 Bridge 资源的使用情况。

## 默认管理视图

下面简要说明了最适合 Tableau Server 管理员和 Tableau Cloud 站点管理员的默认管理视图：

- 数据提取的后台任务 - 已完成、待处理和已失败的数据提取任务的详细信息，其中包含关于错误发生原因的完整详情。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_backgrnd.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/adminview_backgrnd.htm))
- 到 Bridge 连接数据源的流量 - ([Tableau Cloud](https://help.tableau.com/current/online/zh-cn/adminview_bridge_datasources.htm))
- Bridge 数据提取 - ([Tableau Cloud](https://help.tableau.com/current/online/zh-cn/adminview_bridge_extract.htm))
- 非数据提取的后台任务 - 已完成、待处理和已失败的非数据提取后台任务的详细信息，其中包含关于错误发生原因的完整详情。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_backgrnd_nonextract.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/adminview_backgrnd_nonextract.htm))
- 后台任务延迟 - 后台任务的计划开始时间与实际开始时间之间的时间差。该视图通过重新分配任务计划和优化任务,帮助您确定可以提高 Server 性能的领域。后台任务延迟是重要的指标，可用于确定是否应隔离后台程序进程并通过横向扩展来添加更多的数据刷新容量。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_background_task_delay.htm))
- 加载时间统计数据 - 查看加载时间和性能历史记录。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_stats_load_time.htm))
- 视图性能 - 视图加载时间的总体分布以及给定时段内最慢的视图。将会话数的峰值与较慢加载时间的峰值进行比较，以确定高用户流量在一天中的哪些时段拖慢 Server 速度。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_performance_views.htm))
- 流程运行性能 – 您可以在此视图中查看站点上所有流程的性能历史记录。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_performance_flows.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/prep_conductor_admin_views.htm#performance-of-flow-runs))
- 空间使用情况统计数据 - 已发布的工作簿和数据源（包括数据提取和实时连接）使用的空间。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_space.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/adminview_space.htm))。
- 服务器磁盘空间 - 服务器节点的当前和历史磁盘空间使用量。使用“服务器磁盘空间”视图，您可以查看运行 Tableau Server 的服务器上有多少磁盘空间已被使用，其中磁盘空间仅指安装 Tableau Server 的分区。您也可以使用此视图确定磁盘空间使用量的突然变化。([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview_space_all_nodes.htm))
- 过时内容 — ([Tableau Server](https://help.tableau.com/current/server/zh-cn/adminview-stale-content.htm) | [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/adminview-stale-content.htm))
- [Tableau Desktop 许可证使用量](https://help.tableau.com/current/server/zh-cn/adminview_desktop_license_usage.htm) - Tableau Desktop 许可证使用量汇总。有效地管理许可证，并确定您是否需要添加或减少许可证。此视图仅向 Server 管理员提供。
- [Tableau Desktop 许可证过期](https://help.tableau.com/current/server/zh-cn/adminview_desktop_license_expiration.htm) — Tableau Desktop 许可证过期信息。此视图仅向 Server 管理员提供。

以下默认管理视图将主要由站点管理员和项目主管监视，要查看相关说明，请参阅 [Tableau 用户参与度和采用率的测量](https://help.tableau.com/current/blueprint/zh-cn/bp_measure_user_engagement.htm)：

- [到视图的流量](https://help.tableau.com/current/server/zh-cn/adminview_serveract.htm) - 已发布视图的使用量和用户。将流量与预期的受众规模进行比较。
- [到数据源的流量](https://help.tableau.com/current/server/zh-cn/adminview_datasources.htm) - 已发布数据源的使用量和用户。将流量与预期的受众规模进行比较。
- [所有用户的操作](https://help.tableau.com/current/server/zh-cn/adminview_users_all.htm) - 显示所有用户的操作，以便您了解站点活动。
- [特定用户的操作](https://help.tableau.com/current/server/zh-cn/adminview_user.htm) - 特定用户的操作，包括使用的项。
- [最近用户的操作](https://help.tableau.com/current/server/zh-cn/adminview_users_recent.htm) - 用户最近执行的操作，包括上次操作时间和空闲时间。

最佳做法建议：

发布 Tableau 管理工作簿，以便在达到您的阈值时创建数据驱动型通知。

- Tableau Server：您应该发布并提取默认管理视图工作簿，然后设置通知。在 Tableau Server 中打开管理视图之后，可以将临时工作簿复制到计算机上，在 Tableau Desktop 中打开，然后发布到 Tableau Server 中以供其他人查看。在 Tableau Server 10.x 至 2018.1 中，该位置为“Tableau Server\\data\\tabsvc\\temp”。在 2018.2 及更高版本中，它可能存在于任何 vizql Server 进程下。例如：Tableau Server\\data\\tabsvc\\temp\\vizqlserver\_1.20182.18.0627.2230。  
      
    在已发布的管理视图工作簿中，根据您的管控标准对“空间使用情况统计数据”和“加载时间统计数据”视图设置[数据驱动型通知](https://help.tableau.com/current/pro/desktop/zh-cn/data_alerts.htm)，以确定哪些工作簿和数据源超出了预期的大小限制或加载时间。例如，如果您的加载时间标准是小于 10 秒，则数据驱动型通知将在加载时间超过 10 秒时通知您。同样，如果您的工作簿或数据源大小标准为 1GB，则数据驱动型通知将在工作簿或数据源超过 1GB 时通知您。
- Tableau Cloud：将“在线管理见解”的起始工作簿复制到一个新项目并设置通知。有些示例中包含了登录活动，以便您了解用户群是否低于特定的阈值以及发布活动。

## 自定义管理视图

自定义管理视图对于深入分析用户行为以及专门针对组织制定的 KPI 非常有用。对于 Tableau Server，您可以先从默认管理视图着手，连接到 Tableau Server 存储库以便建立您自己的连接，还可以使用 [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights)（这是一些精选数据源，用于深入分析您的部署情况）。

最佳做法建议：

首先授予对 Tableau Server Insights 或 Tableau Cloud 在线管理见解数据源的权限，以便于其他人在自定义管理视图中做进一步分析。如需详细了解如何管理 Tableau Cloud 在线管理见解，请参阅[管理“在线管理见解”提示](https://help.tableau.com/current/online/zh-cn/adminview_insights_manage.htm#tips-for-managing-admin-insights)。

下面显示了 [Tableau Server Insights](https://github.com/tableau/community-tableau-server-insights) 数据源，这些数据源可从 GitHub 下载：

- TS 后台任务 - 主要用于分析通过后台程序进程运行的数据提取刷新和订阅任务。
- TS 内容 - Tableau Server 上每个视图、工作簿和已发布数据源的简要汇总数据。
- TS 数据连接 - 将工作簿和已发布数据源映射到其基础数据连接。可用于回答如下问题：哪些工作簿连接到哪个数据源，该数据源又连接到哪些（哪个）数据库？
- TS 事件 - 主审计数据源，显示了 Tableau Server 上发生的事件，即用户登录、访问视图、发布内容等。
- TS 用户 - 关于用户活动的汇总信息。
- TS Web 请求 - 通过 Tableau Server Web 服务器组件发出的请求。可用于了解用户与可视化的交互情况，以及进行性能监视。

Tableau Cloud 站点管理员将负责创建“在线管理见解”项目和数据源。开始时，此项目及其内容仅对站点管理员可见。Tableau Cloud 站点管理员应考虑哪些人将受益于这些数据，并相应地为他们授予访问这些数据的权限。下面显示了 Tableau Cloud 在线管理见解数据源：

- TS 事件 - 主审计数据源，显示了各种事件，即用户登录、访问视图、发布内容等。
- TS 用户 - 关于用户活动的汇总信息。

## Tableau 加速器

[Tableau 加速器](https://help.tableau.com/current/pro/desktop/zh-cn/accelerators.htm)是预先构建的仪表板，旨在帮助您快速启动数据分析。我们的加速器集合包括两个仪表板，管理员可以使用它们来大规模缩短仪表板加载时间；请阅读 [Tableau 博客](https://www.tableau.com/zh-cn/blog/how-improve-dashboard-load-times-people-and-processes)了解更多信息。  
  
完整的加速器集合可以在 [Tableau Exchange](https://exchange.tableau.com/) 上和 Tableau Desktop 中访问。此外，当您在 Tableau Cloud 中创建工作簿时，也可以使用部分加速器。

## 安全的本地 Server

要防止具有发布/探索权限的用户连接到他们不应访问的 Tableau Server 资源，请通过完成以下步骤来配置和保护您的本地 Server。

1. 创建 PostgreSQL 用户帐户。
2. 将其命名为：tbladminviews
3. 选择“Admin Views”（管理员视图）的最低权限。
4. 将 Admin Views 工作簿模板更改为使用 tbladminviews 而不是 tblwgadmin。
5. 添加连接 IP 策略以拒绝私有（不可路由的）IP 地址：
    
    1. 将连接 IP 默认规则更改为“Allow”（允许）
        
        tsm configuration set -k ConnectionIPDefaultRule=ALLOW
    2. 拒绝私有（不可路由的）IP 地址
        
        tsm configuration set -k ConnectionIPDenyRanges=127.0.0.1,192.168.0.0-192.168.255.255,172.16.0.0-172.31.255.255,10.0.0.0-10.255.255.255