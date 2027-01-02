---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ab9667e157ce6a04ec30864dc4f3946a4703ad8c250d108c4ef8880ef914191
title: 活动日志站点事件类型参考
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/activity_log_schema.md
canonical_url: https://help.tableau.com/current/online/zh-cn/activity_log_schema.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7bce23dd65146b30e84523198a4115f8385347396258c2b1bc7cdc30fb1dfdb5
description: Reference of Activity Log site event types and attributes for auditing activity in Tableau Cloud.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 活动日志站点事件类型参考

本主题描述了活动日志站点事件类型和属性。有关租户事件的信息，请参见[活动日志租户事件类型参考](https://help.tableau.com/current/online/zh-cn/activity_log_tenant_schema.htm)。

## 事件类型详细信息

以下内容描述了活动日志中的站点事件类型和属性。使用右侧按字母顺序排列的事件类型列表，或使用 **ctrl/cmd-f** 直接转到您想到的关键字。

**注意：**事件的时间戳以 ISO 8601 UTC 格式记录。

## 通用属性

下表包含所有活动日志站点事件的通用属性。对于特定于事件的属性，请查看本主题中的各个事件表。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>actorUserId</td><td>整数</td><td>执行启动事件的操作的用户的 ID</td></tr><tr><td>actorUserLuid</td><td>字符串</td><td>执行启动事件的操作的用户的 LUID</td></tr><tr><td>eventOutcome</td><td>字符串</td><td>表示操作的最终结果。可能的值包括：<ul><li><b>success：</b>尝试的操作已成功完成。</li><li><b>unauthorized：</b>发起用户无权执行该操作。</li><li><b>client_error：</b>由于客户端/调用方的原因，操作失败。例如，API 请求参数无效、客户端连接超时或限制。</li><li><b>internal_error：</b>由于意外的内部错误，操作失败。</li></ul><p class="note"><b>注意：</b>目前，并非所有活动日志事件都使用 eventOutcome 属性。对于不受支持的事件（例如登录或访问事件），该值将为 null。若要审核登录请求的成功或失败，请使用 <a href="#login-authentication">login_authentication</a> 事件和 <code>status</code> 属性。</p></td></tr><tr><td>eventOutcomeReason</td><td>字符串</td><td>提供有关事件结果的更多详细信息</td></tr><tr><td>eventProcessedTime</td><td>字符串</td><td>事件在活动日志中可用时的时间戳。此属性适用于 2026 年 3 月的 Hyperforce 迁移后写入的事件。若要查看事件发生时间的时间戳，请使用 <code>eventTime</code> 属性。</td></tr><tr><td>eventTime</td><td>字符串</td><td>事件发生时间的时间戳</td></tr><tr><td>initiatingUserId</td><td>整数</td><td>发起用户的 ID。此值通常与 <code>actorUserId</code> 相同，仅在委派身份验证（例如受信票证或模拟）时有所不同。在模拟期间，它是发起会话的管理用户的 ID。当会话没有发起用户或不存在会话时，<code>initiatingUserId</code> 使用 <code>actorUserId</code> 的值。</td></tr><tr><td>initiatingUserLuid</td><td>字符串</td><td>发起用户的 LUID。对于模拟，它是发起模拟的管理用户的 LUID。对于标准登录，该值与 <code>actorUserLuid</code> 相同。</td></tr><tr><td>licensingRoleName</td><td>字符串</td><td>事件发生时用户的许可角色的名称</td></tr><tr><td>siteLuid</td><td>字符串</td><td>发生事件的 Tableau 站点的 LUID</td></tr><tr><td>siteRoleId</td><td>整数</td><td>用户的站点角色 ID。值 0 = SiteAdministratorExplorer、1 = SupportUser、2 = ExplorerCanPublish、3 = Explorer、7 = Guest、8 = Unlicensed、9 = Viewer、10 = Creator 以及 11 = SiteAdministratorCreator。</td></tr><tr><td>systemAdminLevel</td><td>整数</td><td>指明用户是否为系统管理员。如果值为 10，则是系统管理员，如果值为 0，则不是系统管理员。</td></tr></tbody></table>

## add\_delete\_group\_to\_group\_set

在组集中添加或删除组时，会记录 `add_delete_group_to_group_set` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>groupId</td><td>整数</td><td>组的 ID</td></tr><tr><td>groupLuid</td><td>字符串</td><td>组的 LUID</td></tr><tr><td>groupSetId</td><td>整数</td><td>组集的 ID</td></tr><tr><td>groupSetLuid</td><td>字符串</td><td>组集的 LUID</td></tr><tr><td>groupSetOperation</td><td>字符串</td><td>组集操作，即在组集中添加或删除用户</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr></tbody></table>

## add\_delete\_user\_to\_group

从组中添加或移除用户时，会记录 `add_delete_user_to_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>groupId</td><td>整数</td><td>组的 ID</td></tr><tr><td>groupLuid</td><td>字符串</td><td>组的 LUID</td></tr><tr><td>groupOperation</td><td>字符串</td><td>组操作，即在组中添加或删除用户</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr><tr><td>userId</td><td>整数</td><td>用户的 ID</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的 LUID</td></tr></tbody></table>

## activity\_log\_settings\_change

当管理员更改活动日志设置时，会发生 `activity_log_settings_change` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>errorCode</td><td>字符串</td><td>更改活动日志设置时生成的错误代码</td></tr><tr><td>newAwsAccountNumber</td><td>字符串</td><td>将接收活动日志事件的新 AWS 帐号</td></tr><tr><td>newKmsKeyArn</td><td>字符串</td><td>Amazon S3 存储桶的新 AWS Key Management Service (KMS) 单一区域密钥。</td></tr><tr><td>newS3BucketName</td><td>字符串</td><td>将接收活动日志事件的新 AWS S3 存储桶</td></tr><tr><td>oldAwsAccountNumber</td><td>字符串</td><td>先前接收活动日志事件的 AWS 账号</td></tr><tr><td>oldKmsKeyArn</td><td>字符串</td><td>Amazon S3 存储桶之前的 AWS Key Management Service (KMS) 单一区域密钥。</td></tr><tr><td>oldS3BucketName</td><td>字符串</td><td>之前接收活动日志事件的 AWS S3 存储桶</td></tr><tr><td>operationType</td><td>字符串</td><td>操作类型，即创建、更新或删除。</td></tr><tr><td>platform</td><td>字符串</td><td>记录变更的平台，例如 Tableau Cloud。</td></tr><tr><td>platformVersion</td><td>字符串</td><td>平台的版本，例如 2024.3.0。</td></tr></tbody></table>

## archive\_content

用回收站从站点中永久删除内容时，会发生 `archive_content` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentId</td><td>整数</td><td>存档内容的 ID</td></tr><tr><td>contentLuid</td><td>字符串</td><td>存档内容的 LUID</td></tr><tr><td>contentName</td><td>字符串</td><td>存档内容的名称</td></tr><tr><td>contentType</td><td>字符串</td><td>存档内容的类型</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr></tbody></table>

## background\_job

`background_job` 事件记录有关作为后台任务运行的作业的信息。对于每个作业，都会创建一个事件来记录其各种状态，包括启动时间、排队、开始时间以及成功或失败。

**注意：**此事件类型的部分数据只能通过 API 获得。若要查看完整的事件日志，请配置活动日志以将日志数据发送到 Amazon S3 存储桶进行分析。有关详细信息，请参见[设置活动日志](https://help.tableau.com/current/online/zh-cn/activity_log_setup.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>args</td><td>字符串</td><td>作业的参数</td></tr><tr><td>duration</td><td>长整数</td><td>作业持续时间</td></tr><tr><td>eventInitiatedTime</td><td>字符串</td><td>作业开始时间</td></tr><tr><td>eventState</td><td>字符串</td><td><p>作业的状态</p></td></tr><tr><td>isRunNow</td><td>布尔值</td><td><p>指示作业是通过单击站点上的“立即运行”选项或使用 REST API 手动启动的，还是由计划触发的。</p><p><b>注意：</b>从 2024 年 4 月开始，由计划触发的作业 (<code>False</code>) 包括表中列出的所有属性的数据。手动启动 (<code>True</code>) 的作业的属性正在积极开发中，并暂定包含在未来的版本中。</p></td></tr><tr><td>jobId</td><td>整数</td><td>作业的 ID</td></tr><tr><td>jobLuid</td><td>字符串</td><td>作业的 LUID</td></tr><tr><td>jobType</td><td>字符串</td><td><p>识别与事件相关的后台作业类型</p><p><b>注意：</b>从 2024 年 4 月开始，只有<code> IncrementExtracts</code>、<code>RefreshExtracts</code> 和 <code>RefreshExtractsViaBridge</code> 作业包括表中列出的所有属性的数据。其他作业类型的属性正在积极开发中，并暂定纳入未来的版本中。</p></td></tr><tr><td>notes</td><td>字符串</td><td>作业的备注</td></tr><tr><td>objLuid</td><td>字符串</td><td>某些任务是特定工作簿或数据源所特有的。在这种情况下，object_luid 是工作簿或数据源表（由 obj_type 指示）中的相关项的主键。</td></tr><tr><td>objName</td><td>字符串</td><td>关联对象的名称。与 obj_luid（如前所述）结合使用。</td></tr><tr><td>objOwnerLuid</td><td>字符串</td><td>对拥有作业目标对象的用户的外键引用</td></tr><tr><td>objOwnerName</td><td>字符串</td><td>拥有作业目标对象的用户的名称</td></tr><tr><td>objRepositoryUrl</td><td>字符串</td><td><p>唯一标识工作簿或数据源，并在 URL 中引用对象时使用。该值派生自工作簿或数据源名称中的 ASCII 字符。</p></td></tr><tr><td>objRevision</td><td>字符串</td><td>版本号。从 1.0 开始，并在每次重新发布时按 0.1 递增。</td></tr><tr><td>objSize</td><td>整数</td><td>用于存储作业目标对象信息的字节数</td></tr><tr><td>objType</td><td>字符串</td><td>工作簿或数据源。与 obj_luid 结合使用。</td></tr><tr><td>podName</td><td>字符串</td><td>处理该作业的 Tableau pod 的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>对作业目标对象所在项目的外键引用。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含作业目标对象的项目的名称</td></tr><tr><td>projectOwnerEmail</td><td>字符串</td><td>用户的电子邮件地址，该用户拥有包含作业目标对象的项目</td></tr><tr><td>projectOwnerLuid</td><td>字符串</td><td>对用户的外键引用，该用户拥有包含作业目标对象的项目</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>任务的计划 LUID；如果作业是手动启动的，则可能为 null</td></tr><tr><td>scheduleName</td><td>字符串</td><td>任务的计划名称；如果作业是手动启动的，则可能为 null</td></tr><tr><td>siteId</td><td>整数</td><td>站点的 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>taskId</td><td>整数</td><td>任务的 ID；如果作业是手动启动的，则可能为 null。</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 LUID；如果作业是手动启动的，则可能为 null。</td></tr><tr><td>timeZone</td><td>整数</td><td>作业的时区</td></tr></tbody></table>

## bridge\_client\_register

注册 Tableau Bridge 事件时，会发生 `bridge_client_register` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>agentName</td><td>字符串</td><td>与事件关联的 Bridge 客户端的名称。</td></tr><tr><td>deviceId</td><td>字符串</td><td>Bridge 客户端生成的设备 ID</td></tr><tr><td>poolId</td><td>字符串</td><td>分配给 Bridge 客户端的池的 ID</td></tr><tr><td>siteId</td><td>字符串</td><td>Bridge 客户端注册到的站点的 ID</td></tr><tr><td>timeZoneId</td><td>字符串</td><td>Bridge 客户端注册的时区</td></tr><tr><td>userName</td><td>字符串</td><td>注册 Bridge 客户端的用户的名称</td></tr></tbody></table>

## bridge\_client\_status

`bridge_client_status` 事件记录 Tableau Bridge 客户端的连接状态和元数据。使用此事件来监视站点上 Bridge 客户端的运行状况、版本和池分配。

以下情况下会发生此事件：

- 客户端断开连接。每 30 秒进行一次状态检查。如果客户端没有响应，系统将记录断开连接。
- 客户端重新连接。
- 客户端将保持连接 24 小时。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>bridgeClientComputerName</td><td>字符串</td><td>安装了 Bridge 客户端的计算机的名称</td></tr><tr><td>bridgeClientConnectionStatus</td><td>字符串</td><td>Bridge 客户端的连接状态。<code>Connected</code> 或 <code>Disconnected</code>。</td></tr><tr><td>bridgeClientDeviceLuid</td><td>字符串</td><td>Bridge 客户端计算机的 LUID</td></tr><tr><td>bridgeClientLastConnectedTime</td><td>字符串</td><td>上次成功连接 Bridge 客户端的日期和时间</td></tr><tr><td>bridgeClientOperationSystem</td><td>字符串</td><td>Bridge 客户端计算机上运行的操作系统。<code>Windows</code> 或 <code>Linux</code>。</td></tr><tr><td>bridgeClientOwnerLuid</td><td>字符串</td><td>注册 Bridge 客户端的用户的 LUID</td></tr><tr><td>bridgeClientOwnerName</td><td>字符串</td><td>注册 Bridge 客户端的用户的名称</td></tr><tr><td>bridgeClientVersion</td><td>字符串</td><td>Tableau Bridge 客户端软件的版本</td></tr><tr><td>poolLuid</td><td>字符串</td><td>连接状态更改时为 Bridge 客户端分配的池的 LUID</td></tr><tr><td>siteId</td><td>字符串</td><td>注册 Bridge 客户端的站点的 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>注册 Bridge 客户端的站点的名称</td></tr></tbody></table>

## bridge\_job

`bridge_job` 事件跟踪 Tableau Bridge 客户端执行的作业。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>bridgeClientComputerName</td><td>字符串</td><td>Bridge 客户端计算机的名称</td></tr><tr><td>bridgeClientDeviceLuid</td><td>字符串</td><td>Bridge 客户端主机的设备 LUID</td></tr><tr><td>bridgeClientOwnerLuid</td><td>字符串</td><td>创建 Bridge 客户端的用户的 LUID</td></tr><tr><td>bridgeClientOwnerName</td><td>字符串</td><td>创建 Bridge 客户端的用户的名称</td></tr><tr><td>bridgeClientVersion</td><td>字符串</td><td>计算机上安装的 Bridge 客户端的版本</td></tr><tr><td>duration</td><td>长整数</td><td>作业运行所需的时间（以毫秒单位）。</td></tr><tr><td>eventState</td><td>字符串</td><td>作业的状态</td></tr><tr><td>jobId</td><td>整数</td><td>作业的 ID</td></tr><tr><td>jobLuid</td><td>字符串</td><td>作业的 LUID</td></tr><tr><td>jobType</td><td>字符串</td><td>作业的类型</td></tr><tr><td>notes</td><td>字符串</td><td>关于作业的备注</td></tr><tr><td>objLuid</td><td>字符串</td><td>对象的唯一 ID。用作工作簿或数据源表中的主键，如 <code>objType</code> 字段所示。</td></tr><tr><td>objName</td><td>字符串</td><td>关联对象（工作簿或数据源）的名称。与 <code>objLuid</code> 结合使用以唯一标识对象。</td></tr><tr><td>objRepositoryUrl</td><td>字符串</td><td>关联对象（工作簿或数据源）的唯一名称，派生自名称中的 ASCII 字符，可在 URL 中使用以引用该对象。</td></tr><tr><td>objRevision</td><td>字符串</td><td>版本号。从 1.0 开始，并在每次重新发布时按 0.1 递增。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 <code>objLuid</code> 结合使用以唯一标识对象。</td></tr><tr><td>poolId</td><td>字符串</td><td>Bridge 客户端分配到的池的 ID</td></tr><tr><td>poolName</td><td>字符串</td><td>Bridge 客户端分配到的池的名称</td></tr><tr><td>siteId</td><td>字符串</td><td>Bridge 客户端注册到的站点的 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>与 Bridge 客户端关联的站点的名称</td></tr></tbody></table>

## capacity\_utilization

`capacity_utilization` 事件描述了每个站点和容量类型的容量消耗水平。每 5 分钟记录一个事件。如果容量类型在此期间没有活动，则不会记录任何事件。事件涵盖利用率区间，即用于度量和报告容量使用情况和限制的时间窗口。事件中的值反映该区间内的峰值测量值，而不是平均值。由于这些值独立达到峰值，因此它们的最高点可能会出现在区间内的不同时间。因此，`capacityConsumed` 除以 `capacityLimit` 可能不等于 `percentageCapacityConsumed`。

您可以将此事件中的数据与您自己的基于日志的监视工具结合使用，以跟踪和可视化租户中所有站点的容量利用率。您也可以使用 [Tableau Cloud Platform Data Loader](https://github.com/tableau/tabcloud_platform_data_loader)（GitHub 上提供的开源工具）。

**注意：**根据您的许可证版本，活动日志可能包含不适用于您的站点的容量类型的容量利用率事件。Tableau Cloud Manager 中显示的容量消耗对于您的许可版本仍然准确。有关详细信息，请参见 Salesforce 帮助中的[容量利用率已知问题](https://help.salesforce.com/s/issue?id=a02g700000BAGuo)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>capacityConsumed</td><td>长整数</td><td>利用率区间内消耗的容量。当 <code>capacityLimitStrategy</code> 为 <code>concurrency</code> 时，此值为同时使用量的峰值。对于 <code>fixed_window</code> 或 <code>rolling_window</code>，这是峰值消耗。</td></tr><tr><td>capacityLimit</td><td>长整数</td><td>在此区间内为此容量类型分配给站点的总容量。</td></tr><tr><td>capacityLimitStrategy</td><td>字符串</td><td>用于限制和度量容量消耗的策略。可能的值包括：<ul><li><b>concurrency：</b>最大同时使用量。</li><li><b>fixed_window：</b>按计划重置的固定时间窗口内的使用情况。</li><li><b>rolling_window：</b>增量调整的滚动时间窗口内的使用情况。</li></ul></td></tr><tr><td>capacityName</td><td>字符串</td><td>容量类型的规范名称。</td></tr><tr><td>percentageCapacityConsumed</td><td>整数</td><td>该区间内峰值容量消耗占限制的百分比，舍入为整数。例如，72.6% 的峰值利用率将报告为 73。对于当时未严格执行限制的容量类型，此值可能超过 100。</td></tr><tr><td>utilizationIntervalDurationSeconds</td><td>长整数</td><td>利用率区间的长度（以秒为单位）。该区间从 <code>utilizationIntervalStartTime</code> 开始，持续此属性指定的秒数。此属性和 <code>utilizationIntervalStartTime</code> 始终一并包含。</td></tr><tr><td>utilizationIntervalStartTime</td><td>字符串</td><td>利用率区间的起始时间戳。事件中的所有测量都在此时间或之后发生。此属性和 <code>utilizationIntervalDurationSeconds</code> 始终一并包含。</td></tr></tbody></table>

## content\_owner\_change

当内容所有者更改时记录 `content_owner_change` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentId</td><td>整数</td><td>已更改所有者的内容的 ID</td></tr><tr><td>contentLuid</td><td>字符串</td><td>已更改所有者的内容的 LUID</td></tr><tr><td>contentName</td><td>字符串</td><td>已更改所有者的内容的名称</td></tr><tr><td>contentType</td><td>字符串</td><td>内容的类型，例如数据源、工作簿或视图</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr><tr><td>newOwnerId</td><td>整数</td><td>新内容所有者的 ID</td></tr><tr><td>newOwnerLuid</td><td>字符串</td><td>新内容所有者的 LUID</td></tr><tr><td>oldOwnerId</td><td>整数</td><td>旧内容所有者的 ID</td></tr><tr><td>oldOwnerLuid</td><td>字符串</td><td>旧内容所有者的 LUID</td></tr></tbody></table>

## create\_delete\_group

创建或删除组时记录 `create_delete_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>groupDomain</td><td>字符串</td><td>组的域，例如 local</td></tr><tr><td>groupId</td><td>整数</td><td>组的 ID</td></tr><tr><td>groupLuid</td><td>字符串</td><td>组的 LUID</td></tr><tr><td>groupName</td><td>字符串</td><td>权限已更改的组的名称</td></tr><tr><td>groupOperation</td><td>字符串</td><td>组操作，即创建或删除</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr></tbody></table>

## create\_delete\_group\_set

创建或删除组集时会记录 `create_delete_group_set` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>groupSetId</td><td>整数</td><td>组集的 ID</td></tr><tr><td>groupSetLuid</td><td>字符串</td><td>组集的 LUID</td></tr><tr><td>groupSetName</td><td>字符串</td><td>创建或删除的组集的名称</td></tr><tr><td>groupSetOperation</td><td>字符串</td><td>组集操作，即创建或删除</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr></tbody></table>

## create\_permissions

创建新的显式权限规则时记录 `create_permissions` 事件。

**注意：**2024 年 10 月已弃用。改用 [set\_permissions](#set-permissions) 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>authorizableType</td><td>字符串</td><td>已更改其权限的内容类型，例如项目或工作簿</td></tr><tr><td>capabilityId</td><td>整数</td><td>能力的 ID。能力是指对内容执行操作（例如查看、筛选、下载或删除）的能力</td></tr><tr><td>capabilityValue</td><td>字符串</td><td>能力的描述</td></tr><tr><td>contentId</td><td>整数</td><td>已更新权限的内容的 ID</td></tr><tr><td>contentLuid</td><td>字符串</td><td>内容项的 LUID</td></tr><tr><td>contentName</td><td>字符串</td><td>已更新权限的内容的名称</td></tr><tr><td>granteeId</td><td>整数</td><td>被授权人的 ID</td></tr><tr><td>granteeLuid</td><td>字符串</td><td>被授权人的 LUID。</td></tr><tr><td>granteeType</td><td>字符串</td><td>被授权人的类型，即用户或组</td></tr><tr><td>granteeValue</td><td>字符串</td><td>更新的权限值，例如“用户允许”或“组允许”</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr></tbody></table>

## delete\_all\_permissions

删除内容的所有显式权限规则时（通常在删除内容时）记录 `delete_all_permissions` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>authorizableType</td><td>字符串</td><td>已更改其权限的内容类型，例如项目或工作簿</td></tr><tr><td>contentId</td><td>整数</td><td>已更新权限的内容的 ID</td></tr><tr><td>contentLuid</td><td>字符串</td><td>内容的 LUID</td></tr><tr><td>contentName</td><td>字符串</td><td>已更新权限的内容的名称</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr></tbody></table>

## delete\_permissions

通过 REST API 从内容项中移除显式权限规则时记录 `delete_permissions` 事件。有关详细信息，请参见 Tableau REST API 帮助中的[权限方法](https://help.tableau.com/current/api/rest_api/zh-cn/REST/rest_api_ref_permissions.htm)。

移除权限的其他方式会记录为不同的事件：

- 在“权限”对话框中移除功能会在日志中记录为 `set_permissions` 事件，其 `permissionType` 为 `unspecified`，因为被授权人的整个权限集都会被替换。
- 删除内容在日志中记录为 `delete_all_permissions`。
- 删除用户或组在日志中记录为 `delete_permissions_grantee`。

若要捕获所有权限移除，请监视 `set_permissions`、`delete_all_permissions` 和 `delete_permissions_grantee`。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>authorizableType</td><td>字符串</td><td>已更改其权限的内容类型，例如项目或工作簿</td></tr><tr><td>capabilityId</td><td>整数</td><td>能力的 ID。能力是指对内容执行操作（例如查看、筛选、下载或删除）的能力</td></tr><tr><td>capabilityValue</td><td>字符串</td><td>能力的描述</td></tr><tr><td>contentId</td><td>整数</td><td>已更新权限的内容的 ID</td></tr><tr><td>contentLuid</td><td>字符串</td><td>内容的 LUID</td></tr><tr><td>contentName</td><td>字符串</td><td>已更新权限的内容的名称</td></tr><tr><td>granteeId</td><td>整数</td><td>被授权人的 ID</td></tr><tr><td>granteeLuid</td><td>字符串</td><td>被授权人的 LUID。如果被授权人最近被删除或 LUID 查找服务不可用，则此值可以为 null。<code>granteeId</code> 属性始终存在。</td></tr><tr><td>granteeType</td><td>字符串</td><td>被授权人的类型，即用户或组</td></tr><tr><td>granteeValue</td><td>字符串</td><td>更新的权限值，例如“用户允许”或“组允许”</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr></tbody></table>

## delete\_permissions\_grantee

删除用户或组的所有显式权限规则时（通常在删除用户或组时），会在日志中记录 `delete_permissions_grantee` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>granteeId</td><td>整数</td><td>被授权人的 ID</td></tr><tr><td>granteeLuid</td><td>字符串</td><td>被授权人的 LUID。如果被授权人最近被删除或 LUID 查找服务不可用，则此值可以为 null。<code>granteeId</code> 属性始终存在。</td></tr><tr><td>granteeType</td><td>字符串</td><td>被授权人的类型，即用户或组</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr></tbody></table>

## display\_sheet\_tabs

在工作簿上更新“选项卡式视图”值时记录 `display_sheet_tabs` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr><tr><td>workbookId</td><td>整数</td><td>工作簿的 ID</td></tr></tbody></table>

## hist\_access\_authoring\_view

用户制作视图时会记录 `hist_access_authoring_view` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>说明</td><td>字符串</td><td>基于工作簿定义为工作表构建的描述性短语</td></tr><tr><td>description</td><td>字符串</td><td>视图的描述</td></tr><tr><td>fields</td><td>字符串</td><td>从工作簿 .twb 文件中提取的字段的列表</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>视图首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>index</td><td>整数</td><td>每个视图都有一个在属于该工作簿的视图之间唯一的索引</td></tr><tr><td>名称</td><td>字符串</td><td>视图的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>视图所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>视图所有者的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识视图，并在 URL 中引用视图时使用。该值派生自视图名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>视图的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>sheetId</td><td>字符串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字符串</td><td>工作表的类型。故事、仪表板或视图。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>title</td><td>字符串</td><td>工作簿 .twb 文件中的工作表标题</td></tr><tr><td>viewLuid</td><td>字符串</td><td>视图的 LUID。</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>包含视图的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字符串</td><td>包含视图的工作簿的名称</td></tr></tbody></table>

## hist\_access\_datasource

用户访问数据源时记录 `hist_access_datasource` 事件。

**注意：**此事件类型的部分数据只能通过 API 获得。若要查看完整的事件日志，请配置活动日志以将日志数据发送到 Amazon S3 存储桶进行分析。有关详细信息，请参见[设置活动日志](https://help.tableau.com/current/online/zh-cn/activity_log_setup.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_access\_datasource\_remotely

用户从 Tableau Bridge 中访问数据源时记录 `hist_access_datasource_remotely` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_access\_metric

当用户在站点上与指标交互时会记录 `hist_access_metric` 事件。

**注意：**Tableau 旧版指标功能已在 2024 年 2 月停用。因此，此事件不再记录用户与站点上的指标的交互。有关详细信息，请参见[针对指标进行设置](https://help.tableau.com/current/online/zh-cn/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字符串</td><td>指标从中查询数据的自定义视图的唯一 ID</td></tr><tr><td>description</td><td>字符串</td><td>指标的描述</td></tr><tr><td>metricLuid</td><td>字符串</td><td>指标的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>指标的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含指标的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含指标的项目的名称。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>suspendState</td><td>整数</td><td>指标的状态。值 0 = 未暂停，1 = 自动暂停，3 = 手动暂停。</td></tr><tr><td>viewLuid</td><td>字符串</td><td>指标从中查询数据的视图的唯一 ID</td></tr></tbody></table>

## hist\_access\_summary\_data

当用户访问“摘要数据”窗口时，将记录 `hist_access_summary_data` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td><p>上次增量数据提取刷新发生的时间戳</p></td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td><p>包含工作簿的项目的唯一 ID。用作外键。</p></td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td><p>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</p></td></tr><tr><td>sheetName</td><td>字符串</td><td>访问数据的工作表的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_access\_underlying\_data

当用户访问“基础数据”窗口时，将记录 `hist_access_underlying_data` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明此工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td><p>上次增量数据提取刷新发生的时间戳</p></td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td><p>包含工作簿的项目的唯一 ID。用作外键。</p></td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td><p>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</p></td></tr><tr><td>sheetName</td><td>字符串</td><td>访问数据的工作表的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_access\_view

用户访问视图时会记录 `hist_access_view` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>actorExternalId</td><td>字符串</td><td>代理用户的外部 ID。这是一个不透明的标识符，取决于参与者类型，但举例来说，也可以是用户电子邮件。还可以显示通过按需访问方式访问内容的用户的标识符。</td></tr><tr><td>说明</td><td>字符串</td><td>基于工作簿定义为工作表构建的描述性短语</td></tr><tr><td>description</td><td>字符串</td><td>视图的描述</td></tr><tr><td>fields</td><td>字符串</td><td>从工作簿 .twb 文件中提取的字段的列表</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>视图首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>index</td><td>整数</td><td>每个视图都有一个在属于该工作簿的视图之间唯一的索引</td></tr><tr><td>名称</td><td>字符串</td><td>视图的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>视图所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>视图所有者的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识视图，并在 URL 中引用视图时使用。该值派生自视图名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>视图的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>sheetId</td><td>字符串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字符串</td><td>工作表的类型。故事、仪表板或视图。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>title</td><td>字符串</td><td>工作簿 .twb 文件中的工作表标题</td></tr><tr><td>viewLuid</td><td>字符串</td><td>视图的 LUID。</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>包含视图的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字符串</td><td>包含视图的工作簿的名称</td></tr></tbody></table>

## hist\_activate\_site

激活 Tableau 站点时会记录 `hist_activate_site event`。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>名称</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>siteEventLuid</td><td>字符串</td><td>受事件影响的站点的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>urlNamespace</td><td>字符串</td><td>在构建以此站点为目标的 URL 时使用</td></tr></tbody></table>

## hist\_add\_user\_to\_group

将用户添加到组中时，会记录 `hist_add_user_to_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>groupLuid</td><td>字符串</td><td>组的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>组的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>添加到组的用户的 LUID</td></tr><tr><td>userName</td><td>字符串</td><td>添加到组的用户的名称</td></tr></tbody></table>

## hist\_append\_to\_datasource\_extract

将数据添加到数据提取时会记录 `hist_append_to_datasource_extract` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_bulk\_delete\_columns

从数据源中删除列时会记录 `hist_bulk_delete_columns` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>columnLuid</td><td>字符串</td><td>列的唯一 ID</td></tr><tr><td>description</td><td>字符串</td><td>已发布列的描述</td></tr><tr><td>名称</td><td>字符串</td><td>已发布列的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>列所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>列所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td><p>包含列的项目的 LUID</p></td></tr><tr><td>projectName</td><td>字符串</td><td>包含列的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_change\_collection\_ownership

当集合所有者更改时会记录 `hist_change_collection_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>collectionLuid</td><td>字符串</td><td>集合的唯一 ID</td></tr><tr><td>description</td><td>字符串</td><td>集合的描述</td></tr><tr><td>名称</td><td>字符串</td><td>集合的名称</td></tr><tr><td>newOwnerLuid</td><td>字符串</td><td>新集合所有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字符串</td><td>新集合所有者的名称</td></tr><tr><td>oldOwnerLuid</td><td>字符串</td><td>前一个集合所有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字符串</td><td>前一个集合所有者的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>集合所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>集合所有者的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_change\_data\_role\_ownership

当数据角色所有权更改时会记录 `hist_change_data_role_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>dataRoleLuid</td><td>字符串</td><td>数据角色的唯一 ID</td></tr><tr><td>description</td><td>字符串</td><td>数据角色的描述</td></tr><tr><td>名称</td><td>字符串</td><td>数据角色的名称</td></tr><tr><td>newOwnerLuid</td><td>字符串</td><td>新数据角色所有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字符串</td><td>新数据角色所有者的名称</td></tr><tr><td>oldOwnerLuid</td><td>字符串</td><td>前一个数据角色所有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字符串</td><td>前一个数据角色所有者的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据角色所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据角色所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据角色的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据角色的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_change\_database\_contact

更改数据库联系人时会记录 `hist_change_database_contact` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>databaseLuid</td><td>字符串</td><td>数据库的唯一 ID</td></tr><tr><td>description</td><td>字符串</td><td>数据库的描述</td></tr><tr><td>名称</td><td>字符串</td><td>数据库数</td></tr><tr><td>newContactLuid</td><td>字符串</td><td>新联系人的 LUID</td></tr><tr><td>newContactName</td><td>字符串</td><td>新联系人的姓名</td></tr><tr><td>oldContactLuid</td><td>字符串</td><td>之前联系人的 LUID</td></tr><tr><td>oldContactName</td><td>字符串</td><td>之前联系人的姓名</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据库所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据库所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据库的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据库的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_change\_datasource\_ownership

更改数据源所有者时会记录 `hist_change_datasource_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>newOwnerLuid</td><td>字符串</td><td>新数据源所有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字符串</td><td>新数据源所有者的名称</td></tr><tr><td>oldOwnerLuid</td><td>字符串</td><td>前一个数据源所有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字符串</td><td>前一个数据源所有者的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_change\_flow\_ownership

更改流程所有者时会记录 `hist_change_flow_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本。每次发布时递增 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>newOwnerLuid</td><td>字符串</td><td>新流程所有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字符串</td><td>新流程所有者的名称</td></tr><tr><td>oldOwnerLuid</td><td>字符串</td><td>前一个流程所有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字符串</td><td>前一个流程所有者的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_change\_metric\_ownership

更改指标所有者时会记录 `hist_change_metric_ownership` 事件。

**注意：**Tableau 旧版指标功能已在 2024 年 2 月停用。因此，此事件不再记录用户与站点上的指标的交互。有关详细信息，请参见[针对指标进行设置](https://help.tableau.com/current/online/zh-cn/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字符串</td><td>指标从中查询数据的自定义视图的唯一 ID</td></tr><tr><td>description</td><td>字符串</td><td>指标的描述</td></tr><tr><td>metricLuid</td><td>字符串</td><td>指标的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>指标的名称</td></tr><tr><td>newOwnerLuid</td><td>字符串</td><td>新指标所有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字符串</td><td>新指标所有者的名称</td></tr><tr><td>oldOwnerLuid</td><td>字符串</td><td>前一个指标所有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字符串</td><td>前一个指标所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含指标的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含指标的项目的名称。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>suspendState</td><td>整数</td><td>指标的状态。值 0 = 未暂停，1 = 自动暂停，3 = 手动暂停。</td></tr><tr><td>viewLuid</td><td>字符串</td><td>指标从中查询数据的视图的唯一 ID</td></tr></tbody></table>

## hist\_change\_project\_ownership

当项目所有权更改时会记录 `hist_change_project_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>description</td><td>字符串</td><td>项目的描述</td></tr><tr><td>名称</td><td>字符串</td><td>项目的名称</td></tr><tr><td>newOwnerLuid</td><td>字符串</td><td>新项目所有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字符串</td><td>新项目所有者的名称</td></tr><tr><td>oldOwnerLuid</td><td>字符串</td><td>前一个项目所有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字符串</td><td>前一个项目所有者的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>项目所有者的 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>项目所有者的名称</td></tr><tr><td>parentProjectLuid</td><td>字符串</td><td>父项目的 LUID。对于顶层项目，该值为 Null。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>项目的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>字符串</td><td>项目的状态。默认值为 active。任何其他值都表示该项目处于非活动状态。</td></tr></tbody></table>

## hist\_change\_published\_connection\_ownership

当已发布连接所有权更改时会记录 `hist_change_published_connection_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>activated</td><td>布尔值</td><td>指示已发布的连接是否可供使用</td></tr><tr><td>description</td><td>字符串</td><td>已发布连接的描述</td></tr><tr><td>名称</td><td>字符串</td><td>已发布连接的名称</td></tr><tr><td>newOwnerLuid</td><td>字符串</td><td>新已发布连接所有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字符串</td><td>新已发布连接所有者的名称</td></tr><tr><td>oldOwnerLuid</td><td>字符串</td><td>前一个已发布连接所有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字符串</td><td>前一个已发布连接所有者的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>已发布连接所有者的 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>已发布连接所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含已发布连接的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含已发布连接的项目的名称</td></tr><tr><td>publishedConnectionLuid</td><td>字符串</td><td>已发布连接的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_change\_site\_extract\_encryption\_mode

historical\_events 中的旧版更改站点数据提取加密模式事件

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>名称</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>siteEventLuid</td><td>字符串</td><td>受事件影响的站点的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>urlNamespace</td><td>字符串</td><td>在构建以此站点为目标的 URL 时使用</td></tr></tbody></table>

## hist\_change\_table\_contact

当表联系人更改时会记录 `hist_change_table_contact` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>description</td><td>字符串</td><td>表的描述</td></tr><tr><td>名称</td><td>字符串</td><td>表的名称</td></tr><tr><td>newContactLuid</td><td>字符串</td><td>新联系人的 LUID</td></tr><tr><td>newContactName</td><td>字符串</td><td>新联系人的姓名</td></tr><tr><td>oldContactLuid</td><td>字符串</td><td>之前联系人的 LUID</td></tr><tr><td>oldContactName</td><td>字符串</td><td>之前联系人的姓名</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>表所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>表所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含表的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含表的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>tableLuid</td><td>字符串</td><td>表的唯一ID</td></tr></tbody></table>

## hist\_change\_workbook\_ownership

当工作簿所有权更改时会记录 `hist_change_workbook_ownership` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明此工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td><p>上次增量数据提取刷新发生的时间戳</p></td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>newOwnerLuid</td><td>字符串</td><td>新项目所有者的 LUID</td></tr><tr><td>newOwnerName</td><td>字符串</td><td>新项目所有者的名称</td></tr><tr><td>oldOwnerLuid</td><td>字符串</td><td>前一个项目所有者的 LUID</td></tr><tr><td>oldOwnerName</td><td>字符串</td><td>前一个项目所有者的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>工作簿所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td><p>包含工作簿的项目的唯一 ID。用作外键。</p></td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td><p>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</p></td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_create\_collection

用户创建集合时会记录 `hist_create_collection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>collectionLuid</td><td>字符串</td><td>集合的唯一 ID</td></tr><tr><td>description</td><td>字符串</td><td>集合的描述</td></tr><tr><td>名称</td><td>字符串</td><td>集合的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>集合所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>集合所有者的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_create\_column

用户访问列时会记录 `hist_create_column` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>columnLuid</td><td>字符串</td><td>列的唯一 ID</td></tr><tr><td>description</td><td>字符串</td><td>列的描述</td></tr><tr><td>名称</td><td>字符串</td><td>列的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>列所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>列所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含列的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含列的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_create\_data\_quality\_indicator

用户创建数据质量警告时会记录 `hist_create_data_quality_indicator` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>dataQualityIndicatorLuid</td><td>字符串</td><td>数据质量指标的唯一 ID</td></tr><tr><td>dataQualityType</td><td>字符串</td><td>数据质量指标的类型：警告、已弃用、过时数据、维护中、敏感数据或自定义值。</td></tr><tr><td>isActive</td><td>布尔值</td><td>指示数据质量指标是否处于活动状态</td></tr><tr><td>isSevere</td><td>布尔值</td><td>指示数据质量指标是否严重</td></tr><tr><td>message</td><td>字符串</td><td>数据质量指标的消息</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userDisplayName</td><td>字符串</td><td>创建或修改了数据质量指标的用户的显示名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>创建或修改了数据质量指标的用户的 LUID</td></tr></tbody></table>

## hist\_create\_database

用户创建数据库时会记录 `hist_create_database` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>databaseLuid</td><td>字符串</td><td>数据库的唯一 ID</td></tr><tr><td>description</td><td>字符串</td><td>数据库的描述</td></tr><tr><td>名称</td><td>字符串</td><td>数据库数</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据库所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据库所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据库的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据库的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_create\_datasource\_extracts

创建新的数据源数据提取时会记录 `hist_create_datasource_extracts` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>details</td><td>字符串</td><td>包含有关数据源的详细信息的消息</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_create\_datasource\_task

创建新的数据源任务时会记录 `hist_create_datasource_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果任务处于非活动状态，则触发计划时它不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td><p>对象的唯一 ID。用作工作簿或数据源表中的主键。</p></td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>任务标题。提供有关任务的附加信息。</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_create\_datasource\_trigger

`hist_create_datasource_trigger` 事件指定导致创建数据源的原因。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_create\_flow\_task

创建新的流程任务时会记录 `hist_create_flow_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果任务处于非活动状态，则触发计划时它不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td><p>对象的唯一 ID。用作工作簿或数据源表中的主键。</p></td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>任务标题。提供有关任务的附加信息。</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_create\_flow\_trigger

`hist_create_flow_trigger` 事件指定导致创建流程的原因。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本。每次发布时递增 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_create\_group

创建组时会记录 `hist_create_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>groupLuid</td><td>字符串</td><td>组的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>组的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_create\_linked\_task

创建顺序运行的链接任务时会记录 `hist_create_linked_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td><p>对象的唯一 ID。用作工作簿或数据源表中的主键。</p></td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>任务标题。提供有关任务的附加信息。</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_create\_materialized\_views

`hist_create_materialized_views` 事件记录在工作簿上成功创建实体化视图的情况。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>details</td><td>字符串</td><td>操作的详细信息（为什么创建或删除实体化视图）。</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>eventType</td><td>字符串</td><td>事件的类型。创建、删除、加密、解密或重新加密实体化视图。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识视图，并在 URL 中引用视图时使用。该值派生自视图名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_create\_metric

当用户在站点上创建指标时会记录 `hist_create_metric` 事件。

**注意：**Tableau 旧版指标功能已在 2024 年 2 月停用。因此，此事件不再记录用户与站点上的指标的交互。有关详细信息，请参见[针对指标进行设置](https://help.tableau.com/current/online/zh-cn/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字符串</td><td>指标从中查询其数据的视图</td></tr><tr><td>description</td><td>字符串</td><td>指标的描述</td></tr><tr><td>metricLuid</td><td>字符串</td><td>指标的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>指标的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>关联项目的唯一 ID。</td></tr><tr><td>projectName</td><td>字符串</td><td>关联项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>suspendState</td><td>整数</td><td>指标的状态。值 0 = 未暂停，1 = 自动暂停，3 = 手动暂停。</td></tr><tr><td>viewLuid</td><td>字符串</td><td>指标从中查询其数据的视图</td></tr></tbody></table>

## hist\_create\_project

当用户在站点上创建项目时会记录 `hist_create_project` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>description</td><td>字符串</td><td>项目的描述</td></tr><tr><td>名称</td><td>字符串</td><td>项目的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>项目所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>项目所有者的名称</td></tr><tr><td>parentProjectLuid</td><td>字符串</td><td>父项目的 LUID。对于顶层项目，该值为 Null。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>项目的唯一标识符</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>字符串</td><td>项目的状态。默认值为 active。任何其他值都表示该项目处于非活动状态。</td></tr></tbody></table>

## hist\_create\_schedule

当用户在站点上创建计划时会记录 `hist_create_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明计划是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>指示计划将在一月内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一月内的天对应于“1 日：1”、“2 日：10”、“3 日：100”、“4 日：1000”、“5 日：10000”等。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>指示计划将在一周内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一周的天对应于“星期日：1”、“星期一：10”、“星期二：100”、“星期三：1000”、“星期四：10000”、“星期五：100000”、“星期六：1000000”。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定的 schedule_typ e周期开始后的分钟，指示计划何时应停止触发。</td></tr><tr><td>endScheduleAt</td><td>字符串</td><td>计划应停止触发的时间戳</td></tr><tr><td>isSerial</td><td>布尔值</td><td>指示计划是否连续运行</td></tr><tr><td>minuteInterval</td><td>整数</td><td>一旦触发，计划将按此时间间隔重复，直到按照 schedule_type、end_at_minute 或 end_schedule_at 结束。</td></tr><tr><td>名称</td><td>字符串</td><td>计划的名称</td></tr><tr><td>priority</td><td>整数</td><td>优先级范围为 1 到 100，越低的值对应越高的优先级。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>计划的唯一 ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>计划的类型。值 0（每小时）、1（每天）、2（每周）、和 3（每月）。</td></tr><tr><td>scheduledAction</td><td>整数</td><td>计划操作的类别。值 0 = 数据提取，1 = 订阅。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>startAtMinute</td><td>整数</td><td>每个 Schedule_type 的计划开始时间之后的分钟。例如，在每日计划中，指的是午夜过后的分钟；对于每小时，指的是整点后的分钟。</td></tr></tbody></table>

## hist\_create\_site

Historical\_events 中的旧版创建站点

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>名称</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>siteEventLuid</td><td>字符串</td><td>受事件影响的站点的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>urlNamespace</td><td>字符串</td><td>在构建以此站点为目标的 URL 时使用</td></tr></tbody></table>

## hist\_create\_subscription\_task

创建新的订阅任务时会记录 `hist_create_subscription_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td>对象的唯一 ID。用作工作簿或数据源表中的主键。</td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_create\_system\_user

添加系统用户时会记录 `hist_create_system_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>用户的电子邮件地址</td></tr><tr><td>名称</td><td>字符串</td><td>用户的名称</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>指明用户是否为站点管理员。如果值为 5，则是站点管理员，如果值为 0，则不是站点管理员。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的唯一 ID</td></tr></tbody></table>

## hist\_create\_table

在站点上创建数据库表时会记录 `hist_create_table` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>description</td><td>字符串</td><td>表的描述</td></tr><tr><td>名称</td><td>字符串</td><td>表的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>表所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>表所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含表的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含表的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>tableLuid</td><td>字符串</td><td>表的唯一ID</td></tr></tbody></table>

## hist\_create\_user

将用户添加到站点时会记录 `hist_create_user event`。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>用户的电子邮件地址</td></tr><tr><td>名称</td><td>字符串</td><td>用户的名称</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>指明用户是否为站点管理员。如果值为 5，则是站点管理员，如果值为 0，则不是站点管理员。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的唯一 ID</td></tr></tbody></table>

## hist\_create\_workbook\_extracts

对包含数据提取的工作簿进行更改时会记录 `hist_create_workbook_extracts` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_create\_workbook\_task

为工作簿相关任务记录 `hist_create_workbook_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td>对象的唯一 ID。用作工作簿或数据源表中的主键。</td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_decrypt\_datasource\_extracts

旧版解密数据源从 historical\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的唯一 ID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_decrypt\_datasource\_extracts\_request

旧版解密数据源从 historical\_events 中提取请求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的唯一 ID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_decrypt\_flow\_draft\_extracts

旧版解密流程草案从 historical\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>createdAt</td><td>字符串</td><td>创建记录时的时间戳</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>flowDraftLuid</td><td>字符串</td><td>流程草案的唯一 ID</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID。如果流程草案未连接到已发布的流程，则该值为 Null。</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>流程草案的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>流程草案所有者的唯一 ID。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>ownerName</td><td>字符串</td><td>流程草案所有者的名称。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含流程草案的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含流程草案的项目的名称</td></tr><tr><td>publishedAt</td><td>字符串</td><td>流程草案上次发布时的时间戳</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>长整数</td><td>流程草案的大小（以字节为单位）</td></tr><tr><td>updatedAt</td><td>字符串</td><td>上次更新记录时的时间戳</td></tr></tbody></table>

## hist\_decrypt\_flow\_draft\_extracts\_request

旧版解密流程草案从 historical\_events 中提取请求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>createdAt</td><td>字符串</td><td>创建记录时的时间戳</td></tr><tr><td>flowDraftLuid</td><td>字符串</td><td>流程草案的唯一 ID</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID。如果流程草案未连接到已发布的流程，则该值为 Null。</td></tr><tr><td>名称</td><td>字符串</td><td>流程草案的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>流程草案所有者的唯一 ID。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>ownerName</td><td>字符串</td><td>流程草案所有者的名称。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含流程草案的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含流程草案的项目的名称</td></tr><tr><td>publishedAt</td><td>字符串</td><td>流程草案上次发布时的时间戳</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>长整数</td><td>流程草案的大小（以字节为单位）</td></tr><tr><td>updatedAt</td><td>字符串</td><td>上次更新记录时的时间戳</td></tr></tbody></table>

## hist\_decrypt\_flow\_extracts

旧版解密流程从 historical\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本，每次发布时加 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_decrypt\_flow\_extracts\_request

旧版解密流程从 historical\_events 中提取请求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本，每次发布时加 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_decrypt\_materialized\_views

hist\_decrypt\_materialized\_views 事件记录工作簿上实体化视图的成功解密。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>details</td><td>字符串</td><td>操作的详细信息（为什么创建或删除实体化视图）。</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>eventType</td><td>字符串</td><td>事件的类型。创建、删除、加密、解密或重新加密实体化视图。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识视图，并在 URL 中引用视图时使用。该值派生自视图名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_decrypt\_site\_extracts\_request

旧版解密站点从 historical\_events 中提取请求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>名称</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>siteEventLuid</td><td>字符串</td><td>受事件影响的站点的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>urlNamespace</td><td>字符串</td><td>在构建以此站点为目标的 URL 时使用</td></tr></tbody></table>

## hist\_decrypt\_workbook\_extracts

旧版解密工作簿从 historical\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_decrypt\_workbook\_extracts\_request

旧版解密工作簿从 historical\_events 中提取请求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_delete\_access\_token

用户删除访问令牌时会记录 `hist_delete_access_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>siteName</td><td>字符串</td><td>删除访问令牌的 Tableau 站点的名称。</td></tr></tbody></table>

## hist\_delete\_collection

删除集合时会记录 `hist_delete_collection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>collectionLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>集合的描述</td></tr><tr><td>名称</td><td>字符串</td><td>集合的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>拥有集合的用户的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有集合的用户的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_delete\_column

删除数据库列时会记录 `hist_delete_column` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>columnLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>列的描述</td></tr><tr><td>名称</td><td>字符串</td><td>列的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>拥有列的用户的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有列的用户的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含列的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含列的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_delete\_data\_quality\_indicator

删除数据质量警告时会记录 `hist_delete_data_quality_indicator` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>dataQualityIndicatorLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>dataQualityType</td><td>字符串</td><td>数据质量指标的类型</td></tr><tr><td>isActive</td><td>布尔值</td><td>指示数据质量指标是否处于活动状态</td></tr><tr><td>isSevere</td><td>布尔值</td><td>指示数据质量指标是否严重</td></tr><tr><td>message</td><td>字符串</td><td>数据质量筛选器消息</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userDisplayName</td><td>字符串</td><td>创建或修改了数据质量指标的用户的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>创建或修改了数据质量指标的用户的唯一 ID</td></tr></tbody></table>

## hist\_delete\_data\_role

删除数据角色时会记录 `hist_delete_data_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>dataRoleLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据角色的描述</td></tr><tr><td>名称</td><td>字符串</td><td>数据角色的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据角色所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据角色所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据角色的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据角色的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_delete\_database

删除数据库时会记录 `hist_delete_database` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>databaseLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据库的描述</td></tr><tr><td>名称</td><td>字符串</td><td>数据库数</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据库所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据库所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据库的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据库的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_delete\_datasource

删除数据源时会记录 `hist_delete_datasource` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_delete\_datasource\_task

删除数据源相关任务时会记录 `hist_delete_datasource_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td>对象的唯一 ID。用作工作簿或数据源表中的主键。</td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_delete\_datasource\_trigger

`hist_delete_datasource_trigger` 事件指定导致删除数据源的原因。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_delete\_expired\_refresh\_token

当后台程序进程删除过期的刷新令牌时，会记录 `hist_delete_expired_refresh_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>deviceName</td><td>字符串</td><td>与刷新令牌关联的设备的名称</td></tr><tr><td>refreshTokenGuid</td><td>字符串</td><td>刷新令牌的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_delete\_flow

删除流程时会记录 `hist_delete_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本。每次发布时递增 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_delete\_flow\_draft

删除流程草案时会记录 `hist_delete_flow_draft` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>createdAt</td><td>字符串</td><td>创建记录时的时间戳</td></tr><tr><td>flowDraftLuid</td><td>字符串</td><td>流程草案的唯一 ID</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID。如果流程草案未连接到已发布的流程，则该值为 Null。</td></tr><tr><td>名称</td><td>字符串</td><td>流程草案的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>流程草案所有者的唯一 ID。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>ownerName</td><td>字符串</td><td>流程草案所有者的名称。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含流程草案的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含流程草案的项目的名称</td></tr><tr><td>publishedAt</td><td>字符串</td><td>流程草案上次发布时的时间戳</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>长整数</td><td>流程草案的大小（以字节为单位）</td></tr><tr><td>updatedAt</td><td>字符串</td><td>上次更新记录时的时间戳</td></tr></tbody></table>

## hist\_delete\_flow\_task

删除流程相关任务时会记录 `hist_delete_flow_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td>对象的唯一 ID。用作工作簿或数据源表中的主键。</td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_delete\_flow\_trigger

`hist_delete_flow_trigger` 事件指定导致删除流程的原因。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本。每次发布时递增 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_delete\_group

删除组时会记录 `hist_delete_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>groupLuid</td><td>字符串</td><td>组的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>组的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_delete\_linked\_task

删除链接并计划连续运行的任务时，会记录 `hist_delete_linked_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td>对象的唯一 ID。用作工作簿或数据源表中的主键。</td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_delete\_materialized\_views

`hist_delete_materialized_views` 事件记录工作簿中实体化视图的成功删除

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>details</td><td>字符串</td><td>操作的详细信息（为什么创建或删除实体化视图）。</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>eventType</td><td>字符串</td><td>事件的类型。创建、删除、加密、解密或重新加密实体化视图。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识视图，并在 URL 中引用视图时使用。该值派生自视图名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_delete\_metric

删除指标时会记录 `hist_delete_metric` 事件。

**注意：**Tableau 旧版指标功能已在 2024 年 2 月停用。因此，此事件不再记录用户与站点上的指标的交互。有关详细信息，请参见[针对指标进行设置](https://help.tableau.com/current/online/zh-cn/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字符串</td><td>指标从中查询其数据的视图</td></tr><tr><td>description</td><td>字符串</td><td>指标的描述</td></tr><tr><td>metricLuid</td><td>字符串</td><td>指标的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>指标的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>关联项目的唯一 ID。</td></tr><tr><td>projectName</td><td>字符串</td><td>关联项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>suspendState</td><td>整数</td><td>指标的状态。值 0 = 未暂停，1 = 自动暂停，3 = 手动暂停。</td></tr><tr><td>viewLuid</td><td>字符串</td><td>指标从中查询其数据的视图</td></tr></tbody></table>

## hist\_delete\_project

删除项目时会记录 `hist_delete_project` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>description</td><td>字符串</td><td>项目的描述</td></tr><tr><td>名称</td><td>字符串</td><td>项目的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>项目所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>项目所有者的名称</td></tr><tr><td>parentProjectLuid</td><td>字符串</td><td>父项目的 LUID。对于顶层项目，该值为 Null。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>项目的唯一标识符</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>字符串</td><td>项目的状态。默认值为 active。任何其他值都表示该项目处于非活动状态。</td></tr></tbody></table>

## hist\_delete\_refresh\_token\_session

删除刷新令牌创建的会话时，会记录 `hist_delete_refresh_token_session` 事件。

**注意：**此事件类型的部分数据只能通过 API 获得。若要查看完整的事件日志，请配置活动日志以将日志数据发送到 Amazon S3 存储桶进行分析。有关详细信息，请参见[设置活动日志](https://help.tableau.com/current/online/zh-cn/activity_log_setup.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>deviceName</td><td>字符串</td><td>与刷新令牌关联的设备的名称</td></tr><tr><td>refreshTokenGuid</td><td>字符串</td><td>刷新令牌的唯一 ID</td></tr><tr><td>sessionId</td><td>字符串</td><td>会话的 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_delete\_schedule

删除计划时会记录 `hist_delete_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明计划是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>指示计划将在一月内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一月内的天对应于“1 日：1”、“2 日：10”、“3 日：100”、“4 日：1000”、“5 日：10000”等。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>指示计划将在一周内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一周的天对应于“星期日：1”、“星期一：10”、“星期二：100”、“星期三：1000”、“星期四：10000”、“星期五：100000”、“星期六：1000000”。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定的 schedule_typ e周期开始后的分钟，指示计划何时应停止触发。</td></tr><tr><td>endScheduleAt</td><td>字符串</td><td>计划应停止触发的时间戳</td></tr><tr><td>isSerial</td><td>布尔值</td><td>指示计划是否连续运行</td></tr><tr><td>minuteInterval</td><td>整数</td><td>一旦触发，计划将按此时间间隔重复，直到按照 schedule_type、end_at_minute 或 end_schedule_at 结束。</td></tr><tr><td>名称</td><td>字符串</td><td>计划的名称</td></tr><tr><td>priority</td><td>整数</td><td>优先级范围为 1 到 100，越低的值对应越高的优先级。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>计划的唯一 ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>计划的类型。值 0（每小时）、1（每天）、2（每周）、和 3（每月）。</td></tr><tr><td>scheduledAction</td><td>整数</td><td>计划操作的类别。值 0 = 数据提取，1 = 订阅。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>startAtMinute</td><td>整数</td><td>每个 Schedule_type 的计划开始时间之后的分钟。例如，在每日计划中，指的是午夜过后的分钟；对于每小时，指的是整点后的分钟。</td></tr></tbody></table>

## hist\_delete\_site

删除站点时会记录 `hist_delete_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>名称</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>siteEventLuid</td><td>字符串</td><td>受事件影响的站点的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>urlNamespace</td><td>字符串</td><td>在构建以此站点为目标的 URL 时使用</td></tr></tbody></table>

## hist\_delete\_system\_user

删除系统用户时会记录 `hist_delete_system_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>用户的电子邮件地址</td></tr><tr><td>名称</td><td>字符串</td><td>用户的名称</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>指明用户是否为站点管理员。如果值为 5，则是站点管理员，如果值为 0，则不是站点管理员。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的唯一 标识符</td></tr></tbody></table>

## hist\_delete\_table

删除表时会记录 `hist_delete_table` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>description</td><td>字符串</td><td>表的描述</td></tr><tr><td>名称</td><td>字符串</td><td>表的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>表所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>表所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含表的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含表的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>tableLuid</td><td>字符串</td><td>唯一标识符</td></tr></tbody></table>

## hist\_delete\_user

从站点中删除用户时会记录 `hist_delete_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>用户的电子邮件地址</td></tr><tr><td>名称</td><td>字符串</td><td>用户的名称</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>指明用户是否为站点管理员。如果值为 5，则是站点管理员，如果值为 0，则不是站点管理员。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的唯一 ID</td></tr></tbody></table>

## hist\_delete\_user\_from\_group

从组中移除用户时会记录 `hist_delete_user_from_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>groupLuid</td><td>字符串</td><td>组的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>组的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>从组中删除的用户的 LUID</td></tr><tr><td>userName</td><td>字符串</td><td>从组中删除的用户的名称</td></tr></tbody></table>

## hist\_delete\_view

从站点中删除视图时会记录 `hist_delete_view` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>说明</td><td>字符串</td><td>基于工作簿定义为工作表构建的描述性短语</td></tr><tr><td>description</td><td>字符串</td><td>视图的描述</td></tr><tr><td>fields</td><td>字符串</td><td>从工作簿 .twb 文件中提取的字段的列表</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>视图首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>index</td><td>整数</td><td>每个视图都有一个在属于该工作簿的视图之间唯一的索引</td></tr><tr><td>名称</td><td>字符串</td><td>视图的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>视图所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>视图所有者的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识视图，并在 URL 中引用视图时使用。该值派生自视图名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>视图的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>sheetId</td><td>字符串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字符串</td><td>工作表的类型。故事、仪表板或视图。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>title</td><td>字符串</td><td>工作簿 .twb 文件中的工作表标题</td></tr><tr><td>viewLuid</td><td>字符串</td><td>视图的 LUID。</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>包含视图的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字符串</td><td>包含视图的工作簿的名称</td></tr></tbody></table>

## hist\_delete\_workbook

删除工作簿时会记录 `hist_delete_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_delete\_workbook\_task

删除工作簿相关任务时会记录 `hist_delete_workbook_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td>对象的唯一 ID。用作工作簿或数据源表中的主键。</td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_disable\_linked\_task\_schedule

当链接的任务计划关闭时，会记录 `hist_disable_linked_task_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明计划是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>指示计划将在一月内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一月内的天对应于“1 日：1”、“2 日：10”、“3 日：100”、“4 日：1000”、“5 日：10000”等。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>指示计划将在一周内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一周的天对应于“星期日：1”、“星期一：10”、“星期二：100”、“星期三：1000”、“星期四：10000”、“星期五：100000”、“星期六：1000000”。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定的 schedule_typ e周期开始后的分钟，指示计划何时应停止触发。</td></tr><tr><td>endScheduleAt</td><td>字符串</td><td>计划应停止触发的时间戳</td></tr><tr><td>isSerial</td><td>布尔值</td><td>指示计划是否连续运行</td></tr><tr><td>minuteInterval</td><td>整数</td><td>一旦触发，计划将按此时间间隔重复，直到按照 schedule_type、end_at_minute 或 end_schedule_at 结束。</td></tr><tr><td>名称</td><td>字符串</td><td>计划的名称</td></tr><tr><td>priority</td><td>整数</td><td>优先级范围为 1 到 100，越低的值对应越高的优先级。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>计划的唯一 ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>计划的类型。值 0（每小时）、1（每天）、2（每周）、和 3（每月）。</td></tr><tr><td>scheduledAction</td><td>整数</td><td>计划操作的类别。值 0 = 数据提取，1 = 订阅。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>startAtMinute</td><td>整数</td><td>每个 Schedule_type 的计划开始时间之后的分钟。例如，在每日计划中，指的是午夜过后的分钟；对于每小时，指的是整点后的分钟。</td></tr></tbody></table>

## hist\_disable\_schedule

当计划关闭时，会记录 `hist_disable_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明计划是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>指示计划将在一月内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一月内的天对应于“1 日：1”、“2 日：10”、“3 日：100”、“4 日：1000”、“5 日：10000”等。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>指示计划将在一周内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一周的天对应于“星期日：1”、“星期一：10”、“星期二：100”、“星期三：1000”、“星期四：10000”、“星期五：100000”、“星期六：1000000”。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定的 schedule_typ e周期开始后的分钟，指示计划何时应停止触发。</td></tr><tr><td>endScheduleAt</td><td>字符串</td><td>计划应停止触发的时间戳</td></tr><tr><td>isSerial</td><td>布尔值</td><td>指示计划是否连续运行</td></tr><tr><td>minuteInterval</td><td>整数</td><td>一旦触发，计划将按此时间间隔重复，直到按照 schedule_type、end_at_minute 或 end_schedule_at 结束。</td></tr><tr><td>名称</td><td>字符串</td><td>计划的名称</td></tr><tr><td>priority</td><td>整数</td><td>优先级范围为 1 到 100，越低的值对应越高的优先级。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>计划的唯一 ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>计划的类型。值 0（每小时）、1（每天）、2（每周）、和 3（每月）。</td></tr><tr><td>scheduledAction</td><td>整数</td><td>计划操作的类别。值 0 = 数据提取，1 = 订阅。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>startAtMinute</td><td>整数</td><td>每个 Schedule_type 的计划开始时间之后的分钟。例如，在每日计划中，指的是午夜过后的分钟；对于每小时，指的是整点后的分钟。</td></tr></tbody></table>

## hist\_download\_datasource

从站点下载数据源时会记录 `hist_download_datasource` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_download\_flow

从站点下载流程时会记录 `hist_download_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本。每次发布时递增 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_download\_flow\_draft

从站点下载流程草案时会记录 `hist_download_flow_draft` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>createdAt</td><td>字符串</td><td>创建记录时的时间戳</td></tr><tr><td>flowDraftLuid</td><td>字符串</td><td>流程草案的唯一 ID</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID。如果流程草案未连接到已发布的流程，则该值为 Null。</td></tr><tr><td>名称</td><td>字符串</td><td>流程草案的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>流程草案所有者的唯一 ID。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>ownerName</td><td>字符串</td><td>流程草案所有者的名称。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含流程草案的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含流程草案的项目的名称</td></tr><tr><td>publishedAt</td><td>字符串</td><td>流程草案上次发布时的时间戳</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>长整数</td><td>流程草案的大小（以字节为单位）</td></tr><tr><td>updatedAt</td><td>字符串</td><td>上次更新记录时的时间戳</td></tr></tbody></table>

## hist\_download\_workbook

从站点中下载工作簿时会记录 `hist_download_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_enable\_linked\_task\_schedule

当链接计划任务打开时，会记录 `hist_enable_linked_task_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明计划是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>指示计划将在一月内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一月内的天对应于“1 日：1”、“2 日：10”、“3 日：100”、“4 日：1000”、“5 日：10000”等。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>指示计划将在一周内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一周的天对应于“星期日：1”、“星期一：10”、“星期二：100”、“星期三：1000”、“星期四：10000”、“星期五：100000”、“星期六：1000000”。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定的 schedule_typ e周期开始后的分钟，指示计划何时应停止触发。</td></tr><tr><td>endScheduleAt</td><td>字符串</td><td>计划应停止触发的时间戳</td></tr><tr><td>isSerial</td><td>布尔值</td><td>指示计划是否连续运行</td></tr><tr><td>minuteInterval</td><td>整数</td><td>一旦触发，计划将按此时间间隔重复，直到按照 schedule_type、end_at_minute 或 end_schedule_at 结束。</td></tr><tr><td>名称</td><td>字符串</td><td>计划的名称</td></tr><tr><td>priority</td><td>整数</td><td>优先级范围为 1 到 100，越低的值对应越高的优先级。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>计划的唯一 ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>计划的类型。值 0（每小时）、1（每天）、2（每周）、和 3（每月）。</td></tr><tr><td>scheduledAction</td><td>整数</td><td>计划操作的类别。值 0 = 数据提取，1 = 订阅。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>startAtMinute</td><td>整数</td><td>每个 Schedule_type 的计划开始时间之后的分钟。例如，在每日计划中，指的是午夜过后的分钟；对于每小时，指的是整点后的分钟。</td></tr></tbody></table>

## hist\_enable\_schedule

当计划打开时，会记录 `hist_enable_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明计划是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>指示计划将在一月内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一月内的天对应于“1 日：1”、“2 日：10”、“3 日：100”、“4 日：1000”、“5 日：10000”等。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>指示计划将在一周内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一周的天对应于“星期日：1”、“星期一：10”、“星期二：100”、“星期三：1000”、“星期四：10000”、“星期五：100000”、“星期六：1000000”。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定的 schedule_typ e周期开始后的分钟，指示计划何时应停止触发。</td></tr><tr><td>endScheduleAt</td><td>字符串</td><td>计划应停止触发的时间戳</td></tr><tr><td>isSerial</td><td>布尔值</td><td>指示计划是否连续运行</td></tr><tr><td>minuteInterval</td><td>整数</td><td>一旦触发，计划将按此时间间隔重复，直到按照 schedule_type、end_at_minute 或 end_schedule_at 结束。</td></tr><tr><td>名称</td><td>字符串</td><td>计划的名称</td></tr><tr><td>priority</td><td>整数</td><td>优先级范围为 1 到 100，越低的值对应越高的优先级。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>计划的唯一 ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>计划的类型。值 0（每小时）、1（每天）、2（每周）、和 3（每月）。</td></tr><tr><td>scheduledAction</td><td>整数</td><td>计划操作的类别。值 0 = 数据提取，1 = 订阅。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>startAtMinute</td><td>整数</td><td>每个 Schedule_type 的计划开始时间之后的分钟。例如，在每日计划中，指的是午夜过后的分钟；对于每小时，指的是整点后的分钟。</td></tr></tbody></table>

## hist\_encrypt\_datasource\_extracts

旧版加密数据源从 historical\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_encrypt\_datasource\_extracts\_request

旧版加密数据源从 historical\_events 中提取请求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_encrypt\_flow\_draft\_extracts

旧版加密流程草案从 historical\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>createdAt</td><td>字符串</td><td>创建记录时的时间戳</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>flowDraftLuid</td><td>字符串</td><td>流程草案的唯一 ID</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID。如果流程草案未连接到已发布的流程，则该值为 Null。</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>流程草案的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>流程草案所有者的唯一 ID。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>ownerName</td><td>字符串</td><td>流程草案所有者的名称。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含流程草案的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含流程草案的项目的名称</td></tr><tr><td>publishedAt</td><td>字符串</td><td>流程草案上次发布时的时间戳</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>长整数</td><td>流程草案的大小（以字节为单位）</td></tr><tr><td>updatedAt</td><td>字符串</td><td>上次更新记录时的时间戳</td></tr></tbody></table>

## hist\_encrypt\_flow\_draft\_extracts\_request

旧版加密流程草案从 historical\_events 中提取请求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>createdAt</td><td>字符串</td><td>创建记录时的时间戳</td></tr><tr><td>flowDraftLuid</td><td>字符串</td><td>流程草案的唯一 ID</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID。如果流程草案未连接到已发布的流程，则该值为 Null。</td></tr><tr><td>名称</td><td>字符串</td><td>流程草案的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>流程草案所有者的唯一 ID。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>ownerName</td><td>字符串</td><td>流程草案所有者的名称。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含流程草案的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含流程草案的项目的名称</td></tr><tr><td>publishedAt</td><td>字符串</td><td>流程草案上次发布时的时间戳</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>长整数</td><td>流程草案的大小（以字节为单位）</td></tr><tr><td>updatedAt</td><td>字符串</td><td>上次更新记录时的时间戳</td></tr></tbody></table>

## hist\_encrypt\_flow\_extracts

旧版加密流程从 historical\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本，每次发布时加 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_encrypt\_flow\_extracts\_request

旧版加密流程从 historical\_events 中提取请求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本，每次发布时加 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_encrypt\_materialized\_views

`hist_encrypt_materialized_views` 事件记录工作簿上实体化视图的成功加密。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>details</td><td>字符串</td><td>操作的详细信息（为什么创建或删除实体化视图）。</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>eventType</td><td>字符串</td><td>事件的类型。创建、删除、加密、解密或重新加密实体化视图。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识视图，并在 URL 中引用视图时使用。该值派生自视图名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_encrypt\_site\_extracts\_request

旧版加密站点从 historical\_events 中提取请求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>名称</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>siteEventLuid</td><td>字符串</td><td>受事件影响的站点的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>urlNamespace</td><td>字符串</td><td>在构建以此站点为目标的 URL 时使用</td></tr></tbody></table>

## hist\_encrypt\_workbook\_extracts

旧版加密工作簿从 historical\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_encrypt\_workbook\_extracts\_request

旧版加密工作簿从 historical\_events 中提取请求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_export\_summary\_data

从视图中导出摘要数据时会记录 `hist_export_summary_data` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>sheetName</td><td>字符串</td><td>访问其数据的工作表的名称。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_export\_underlying\_data

从视图中导出基础数据时会记录 `hist_export_underlying_data` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>sheetName</td><td>字符串</td><td>访问其数据的工作表的名称。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_hyper\_data\_update\_job

来自 Historical\_events 的旧版 Hyper 数据更新作业事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>details</td><td>字符串</td><td>操作的详细信息（为何更新数据）。</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>isFailure</td><td>布尔值</td><td>操作是成功还是失败。</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_impersonate\_user

模拟用户 ID 时会记录 `hist_impersonate_user` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>用户的电子邮件地址</td></tr><tr><td>名称</td><td>字符串</td><td>用户的名称</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>指明用户是否为站点管理员。如果值为 5，则是站点管理员，如果值为 0，则不是站点管理员。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的唯一 ID</td></tr></tbody></table>

## hist\_increment\_datasource\_extract

以增量方式刷新数据提取时会记录 `hist_increment_datasource_extract` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_increment\_workbook\_extracts

以增量方式刷新工作簿中的数据提取时会记录 `hist_increment_workbook_extracts` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_issue\_refresh\_token

颁发刷新令牌或个人访问令牌 (PAT) 时会记录 `hist_issue_refresh_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>refreshTokenGuid</td><td>字符串</td><td>刷新令牌或 PAT 的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_lock\_site

锁定站点时会记录 `hist_lock_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>名称</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>siteEventLuid</td><td>字符串</td><td>受事件影响的站点的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>urlNamespace</td><td>字符串</td><td>在构建以此站点为目标的 URL 时使用</td></tr></tbody></table>

## hist\_login

用户登录到站点时会记录 `hist_login` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>actorExternalId</td><td>字符串</td><td>代理用户的外部 ID。这是一个不透明的标识符，取决于参与者类型，但举例来说，也可以是用户电子邮件。还可以显示通过按需访问方式访问内容的用户的标识符。</td></tr><tr><td>groupNames</td><td>字符串</td><td>分配给在登录期间具有按需访问权限的用户的组名称列表</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_login\_with\_pat

当用户使用个人访问令牌 (PAT) 登录时会记录 `hist_login_with_pat` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>clientId</td><td>字符串</td><td>用于 PAT。客户端 ID 通常是 Tableau UI 中显示的 PAT 名称。</td></tr><tr><td>createdAt</td><td>字符串</td><td>首次创建 PAT 时的时间戳</td></tr><tr><td>expiresAt</td><td>字符串</td><td>PAT 到期时的时间戳</td></tr><tr><td>lastUsedAt</td><td>字符串</td><td>上次使用 PAT 时的时间戳</td></tr><tr><td>refreshTokenGuid</td><td>字符串</td><td>PAT 的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_logout

用户退出站点时会记录 `hist_logout event`。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_move\_data\_role

将数据角色移动到新项目时会记录 `hist_move_data_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>dataRoleLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据角色的描述</td></tr><tr><td>destinationProjectLuid</td><td>字符串</td><td>目标项目的唯一 ID。</td></tr><tr><td>destinationProjectName</td><td>字符串</td><td>目标项目的名称</td></tr><tr><td>名称</td><td>字符串</td><td>数据角色的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据角色所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据角色所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据角色的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据角色的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>sourceProjectLuid</td><td>字符串</td><td>源项目的唯一 ID。</td></tr><tr><td>sourceProjectName</td><td>字符串</td><td>源项目的名称</td></tr></tbody></table>

## hist\_move\_database

将数据库移动到新项目时会记录 `hist_move_database` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>databaseLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据库的描述</td></tr><tr><td>destinationProjectLuid</td><td>字符串</td><td>目标项目的唯一 ID。</td></tr><tr><td>destinationProjectName</td><td>字符串</td><td>目标项目的名称</td></tr><tr><td>名称</td><td>字符串</td><td>数据库数</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据库所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据库所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据库的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据库的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>sourceProjectLuid</td><td>字符串</td><td>源项目的唯一 ID。</td></tr><tr><td>sourceProjectName</td><td>字符串</td><td>源项目的名称</td></tr></tbody></table>

## hist\_move\_datasource

将已发布数据源移动到新项目时会记录 `hist_move_datasource` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>destinationProjectLuid</td><td>字符串</td><td>目标项目的唯一 ID。</td></tr><tr><td>destinationProjectName</td><td>字符串</td><td>目标项目的名称</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>sourceProjectLuid</td><td>字符串</td><td>源项目的唯一 ID。</td></tr><tr><td>sourceProjectName</td><td>字符串</td><td>源项目的名称</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_move\_flow

将流程移动到新项目时会记录 `hist_move_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本。每次发布时递增 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>destinationProjectLuid</td><td>字符串</td><td>目标项目的唯一 ID。</td></tr><tr><td>destinationProjectName</td><td>字符串</td><td>目标项目的名称</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr><tr><td>sourceProjectLuid</td><td>字符串</td><td>源项目的唯一 ID。</td></tr><tr><td>sourceProjectName</td><td>字符串</td><td>源项目的名称</td></tr></tbody></table>

## hist\_move\_flow\_draft

将流程草案移动到新项目时会记录 `hist_move_flow_draft` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>createdAt</td><td>字符串</td><td>创建记录时的时间戳</td></tr><tr><td>destinationProjectLuid</td><td>字符串</td><td>目标项目的唯一 ID。</td></tr><tr><td>destinationProjectName</td><td>字符串</td><td>目标项目的名称</td></tr><tr><td>flowDraftLuid</td><td>字符串</td><td>流程草案的唯一 ID</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID。如果流程草案未连接到已发布的流程，则该值为 Null。</td></tr><tr><td>名称</td><td>字符串</td><td>流程草案的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>流程草案所有者的唯一 ID。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>ownerName</td><td>字符串</td><td>流程草案所有者的名称。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含流程草案的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含流程草案的项目的名称</td></tr><tr><td>publishedAt</td><td>字符串</td><td>流程草案上次发布时的时间戳</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>长整数</td><td>流程草案的大小（以字节为单位）</td></tr><tr><td>sourceProjectLuid</td><td>字符串</td><td>源项目的唯一 ID。</td></tr><tr><td>sourceProjectName</td><td>字符串</td><td>源项目的名称</td></tr><tr><td>updatedAt</td><td>字符串</td><td>上次更新记录时的时间戳</td></tr></tbody></table>

## hist\_move\_metric

将指标移动到新项目时会记录 `hist_move_metric` 事件。

**注意：**Tableau 旧版指标功能已在 2024 年 2 月停用。因此，此事件不再记录用户与站点上的指标的交互。有关详细信息，请参见[针对指标进行设置](https://help.tableau.com/current/online/zh-cn/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字符串</td><td>指标从中查询其数据的视图</td></tr><tr><td>description</td><td>字符串</td><td>指标的描述</td></tr><tr><td>destinationProjectLuid</td><td>字符串</td><td>目标项目的唯一 ID。</td></tr><tr><td>destinationProjectName</td><td>字符串</td><td>目标项目的名称</td></tr><tr><td>metricLuid</td><td>字符串</td><td>指标的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>指标的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>关联项目的唯一 ID。</td></tr><tr><td>projectName</td><td>字符串</td><td>关联项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>sourceProjectLuid</td><td>字符串</td><td>源项目的唯一 ID。</td></tr><tr><td>sourceProjectName</td><td>字符串</td><td>源项目的名称</td></tr><tr><td>suspendState</td><td>整数</td><td>指标的状态。值 0 = 未暂停，1 = 自动暂停，3 = 手动暂停。</td></tr><tr><td>viewLuid</td><td>字符串</td><td>指标从中查询其数据的视图</td></tr></tbody></table>

## hist\_move\_project

移动项目时会记录 `hist_move_project` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>description</td><td>字符串</td><td>项目的描述</td></tr><tr><td>destinationProjectLuid</td><td>字符串</td><td>目标项目的唯一 ID。</td></tr><tr><td>destinationProjectName</td><td>字符串</td><td>目标项目的名称</td></tr><tr><td>名称</td><td>字符串</td><td>项目的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>项目所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>项目所有者的名称</td></tr><tr><td>parentProjectLuid</td><td>字符串</td><td>父项目的 LUID。对于顶层项目，该值为 Null。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>项目的唯一标识符</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>sourceProjectLuid</td><td>字符串</td><td>源项目的唯一 ID。</td></tr><tr><td>sourceProjectName</td><td>字符串</td><td>源项目的名称</td></tr><tr><td>state</td><td>字符串</td><td>项目的状态。默认值为 active。任何其他值都表示该项目处于非活动状态。</td></tr></tbody></table>

## hist\_move\_published\_connection

将已发布连接移动到新项目时会记录 `hist_move_published_connection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>activated</td><td>布尔值</td><td>此已发布的连接是否可供使用</td></tr><tr><td>description</td><td>字符串</td><td>已发布连接的描述</td></tr><tr><td>destinationProjectLuid</td><td>字符串</td><td>目标项目的唯一 ID。</td></tr><tr><td>destinationProjectName</td><td>字符串</td><td>目标项目的名称</td></tr><tr><td>名称</td><td>字符串</td><td>已发布连接的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>拥有已发布连接的用户的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有已发布连接的用户的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>关联的项目</td></tr><tr><td>projectName</td><td>字符串</td><td>关联项目的名称</td></tr><tr><td>publishedConnectionLuid</td><td>字符串</td><td>已发布连接的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>sourceProjectLuid</td><td>字符串</td><td>源项目的唯一 ID。</td></tr><tr><td>sourceProjectName</td><td>字符串</td><td>源项目的名称</td></tr></tbody></table>

## hist\_move\_table

将表移动到新项目时会记录 `hist_move_table` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>description</td><td>字符串</td><td>表的描述</td></tr><tr><td>destinationProjectLuid</td><td>字符串</td><td>目标项目的唯一 ID。</td></tr><tr><td>destinationProjectName</td><td>字符串</td><td>目标项目的名称</td></tr><tr><td>名称</td><td>字符串</td><td>表的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>表所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>表所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含表的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含表的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>sourceProjectLuid</td><td>字符串</td><td>源项目的唯一 ID。</td></tr><tr><td>sourceProjectName</td><td>字符串</td><td>源项目的名称</td></tr><tr><td>tableLuid</td><td>字符串</td><td>唯一标识符</td></tr></tbody></table>

## hist\_move\_workbook

将工作簿移动到新项目时会记录 `hist_move_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>destinationProjectLuid</td><td>字符串</td><td>目标项目的唯一 ID。</td></tr><tr><td>destinationProjectName</td><td>字符串</td><td>目标项目的名称</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>sourceProjectLuid</td><td>字符串</td><td>源项目的唯一 ID。</td></tr><tr><td>sourceProjectName</td><td>字符串</td><td>源项目的名称</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_pause\_datasource\_extract\_refresh

暂停数据源数据提取刷新时会记录 `hist_pause_datasource_extract_refresh` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_pause\_workbook\_extract\_refresh

暂停工作簿数据提取刷新时会记录 `hist_pause_workbook_extract_refresh` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_publish\_data\_role

发布数据角色时会记录 `hist_publish_data_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>dataRoleLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据角色的描述</td></tr><tr><td>名称</td><td>字符串</td><td>数据角色的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据角色所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据角色所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据角色的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据角色的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_publish\_datasource

在站点上发布数据源时会记录 `hist_publish_datasource` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_publish\_flow

在站点上发布流程时会记录 `hist_publish_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本。每次发布时递增 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_publish\_view

在站点上发布视图时会记录 `hist_publish_view` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>说明</td><td>字符串</td><td>基于工作簿定义为工作表构建的描述性短语</td></tr><tr><td>description</td><td>字符串</td><td>视图的描述</td></tr><tr><td>fields</td><td>字符串</td><td>从工作簿 .twb 文件中提取的字段的列表</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>视图首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>index</td><td>整数</td><td>每个视图都有一个在属于该工作簿的视图之间唯一的索引</td></tr><tr><td>名称</td><td>字符串</td><td>视图的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>视图所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>视图所有者的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识视图，并在 URL 中引用视图时使用。该值派生自视图名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>视图的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>sheetId</td><td>字符串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字符串</td><td>工作表的类型。故事、仪表板或视图。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>title</td><td>字符串</td><td>工作簿 .twb 文件中的工作表标题</td></tr><tr><td>viewLuid</td><td>字符串</td><td>视图的 LUID。</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>包含视图的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字符串</td><td>包含视图的工作簿的名称</td></tr></tbody></table>

## hist\_publish\_workbook

发布工作簿时会记录 `hist_publish_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_redeem\_refresh\_token

兑换刷新令牌或个人访问令牌 (PAT) 时会记录 `hist_redeem_refresh_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>refreshTokenGuid</td><td>字符串</td><td>刷新令牌或 PAT 的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_refresh\_datasource\_extract

刷新数据提取时会记录 `hist_refresh_datasource_extract` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_refresh\_workbook\_extracts

刷新工作簿中的数据提取时会记录 `hist_refresh_workbook_extracts` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_rekey\_datasource\_extracts

旧版密钥更新数据源从 historical\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_rekey\_flow\_draft\_extracts

旧版密钥更新流程草案从 historical\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>createdAt</td><td>字符串</td><td>创建记录时的时间戳</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>flowDraftLuid</td><td>字符串</td><td>流程草案的唯一 ID</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID。如果流程草案未连接到已发布的流程，则该值为 Null。</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>流程草案的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>流程草案所有者的唯一 ID。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>ownerName</td><td>字符串</td><td>流程草案所有者的名称。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含流程草案的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含流程草案的项目的名称</td></tr><tr><td>publishedAt</td><td>字符串</td><td>流程草案上次发布时的时间戳</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>长整数</td><td>流程草案的大小（以字节为单位）</td></tr><tr><td>updatedAt</td><td>字符串</td><td>上次更新记录时的时间戳</td></tr></tbody></table>

## hist\_rekey\_flow\_extracts

旧版密钥更新流程从 historical\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本，每次发布时加 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_rekey\_materialized\_views

hist\_rekey\_materialized\_views 事件记录工作簿上实体化视图的成功重新加密。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>details</td><td>字符串</td><td>操作的详细信息（为什么创建或删除实体化视图）。</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>eventType</td><td>字符串</td><td>事件的类型。创建、删除、加密、解密或重新加密实体化视图。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识视图，并在 URL 中引用视图时使用。该值派生自视图名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_rekey\_site\_extracts\_request

旧版更改重新生成密钥站点从 historical\_events 中提取请求事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>名称</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>siteEventLuid</td><td>字符串</td><td>受事件影响的站点的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>urlNamespace</td><td>字符串</td><td>在构建以此站点为目标的 URL 时使用</td></tr></tbody></table>

## hist\_rekey\_workbook\_extracts

旧版重新加密工作簿从 historical\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_rename\_collection

重命名集合时会记录 `hist_rename_collection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>collectionLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>集合的描述</td></tr><tr><td>formerName</td><td>字符串</td><td>集合以前的名称</td></tr><tr><td>名称</td><td>字符串</td><td>集合的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>拥有集合的用户的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有集合的用户的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_rename\_data\_role

重命名数据角色时会记录 `hist_rename_data_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>dataRoleLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据角色的描述</td></tr><tr><td>formerName</td><td>字符串</td><td>数据角色以前的名称</td></tr><tr><td>名称</td><td>字符串</td><td>数据角色的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据角色所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据角色所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据角色的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据角色的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_rename\_datasource

重命名数据源时会记录 `hist_rename_datasource` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>formerName</td><td>字符串</td><td>数据源以前的名称</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_rename\_flow

重命名流程时会记录 `hist_rename_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本。每次发布时递增 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>formerName</td><td>字符串</td><td>流程以前的名称</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_rename\_flow\_draft

重命名流程草案时会记录 `hist_rename_flow_draft` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>createdAt</td><td>字符串</td><td>创建记录时的时间戳</td></tr><tr><td>flowDraftLuid</td><td>字符串</td><td>流程草案的唯一 ID</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID。如果流程草案未连接到已发布的流程，则该值为 Null。</td></tr><tr><td>formerName</td><td>字符串</td><td>流程草案以前的名称</td></tr><tr><td>名称</td><td>字符串</td><td>流程草案的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>流程草案所有者的唯一 ID。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>ownerName</td><td>字符串</td><td>流程草案所有者的名称。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含流程草案的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含流程草案的项目的名称</td></tr><tr><td>publishedAt</td><td>字符串</td><td>流程草案上次发布时的时间戳</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>长整数</td><td>流程草案的大小（以字节为单位）</td></tr><tr><td>updatedAt</td><td>字符串</td><td>上次更新记录时的时间戳</td></tr></tbody></table>

## hist\_rename\_group

重命名组时会记录 `hist_rename_group` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>formerName</td><td>字符串</td><td>组以前的名称</td></tr><tr><td>groupLuid</td><td>字符串</td><td>组的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>组的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_rename\_metric

重命名指标时会记录 `hist_rename_metric` 事件。

**注意：**Tableau 旧版指标功能已在 2024 年 2 月停用。因此，此事件不再记录用户与站点上的指标的交互。有关详细信息，请参见[针对指标进行设置](https://help.tableau.com/current/online/zh-cn/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字符串</td><td>指标从中查询其数据的视图</td></tr><tr><td>description</td><td>字符串</td><td>指标的描述</td></tr><tr><td>formerName</td><td>字符串</td><td>指标以前的名称</td></tr><tr><td>metricLuid</td><td>字符串</td><td>指标的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>指标的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>关联项目的唯一 ID。</td></tr><tr><td>projectName</td><td>字符串</td><td>关联项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>suspendState</td><td>整数</td><td>指标的状态。值 0 = 未暂停，1 = 自动暂停，3 = 手动暂停。</td></tr><tr><td>viewLuid</td><td>字符串</td><td>指标从中查询其数据的视图</td></tr></tbody></table>

## hist\_rename\_published\_connection

重命名已发布连接时会记录 `hist_rename_published_connection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>activated</td><td>布尔值</td><td>此已发布的连接是否可供使用</td></tr><tr><td>description</td><td>字符串</td><td>已发布连接的描述</td></tr><tr><td>formerName</td><td>字符串</td><td>已发布连接以前的名称</td></tr><tr><td>名称</td><td>字符串</td><td>已发布连接的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>拥有已发布连接的用户的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有已发布连接的用户的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>关联的项目</td></tr><tr><td>projectName</td><td>字符串</td><td>关联项目的名称</td></tr><tr><td>publishedConnectionLuid</td><td>字符串</td><td>已发布连接的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_rename\_workbook

重命名工作簿时会记录 `hist_rename_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>formerName</td><td>字符串</td><td>工作簿以前的名称</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_replace\_datasource\_extract

替换数据提取时会记录 `hist_replace_datasource_extract` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_revoke\_refresh\_token

撤销刷新令牌或个人访问令牌 (PAT) 时会记录 `hist_revoke_refresh_token` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>refreshTokenGuid</td><td>字符串</td><td>刷新令牌或 PAT 的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_run\_flow

手动运行流程时会记录 `hist_run_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本。每次发布时递增 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_run\_flow\_scheduled

通过计划运行流程时会记录 `hist_run_flow_scheduled` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本。每次发布时递增 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr></tbody></table>

## hist\_save\_flow

保存流程时会记录 `hist_save_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本。每次发布时递增 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_save\_flow\_draft

保存流程草案时会记录 `hist_save_flow_draft` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>createdAt</td><td>字符串</td><td>创建记录时的时间戳</td></tr><tr><td>flowDraftLuid</td><td>字符串</td><td>流程草案的唯一 ID</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID。如果流程草案未连接到已发布的流程，则该值为 Null。</td></tr><tr><td>名称</td><td>字符串</td><td>流程草案的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>流程草案所有者的唯一 ID。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>ownerName</td><td>字符串</td><td>流程草案所有者的名称。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含流程草案的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含流程草案的项目的名称</td></tr><tr><td>publishedAt</td><td>字符串</td><td>流程草案上次发布时的时间戳</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>长整数</td><td>流程草案的大小（以字节为单位）</td></tr><tr><td>updatedAt</td><td>字符串</td><td>上次更新记录时的时间戳</td></tr></tbody></table>

## hist\_send\_data\_driven\_alert\_email

当数据驱动型通知电子邮件或通知成功发送时，会记录 `hist_send_data_driven_alert_email` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>说明</td><td>字符串</td><td>基于工作簿定义为工作表构建的描述性短语</td></tr><tr><td>description</td><td>字符串</td><td>视图的描述</td></tr><tr><td>fields</td><td>字符串</td><td>从工作簿 .twb 文件中提取的字段的列表</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>视图首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>index</td><td>整数</td><td>每个视图都有一个在属于该工作簿的视图之间唯一的索引</td></tr><tr><td>名称</td><td>字符串</td><td>视图的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>视图所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>视图所有者的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识视图，并在 URL 中引用视图时使用。该值派生自视图名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>视图的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>sheetId</td><td>字符串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字符串</td><td>工作表的类型。故事、仪表板或视图。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>title</td><td>字符串</td><td>工作簿 .twb 文件中的工作表标题</td></tr><tr><td>viewLuid</td><td>字符串</td><td>视图的 LUID。</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>包含视图的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字符串</td><td>包含视图的工作簿的名称</td></tr></tbody></table>

## hist\_send\_failing\_data\_alert\_email

当数据驱动型通知电子邮件或通知失败时，会记录 `hist_send_failing_data_alert_email` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>说明</td><td>字符串</td><td>基于工作簿定义为工作表构建的描述性短语</td></tr><tr><td>description</td><td>字符串</td><td>视图的描述</td></tr><tr><td>fields</td><td>字符串</td><td>从工作簿 .twb 文件中提取的字段的列表</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>视图首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>index</td><td>整数</td><td>每个视图都有一个在属于该工作簿的视图之间唯一的索引</td></tr><tr><td>名称</td><td>字符串</td><td>视图的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>视图所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>视图所有者的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识视图，并在 URL 中引用视图时使用。该值派生自视图名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>视图的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>sheetId</td><td>字符串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字符串</td><td>工作表的类型。故事、仪表板或视图。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>title</td><td>字符串</td><td>工作簿 .twb 文件中的工作表标题</td></tr><tr><td>viewLuid</td><td>字符串</td><td>视图的 LUID。</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>包含视图的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字符串</td><td>包含视图的工作簿的名称</td></tr></tbody></table>

## hist\_send\_refresh\_pre\_pause\_email\_for\_content

发送刷新预暂停电子邮件时的 `hist_send_refresh_pre_pause_email_for_content` 事件日志。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentLuid</td><td>字符串</td><td>发送刷新预暂停电子邮件的内容项的 LUID</td></tr><tr><td>contentName</td><td>字符串</td><td>发送刷新预暂停电子邮件的内容项的名称</td></tr><tr><td>email</td><td>字符串</td><td>用户的电子邮件地址</td></tr><tr><td>名称</td><td>字符串</td><td>用户的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>内容所有者的 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>内容所有者的姓名</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>指明用户是否为站点管理员。如果值为 5，则是站点管理员，如果值为 0，则不是站点管理员。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的唯一 ID</td></tr></tbody></table>

## hist\_send\_subscription\_email\_for\_view

成功发送视图订阅电子邮件时会记录 `hist_send_subscription_email_for_view event` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>说明</td><td>字符串</td><td>基于工作簿定义为工作表构建的描述性短语</td></tr><tr><td>description</td><td>字符串</td><td>视图的描述</td></tr><tr><td>fields</td><td>字符串</td><td>从工作簿 .twb 文件中提取的字段的列表</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>视图首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>index</td><td>整数</td><td>每个视图都有一个在属于该工作簿的视图之间唯一的索引</td></tr><tr><td>名称</td><td>字符串</td><td>视图的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>视图所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>视图所有者的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识视图，并在 URL 中引用视图时使用。该值派生自视图名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>视图的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>计划的 UUID。用于 REST API。</td></tr><tr><td>scheduleName</td><td>字符串</td><td>计划的名称</td></tr><tr><td>sheetId</td><td>字符串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字符串</td><td>工作表的类型。故事、仪表板或视图。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>title</td><td>字符串</td><td>工作簿 .twb 文件中的工作表标题</td></tr><tr><td>viewLuid</td><td>字符串</td><td>视图的 LUID。</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>包含视图的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字符串</td><td>包含视图的工作簿的名称</td></tr></tbody></table>

## hist\_send\_subscription\_email\_for\_workbook

成功发送工作簿订阅电子邮件时会记录 `hist_send_subscription_email_for_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>计划的 UUID。用于 REST API。</td></tr><tr><td>scheduleName</td><td>字符串</td><td>可以为计划指定名称，存储在此处。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_send\_suspended\_data\_alert\_email

当数据驱动型通知暂停时，会记录 `hist_send_suspended_data_alert_email` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>说明</td><td>字符串</td><td>基于工作簿定义为工作表构建的描述性短语</td></tr><tr><td>description</td><td>字符串</td><td>视图的描述</td></tr><tr><td>fields</td><td>字符串</td><td>从工作簿 .twb 文件中提取的字段的列表</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>视图首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>index</td><td>整数</td><td>每个视图都有一个在属于该工作簿的视图之间唯一的索引</td></tr><tr><td>名称</td><td>字符串</td><td>视图的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>视图所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>视图所有者的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识视图，并在 URL 中引用视图时使用。该值派生自视图名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>视图的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>sheetId</td><td>字符串</td><td>工作表的 ID</td></tr><tr><td>sheetType</td><td>字符串</td><td>工作表的类型。故事、仪表板或视图。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>title</td><td>字符串</td><td>工作簿 .twb 文件中的工作表标题</td></tr><tr><td>viewLuid</td><td>字符串</td><td>视图的 LUID。</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>包含视图的工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字符串</td><td>包含视图的工作簿的名称</td></tr></tbody></table>

## hist\_suspend\_site

暂停站点时会记录 `hist_suspend_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>名称</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>siteEventLuid</td><td>字符串</td><td>受事件影响的站点的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>urlNamespace</td><td>字符串</td><td>在构建以此站点为目标的 URL 时使用</td></tr></tbody></table>

## hist\_update\_collection

更新集合时会记录 `hist_update_collection` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>collectionLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>集合的描述</td></tr><tr><td>名称</td><td>字符串</td><td>集合的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>拥有集合的用户的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有集合的用户的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_update\_column

更新列时会记录 `hist_update_column` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>columnLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>列的描述</td></tr><tr><td>名称</td><td>字符串</td><td>列的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>拥有列的用户的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有列的用户的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含列的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含列的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_update\_data\_quality\_indicator

更新数据质量指标时会记录 `hist_update_data_quality_indicator` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>dataQualityIndicatorLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>dataQualityType</td><td>字符串</td><td>数据质量指标的类型</td></tr><tr><td>isActive</td><td>布尔值</td><td>指示数据质量指标是否处于活动状态</td></tr><tr><td>isSevere</td><td>布尔值</td><td>指示数据质量指标是否严重</td></tr><tr><td>message</td><td>字符串</td><td>数据质量筛选器消息</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userDisplayName</td><td>字符串</td><td>创建或修改了数据质量指标的用户的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>创建或修改了数据质量指标的用户的唯一 ID</td></tr></tbody></table>

## hist\_update\_data\_role

更新数据角色时会记录 `hist_update_data_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>dataRoleLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据角色的描述</td></tr><tr><td>名称</td><td>字符串</td><td>数据角色的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据角色所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据角色所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据角色的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据角色的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_update\_database

更新数据库时会记录 `hist_update_database` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>databaseLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据库的描述</td></tr><tr><td>名称</td><td>字符串</td><td>数据库数</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据库所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据库所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据库的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据库的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr></tbody></table>

## hist\_update\_datasource

更新数据源时会记录 `hist_update_datasource` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_update\_datasource\_task

更新数据源相关任务时会记录 `hist_update_datasource_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td>对象的唯一 ID。用作工作簿或数据源表中的主键。</td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_update\_datasource\_trigger

`hist_update_datasource_trigger` 事件指定导致数据源更新的原因。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>数据源的 LUID</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的用户 LUID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的 LUID</td></tr><tr><td>projectName</td><td>字符串</td><td>在其中发布数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_update\_flow

更新流程时会记录 `hist_update_flow` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本。每次发布时递增 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_update\_flow\_draft

更新流程草案时会记录 `hist_update_flow_draft` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>createdAt</td><td>字符串</td><td>创建记录时的时间戳</td></tr><tr><td>flowDraftLuid</td><td>字符串</td><td>流程草案的唯一 ID</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID。如果流程草案未连接到已发布的流程，则该值为 Null。</td></tr><tr><td>名称</td><td>字符串</td><td>流程草案的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>流程草案所有者的唯一 ID。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>ownerName</td><td>字符串</td><td>流程草案所有者的名称。流程草案的所有者可能与流程所有者不同。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含流程草案的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含流程草案的项目的名称</td></tr><tr><td>publishedAt</td><td>字符串</td><td>流程草案上次发布时的时间戳</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>长整数</td><td>流程草案的大小（以字节为单位）</td></tr><tr><td>updatedAt</td><td>字符串</td><td>上次更新记录时的时间戳</td></tr></tbody></table>

## hist\_update\_flow\_task

运行流程更新任务时会记录 `hist_update_flow_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td>对象的唯一 ID。用作工作簿或数据源表中的主键。</td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_update\_flow\_trigger

`hist_update_flow_trigger` 事件指定导致流程更新的原因。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>字符串</td><td>流程文件的版本。每次发布时递增 1。</td></tr><tr><td>description</td><td>字符串</td><td>流程的描述</td></tr><tr><td>flowLuid</td><td>字符串</td><td>流程的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>流程的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>流程的大小（以字节为单位）</td></tr></tbody></table>

## hist\_update\_linked\_task

运行链接的更新任务时会记录 `hist_update_linked_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td>对象的唯一 ID。用作工作簿或数据源表中的主键。</td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_update\_metric

更新指标时会记录 `hist_update_metric` 事件。

**注意：**Tableau 旧版指标功能已在 2024 年 2 月停用。因此，此事件不再记录用户与站点上的指标的交互。有关详细信息，请参见[针对指标进行设置](https://help.tableau.com/current/online/zh-cn/metrics_admin.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>customizedViewLuid</td><td>字符串</td><td>指标从中查询其数据的视图</td></tr><tr><td>description</td><td>字符串</td><td>指标的描述</td></tr><tr><td>metricLuid</td><td>字符串</td><td>指标的唯一 ID</td></tr><tr><td>名称</td><td>字符串</td><td>指标的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>关联项目的唯一 ID。</td></tr><tr><td>projectName</td><td>字符串</td><td>关联项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>suspendState</td><td>整数</td><td>指标的状态。值 0 = 未暂停，1 = 自动暂停，3 = 手动暂停。</td></tr><tr><td>viewLuid</td><td>字符串</td><td>指标从中查询其数据的视图</td></tr></tbody></table>

## hist\_update\_project

更新项目时会记录 `hist_update_project` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>description</td><td>字符串</td><td>项目的描述</td></tr><tr><td>名称</td><td>字符串</td><td>项目的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>项目所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>项目所有者的名称</td></tr><tr><td>parentProjectLuid</td><td>字符串</td><td>父项目的 LUID。对于顶层项目，该值为 Null。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>项目的唯一标识符</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>字符串</td><td>项目的状态。默认值为 active。任何其他值都表示该项目处于非活动状态。</td></tr></tbody></table>

## hist\_update\_schedule

更新计划时会记录 `hist_update_schedule` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明计划是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>dayOfMonthMask</td><td>整数</td><td>指示计划将在一月内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一月内的天对应于“1 日：1”、“2 日：10”、“3 日：100”、“4 日：1000”、“5 日：10000”等。</td></tr><tr><td>dayOfWeekMask</td><td>整数</td><td>指示计划将在一周内的哪一天运行。此信息采用给定整数编码。要加以解释，请将整数转换为二进制。一周的天对应于“星期日：1”、“星期一：10”、“星期二：100”、“星期三：1000”、“星期四：10000”、“星期五：100000”、“星期六：1000000”。</td></tr><tr><td>endAtMinute</td><td>整数</td><td>指定的 schedule_typ e周期开始后的分钟，指示计划何时应停止触发。</td></tr><tr><td>endScheduleAt</td><td>字符串</td><td>计划应停止触发的时间戳</td></tr><tr><td>isSerial</td><td>布尔值</td><td>指示计划是否连续运行</td></tr><tr><td>minuteInterval</td><td>整数</td><td>一旦触发，计划将按此时间间隔重复，直到按照 schedule_type、end_at_minute 或 end_schedule_at 结束。</td></tr><tr><td>名称</td><td>字符串</td><td>计划的名称</td></tr><tr><td>priority</td><td>整数</td><td>优先级范围为 1 到 100，越低的值对应越高的优先级。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>计划的唯一 ID</td></tr><tr><td>scheduleType</td><td>整数</td><td>计划的类型。值 0（每小时）、1（每天）、2（每周）、和 3（每月）。</td></tr><tr><td>scheduledAction</td><td>整数</td><td>计划操作的类别。值 0 = 数据提取，1 = 订阅。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>startAtMinute</td><td>整数</td><td>每个 Schedule_type 的计划开始时间之后的分钟。例如，在每日计划中，指的是午夜过后的分钟；对于每小时，指的是整点后的分钟。</td></tr></tbody></table>

## hist\_update\_site

更新站点时会记录 `hist_update_site` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>名称</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>siteEventLuid</td><td>字符串</td><td>受事件影响的站点的唯一 ID</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>urlNamespace</td><td>字符串</td><td>在构建以此站点为目标的 URL 时使用</td></tr></tbody></table>

## hist\_update\_system\_user\_email

变更系统用户的电子邮件时会记录 `hist_update_system_user_email` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>用户的电子邮件地址</td></tr><tr><td>formerEmail</td><td>字符串</td><td>用户以前的电子邮件地址。</td></tr><tr><td>名称</td><td>字符串</td><td>用户的名称</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>指明用户是否为站点管理员。如果值为 5，则是站点管理员，如果值为 0，则不是站点管理员。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的唯一 ID</td></tr></tbody></table>

## hist\_update\_system\_user\_force\_password\_update

这`hist_update_system_user_force_password_update` 事件记录强制更新密码的成功调用。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>用户的电子邮件地址</td></tr><tr><td>名称</td><td>字符串</td><td>用户的名称</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>指明用户是否为站点管理员。如果值为 5，则是站点管理员，如果值为 0，则不是站点管理员。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的唯一 ID</td></tr></tbody></table>

## hist\_update\_system\_user\_image

系统用户更新其个人资料图像时会记录 `hist_update_system_user_image` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>用户的电子邮件地址</td></tr><tr><td>名称</td><td>字符串</td><td>用户的名称</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>指明用户是否为站点管理员。如果值为 5，则是站点管理员，如果值为 0，则不是站点管理员。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的唯一 ID</td></tr></tbody></table>

## hist\_update\_system\_user\_name

系统用户更新其姓名时会记录 `hist_update_system_user_name` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>用户的电子邮件地址</td></tr><tr><td>formerName</td><td>字符串</td><td>用户以前的友好名称。</td></tr><tr><td>名称</td><td>字符串</td><td>用户的名称</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>指明用户是否为站点管理员。如果值为 5，则是站点管理员，如果值为 0，则不是站点管理员。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的唯一 ID</td></tr></tbody></table>

## hist\_update\_system\_user\_password

系统用户更新其密码时会记录 `hist_update_system_user_password` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>用户的电子邮件地址</td></tr><tr><td>名称</td><td>字符串</td><td>用户的名称</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>指明用户是否为站点管理员。如果值为 5，则是站点管理员，如果值为 0，则不是站点管理员。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的唯一 ID</td></tr></tbody></table>

## hist\_update\_system\_user\_reset\_login\_rate\_limiting

`hist_update_system_user_reset_login_rate_limiting` 事件记录重置登录速率限制值的成功调用

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>用户的电子邮件地址</td></tr><tr><td>名称</td><td>字符串</td><td>用户的名称</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>指明用户是否为站点管理员。如果值为 5，则是站点管理员，如果值为 0，则不是站点管理员。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的唯一 ID</td></tr></tbody></table>

## hist\_update\_table

更新表时会记录 `hist_update_table` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>description</td><td>字符串</td><td>表的描述</td></tr><tr><td>名称</td><td>字符串</td><td>表的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>表所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>表所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含表的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含表的项目的名称</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>tableLuid</td><td>字符串</td><td>唯一标识符</td></tr></tbody></table>

## hist\_update\_task\_state

变更任务的状态时会记录 `hist_update_task_state` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td>对象的唯一 ID。用作工作簿或数据源表中的主键。</td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_update\_user\_site\_role

变更用户的站点角色时会记录 `hist_update_user_site_role` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>email</td><td>字符串</td><td>用户的电子邮件地址</td></tr><tr><td>名称</td><td>字符串</td><td>用户的名称</td></tr><tr><td>siteAdminLevel</td><td>整数</td><td>指明用户是否为站点管理员。如果值为 5，则是站点管理员，如果值为 0，则不是站点管理员。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>userLuid</td><td>字符串</td><td>用户的唯一 ID</td></tr></tbody></table>

## hist\_update\_workbook

更新工作簿时会记录 `hist_update_workbook` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_update\_workbook\_task

运行工作簿更新任务时会记录 `hist_update_workbook_task` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>active</td><td>布尔值</td><td>指明任务是否处于活动状态。如果设置为 False，则触发计划时任务将不会运行。</td></tr><tr><td>consecutiveFailureCount</td><td>整数</td><td>任务的失败次数</td></tr><tr><td>creatorLuid</td><td>字符串</td><td>创建任务的用户的用户 ID</td></tr><tr><td>creatorName</td><td>字符串</td><td>创建任务的用户的名称</td></tr><tr><td>historicalQueueTime</td><td>整数</td><td>任务排队的时间（以秒为单位）。用于比较历史排队时间的差异。</td></tr><tr><td>historicalRunTime</td><td>整数</td><td>任务启动后运行的时间（以秒为单位）。用于比较历史运行时间的差异。</td></tr><tr><td>lastSuccessCompletedAt</td><td>字符串</td><td>上次成功完成任务的时间戳</td></tr><tr><td>objLuid</td><td>字符串</td><td>对象的唯一 ID。用作工作簿或数据源表中的主键。</td></tr><tr><td>objName</td><td>字符串</td><td>对象的名称。与 objLuid 一起使用。</td></tr><tr><td>objType</td><td>字符串</td><td>对象的类型。工作簿或数据源。与 objLuid 一起使用。</td></tr><tr><td>priority</td><td>整数</td><td>任务的优先级，范围从 10（默认）到 0（最高）。优先级较高的作业将被更早处理。</td></tr><tr><td>scheduleLuid</td><td>字符串</td><td>关联计划的唯一 ID。任务将在计划的开始时间运行。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>state</td><td>整数</td><td>任务的状态。值 0 = 活动、1 = 暂停、2 = 禁用。</td></tr><tr><td>subtitle</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>taskLuid</td><td>字符串</td><td>任务的 UUID。用于 REST API。</td></tr><tr><td>title</td><td>字符串</td><td>提供有关任务的附加信息</td></tr><tr><td>type</td><td>字符串</td><td>任务的类型。数据提取、订阅、流程、加密或系统。</td></tr></tbody></table>

## hist\_upgrade\_datasource\_extract\_storage

旧版升级数据源从 historical\_events 中提取存储事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_upgrade\_datasource\_tde\_extract

旧版升级数据源 tde 从 history\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>certificationNote</td><td>字符串</td><td>数据源的认证状态的原因</td></tr><tr><td>datasourceLuid</td><td>字符串</td><td>唯一标识符</td></tr><tr><td>description</td><td>字符串</td><td>数据源的描述</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>isCertified</td><td>布尔值</td><td>指示数据源是否经过认证</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>名称</td><td>字符串</td><td>数据源的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>数据源所有者的唯一 ID</td></tr><tr><td>ownerName</td><td>字符串</td><td>数据源所有者的名称</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含数据源的项目的唯一 ID</td></tr><tr><td>projectName</td><td>字符串</td><td>包含数据源的项目的名称</td></tr><tr><td>remoteQueryAgentName</td><td>字符串</td><td>数据源使用的远程查询代理的名称</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识数据源，在 URL 中引用数据源时使用。该值派生自数据源名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>数据源的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>数据源的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>usingRemoteQueryAgent</td><td>布尔值</td><td>指示数据源是否使用远程查询代理</td></tr></tbody></table>

## hist\_upgrade\_workbook\_extract\_storage

旧版升级工作簿从 historical\_events 中提取存储事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## hist\_upgrade\_workbook\_tde\_extract

旧版升级工作簿从 historical\_events 中提取事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentVersion</td><td>整数</td><td>工作簿的版本号。每次发布时递增 1。</td></tr><tr><td>dataEngineExtracts</td><td>布尔值</td><td>指明工作簿是否有关联的数据引擎数据提取</td></tr><tr><td>defaultViewIndex</td><td>整数</td><td>指明默认情况下是否将显示视图</td></tr><tr><td>details</td><td>字符串</td><td>消息字符串</td></tr><tr><td>displayTabs</td><td>布尔值</td><td>指示工作簿的工作表是否显示为标签</td></tr><tr><td>documentVersion</td><td>字符串</td><td>文档描述的版本号。保存工作簿时输入描述。</td></tr><tr><td>extractsIncrementedAt</td><td>字符串</td><td>上次增量数据提取刷新发生的时间戳</td></tr><tr><td>extractsRefreshedAt</td><td>字符串</td><td>上次数据提取刷新发生的时间戳</td></tr><tr><td>firstPublishedAt</td><td>字符串</td><td>工作簿首次发布时的时间戳。重新发布包含视图的工作簿时，该值不会更改。</td></tr><tr><td>incrementableExtracts</td><td>布尔值</td><td>指明是否可以执行增量数据提取刷新</td></tr><tr><td>isFailure</td><td>布尔值</td><td>指示操作是否失败</td></tr><tr><td>isPrivate</td><td>布尔值</td><td>指明工作簿是否为私有。值 True = 私有，Null 或 False = 非私有。</td></tr><tr><td>lastPublishedAt</td><td>字符串</td><td>进行 Web 制作时上次发布或保存工作簿时的时间戳。对于存在此列之前最后发布的工作簿，值将为 Null。</td></tr><tr><td>modifiedByUserLuid</td><td>字符串</td><td>上次在 Web 制作时修改和发布工作簿或保存工作簿的用户。对于存在此列之前最后发布的工作簿，值将与 owner_id 相同。</td></tr><tr><td>名称</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>ownerLuid</td><td>字符串</td><td>工作簿所有者的唯一 ID。用作外键。</td></tr><tr><td>ownerName</td><td>字符串</td><td>拥有工作簿的用户的名称。</td></tr><tr><td>projectLuid</td><td>字符串</td><td>包含工作簿的项目的唯一 ID。用作外键。</td></tr><tr><td>projectName</td><td>字符串</td><td>包含工作簿的项目的名称。</td></tr><tr><td>publishedAllSheets</td><td>布尔值</td><td>指示是否已发布工作簿中的所有工作表。值 True = 已发布所有工作表，False = 一个或多个工作表未发布。</td></tr><tr><td>refreshableExtracts</td><td>布尔值</td><td>指示工作簿中的数据提取是否可刷新</td></tr><tr><td>repositoryUrl</td><td>字符串</td><td>唯一标识工作簿，并在 URL 中引用工作簿时使用。该值派生自工作簿名称中的 ASCII 字符。</td></tr><tr><td>revision</td><td>字符串</td><td>版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr><tr><td>siteName</td><td>字符串</td><td>Tableau 站点的名称</td></tr><tr><td>size</td><td>整数</td><td>工作簿的大小（以字节为单位）</td></tr><tr><td>taskLuid</td><td>字符串</td><td>关联任务的 LUID</td></tr><tr><td>thumbUserLuid</td><td>字符串</td><td>用于生成缩略图的用户的唯一 ID。除非指定，否则为 Null。</td></tr><tr><td>viewCount</td><td>整数</td><td>计算与此工作簿关联的视图的数量</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的唯一 ID</td></tr></tbody></table>

## login\_authentication

`login_authentication` 事件记录身份验证事件（包括默认、SAML、OIDC 以及带有 MFA 的 Tableau）。

**注意：**不成功的登录尝试通常会在到达 Tableau 之前被您的身份验证提供程序记录下来。若要调查这些尝试，请检查提供程序的日志。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>acceptLanguage</td><td>字符串</td><td>The browser <code>Accept-Language</code> request HTTP header</td></tr><tr><td>logRecordType</td><td>字符串</td><td><p>与事件关联的记录类型，可以是 verification 或 authentication。</p></td></tr><tr><td>loginKey</td><td>字符串</td><td><p>唯一的登录跟踪值。用于将用户活动与身份验证事件关联起来。</p></td></tr><tr><td>loginType</td><td>字符串</td><td><p>用于登录的身份验证类型，可以是 DEFAULT、SAML、OIDC 或 TABID_WITH_MFA。</p></td></tr><tr><td>loginUrl</td><td>字符串</td><td><p>用户发送登录请求的 URL，包括协议、主机名以及（如果适用）站点路径前缀。</p></td></tr><tr><td>reason</td><td>字符串</td><td><p>登录失败的失败原因</p></td></tr><tr><td>sourceIp</td><td>字符串</td><td><p>登录请求的源 IP。使用 <a href="https://en.wikipedia.org/wiki/X-Forwarded-For" target="_blank">XFF</a> 或 webRTC 来识别客户端的原始 IP 地址。</p></td></tr><tr><td>status</td><td>字符串</td><td>身份验证结果，可以是 success 或 failure。</td></tr><tr><td>tenantId</td><td>字符串</td><td><p>租户或组织的 ID</p></td></tr><tr><td>timestamp</td><td>字符串</td><td><p>事件的时间戳</p></td></tr><tr><td>userAgent</td><td>字符串</td><td><p>发起登录的代理或浏览器的名称</p></td></tr><tr><td>userId</td><td>字符串</td><td>用户的 ID</td></tr><tr><td>userType</td><td>字符串</td><td>通过用户界面或 API 访问 Tableau 的用户类型。</td></tr><tr><td>username</td><td>字符串</td><td>用于登录的用户名</td></tr><tr><td>uuid</td><td>字符串</td><td><p>请求的唯一 ID</p></td></tr></tbody></table>

## login\_with\_jwt

当用户使用 JSON Web 令牌 (JWT) 登录时，会发生 `login_with_jwt` 事件。审核此事件时，请使用 `type` 属性来区分统一访问令牌 JWT 和已连接应用程序登录尝试。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>actorExternalId</td><td>字符串</td><td>代理用户的外部 ID。这是一个不透明的标识符，取决于参与者类型，但举例来说，也可以是用户电子邮件。</td></tr><tr><td>configId</td><td>字符串</td><td>用于身份验证的 JWT 配置 ID</td></tr><tr><td>expiresAt</td><td>字符串</td><td>JWT 过期时间 (exp) 声明值</td></tr><tr><td>issuedAt</td><td>字符串</td><td>JWT 签发时间 (iat) 声明值</td></tr><tr><td>jti</td><td>字符串</td><td>JWT ID 声明。用于跟踪和审核令牌。</td></tr><tr><td>jwtIssuer</td><td>字符串</td><td>JWT 颁发者 (iss) 声明</td></tr><tr><td>scope</td><td>字符串</td><td>用于授权的 JWT 范围声明</td></tr><tr><td>sessionId</td><td>字符串</td><td>JWT 成功登录后创建的会话的 ID。用于跟踪与初始登录相关的其他事件。</td></tr><tr><td>siteName</td><td>字符串</td><td>发生JWT 登录的站点的名称</td></tr><tr><td>sourceIp</td><td>字符串</td><td>发起 JWT 登录的客户端的 IP 地址</td></tr><tr><td>type</td><td>字符串</td><td>用于登录的 JWT 类型。已根据 Tableau 已连接应用配置验证的 <code>UAT JWT</code>（适用于统一访问令牌 JWT）或 <code>Connected Apps</code>（适用于 JWT）。</td></tr><tr><td>userAgent</td><td>字符串</td><td>发起 JWT 登录的代理或浏览器的名称</td></tr></tbody></table>

## login\_verification

`login_verification` 事件记录带有 MFA 的 Tableau 身份验证类型的 MFA 验证事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>acceptLanguage</td><td>字符串</td><td>The browser <code>Accept-Language</code> request HTTP header</td></tr><tr><td>flow</td><td>字符串</td><td>需要验证的用户工作流，例如登录、ssh 或权限更改。</td></tr><tr><td>logRecordType</td><td>字符串</td><td><p>与事件关联的记录类型，可以是 verification 或 authentication。</p></td></tr><tr><td>loginKey</td><td>字符串</td><td>唯一的登录跟踪值。用于将用户活动与验证事件相关联。</td></tr><tr><td>reason</td><td>字符串</td><td><p>成功或失败的原因，例如用户批准、无响应或密码无效。</p></td></tr><tr><td>sourceIp</td><td>字符串</td><td><p>身份验证设备的 IP 地址。使用 <a href="https://en.wikipedia.org/wiki/X-Forwarded-For" target="_blank">XFF</a> 或 webRTC 来识别客户端的原始 IP 地址。</p></td></tr><tr><td>status</td><td>字符串</td><td>验证结果，可以是 success 或 failure。</td></tr><tr><td>tenantId</td><td>字符串</td><td>租户或组织的 ID</td></tr><tr><td>timestamp</td><td>字符串</td><td>事件的时间戳</td></tr><tr><td>userAgent</td><td>字符串</td><td>发起登录的代理或浏览器的名称</td></tr><tr><td>userId</td><td>字符串</td><td>用户的 ID</td></tr><tr><td>userType</td><td>字符串</td><td>通过用户界面或 API 访问 Tableau 的用户类型。</td></tr><tr><td>username</td><td>字符串</td><td>用于登录的用户名</td></tr><tr><td>uuid</td><td>字符串</td><td>请求的唯一 ID</td></tr><tr><td>verificationMethod</td><td>字符串</td><td>使用的验证方法，例如身份验证器应用程序、安全密钥或内置身份验证器。</td></tr></tbody></table>

## metric\_subscription\_change

用户在 Pulse 指标中添加或移除订阅时会记录 `metric_subscription_change` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>actorGroupLuid</td><td>字符串</td><td>关注或取消关注指标的组的组 LUID。如果用户更改范围指标，<code>actorGroupLuid</code> 值将为空，并改为填充 <code>actorUserLuid</code>。</td></tr><tr><td>scopedMetricId</td><td>字符串</td><td>已更改订阅的范围指标的 ID</td></tr><tr><td>subscriptionOperation</td><td>字符串</td><td>订阅操作，例如“已关注指标”或“取消关注指标”</td></tr></tbody></table>

## move\_content

移动内容（例如，在项目之间移动工作簿）时记录 `move_content` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentId</td><td>整数</td><td>已更改所有者的内容的 ID</td></tr><tr><td>contentLuid</td><td>字符串</td><td>已更改所有者的内容的 LUID</td></tr><tr><td>contentName</td><td>字符串</td><td>已更改所有者的内容的名称</td></tr><tr><td>contentType</td><td>字符串</td><td>内容的类型，例如数据源、工作簿或视图</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr><tr><td>newContainerLuid</td><td>字符串</td><td>新容器的 LUID</td></tr><tr><td>newContainerType</td><td>字符串</td><td>新容器类型，例如项目</td></tr><tr><td>oldContainerLuid</td><td>字符串</td><td>上一个容器的 LUID</td></tr><tr><td>oldContainerType</td><td>字符串</td><td>上一个容器类型，例如项目</td></tr></tbody></table>

## oauth\_settings\_change

在“常规”选项卡上更新 OAuth 客户端注册表设置时，会发生 `oauth_settings_change` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>clientId</td><td>字符串</td><td>向数据提供程序注册的客户端 ID</td></tr><tr><td>connectionType</td><td>字符串</td><td>连接的类型</td></tr><tr><td>errorCode</td><td>字符串</td><td>更改 OAuth 设置时生成的错误代码</td></tr><tr><td>openAuthInstanceUrl</td><td>字符串</td><td>OAuth 实例 URL</td></tr><tr><td>openAuthProvider</td><td>字符串</td><td>OAuth 提供程序</td></tr><tr><td>operationType</td><td>字符串</td><td>操作类型，即创建或删除。</td></tr><tr><td>platform</td><td>字符串</td><td>记录变更的平台，例如 Tableau Cloud。</td></tr><tr><td>platformVersion</td><td>字符串</td><td>平台的版本，例如 2024.3.0。</td></tr><tr><td>uploadedFile</td><td>字符串</td><td>为更改 OAuth 设置而上载的文件的名称</td></tr></tbody></table>

## platform\_configuration\_change

The `platform_configuration_change` event occurs when the outbound connection allowlist for Tableau Prep endpoints is updated.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>errorCode</td><td>字符串</td><td>更改 Tableau Prep 设置时生成的错误代码</td></tr><tr><td>newSettingValue</td><td>字符串</td><td>描述允许列表端点新值的结构化 JSON 字符串</td></tr><tr><td>platform</td><td>字符串</td><td>记录变更的平台，例如 Tableau Cloud。</td></tr><tr><td>platformVersion</td><td>字符串</td><td>平台的版本，例如 2024.3.0。</td></tr><tr><td>previousSettingValue</td><td>字符串</td><td>描述允许列表端点的先前值的结构化 JSON 字符串</td></tr><tr><td>settingIdentifier</td><td>字符串</td><td>功能的设置标识符，例如 <code>prep_endpoint_control</code>。</td></tr><tr><td>siteName</td><td>字符串</td><td>发生操作的站点名称</td></tr><tr><td>userAgent</td><td>字符串</td><td><code>actorUser</code> 用于进行更改的客户端软件</td></tr></tbody></table>

## platform\_settings\_change

在“设置”页面上更改安全性和访问配置时，会发生 `platform_settings_change` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>errorCode</td><td>字符串</td><td>更改配置设置时生成的错误代码</td></tr><tr><td>ipAddress</td><td>字符串</td><td>发起请求的计算机的 IP 地址</td></tr><tr><td>isSecretUpdated</td><td>布尔值</td><td>指示密文是否已更新。不会记录实际的密文值。此属性可帮助管理员跟踪组织中的变化，例如影响系统功能的变化或确保正确执行计划的密文轮换的变化。</td></tr><tr><td>newSettingsValue</td><td>字符串</td><td>新的设置值</td></tr><tr><td>oldSettingsValue</td><td>字符串</td><td>以前的设置值</td></tr><tr><td>platform</td><td>字符串</td><td>记录变更的平台，例如 Tableau Cloud。</td></tr><tr><td>platformVersion</td><td>字符串</td><td>平台的版本，例如 2024.3.0。</td></tr><tr><td>settingDescription</td><td>字符串</td><td>受影响设置的描述</td></tr><tr><td>settingIdentifier</td><td>字符串</td><td>此功能的设置标识符，例如 <code>prep_endpoint_control</code>。</td></tr><tr><td>siteName</td><td>字符串</td><td>发生操作的站点名称</td></tr><tr><td>tenantName</td><td>字符串</td><td>发生操作的租户名称</td></tr><tr><td>userAgent</td><td>字符串</td><td><code>actorUser</code> 用于进行更改的客户端软件</td></tr></tbody></table>

## prep\_flowruns

The `prep_flowruns` event occurs when flow runs from the Tableau Flow Processor are recorded.

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>connectionEndpoints</td><td>字符串</td><td>Tableau Prep 流程运行中的输入和输出端点列表</td></tr><tr><td>errorCode</td><td>字符串</td><td>更改 Tableau Prep 设置时生成的错误代码</td></tr><tr><td>flowId</td><td>字符串</td><td>Tableau Prep 流程的 ID</td></tr><tr><td>flowName</td><td>字符串</td><td>Tableau Prep 流程的名称</td></tr><tr><td>flowOwnerId</td><td>整数</td><td>制作流程的用户的 ID</td></tr><tr><td>flowRunLuid</td><td>字符串</td><td>Tableau Prep 流程运行的 LUID</td></tr><tr><td>platform</td><td>字符串</td><td>记录变更的平台，例如 Tableau Cloud。</td></tr><tr><td>platformVersion</td><td>字符串</td><td>平台的版本，例如 2024.3.0。</td></tr><tr><td>userName</td><td>字符串</td><td>用户的用户名</td></tr></tbody></table>

## project\_lock\_unlock

当项目权限被锁定或解锁时记录 `project_lock_unlock` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>controllingProjectLuid</td><td>字符串</td><td>控制嵌套项目权限的项目的 LUID</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr><tr><td>projectLuid</td><td>字符串</td><td>项目的 LUID</td></tr><tr><td>projectOperation</td><td>字符串</td><td>项目操作，即锁定或解锁</td></tr></tbody></table>

## restore\_content

从回收站恢复内容时，会发生 `restore_content` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>contentId</td><td>整数</td><td>已恢复内容的 ID</td></tr><tr><td>contentLuid</td><td>字符串</td><td>已恢复内容的 LUID</td></tr><tr><td>contentName</td><td>字符串</td><td>已恢复内容的名称</td></tr><tr><td>contentType</td><td>字符串</td><td>存档内容的类型</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr></tbody></table>

## set\_permissions

为内容项创建或更新权限规则时（通常是当您在“权限”对话框中保存更改时），会在日志中记录 `set_permissions` 事件。移除权限规则也会记录为此事件，其中 `permissionType` 为 `unspecified`。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>authorizableType</td><td>字符串</td><td><p>已更改其权限的内容类型，例如项目或工作簿</p></td></tr><tr><td>capabilityId</td><td>整数</td><td>能力的 ID。能力是指对一部分内容执行给定操作（例如查看、筛选、下载或删除）的能力。</td></tr><tr><td>capabilityValue</td><td>字符串</td><td>能力的描述</td></tr><tr><td>contentId</td><td>整数</td><td>已设置权限的内容的 ID</td></tr><tr><td>contentLuid</td><td>字符串</td><td>内容项的 LUID</td></tr><tr><td>contentName</td><td>字符串</td><td>已设置权限的内容的名称</td></tr><tr><td>granteeId</td><td>整数</td><td>被授权人的 ID</td></tr><tr><td>granteeLuid</td><td>字符串</td><td>被授权人的 LUID。如果被授权人最近被删除或 LUID 查找服务不可用，则此值可以为 null。<code>granteeId</code> 属性始终存在。</td></tr><tr><td>granteeType</td><td>字符串</td><td>被授权人的类型，即用户或组</td></tr><tr><td>granteeValue</td><td>字符串</td><td>设置的权限值，例如“用户允许”或“组允许”</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr><tr><td>permissionType</td><td>字符串</td><td>权限类型。值为 <code>explicit</code> 表示设置了“允许”或“拒绝”规则。值为 <code>unspecified</code> 表示规则已移除或设置为继承。</td></tr></tbody></table>

## site\_storage\_usage

`site_storage_usage` 事件记录站点的总存储容量（以字节为单位）、已使用的存储量以及总消耗的百分比。管理员可以使用这些数据主动监控存储消耗，并在达到站点的存储限制之前采取行动。

**注意：**此事件类型的部分数据只能通过 API 获得。若要查看完整的事件日志，请配置活动日志以将日志数据发送到 Amazon S3 存储桶进行分析。有关详细信息，请参见[设置活动日志](https://help.tableau.com/current/online/zh-cn/activity_log_setup.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>actorUsername</td><td>字符串</td><td><p>执行启动事件的操作的用户的用户名</p></td></tr><tr><td>initiatingUsername</td><td>字符串</td><td>发起用户的用户名</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr><tr><td>totalPercentageStorageQuotaUsed</td><td>浮点数</td><td>存储使用的总百分比</td></tr><tr><td>totalStorageQuotaLimit</td><td>长整数</td><td>总存储容量（以字节为单位）</td></tr><tr><td>totalStorageQuotaUsed</td><td>长整数</td><td>使用的总存储（以字节为单位）</td></tr></tbody></table>

## tabgpt\_registration\_event

`tabgpt_registration_event` 记录 Tableau Agent 设置的更改。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>domain</td><td>字符串</td><td>Salesforce 组织的域</td></tr><tr><td>errorCode</td><td>字符串</td><td>更改 Tableau Agent 设置时生成的错误代码</td></tr><tr><td>instanceName</td><td>字符串</td><td>Salesforce 组织的实例名称</td></tr><tr><td>operationType</td><td>字符串</td><td>操作类型，即创建或删除。</td></tr><tr><td>orgId</td><td>字符串</td><td>注册的 Salesforce 组织 ID</td></tr><tr><td>platform</td><td>字符串</td><td>记录变更的平台，例如 Tableau Cloud。</td></tr><tr><td>platformVersion</td><td>字符串</td><td>平台的版本，例如 2025.1.0。</td></tr><tr><td>pod</td><td>字符串</td><td>在其中执行操作的 Tableau pod 的名称，例如 10ay。</td></tr><tr><td>siteName</td><td>字符串</td><td>发生操作的站点的名称</td></tr><tr><td>username</td><td>字符串</td><td>Salesforce 组织中用户的用户名</td></tr></tbody></table>

## update\_permissions

为内容项更新显式许可规则时记录 `update_permissions` 事件。

**注意：**2024 年 10 月已弃用。改用 [set\_permissions](#set-permissions) 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>authorizableType</td><td>字符串</td><td>已更改其权限的内容类型，例如项目或工作簿</td></tr><tr><td>capabilityId</td><td>整数</td><td>能力的 ID。能力是指对内容执行操作（例如查看、筛选、下载或删除）的能力</td></tr><tr><td>capabilityValue</td><td>字符串</td><td>能力的描述</td></tr><tr><td>contentId</td><td>整数</td><td>已更新权限的内容的 ID</td></tr><tr><td>contentLuid</td><td>字符串</td><td>内容的 LUID</td></tr><tr><td>contentName</td><td>字符串</td><td>已更新权限的内容的名称</td></tr><tr><td>granteeId</td><td>整数</td><td>被授权人的 ID</td></tr><tr><td>granteeLuid</td><td>字符串</td><td>被授权人的 LUID。</td></tr><tr><td>granteeType</td><td>字符串</td><td>被授权人的类型，即用户或组</td></tr><tr><td>granteeValue</td><td>字符串</td><td>更新的权限值，例如“用户允许”或“组允许”</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr><tr><td>permissionType</td><td>字符串</td><td>权限类型，即显式或未指定</td></tr></tbody></table>

## update\_permissions\_template

更新项目的权限模板时记录 `update_permissions_template` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>authorizableType</td><td>字符串</td><td>已更改其权限的内容类型，例如项目或工作簿</td></tr><tr><td>capabilityId</td><td>整数</td><td>能力的 ID。能力是指对内容执行操作（例如查看、筛选、下载或删除）的能力</td></tr><tr><td>capabilityValue</td><td>字符串</td><td>能力的描述</td></tr><tr><td>contentId</td><td>整数</td><td>已更新权限的内容的 ID</td></tr><tr><td>contentLuid</td><td>字符串</td><td>内容的 LUID</td></tr><tr><td>contentName</td><td>字符串</td><td>已更新权限的内容的名称</td></tr><tr><td>granteeId</td><td>整数</td><td>被授权人的 ID</td></tr><tr><td>granteeLuid</td><td>字符串</td><td>被授权人的 LUID。如果被授权人最近被删除或 LUID 查找服务不可用，则此值可以为 null。<code>granteeId</code> 属性始终存在。</td></tr><tr><td>granteeType</td><td>字符串</td><td>被授权人的类型，即用户或组</td></tr><tr><td>granteeValue</td><td>字符串</td><td>更新的权限值，例如“用户允许”或“组允许”</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr><tr><td>permissionType</td><td>字符串</td><td>权限类型。值为 <code>explicit</code> 表示设置了“允许”或“拒绝”规则。值为 <code>unspecified</code> 表示规则已移除或设置为继承。</td></tr><tr><td>templateType</td><td>字符串</td><td>用于更改权限的权限模板的类型，例如工作簿或数据数据源</td></tr></tbody></table>

## user\_create\_delete

创建或删除用户时记录 `user_create_delete` 事件。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>forUserName</td><td>字符串</td><td>创建、更新或删除了帐户的用户名</td></tr><tr><td>isError</td><td>布尔值</td><td>指示审计方案是成功完成还是因错误而失败</td></tr><tr><td>siteRole</td><td>字符串</td><td>用户的站点角色。确定用户可在站点上具有的最高访问权限级别</td></tr><tr><td>targetUserId</td><td>整数</td><td>创建、更新或删除了帐户的用户的 ID</td></tr><tr><td>targetUserLuid</td><td>字符串</td><td>创建、更新或删除了帐户的用户的 LUID</td></tr><tr><td>userOperation</td><td>字符串</td><td>对用户执行的操作，即创建、删除或站点角色更改</td></tr></tbody></table>

## vizql\_http\_request

`vizql_http_request` 事件也称为“视图交互事件”，记录用户与已发布内容的交互方式。此事件可用于监视仪表板性能、提高数据安全性和分析用户参与度。有关详细信息，请参见[使用活动日志监控数据导出](https://help.tableau.com/current/online/zh-cn/activity_log_monitor_data_exports.htm)和[使用活动日志监控视图加载时间](https://help.tableau.com/current/online/zh-cn/activity_log_monitor_view_load_times.htm)。

**注意：**此事件类型的部分数据只能通过 API 获得。若要查看完整的事件日志，请配置活动日志以将日志数据发送到 Amazon S3 存储桶进行分析。有关详细信息，请参见[设置活动日志](https://help.tableau.com/current/online/zh-cn/activity_log_setup.htm)。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 20%;"><col style="width: 10%;"><col></colgroup><tbody><tr><th>属性名称</th><th>类型</th><th>描述</th></tr><tr><td>duration</td><td>长整数</td><td>处理请求所花费的时间（以毫秒为单位）。</td></tr><tr><td>endpointName</td><td>字符串</td><td>被调用端点的名称</td></tr><tr><td>ipAddress</td><td>字符串</td><td>发起请求的客户端计算机或 VPN 的 IP 地址</td></tr><tr><td>method</td><td>字符串</td><td>使用的请求方法，例如 GET、POST、PUT 或 DELETE。</td></tr><tr><td>referrer</td><td>字符串</td><td>HTTP 引用页，或请求的来源。</td></tr><tr><td>requestId</td><td>字符串</td><td>请求 ID</td></tr><tr><td>requestUri</td><td>字符串</td><td>HTTP 请求的 URI</td></tr><tr><td>sessionId</td><td>字符串</td><td>会话密钥的新 ID。如果创建尝试失败，则省略。</td></tr><tr><td>siteName</td><td>字符串</td><td>发生操作的站点的名称</td></tr><tr><td>siteUri</td><td>字符串</td><td>发生操作的站点的 URI 令牌</td></tr><tr><td>userAgent</td><td>字符串</td><td>发起请求的客户端软件，例如应用程序、操作系统或版本。</td></tr><tr><td>viewLuid</td><td>字符串</td><td>视图的 LUID。</td></tr><tr><td>viewName</td><td>字符串</td><td>视图的名称</td></tr><tr><td>viewRepoUrl</td><td>字符串</td><td>视图的存储库 URL</td></tr><tr><td>vizqlSessionId</td><td>字符串</td><td>VizQL 会话 ID</td></tr><tr><td>workbookLuid</td><td>字符串</td><td>工作簿的 LUID</td></tr><tr><td>workbookName</td><td>字符串</td><td>工作簿的名称</td></tr><tr><td>workbookRevision</td><td>整数</td><td>工作簿的版本号。从 1.0 开始，每次发布新版本时递增 0.1。</td></tr></tbody></table>