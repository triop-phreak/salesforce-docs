---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fc4331cc5fcef72c7d83eed4b51c457a8df5ec6e8275dc8ac75f8c001ce38b01
title: “订阅”数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/adminview_insights_subscriptions.md
canonical_url: https://help.tableau.com/current/online/zh-cn/adminview_insights_subscriptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7958b27dba685c7cd34f086ea5094610fc4ed6587f7c652aab6ccf5ba72eb50d
description: Build custom views from the Subscriptions data source covering recipients, schedules, and job status.
---
[跳转到主要内容](#main-content)

# “订阅”数据源

订阅数据源提供有关站点订阅的详细信息，包括创建者和收件人的姓名、内容项、作业状态和计划。站点管理员可以使用此数据来改善通过订阅访问内容的用户的观看体验。

从 2024 年 2 月开始，订阅数据源包括您站点的 Tableau Pulse 信息。“用户组名称”和“用户组 LUID”字段已包含在 User 文件夹中。当用户作为组的一部分跟踪指标时，这些字段显示组名称和 LUID。

## 创建自定义视图

如果您是站点管理员或被授予“在线管理见解”项目访问权限的用户，您可以使用“Web 制作”直接从 Tableau Cloud 中访问“在线管理见解”数据源，或通过 Tableau Desktop 访问。有关连接到‘在线管理见解’数据源的详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

### 示例：用户多久收到一次订阅？

使用下列步骤创建显示用户接收订阅的频率的视图。

1. 连接到“订阅”和“TS 事件”数据源。
2. 选择“数据”\>“编辑混合关系”。
3. 在“混合关系”对话框中，将主数据源设置为“Subscriptions”（订阅），然后选择“自定义”单选按钮。
4. 单击“添加”。
5. 在“添加/编辑字段映射”对话框中，将“Subscriber Email”（订阅者电子邮件）映射到“Actor User Name”（参与者用户名），然后单击“确定”。
6. 单击“确定”退出“混合关系”对话框。
7. 从“数据”窗格中，将“Subscriber Email”（订阅者电子邮件）、“Subject”（主题）和“Last Sent (local)”（上次发送（本地））拖到“行”功能区。
8. 从“数据”窗格中，将“Number of Events”（事件数量）拖到“列”功能区。
9. 验证“Item LUID”（项 LUID）、“Item Type”（项类型）和“Actor User Name”（参与者用户名）是否为“数据”窗格中的链接字段。如果有断开的链接，请单击字段名称旁边的图标来链接两个数据源。
10. 从“数据”窗格中，将“Subscription Status”（订阅状态）拖到“标记”卡上的“颜色”。

### 示例：哪些 Pulse 指标最常用？

使用以下步骤创建显示最常用的 Tableau Pulse 指标的视图。

1. 连接到“订阅”数据源。
2. 从“数据”窗格中，将“Item Type”（项类型）拖到“筛选器”功能区，然后选中对话框中的“指标”复选框。
3. 将“Item LUID”（项 LUID）和“Item Name”（项名称）拖到“行”功能区。
4. 将“CNT(Subscriber User LUID)”（CNT（订阅者用户 LUID））拖到“列”功能区。
5. 从工具栏中，选择“降序排序”按钮以对 X 轴进行排序。
    
    **注意：**可视化项单独显示订阅的用户。若要按组查看订阅的用户，请使用“Subscriber Group Name”（订阅者组名称）和“Subscriber Group LUID”（订阅者组 LUID）字段。
6. 从菜单中，选择“分析”\>“创建计算字段”。
    
    1. 名称：
        
        Is Group Follow
    2. 计算：
        
        NOT ISNULL(Subscriber Group LUID)
7. 从“数据”LUID窗格中，将“Is Group Follow”（组关注）拖到“标记”卡上的“颜色”。
8. 将“Subscriber Group Name”（订阅者组名称）拖到“标记”卡上的“详细信息”。
    
    > [!TIP]
    > 
    > **提示：**了解哪些用户选择自己关注某个指标，而不是由他人添加的指标，可以帮助确定哪些指标自然受欢迎。
9. 从菜单中，选择“分析”\>“创建计算字段”。
    
    1. 名称：
        
        User Self-Followed
    2. 计算：
        
        NOT \[Is Group Follow\] AND \[Created By User Email\] <> \[Subscriber Email\]
10. 从“数据”窗格中，将“User Self-Followed”（用户自行关注）拖到“标记”卡上的“颜色”。

## 利用您的数据做更多的事情

使用 Tableau Prep，您可以在以下字段上将“订阅”与其他“在线管理见解”数据源连接起来，以便更深入地了解您的站点。如果您要分析来自多个 Tableau Cloud 站点的数据，您还必须在“站点 LUID = 站点 LUID”上进行联接。

- 通过“Subscriber Email = Actor User Name”（订阅者电子邮件 = 参与者用户名）将“Subscriptions”（订阅）联接到“TS Events”（TS 事件

有关详细信息，请参见 Tableau Prep 帮助中的[聚合、联接或合并数据](https://help.tableau.com/current/prep/zh-cn/prep_combine.htm)。

## 数据架构

下表列出了“订阅”数据源中包含的字段。每行数据对应一个订阅和收件人的组合。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>文件夹</th><th>文件名</th><th>类型</th><th>描述</th></tr><tr><td rowspan="5">Content</td><td>Item LUID</td><td>字符串</td><td>订阅中包含的项的 LUID</td></tr><tr><td>Item Type</td><td>字符串</td><td>订阅中包含的项类型，即工作簿或视图。</td></tr><tr><td>Item Name</td><td>字符串</td><td>订阅中包含的项的显示名称</td></tr><tr><td>Item Owner Email</td><td>字符串</td><td>项所有者的电子邮件地址</td></tr><tr><td>Item Hyperlink</td><td>字符串</td><td>站点上项的完整 URL</td></tr><tr><td rowspan="14">Subscription</td><td>Data Conditions</td><td>字符串</td><td>发送订阅的条件，即“始终”或“当数据可用时”</td></tr><tr><td>Has Image Attached</td><td>布尔值</td><td>指示是否在订阅邮件中附加图片</td></tr><tr><td>Has PDF Attached</td><td>布尔值</td><td>指示订阅电子邮件中是否附加了 PDF</td></tr><tr><td>Is Extract Refresh Triggered</td><td>布尔值</td><td>指示与订阅相关的数据提取是否已刷新</td></tr><tr><td>Schedule LUID</td><td>字符串</td><td>计划的 LUID</td></tr><tr><td>Schedule Name</td><td>字符串</td><td>计划的名称</td></tr><tr><td>Subject</td><td>字符串</td><td>订阅的使用者</td></tr><tr><td>Subscription LUID</td><td>字符串</td><td>订阅的 LUID</td></tr><tr><td>Subscription Status</td><td>字符串</td><td>订阅的状态，即“活动”或“挂起”。</td></tr><tr><td>Subscription ID</td><td>数字</td><td>订阅的 ID</td></tr><tr><td>Created At</td><td>日期时间</td><td>订阅s的创建时间 (UTC)</td></tr><tr><td>Created At (Local)</td><td>日期时间</td><td>订阅的创建日期和时间，由时区参数调整。</td></tr><tr><td>Last Sent</td><td>日期时间</td><td>上次发送订阅的日期和时间 (UTC)</td></tr><tr><td>Last Sent (Local)</td><td>日期时间</td><td>上次发送订阅的日期和时间，由时区参数调整。</td></tr><tr><td rowspan="6">User</td><td>Created By User Email</td><td>字符串</td><td>创建订阅的用户的电子邮件地址</td></tr><tr><td>Created By User LUID</td><td>字符串</td><td>创建订阅的用户的 LUID</td></tr><tr><td>Subscriber Email</td><td>字符串</td><td>接收订阅的用户的电子邮件地址</td></tr><tr><td>Subscriber User LUID</td><td>字符串</td><td>接收订阅的用户的 LUID</td></tr><tr><td>Subscriber Group Name</td><td>字符串</td><td>如果用户作为某个组的一部分关注某个指标，则为该组的名称。</td></tr><tr><td>Subscriber Group LUID</td><td>字符串</td><td>如果用户作为某个组的一部分关注某个指标，则为该组的 LUID。</td></tr><tr><td rowspan="6">Schedule</td><td>Day of Month</td><td>字符串</td><td>运行此计划的月份中的某一天</td></tr><tr><td>Day of Week</td><td>字符串</td><td>运行此计划的周中的某一天</td></tr><tr><td>Schedule Type</td><td>字符串</td><td>指示计划是每小时、每天、每周还是每月运行。</td></tr><tr><td>Minute Interval</td><td>字符串</td><td>计划运行的频率（以分钟为单位）。</td></tr><tr><td>Start At Minute</td><td>字符串</td><td>计划将开始的一天中的时间</td></tr><tr><td>End At Minute</td><td>字符串</td><td>计划将结束的一天中的时间</td></tr><tr><td rowspan="6">Task</td><td>Task LUID</td><td>字符串</td><td>任务的 LUID</td></tr><tr><td>Task ID</td><td>数字</td><td>任务的 ID</td></tr><tr><td>Task Type</td><td>字符串</td><td>与此任务关联的后台作业的类型，例如数据提取、订阅或 Bridge 刷新。</td></tr><tr><td>Consecutive Failure Count</td><td>数字</td><td>任务的失败次数</td></tr><tr><td>Historical Queue Time</td><td>数字</td><td>任务排队的时间（以秒为单位）。</td></tr><tr><td>Historical Run Time</td><td>数字</td><td>完成任务所用的时间（以秒为单位）。不包括排队时间。</td></tr><tr><td rowspan="4">-</td><td>Admin Insights Published At</td><td>日期时间</td><td>“在线管理见解”数据源上次发布的日期和时间 (UTC)</td></tr><tr><td>Number of Recipients</td><td>数字</td><td>收件人的不同计数</td></tr><tr><td>Number of Subscriptions</td><td>数字</td><td>订阅的非重复计数</td></tr><tr><td>Timezone</td><td>字符串</td><td>指定显示日期的时区。该字段表示一个整数值，用于确定与 UTC 偏移的小时数。它没有考虑夏令时调整。</td></tr></tbody></table>