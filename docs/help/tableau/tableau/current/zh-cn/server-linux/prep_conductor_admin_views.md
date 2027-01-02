---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b4806141d37e58978f103067f027fcd600d63d264f68fb09ece9e7593108e60
title: 流程的管理视图
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/prep_conductor_admin_views.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/prep_conductor_admin_views.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b24a5735061d03af724602df06cdf6f0a9df74a79fa230cdd8e8ed0fbc185aa
description: Use administrative views to monitor flow activity and performance.
products:
  - Tableau Prep
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 流程的管理视图

管理视图可用于监视与流程、性能历史记录和已用磁盘空间相关的活动。**“状态”**页面包含一个带有各种管理视图的嵌入式 Tableau 工作簿，可以使用这些管理视图来监视不同类型的服务器或站点活动。

对于 **Tableau Server** 安装，您必须安装 PostgreSQL 驱动程序才能看到管理视图。有关详细信息，请参见[数据库驱动程序](https://help.tableau.com/current/server-linux/zh-cn/dbdriver.htm) (Linux)、[数据库驱动程序](https://help.tableau.com/current/server/zh-cn/dbdriver.htm) (Windows)。服务器管理员可以使用这些视图查看服务器级别（为所有站点汇总）或特定站点的活动。只有服务器管理员才能按站点进行筛选。

## 谁可以执行此操作？

Tableau Server 管理员和 Tableau 站点管理员都可以查看和使用管理视图。只有服务器管理员才能按站点进行筛选。

## 所有用户的操作

使用此视图可收集有关流程使用方式的见解。这包括发布、下载和流程运行等操作。可按操作、站点和时间范围来筛选视图。“用户总数”计数显示执行了动作的用户的数量。此值不受任何筛选影响。“活动用户计数”显示在选定时间段内处于活动状态并执行选定操作之一的用户数。

![一个管理视图，显示流程的折线图及其使用情况。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_conductor_admin_views_action_allusers.png)

## 特定用户的操作

使用此视图可收集有关单个用户如何使用流程的见解。您可以按用户名、操作类型、时间范围和站点筛选视图。

![显示单个用户如何使用流程的管理视图。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_conductor_admin_views_action_specificuser.png)

## 最近用户的操作

此视图显示过去 24 小时内哪些用户在 Tableau Server 上处于活动状态。

如果需要在服务器上执行某种维护活动并且想要知道此活动将影响哪些用户及多少用户，以及这些用户执行的操作，则此视图非常有用。

视图显示当前登录到 Tableau Server 的**“活动”**、**“最近活动”**和**“空闲”**用户。

对于此视图，活动用户是指在最近 5 分钟执行了动作的用户，最近活动用户是指在 30 分钟内执行了动作的用户，空闲用户是指在超过 30 分钟以前执行了动作的用户。

选择一个用户以仅查看该用户最近执行的动作。将鼠标悬停在某个动作上可查看该动作的详细信息。

![显示过去 24 小时内哪些流程用户在 Tableau Server 或 Tableau Cloud 上处于活动状态的管理视图。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_conductor_admin_views_action_recentusers.png)

## 后台程序任务延迟

此视图显示数据提取刷新任务、订阅和流程任务的延迟，也就是说这些任务的计划运行时间和实际运行时间所相差的时间。您可以使用该视图，通过分配任务计划和优化任务来帮助确定服务器性能的可改进之处。

![显示数据提取、订阅和流程等待时间的管理视图。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_conductor_admin_views_backgrounder_delays.png)

延迟的可能原因和减少延迟的方法包括：

- 同时计划了多项任务。
    
    在示例视图中，显示长时间延迟的任务集中出现在每天的同一时间，从而在等待时间中造成了峰值。您可以针对某一天设置“时间范围”筛选器，以按小时查看任务延迟，并确定一天中同时计划了多项任务的时段。一种解决方案是将任务分摊到非高峰时段来降低服务器上的负载。
- 其他服务器进程会同时运行，消耗服务器资源，并拖慢性能。
    
    监视服务器进程的 CPU 和内存使用情况，确定消耗资源最多的进程，然后在服务器上调整进程的配置。
    
    有关监视进程的详细信息，请参见[使用 Windows 性能监视器收集数据](https://help.tableau.com/current/server/zh-cn/perf_collect_perfmon.htm)。

## 非数据提取后台任务

创建后台任务以运行流程（计划流程的和临时流程）。您可以使用此视图查看此站点上有多少流程任务成功或失败。若要查看任务的详细信息，请将鼠标悬停在其图标上。

![显示此站点上有多少流程任务成功或失败的管理视图。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_conductor_admin_views_backgrounder_tasks.png)

## 流程运行的性能

使用此视图可以查看站点上所有流程的性能历史记录。您可以按“流程名称”、“输出步骤名称”、“流程所有者”、“运行类型”（“计划”或“临时”）以及流程运行的开始时间进行筛选。

![显示一段时间内的流性能的管理视图。图表上的每个点对应特定的流程运行，显示流程名称、输出步骤、流程所有者、运行类型以及开始和结束时间。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_conductor_admin_views_flow_performance.png)

您可以使用此视图回答的问题包括：

- **当前计划了哪些流程任务？**–为此，请使用“开始时间”筛选器并选择要查看的时间段。例如，若要查看接下来 3 小时内计划的流程任务，请选择“**小时**”->“**下**”，然后输入 **3**。
- **流程任务持续了多长时间？**\- 若要回答此问题，请单击视图中的标记以查看包括任务持续时间在内的详细信息。
- **有多少流程临时运行，有多少流程按计划运行？**\- 若要回答此问题，请使用“**运行类型**”筛选器并选择“**临时**”或“**计划**”。

此视图还可以向您显示以下信息：

- 运行频率最高的流程具有最多的标记。
- 若要查看当前同时运行的流程，请将鼠标指针悬停在显示“**正在进行**”或“**待定”的标记上，并选择**“**只保留**”，以筛选当前正在运行的所有流程运行。
- 若要查看在特定时间范围内有多少流程正在同时运行，请为**“开始时间”**筛选器选择一个范围。例如，选择**“下三个小时”**以查看哪些流程将在接下来的三个小时内将运行。

## 空间使用情况统计数据

使用此视图可确定哪些流程输出占用了服务器上最多的磁盘空间。磁盘空间使用情况按用户、项目以及流程输出的大小显示，并舍入为最接近的数字。

![显示哪些流程输出占用了服务器上最多的磁盘空间的管理视图。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_conductor_admin_views_spaceusage.png)

使用“最小大小”筛选器，根据流程输出的空间占用量来控制显示哪些流程输出。对流程使用对象类型筛选器。

- **哪些用户使用最多空间** – 此部分显示拥有占用空间最多的流程（针对流程进行筛选时）的用户。单击用户名以筛选该用户接下来的两个图形。
- **哪些项目使用最多空间** – 此部分显示拥有占用空间最多的流程（针对流程进行筛选时）的项目。
- **哪些工作簿、数据源和流使用最多的空间**\- 此部分显示占用空间最多的流程（针对流程进行筛选时）。

## 谁可以执行此操作

- **Tableau Server 管理员**：
    - 在服务器级别设置电子邮件通知
    - 为站点设置电子邮件通知
    - 查看错误
    - 恢复挂起的任务
    - 查看通知
    - 查看进程状态
- **Tableau 站点管理员**：
    - 在站点级别设置电子邮件通知
    - 查看错误
    - 恢复挂起的任务
    - 查看通知
- **流程所有者、项目主管和被授予流程查看权限的任何用户**：
    - 查看错误
    - 恢复挂起的任务
    - 查看通知（流程所有者）