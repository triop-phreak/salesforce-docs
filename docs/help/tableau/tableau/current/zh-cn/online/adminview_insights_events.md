---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a4e4640a68992ff9e80fb99af0af365c6bf5aa482e2c7e1079366af33e957dfc
title: “TS 事件”数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/adminview_insights_events.md
canonical_url: https://help.tableau.com/current/online/zh-cn/adminview_insights_events.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ceb25d9546230c74011cc62bec2d8ca3659d2bf34f8782d068447acf6c20256a
description: Build custom views from the TS Events audit data source covering sign-in, publishing, and view access.
---
[跳转到主要内容](#main-content)

# “TS 事件”数据源

TS 事件充当主审核数据源。它包含有关站点上发生的各种事件的数据，包括登录、发布和访问的视图。

## 创建自定义视图

如果您是站点管理员或被授予“在线管理见解”项目访问权限的用户，您可以使用“Web 制作”直接从 Tableau Cloud 中访问“在线管理见解”数据源，或通过 Tableau Desktop 访问。有关连接到‘在线管理见解’数据源的详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

### 示例：哪些视图最常用？

使用以下步骤创建一个视图，其中显示站点上最常用的视图。

1. 连接到“TS 事件”数据源。
2. 从“数据”窗格中，将“Item Name”（项名称）拖到“行”功能区，并将“Number of Events”（事件数）拖到“列”功能区。
3. 从“数据”窗格中，将“Item Type”（项类型）拖到“筛选器”功能区，然后选中“视图”复选框。

## 利用您的数据做更多的事情

使用 Tableau Prep，您可以在以下字段上将 TS 事件与其他“在线管理见解”数据源连接起来，以便更深入地了解您的站点。如果您要分析来自多个 Tableau Cloud 站点的数据，您还必须在“站点 LUID = 站点 LUID”上进行联接。

- 在“参与者用户 ID = 用户 ID”上将 TS 事件联接到 TS 用户
- 在“项 ID = 项 ID”和“项类型 = 项类型”上将 TS 事件联接到站点内容

有关详细信息，请参见 Tableau Prep 帮助中的[聚合、联接或合并数据](https://help.tableau.com/current/prep/zh-cn/prep_combine.htm)。

## 数据架构

下表列出了“TS 事件”数据源中包含的字段。每行数据与 Tableau Cloud 站点上发生的单个事件相关。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>文件夹</th><th>文件名</th><th>类型</th><th>描述</th></tr><tr><td rowspan="5">Who Acted</td><td>Actor License Role</td><td>字符串</td><td>发起事件的用户的许可证角色； Creator、Explorer 或 Viewer（查看者）之一。</td></tr><tr><td>Actor Site Role</td><td>字符串</td><td>启动事件的用户的站点角色</td></tr><tr><td>Actor User Id</td><td>数字</td><td>启动事件的用户的用户 ID。</td></tr><tr><td>Actor User Name</td><td>字符串</td><td>启动事件的用户的电子邮件地址</td></tr><tr><td>Target User Id</td><td>数字</td><td>事件目标用户的用户 ID。</td></tr><tr><td rowspan="14">What Was Acted Upon</td><td>Historical Item Name</td><td>字符串</td><td>执行事件时针对其执行事件的数据源或工作簿的名称。</td></tr><tr><td>Historical Item Repository Url</td><td>字符串</td><td><p>针对其执行事件的数据源、工作簿或视图的唯一 URL 样式路径。</p><p>此值保留了事件执行期间某一项的历史路径。</p></td></tr><tr><td>Historical Project Name</td><td>字符串</td><td>发生事件的项目名称，与事件发生时的名称一致。</td></tr><tr><td>Item Id</td><td>数字</td><td>针对其执行事件的数据源、工作簿或视图的 ID。</td></tr><tr><td>Item LUID</td><td>字符串</td><td>针对其执行事件的数据源、工作簿或视图的 LUID。</td></tr><tr><td>Item Type</td><td>字符串</td><td>如果事件针对内容执行，则值为数据源、工作簿或视图。如果事件不是针对内容执行的，则项类型将为 NULL。</td></tr><tr><td>Item Name</td><td>字符串</td><td><p>订阅中包含的项的显示名称。</p><p>针对其执行事件的数据源或工作簿的当前名称。</p></td></tr><tr><td>Item Owner Email</td><td>字符串</td><td><p>项所有者的电子邮件地址。</p><p>当前拥有执行事件的视图、数据源或工作簿的用户的电子邮件。</p></td></tr><tr><td>Item Owner Id</td><td>数字</td><td>当前拥有执行事件的视图、数据源或工作簿的用户的 ID。</td></tr><tr><td>Item Repository Url</td><td>字符串</td><td><p>针对其执行事件的数据源、工作簿或视图的唯一 URL 样式路径。</p><p>此值描述了项可用的当前路径。如果事件不是针对上面列出的三个项目之一执行的，或者该项已被删除，则它将为 NULL。</p></td></tr><tr><td>Project Name</td><td>字符串</td><td>如果事件针对内容执行，则为发生事件的项目的当前名称。</td></tr><tr><td>Site Luid</td><td>字符串</td><td>发生事件的站点的 Luid</td></tr><tr><td>Site Name</td><td>字符串</td><td>发生事件的站点的名称</td></tr><tr><td>Workbook Name</td><td>字符串</td><td>执行事件时针对其执行事件的工作簿的名称。</td></tr><tr><td rowspan="5">What Action Was Taken</td><td>Event Date</td><td>日期时间</td><td>相关事件发生的日期和时间 (UTC)。</td></tr><tr><td>Event Date (local)</td><td>日期时间</td><td><p>相关事件发生的日期和时间，根据您设置的时区参数进行调整。</p><p><b>注意：</b>对于较旧的数据，如果您的时区使用夏令时，那么这样的简单调整将是不准确的。</p></td></tr><tr><td>Event Id</td><td>数字</td><td>事件的唯一标识符。</td></tr><tr><td>Event Name</td><td>字符串</td><td>发生的特定事件的名称。</td></tr><tr><td>Event Type</td><td>字符串</td><td>事件分组为动作类型，例如“创建”、“访问”、“更新”和“删除”。</td></tr><tr><td rowspan="3">-</td><td>Admin Insights Published At</td><td>日期时间</td><td>“在线管理见解”数据源上次发布的日期和时间 (UTC)</td></tr><tr><td>Count of Distinct Actors</td><td>计算字段</td><td>代表唯一参与者（发起事件的用户）计数的度量。</td></tr><tr><td>Number of Events</td><td>计算字段</td><td>表示事件总数的度量</td></tr></tbody></table>