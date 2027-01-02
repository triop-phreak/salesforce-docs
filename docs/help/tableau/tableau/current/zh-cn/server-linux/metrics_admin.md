---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b686f6f90b39925419c75fb151177961e7e4d5366f6c86e837e258750ea3e45e
title: 针对指标进行设置
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/metrics_admin.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/metrics_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 65d093499e6179e22771d19e446c264f9ea95e6efa4a3091fe272a3fffd4b914
description: Set up your site for the retired legacy metrics feature.
---
[跳转到主要内容](#main-content)

# 针对指标进行设置

**旧版指标功能的停用**

Tableau 的旧版指标功能在 Tableau Cloud 2024 年 2 月版和 Tableau Server 版本 2024.2 中已停用。2023 年 10 月，Tableau 停用了将旧版指标嵌入到 Tableau Cloud 和 Tableau Server 版本 2023.3 的功能。借助 Tableau Pulse，我们开发了一种改进的体验来跟踪指标和询问数据问题。有关详细信息，请参见[使用 Tableau Pulse 创建指标](https://help.tableau.com/current/online/zh-cn/pulse_create_metrics.htm)以了解新体验，并参见[创建指标并排查其问题（已停用）](https://help.tableau.com/current/online/zh-cn/metrics_create.htm)了解已停用的功能 。

指标是一种 Tableau 内容类型，用于跟踪聚合度量（例如销售额总和）的值。由于指标经常刷新，并且以易于查看的格式显示其当前值，因此它们可用于监视数据。若要了解有关用户如何使用指标的方式，请参见[创建指标并排查其问题（已停用）](https://help.tableau.com/current/server-linux/zh-cn/metrics_create.htm)。

作为 Tableau Server 管理员，您可以控制指标刷新的频率和处理失败刷新的方式。您还可以确保用户能够为特定站点或整个服务器创建指标或禁用指标。

## 确保用户可以创建指标

为站点启用指标后，具有 Creator 或 Explorer（可发布）站点角色的所有用户都可以创建指标（如果他们具有正确的权限）。

指标是依据 Tableau 站点上的现有视图创建的。为确保用户可以在视图上创建指标，请验证：

- 用户对视图所属的工作簿具有“创建/刷新指标”权限能力。有关详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm)。
- 数据源的密码已嵌入（如果需要）。有关详细信息，请参见[在 Tableau Server 上编辑连接](https://help.tableau.com/current/server-linux/zh-cn/connections_modify.htm)。

## 为站点禁用指标

默认情况下，指标在所有站点上已启用。您可以按站点禁用指标。

1. 在要禁用指标的站点上，从导航面板中单击“设置”。
2. 在“指标内容类型”下，取消选中“启用指标”。
3. 单击“保存”。

禁用指标内容类型后，指标将不再出现在站点上。任何现有指标的数据将保留，但这些指标将不再刷新。如果重新启用指标，这些指标将重新出现并恢复刷新。

您还可以通过拒绝“创建/刷新指标”权限能力来禁用特定工作簿上的指标。有关详细信息，请参见[权限](https://help.tableau.com/current/server-linux/zh-cn/permissions.htm)。

## 为服务器禁用指标

除了禁用特定站点的指标之外，您还可以禁用服务器范围的指标。在服务器级别禁用时，指标不会刷新或出现在任何站点上，指标流程不会运行，并且指标的站点设置不可用。现有的指标数据将被保留，因此如果您重新启用指标，这些指标将被恢复。

指标默认情况下已启用。若要禁用指标，请使用 [tsm configuration set](https://help.tableau.com/current/server-linux/zh-cn/cli_configuration-set_tsm.htm#metrics-enable) 选项n `metricsservices.enabled`。

## 配置指标刷新的频率

当指标刷新时，它会通过从中创建它的视图（称为连接的视图）检查新数据。如果您注意到对服务器的性能影响，则可能需要增加刷新间隔，或者如果用户需要更多最新数据，则可能需要缩短刷新间隔。

默认情况下，依赖于实时数据的指标每 60 分钟刷新一次。若要调整实时数据的刷新间隔，请使用 [tsm configuration set](https://help.tableau.com/current/server-linux/zh-cn/cli_configuration-set_tsm.htm#metrics-interval) 选项 `metricsservices.checkIntervalInMinutes`。这是一项服务器范围设置。

依赖于基于数据提取的数据的指标将在数据提取刷新时刷新。若要控制这些指标刷新的频率，请更改数据提取刷新频率。有关详细信息，请参见[数据提取刷新计划](https://help.tableau.com/current/server-linux/zh-cn/publish.htm)。

## 配置指标刷新的失败通知

如果指标无法连接到刷新所需的数据，则刷新将失败。当指标刷新连续失败 10 次时，指标所有者将收到电子邮件通知。

若要调整在发送警告电子邮件之前的连续失败次数，请使用 [tsm configuration set](https://help.tableau.com/current/server-linux/zh-cn/cli_configuration-set_tsm.htm#metrics-warn) 选项 `metricsservices.failureCountToWarnUser`。这是一项服务器范围设置。

## 配置暂停指标何时挂起

如果指标刷新连续失败 175 次，则刷新将挂起。指标刷新挂起后，服务器将不再尝试检查新数据，直到手动恢复刷新为止。

若要调整刷新挂起之前的连续失败次数，请使用 [tsm configuration set](https://help.tableau.com/current/server-linux/zh-cn/cli_configuration-set_tsm.htm#metrics-suspend) 选项 `metricsservices.maxFailedRefreshAttempts`。 这是一项服务器范围设置。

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

有关指标刷新失败的原因以及用户可以采取哪些措施来修复它们的详细信息，请参见[修复失败的刷新](https://help.tableau.com/current/server-linux/zh-cn/metrics_create.htm#fix-failing-refreshes)。

如果已连接的视图已修改，导致刷新失败，但该视图仍然可用，则鼓励用户覆盖指标。用户可以通过在与现有指标相同的项目中创建具有相同名称的指标来覆盖指标。

### 恢复挂起的刷新

举例来说，如果已通过嵌入数据源的正确密码修复了失败原因，则可以恢复指标刷新。

1. 找到受影响的指标。具有挂起刷新的指标会在网格和列表视图中显示文本“刷新已挂起”，而不是上次刷新的时间。
2. 在警告消息上，单击“恢复刷新”。

Tableau 尝试执行刷新。如果此尝试成功，您将收到确认，并且刷新将按计划恢复。如果尝试失败，刷新将保持挂起状态。您或指标所有者可以删除或覆盖指标，或者保留该指标以引用历史数据。

## 使用管理视图监视指标活动

使用 Tableau Server 的管理视图监视指标刷新，并查看哪些用户正在创建和查看指标。

1. 导航到要监视的站点，或者通过从站点选取器中选择“所有站点”来监视服务器范围的活动。
2. 从导航面板中，单击“站点状态”或“服务器状态”。
3. 选择要检测的仪表板。
    - 若要监视指标刷新活动，请打开[非数据提取后台任务](https://help.tableau.com/current/server-linux/zh-cn/adminview_backgrnd_nonextract.htm)仪表板。
        
        针对任务“查找指标以更新”或“更新视图上的所有指标”进行筛选。
    - 若要查看哪些用户正在创建指标，请打开[所有用户的动作](https://help.tableau.com/current/server-linux/zh-cn/adminview_users_all.htm)或[特定用户的动作](https://help.tableau.com/current/server-linux/zh-cn/adminview_user.htm)仪表板。
        
        针对操作“创建指标”进行筛选。
    - 若要查看涉及指标的最近活动，请打开[最近用户的动作](https://help.tableau.com/current/server-linux/zh-cn/adminview_users_recent.htm)仪表板。
        
        在“最近执行了哪些操作？”下查看操作列表