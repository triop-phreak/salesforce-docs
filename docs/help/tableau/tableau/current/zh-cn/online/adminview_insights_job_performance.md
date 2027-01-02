---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c0fd5c7dfd0805d7b18224365259a134016fcbe123bfa2888fb3e28044e4e14
title: “作业性能”数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/adminview_insights_job_performance.md
canonical_url: https://help.tableau.com/current/online/zh-cn/adminview_insights_job_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a06b80dce8ef5d2ff5b2f917add052569bf1d500323b07c17ee43aa1774a5867
description: Build custom views from the Job Performance data source covering extract refreshes and flow runs.
---
[跳转到主要内容](#main-content)

# “作业性能”数据源

“作业性能”包含事件和站点上后台作业的运行时信息，例如数据提取刷新和流程运行。从 2023 年 5 月开始，作业性能包括 Tableau Bridge 刷新数据，其中包括 Bridge 客户端名称、池化数据以及刷新开始和完成时间。

## 创建自定义视图

如果您是站点管理员或被授予“在线管理见解”项目访问权限的用户，您可以使用“Web 制作”直接从 Tableau Cloud 中访问“在线管理见解”数据源，或通过 Tableau Desktop 访问。有关连接到‘在线管理见解’数据源的详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

### 示例：站点上发生了多少次数据提取刷新和流程运行？

使用以下步骤创建一个视图，显示站点上发生的数据提取刷新和流程运行的总次数。

1. 连接到“作业性能”数据源。
2. 从“数据”窗格中，将“Item Name”（项名称）、“Item Type”（项类型）、“Owner Email”（所有者电子邮件）和“Job Type”（作业类型）拖到“行”功能区。
3. 在“行”功能区上，右键单击“Item Name”（项名称），并选择“排序”。
4. 在“排序”对话框中，选择“排序依据”\>“字段”和“字段名称”\>“Job ID”（作业 ID）。关闭该对话框。
5. 从“数据”窗格中，将“Started At (local)”（开始时间(本地)）拖到“列”功能区。
6. 在“列”功能区中，右键单击“Started At (local)”（开始时间(本地)），并选择“确切日期”。这会将维度转换为度量。
7. 从“数据”窗格中，将“Job Result”（作业结果）拖到“颜色”，并将“Job Execution Duration (Days)”（作业执行持续时间(天)）拖到“标记”卡上的“大小”。

### 示例：平均作业排队持续时间是多少？

使用以下步骤创建显示平均作业排队持续时间的视图。

1. 连接到“作业性能”数据源。
2. 从“数据”窗格中，将“Started At”（开始时间）拖到“列”功能区，并将“Started At (local)”（开始时间(本地)）拖到“行”功能区。
3. 在“列”功能区中，右键单击“Started At”（开始时间），并从第二组值中选择“Date”（日期）（即 2022 年 5 月 11 日）。这会将字段转换为度量。
4. 在“行”功能区中，右键单击“Started At (local)”（开始时间(本地)），然后从第一组值中选择“更多”\>“Hour”（小时）（即 9）。
5. 在“标记”卡上，从“形状”下拉菜单中选择“方形”。
6. 从“数据”窗格中，将“Job Queued Duration”（作业排队持续时间）拖到“标记”卡上的“颜色”。右键单击字段，并选择“度量”\>“平均值”。
7. 从“数据”窗格中，将“Job ID””（作业 ID）拖到“标记”卡上的“大小”。右键单击字段，并选择“度量”\>“计数(不重复)”。

## 利用您的数据做更多的事情

使用 Tableau Prep，您可以在以下字段上将“作业性能”与其他“在线管理见解”数据源连接起来，以便更深入地了解您的站点。如果您要分析来自多个 Tableau Cloud 站点的数据，您还必须在“站点 LUID = 站点 LUID”上进行联接。

- 在“项 ID = 项 ID”上将作业性能联接到站点内容

有关详细信息，请参见 Tableau Prep 帮助中的[聚合、联接或合并数据](https://help.tableau.com/current/prep/zh-cn/prep_combine.htm)。

## 数据架构

下表列出了“作业性能”数据源中包含的字段。每行数据对应唯一的后台作业和相关的内容项，提供有关作业状态、持续时间和错误详细信息的信息。

**注意：**“作业性能”数据源不包括虚拟连接信息。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>文件夹</th><th>文件名</th><th>类型</th><th>描述</th></tr><tr><td rowspan="9">Bridge</td><td>代理是否已池化？</td><td>字符串</td><td>指示 Bridge 客户端是否属于池的一部分</td></tr><tr><td>Agent Name</td><td>字符串</td><td>执行刷新的 Bridge 客户端的名称</td></tr><tr><td>Agent Timezone</td><td>字符串</td><td>Bridge 客户端的时区</td></tr><tr><td>Agent Version</td><td>字符串</td><td>计算机上部署的 Bridge 版本</td></tr><tr><td>Bridge Error Message</td><td>字符串</td><td>与失败请求相关的错误消息</td></tr><tr><td>Bridge Error Type</td><td>字符串</td><td>刷新错误的类型</td></tr><tr><td>Bridge Initiator User Name</td><td>字符串</td><td>（通过计划任务或手动运行）发起刷新请求的用户</td></tr><tr><td>Bridge Job Result</td><td>字符串</td><td>Bridge 刷新作业的结果。“成功”或“失败”。</td></tr><tr><td>Pool Name</td><td>字符串</td><td>与 Bridge 客户端关联的池的名称</td></tr><tr><td rowspan="14">Dates</td><td>Bridge Completed At</td><td>日期时间</td><td>Bridge 刷新完成的日期和时间 (UTC)</td></tr><tr><td>Bridge Completed At (Local)</td><td>日期时间</td><td>Bridge 刷新完成的日期和时间，由时区参数调整。不考虑夏令时。</td></tr><tr><td>Bridge Started At</td><td>日期时间</td><td>Bridge 刷新开始的日期和时间 (UTC)</td></tr><tr><td>Bridge Started At (Local)</td><td>日期时间</td><td>Bridge 刷新开始的日期和时间，由时区参数调整。不考虑夏令时。</td></tr><tr><td>Completed At</td><td>日期时间</td><td>作业完成的日期和时间 (UTC)</td></tr><tr><td>Completed At (Local)</td><td>日期时间</td><td>作业完成的日期和时间，由时区参数调整。不考虑夏令时。</td></tr><tr><td>Created At</td><td>日期时间</td><td>创建作业的日期和时间 (UTC)</td></tr><tr><td>Created At (Local)</td><td>日期时间</td><td>创建作业的日期和时间，由时区参数调整。不考虑夏令时。</td></tr><tr><td>Overflow Queued At</td><td>日期时间</td><td>作业进入溢出队列的日期和时间 (UTC)。这仅适用于计入并发作业容量的作业。对于其他作业，它为 NULL。</td></tr><tr><td>Overflow Queued At (Local)</td><td>日期时间</td><td>作业进入溢出队列的日期和时间，由时区参数调整。不考虑夏令时。</td></tr><tr><td>Queued At</td><td>日期时间</td><td>作业进入队列的日期和时间 (UTC)。这仅适用于不计入并发作业容量的作业。对于其他作业，它为 NULL。</td></tr><tr><td>Queued At (Local)</td><td>日期时间</td><td>作业进入队列的日期和时间，通过 Timezone 参数调整。不考虑夏令时。</td></tr><tr><td>Started At</td><td>日期时间</td><td>作业开始的日期和时间 (UTC)</td></tr><tr><td>Started At (Local)</td><td>日期时间</td><td>作业开始的日期和时间，由时区参数调整。不考虑夏令时。</td></tr><tr><td>Hyperlinks</td><td>Item Hyperlink</td><td>字符串</td><td>站点上项的完整 URL</td></tr><tr><td rowspan="7">Item</td><td>Item ID</td><td>字符串</td><td>与作业相关的项的 ID。ID 在每个项类型和站点内都是唯一的。</td></tr><tr><td>Item LUID</td><td>字符串</td><td>项的 LUID。LUID 在每个项类型和站点内都是唯一的。主要用于通过 REST API 引用内容。</td></tr><tr><td>Item Name</td><td>字符串</td><td>对于数据源、流程和工作簿，指作业与其相关的项的显示名称。</td></tr><tr><td>Item Type</td><td>字符串</td><td>作业与其相关的项的类型。数据源、流程、工作簿或视图。</td></tr><tr><td>Owner Email</td><td>字符串</td><td>项所有者的电子邮件地址</td></tr><tr><td>Parent Project Name</td><td>字符串</td><td>此项的父项目的项名称。</td></tr><tr><td>Parent Project Owner Email</td><td>字符串</td><td>该项所在父项目（如果有）所有者的电子邮件地址。</td></tr><tr><td rowspan="11">Job</td><td>Error Message</td><td>字符串</td><td>与作业相关的运行时详细信息，例如 ID、状态和错误消息</td></tr><tr><td>Final Job Result</td><td>字符串</td><td>后台作业的最终结果，即“成功”或“失败”。</td></tr><tr><td>Job ID</td><td>字符串</td><td>生成的作业的 ID。每个作业类型和站点的 ID 都是唯一的。</td></tr><tr><td>Job LUID</td><td>字符串</td><td>作业的 LUID。每个作业类型和站点的 LUID 都是唯一的。主要用于通过 REST API 引用内容。</td></tr><tr><td>Job Result</td><td>字符串</td><td>后台作业的结果，即“成功”或“失败”。</td></tr><tr><td>Job Type</td><td>字符串</td><td>作业的类型。数据提取刷新、增量刷新、流程运行、订阅、数据通知或指标。</td></tr><tr><td>Subscriber Email</td><td>字符串</td><td>接收订阅的个人的电子邮件地址</td></tr><tr><td>Subscriber ID</td><td>字符串</td><td>订阅创建者的用户 ID</td></tr><tr><td>Subscription Subject</td><td>字符串</td><td>用户订阅工作簿或视图时输入的电子邮件主题。</td></tr><tr><td>Was Manual Run</td><td>布尔值</td><td>是否通过选择站点上的“立即运行”选项手动启动作业。</td></tr><tr><td>Was Overflow Queued</td><td>布尔值</td><td>作业是否计入并发作业容量。有关详细信息，请参见<a href="https://help.tableau.com/current/online/zh-cn/to_site_capacity.htm" class="xref">Tableau Cloud 容量</a>。</td></tr><tr><td rowspan="2">Schedule</td><td>Schedule LUID</td><td>字符串</td><td>后台任务与之关联的计划的 LUID</td></tr><tr><td>Schedule Name</td><td>字符串</td><td>后台任务与之关联的计划的名称</td></tr><tr><td rowspan="8">-</td><td>Admin Insights Published At</td><td>日期时间</td><td>“在线管理见解”数据源上次发布的日期和时间 (UTC)</td></tr><tr><td>Bridge Extract Upload Duration</td><td>数字</td><td>数据提取上载所需的时间（以秒为单位）</td></tr><tr><td>Bridge Refresh Duration</td><td>数字</td><td>自刷新开始以来经过的时间（以秒为单位）</td></tr><tr><td>Job Duration</td><td>数字</td><td>作业运行所花费的时间（以秒为单位），包括在队列中等待花费的任何时间。</td></tr><tr><td>Job Execution Duration</td><td>数字</td><td>作业启动后运行的时间（以秒为单位）。</td></tr><tr><td>Job Overflow Queued Duration</td><td>数字</td><td>在溢出队列中等待的时间（以秒为单位）。这仅适用于计入并发作业容量的作业。对于其他作业，它为 NULL。</td></tr><tr><td>Job Queued Duration</td><td>数字</td><td>在队列中等待的时间（以秒为单位）。这仅适用于不计入并发作业容量的作业。对于其他作业，它为 NULL。</td></tr><tr><td>Timezone</td><td>数字</td><td>指定显示日期的时区。该字段表示一个整数值，用于确定与 UTC 偏移的小时数。它没有考虑夏令时调整。</td></tr></tbody></table>