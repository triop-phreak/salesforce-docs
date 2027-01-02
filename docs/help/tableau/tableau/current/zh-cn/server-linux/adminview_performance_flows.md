---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36658d12ac1e5cc852773eceaa8d1810acfe9bb33ea64dce823aa6fc8dccc26e
title: 流程运行的性能
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/adminview_performance_flows.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/adminview_performance_flows.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 03b7f279ef69ce2d33e48bb9ec989150f8ccc5c5278320b55e6d21bc51fdaf45
description: Use the Performance of Flow Runs view to see run history and scheduling for all flows on a site.
---
[跳转到主要内容](#main-content)

# 流程运行的性能

使用此视图可以查看站点上所有流程的性能历史记录。您可以按“流程名称”、“输出步骤名称”、“流程所有者”、“运行类型”（“计划”或“临时”）以及流程运行的开始时间进行筛选。有关可用于流程的其他管理视图的信息，请参见[监视流程运行状况和性能](https://help.tableau.com/current/server-linux/zh-cn/prep_conductor_monitor_flow.htm)。

![显示一段时间内的流性能的管理视图。图表上的每个点对应特定的流程运行，显示流程名称、输出步骤、流程所有者、运行类型以及开始和结束时间。](/tableau/current/zh-cn/server-linux/zh-cn/Img/prep_conductor_admin_views_flow_performance.png)

下面是您可以使用此视图回答的一些问题：

- **当前计划了哪些流程任务？**–为此，请使用“开始时间”筛选器并选择要查看的时间段。例如，若要查看接下来 3 小时内计划的流程任务，请选择“**小时**”->“**下**”，然后输入 **3**。
- **流程任务持续了多长时间？**\- 若要回答此问题，请单击视图中的标记，您应会看到包括任务持续时间在内的详细信息。

**有多少流程临时运行，有多少流程按计划运行？**\- 若要回答此问题，请使用“**运行类型**”筛选器并选择“**临时**”或“**计划**”。

**注意**：该功能在此版本中不起作用，并且实际上不会筛选数据。

除了上述问题外，下面是您或许可能收集的一些见解示例：

- 运行最频繁的流程将具有最多的标记。
- 若要查看当前有多少流程正在同时运行，请将鼠标指针悬停在显示“**正在进行**”或“**待定”的标记上，并选择**“**只保留**”，以筛选当前正在运行的所有流程运行。
- 若要查看在特定时间范围内有多少流程正在同时运行，请为“**开始时间**”筛选器选择一个范围。例如，可以选择“**下三个小时**”以查看哪些流程将在接下来的三个小时内将运行。