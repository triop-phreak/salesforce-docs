---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d2767f302a0e6229218c5a2d4bf911b0cdc094c38fa13a203a99f9e5969df934
title: 针对指标进行设置
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/metrics_admin.md
canonical_url: https://help.tableau.com/current/online/zh-cn/metrics_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 950c54e14c2f1be3d7c8fd7ea48740767fd402483e1db6d3cab9267239e66f13
description: Set up your site for the retired legacy metrics feature.
---
[跳转到主要内容](#main-content)

# 针对指标进行设置

**旧版指标功能的停用**

Tableau 的旧版指标功能在 Tableau Cloud 2024 年 2 月版和 Tableau Server 版本 2024.2 中已停用。2023 年 10 月，Tableau 停用了将旧版指标嵌入到 Tableau Cloud 和 Tableau Server 版本 2023.3 的功能。借助 Tableau Pulse，我们开发了一种改进的体验来跟踪指标和询问数据问题。有关详细信息，请参见[使用 Tableau Pulse 创建指标](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm)以了解新体验，并参见[创建指标并排查其问题（已停用）](https://help.tableau.com/current/online/zh-cn/metrics_create.htm)了解已停用的功能 。

指标是一种 Tableau 内容类型，用于跟踪聚合度量（例如销售额总和）的值。由于指标经常刷新，并且以易于查看的格式显示其当前值，因此它们可用于监视数据。若要了解有关用户如何使用指标的方式，请参见[创建指标并排查其问题（已停用）](https://help.tableau.com/current/online/zh-cn/metrics_create.htm)。

## 确保用户可以创建指标

为站点启用指标后，具有 Creator 或 Explorer（可发布）站点角色的所有用户都可以创建指标（如果他们具有正确的权限）。

指标是依据 Tableau 站点上的现有视图创建的。为确保用户可以在视图上创建指标，请验证：

- 用户对视图所属的工作簿具有“创建/刷新指标”权限能力。有关详细信息，请参见[权限](https://help.tableau.com/current/online/zh-cn/permissions.htm)。
- 数据源的密码已嵌入（如果需要）。有关详细信息，请参见[编辑 Tableau Cloud 上的连接](https://help.tableau.com/current/online/zh-cn/to_connections_modify.htm)。

## 为站点禁用指标

默认情况下，指标在所有站点上已启用。您可以按站点禁用指标。

1. 在要禁用指标的站点上，从导航面板中单击“设置”。
2. 在“指标内容类型”下，取消选中“启用指标”。
3. 单击“保存”。

禁用指标内容类型后，指标将不再出现在站点上。任何现有指标的数据将保留，但这些指标将不再刷新。如果重新启用指标，这些指标将重新出现并恢复刷新。

您还可以通过拒绝“创建/刷新指标”权限能力来禁用特定工作簿上的指标。有关详细信息，请参见[权限](https://help.tableau.com/current/online/zh-cn/permissions.htm)。

## 管理指标

尽管指标是依据视图创建的，但它们不会像通知或订阅一样绑定到视图。这意味着您管理指标的方式与管理工作簿的方式类似，即通过重命名、移动、标记、删除指标或设置指标权限的方式进行管理。

通过在项目分层结构中导航或通过以下路径来查找要管理的指标。

- 若要查看站点上的所有指标：导航到“浏览”部分，然后选择“所有指标”。
- 若要查看依据工作簿中的所有视图创建的指标：导航到工作簿，然后选择“已连接指标”选项卡。
- 若要查看依据单一视图创建的指标：打开该视图，然后从工具栏中选择“观看”\>“指标”。

## 解决失败和挂起的指标刷新

由于以下原因之一，指标刷新可能会失败。

- 连接的视图已删除或修改。
- 连接r 视图的权限已更改。
- 数据源的密码不再嵌入或不再有效。
- 指标所有者没有刷新指标所需的站点角色。需要 Creator 或 Explorer（可发布）站点角色。
- 存在临时连接问题，该问题将自行解决。

**注意：**如果指标刷新因所有者没有刷新指标所需的站点角色而挂起，您将无法恢复刷新，除非您更改所有者。

有关指标刷新失败的原因以及用户可以采取哪些措施来修复它们的详细信息，请参见[修复失败的刷新](https://help.tableau.com/current/online/zh-cn/metrics_create.htm#fix-failing-refreshes)。

如果已连接的视图已修改，导致刷新失败，但该视图仍然可用，则鼓励用户覆盖指标。用户可以通过在与现有指标相同的项目中创建具有相同名称的指标来覆盖指标。

### 恢复挂起的刷新

举例来说，如果已通过嵌入数据源的正确密码修复了失败原因，则可以恢复指标刷新。

1. 找到受影响的指标。具有挂起刷新的指标会在网格和列表视图中显示文本“刷新已挂起”，而不是上次刷新的时间。
2. 在警告消息上，单击“恢复刷新”。

Tableau 尝试执行刷新。如果此尝试成功，您将收到确认，并且刷新将按计划恢复。如果尝试失败，刷新将保持挂起状态。您或指标所有者可以删除或覆盖指标，或者保留该指标以引用历史数据。

## 使用管理视图监视指标活动

使用 Tableau Cloud 的管理视图监视指标活动。

监视指标刷新活动：

1. 从导航面板中，单击“站点状态”。
2. 选择“非数据提取后台任务”仪表板。
3. 针对任务“查找指标以更新”或“更新视图上的所有指标”进行筛选。有关详细信息，请参见[非数据提取后台任务](https://help.tableau.com/current/online/zh-cn/adminview_backgrnd_nonextract.htm)。

若要监视更多指标事件，请使用“在线管理见解”创建自定义视图。连接到在线管理见解“**TS 事件**”数据源，并使用“**Event Name**”（事件名称）维度查看以下事件：“创建指标”、“删除指标”、“移动指标”、“将指标移动到”和“更新指标”。有关详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。