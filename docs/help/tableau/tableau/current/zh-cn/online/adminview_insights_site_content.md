---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a769142f851f2d321f6130b025c810194cde80b4e4a0ab9932fdf2283d956fa
title: “站点内容”数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/adminview_insights_site_content.md
canonical_url: https://help.tableau.com/current/online/zh-cn/adminview_insights_site_content.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3267dacf610e1f0637d77aa045039dede6434f7860b54e91cdbb29ba3804fc1c
description: Build custom views from the Site Content data source for governance of projects, data sources, and views.
---
[跳转到主要内容](#main-content)

# “站点内容”数据源

“站点内容”数据源提供有关站点上的项目、数据源、流程、工作簿和视图的基本管控信息。提供的关于内容项的数据对于其项类型可能是唯一的。具有唯一字段的项类型位于标题与其项类型相对应的文件夹中。

从 2023 年 12 月开始，站点内容数据源包括您站点的 Tableau Pulse 信息。创建视图时，您可以在“指标”文件夹中找到专用于 Tableau Pulse 的字段。

**注意：**连接到站点内容数据源的用户将看到有关站点上所有内容项的数据，无论为每个项设置的权限如何。如果您计划分发给非管理用户，请记住这一点。

## 创建自定义视图

如果您是站点管理员或被授予“在线管理见解”项目访问权限的用户，您可以使用“Web 制作”直接从 Tableau Cloud 中访问“在线管理见解”数据源，或通过 Tableau Desktop 访问。有关连接到‘在线管理见解’数据源的详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

### 示例：站点已发布数据源中有多少百分比通过了认证？

使用以下步骤创建一个视图，其中显示站点上已认证的已发布数据源的百分比。

1. 连接到“站点内容”数据源。
2. 从“数据”窗格中，将“Migrated Data (Count)”（已迁移数据(计数)）拖到“列”功能区。
3. 从“数据”窗格中，将“Data Source Content Type”（数据源内容类型）拖到“筛选器”功能区，清除“全部”复选框，然后选中“已发布”复选框。
4. 从“数据”窗格中，将“Data Source Certified”（已认证数据源）拖到“标记”卡上的“颜色”。
5. 右键单击“列”功能区中的“CNT (Migrated Data)”（CNT (已迁移数据)）字段，然后选择“快速表计算”\>“总计百分比” 。

### 示例：如何按标记查看内容？

使用以下步骤创建一个视图，其中显示站点上的已标记内容。

1. 连接到“站点内容”数据源。
2. 创建一个包含您要搜索的标记值的参数。该参数将在计算字段中使用。有关如何创建参数的详细信息，请参见 Tableau Desktop 和 Web 制作帮助中的[创建参数](https://help.tableau.com/current/pro/desktop/zh-cn/parameters_create.htm)。
3. 从工具栏中，单击“分析”\>“创建计算字段”。
    
    1. 使用此计算仅返回参数值与整个标记匹配的内容。
        
        1. 名称：
            
            Tag Filter (Exact)
        2. 计算：
            
            CONTAINS(\[Tags\], "||" + <Your\_Parameter> + "||")
            
            **注意：**所有标记都合并为一个字符串，并由双管道 (||) 字符分隔。
    2. 使用此计算返回参数值出现在 \[Tags\] 字符串中任何位置的内容。
        
        1. 名称：
            
            Tag Filter (Wildcard)
        2. 计算：
            
            CONTAINS(\[Tags\], <Your\_Parameter>)
4. 从“数据”窗格中，将计算拖到“筛选器”功能区。

## 利用您的数据做更多的事情

使用 Tableau Prep，您可以将站点内容与以下字段上的其他“在线管理见解”数据源联接，以便更深入地了解您的站点。如果您要分析来自多个 Tableau Cloud 站点的数据，您还必须在“站点 LUID = 站点 LUID”上进行联接。

- 在“项 ID = 项 ID”和“项类型 = 项类型”上将站点内容联接到 TS 事件
- 在“所有者电子邮件 = 用户电子邮件”或“所有者电子邮件 = 项父项目所有者电子邮件”上将站点内容联接到 TS 用户

有关详细信息，请参见 Tableau Prep 帮助中的[聚合、联接或合并数据](https://help.tableau.com/current/prep/zh-cn/prep_combine.htm)。

## 数据架构

下表列出了“站点内容”数据源中包含的字段。每行数据对应一个唯一的内容项，其中项目 LUID 是 Tableau Cloud 站点中内容的唯一标识符。

**注意：**“站点内容”数据源不包括虚拟连接信息。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>文件夹</th><th>文件名</th><th>类型</th><th>描述</th></tr><tr><td rowspan="3">Data Source</td><td>Data Source Content Type</td><td>字符串</td><td>指示数据源是已发布还是已嵌入。对于任何非数据源的项都将为 NULL。</td></tr><tr><td>Data Source Database Type</td><td>字符串</td><td>数据库连接的类型（即 mysql、postgres、sqlproxy 等）。对于任何非数据源的项都将为 NULL。</td></tr><tr><td>Data Source Is Certified</td><td>布尔值</td><td>数据源是否为认证数据源。对于任何非数据源的项都将为 NULL。</td></tr><tr><td rowspan="14">Dates</td><td>Created At</td><td>日期时间</td><td>创建项的日期和时间 (UTC)。</td></tr><tr><td>Created At (Local)</td><td>日期时间</td><td>创建项的日期和时间，由时区参数调整。</td></tr><tr><td>Extracts Incremented At</td><td>日期时间</td><td>数据源增量刷新的日期和时间 (UTC)。仅适用于增量刷新。</td></tr><tr><td>Extracts Incremented At (Local)</td><td>日期时间</td><td>数据源增量刷新的日期和时间，由时区参数调整。</td></tr><tr><td>Extracts Refreshed At</td><td>日期时间</td><td>数据源上次刷新的日期和时间 (UTC)。仅适用于完全数据提取刷新。</td></tr><tr><td>Extracts Refreshed At (Local)</td><td>日期时间</td><td>数据源上次刷新的日期和时间，由时区参数调整。</td></tr><tr><td>First Published At</td><td>日期时间</td><td>项首次发布的日期和时间 (UTC)。</td></tr><tr><td>First Published At (Local)</td><td>日期时间</td><td>项首次发布的日期和时间，由您设置的时区参数调整。</td></tr><tr><td>Last Accessed At</td><td>日期时间</td><td>通过访问视图或连接数据源，上次访问项的日期和时间 (UTC)。</td></tr><tr><td>Last Accessed At (Local)</td><td>日期时间</td><td>通过访问视图或连接数据源，上次访问项的日期和时间，由您设置的时区参数调整。</td></tr><tr><td>Last Published At</td><td>日期时间</td><td>项上次发布的日期和时间 (UTC)。</td></tr><tr><td>Last Published At (Local)</td><td>日期时间</td><td>项上次发布的日期和时间，由您设置的时区参数调整。</td></tr><tr><td>Updated At</td><td>日期时间</td><td>项上次更新的日期和时间 (UTC)。</td></tr><tr><td>Updated At (Local)</td><td>日期时间</td><td>项上次更新的日期和时间，由您设置的时区参数调整。</td></tr><tr><td rowspan="2">Hyperlinks</td><td>Item Hyperlink</td><td>字符串</td><td>站点上项的完整 URL。（对于创建项的超链接很有用）。</td></tr><tr><td>Site Hyperlink</td><td>字符串</td><td>Tableau Cloud 站点的根 URL</td></tr><tr><td rowspan="17">Item</td><td>Description</td><td>字符串</td><td>项的文字描述。对于视图项将为 NULL。</td></tr><tr><td>Has Incremental Extract</td><td>布尔值</td><td>是否可以对此工作簿或数据源执行增量提取。</td></tr><tr><td>Has Refresh Scheduled</td><td>布尔值</td><td>工作簿或数据源是否按计划刷新数据提取。</td></tr><tr><td>Has Refreshable Extract</td><td>布尔值</td><td><p>工作簿或数据源是否有可刷新的数据提取。</p><p>（例如：通过 REST API 发布的 .hyper 文件无法从 Tableau Cloud 刷新，因此这些数据提取将被标记为 False）</p></td></tr><tr><td>Is Data Extract</td><td>布尔值</td><td>工作簿或数据源是否包含数据提取。</td></tr><tr><td>Item ID</td><td>数字</td><td>项的 ID。ID 在每个项类型和站点内都是唯一的。</td></tr><tr><td>Item LUID</td><td>字符串</td><td>项的 LUID。LUID 在每个项类型和站点内都是唯一的。主要用于通过 REST API 引用内容。</td></tr><tr><td>Item Name</td><td>字符串</td><td>项的显示名称。</td></tr><tr><td>Item Parent Project ID</td><td>数字</td><td>包含该项（例如工作簿或数据源）的父项目的项 ID。此项的父项目的项 ID。（例如：工作簿所在项目的项 ID。）</td></tr><tr><td>Item Parent Project Level</td><td>字符串</td><td>此项的父项目的项目级别。（例如：工作簿所在项目的项目级别。）</td></tr><tr><td>Item Parent Project Name</td><td>字符串</td><td>项的父项目的名称。例如，工作簿所在项目的项名称。</td></tr><tr><td>Item Parent Project Owner Email</td><td>字符串</td><td>父项目所有者的电子邮件地址</td></tr><tr><td>Item Revision</td><td>数字</td><td>项的修订号</td></tr><tr><td>Item Type</td><td>字符串</td><td>此内容所属的项的类型。数据源、流程、项目、视图或工作簿。</td></tr><tr><td>Owner Email</td><td>字符串</td><td>项所有者的电子邮件地址</td></tr><tr><td>标记</td><td>字符串</td><td>应用于该项的标记列表。所有标记都合并为一个字符串，并由双管道 (||) 字符分隔。</td></tr><tr><td>Top Parent Project Name</td><td>字符串</td><td><p>项的顶级父项目的名称。例如，此项的项目分层结构中项目级别 0 处的项目的项名称。对于顶层项目将为 NULL。</p></td></tr><tr><td rowspan="4">-</td><td>Size (bytes)</td><td>数字</td><td>以字节为单位的项大小（对于 GB ÷1,000,000,000）</td></tr><tr><td>Size (MB)</td><td>数字</td><td>以 MB 为单位的项大小（对于 GB ÷1,000）</td></tr><tr><td>Total Size (bytes)</td><td>数字</td><td>以字节为单位的项总大小（对于 GB ÷1,000,000,000）</td></tr><tr><td>Total Size (MB)</td><td>数字</td><td>以 MB 为单位的项总大小（对于 GB ÷ 1,000）</td></tr><tr><td rowspan="7">Metric</td><td>Adjustable Filter Options</td><td>字符串</td><td>作为可调筛选器选项添加到指标定义中的字段，或在指标上选择的筛选器选项。</td></tr><tr><td>Has Definition Filters</td><td>字符串</td><td>是否应用了定义筛选器。</td></tr><tr><td>Metric Definition Aggregation</td><td>字符串</td><td>正在跟踪的度量的聚合。</td></tr><tr><td>Metric Definition Data Source ID</td><td>字符串</td><td>指标定义所连接的数据源</td></tr><tr><td>Metric Definition ID for Related Metric</td><td>字符串</td><td>指标所关联的定义</td></tr><tr><td>Metric Definition Number Format</td><td>字符串</td><td>指标值的格式</td></tr><tr><td>Metric Time Granularity</td><td>字符串</td><td>数据汇总的详细级别</td></tr><tr><td rowspan="5">Project</td><td>Controlled Permissions Enabled</td><td>布尔值</td><td>项目的资产权限设置。当为真时，项目权限被锁定，资产继承项目权限规则。</td></tr><tr><td>Controlling Permissions Project LUID</td><td>字符串</td><td>控制嵌套项目权限的项目的 LUID</td></tr><tr><td>Controlling Permissions Project Name</td><td>字符串</td><td>控制嵌套项目权限的项目的名称</td></tr><tr><td>Nested Projects Permissions Enabled</td><td>布尔值</td><td>嵌套项目的资产权限设置。当为真时，嵌套项目权限被锁定，并且资产从父项目继承权限规则。</td></tr><tr><td>Project Level</td><td>数字</td><td>项目在其分层结构中的级别。每级值增加 1：0 = 顶级项目，1 = 其父级是顶级项目的项目，2 = 其父级的父级是顶级项目的项目，依此类推。对于任何非项目项，该值都是 NULL。</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>字符串</td><td>与用户关联的站点的 LUID。主要用于在 REST API 中引用站点。</td></tr><tr><td>Site Name</td><td>字符串</td><td>Tableau Cloud 站点的名称</td></tr><tr><td>-</td><td>Storage Quota (bytes)</td><td>数字</td><td>Tableau Cloud 站点的存储容量（以字节为单位）。</td></tr><tr><td rowspan="4">View</td><td>View Title</td><td>字符串</td><td>视图的标题。对于非视图的项，该值为 NULL。</td></tr><tr><td>View Type</td><td>字符串</td><td>视图的类型。故事、仪表板或工作表。对于非视图的项，该值为 NULL。</td></tr><tr><td>View Workbook ID</td><td>数字</td><td>视图的父工作簿的 ID。主要用于超链接和 REST API。对于非视图的项，该值为 NULL。</td></tr><tr><td>View Workbook Name</td><td>字符串</td><td>视图的父工作簿的显示名称。对于非视图的项，该值为 NULL。</td></tr><tr><td>Workbook</td><td>Workbook Shows Sheets As Tabs</td><td>布尔值</td><td>工作簿的工作表是否显示为标签。对于非工作簿的项，该值为 NULL。</td></tr><tr><td rowspan="2">-</td><td>Admin Insights Published At</td><td>日期时间</td><td>“在线管理见解”数据源上次发布的日期和时间 (UTC)</td></tr><tr><td>Timezone</td><td>字符串</td><td>指定显示日期的时区。该字段表示一个整数值，用于确定与 UTC 偏移的小时数。它没有考虑夏令时调整。</td></tr></tbody></table>