---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f1fcc13c9042bd3e4d19ab0a65864c7852d97bf51b5406105b5155add83ccfe0
title: “可视化项加载时间”数据源。
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/adminview_insights_viz_load_times.md
canonical_url: https://help.tableau.com/current/online/zh-cn/adminview_insights_viz_load_times.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a92e0589e5c777dad101429d4905e3a775e20d8d0b699e01ac5793a16415fe56
description: Build custom views from the Viz Load Times data source to analyze how long site views take to load.
---
[跳转到主要内容](#main-content)

# “可视化项加载时间”数据源。

可视化项加载时间包含您站点上视图的加载时间信息，以帮助内容作者更好地了解加载视图时的用户体验。

## 创建自定义视图

如果您是站点管理员或被授予“在线管理见解”项目访问权限的用户，您可以使用“Web 制作”直接从 Tableau Cloud 中访问“在线管理见解”数据源，或通过 Tableau Desktop 访问。有关连接到‘在线管理见解’数据源的详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

### 示例：哪些视图加载时间最长？

使用以下步骤创建显示加载时间的视图，帮助确定哪些视图的加载时间最长。

1. 连接到“可视化项加载时间”数据源。
2. 从“数据”窗格中，将“Item Name”（项名称）拖到“行”功能区，并将“Duration”（持续时间）拖到“列”功能区。
3. 从“数据”窗格中，将“Status Code Type”（状态代码类型）拖到“筛选器”功能区，然后选中“Success”（成功）复选框。
4. 在“列”功能区中，右键单击“维度”并选择“度量(计数)”\>“中值”。

## 利用您的数据做更多的事情

使用 Tableau Prep，您可以在以下字段上将“可视化项加载时间”与其他“在线管理见解”数据源连接起来，以便更深入地了解您的站点。如果您要分析来自多个 Tableau Cloud 站点的数据，您还必须在“站点 LUID = 站点 LUID”上进行联接。

- 在“项目存储库 URL = 项目存储库 URL”上将可视化项加载时间联接到 TS 事件和站点内容
- 在“项目类型 = 项目类型”上将可视化项加载时间联接到 TS 事件和站点内容

有关详细信息，请参见 Tableau Prep 帮助中的[聚合、联接或合并数据](https://help.tableau.com/current/prep/zh-cn/prep_combine.htm)。

## 数据架构

下表列出了“可视化项加载时间”数据源中包含的字段。每行数据对应一个内容项的请求和加载时长（以秒为单位）。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>文件夹</th><th>文件名</th><th>类型</th><th>描述</th></tr><tr><td rowspan="6">Item</td><td>Item Hyperlink</td><td>字符串</td><td>站点上项的完整 URL</td></tr><tr><td>Item Luid</td><td>字符串</td><td>所请求项（数据源或视图）的 LUID。</td></tr><tr><td>Item Name</td><td>字符串</td><td>项的显示名称。</td></tr><tr><td>Item Owner Email</td><td>字符串</td><td>项所有者的电子邮件地址</td></tr><tr><td>Item Repository URL</td><td>字符串</td><td>与请求相关的项（数据源或视图）的唯一名称，派生自名称中的 ASCII 字符，可在 URL 中使用以引用该项。</td></tr><tr><td>Item Type</td><td>字符串</td><td>项的类型，可以是数据源或视图。</td></tr><tr><td rowspan="2">Project</td><td>Project Name</td><td>字符串</td><td><p>包含项的项目的名称。</p></td></tr><tr><td>Project Owner User Name</td><td>字符串</td><td>项目所有者的电子邮件地址</td></tr><tr><td rowspan="7">Request</td><td>HTTP Request URI</td><td>字符串</td><td>请求 URI</td></tr><tr><td>HTTP User Agent</td><td>字符串</td><td>客户端提供的代理字符串</td></tr><tr><td>Request ID</td><td>字符串</td><td>请求的主键</td></tr><tr><td>Request Time</td><td>日期时间</td><td>请求开始的日期和时间 (UTC)。</td></tr><tr><td>Request Time (local)</td><td>日期时间</td><td>请求开始的日期和时间，由时区参数调整。</td></tr><tr><td>Status Code</td><td>数字</td><td>返回到客户端的状态</td></tr><tr><td>Status Code Type</td><td>字符串</td><td>状态代码的类型。值 1 = 信息响应，2 = 成功，3 = 重定向，4 = 客户端错误，5 = 服务器错误。</td></tr><tr><td rowspan="2">Workbook</td><td>Workbook Name</td><td>字符串</td><td>对于视图，为包含所请求项的父工作簿的名称。</td></tr><tr><td>Workbook Owner User Name</td><td>字符串</td><td>对于视图，为包含所请求项的父工作簿所有者的电子邮件地址。</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>日期时间</td><td>“在线管理见解”数据源上次发布的日期和时间 (UTC)</td></tr><tr><td>Timezone</td><td>字符串</td><td>指定显示日期的时区。该字段表示一个整数值，用于确定与 UTC 偏移的小时数。它没有考虑夏令时调整。</td></tr></tbody></table>