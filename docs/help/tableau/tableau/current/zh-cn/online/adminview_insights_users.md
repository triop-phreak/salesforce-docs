---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c9c53fc2829f32489b4874f4dd1ca6717d8d97bf60628a0a583b82a9c26b40a
title: “TS 用户”数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/adminview_insights_users.md
canonical_url: https://help.tableau.com/current/online/zh-cn/adminview_insights_users.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c87a8e3de8a9e555e53eebfe6ec7c6777e8b8faea90cff032af263f969c459ae
description: Build custom views from the TS Users data source covering site roles, licenses, and product usage.
---
[跳转到主要内容](#main-content)

# “TS 用户”数据源

TS 用户包含用户相关数据，例如剩余许可证、站点角色以及用户拥有的工作簿。从 2023 年 5 月开始，TS 用户包含 Tableau Desktop、Tableau Prep、Web 制作和站点角色特定功能的产品激活和使用数据。

如果用户的站点角色更改为未许可，他们的信息仍保留在“TS 用户”数据源中。然而，当从站点中移除用户时，他们的信息也会在 36 小时内从“TS 用户”中移除。

## 创建自定义视图

如果您是站点管理员或被授予“在线管理见解”项目访问权限的用户，您可以使用“Web 制作”直接从 Tableau Cloud 中访问“在线管理见解”数据源，或通过 Tableau Desktop 访问。有关连接到‘在线管理见解’数据源的详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

### 示例：有多少许可证正在使用？

使用以下步骤创建显示已使用许可证数量的视图。

1. 连接到“TS 用户”数据源。
2. 从“数据”窗格中，将“Measure Names”（度量名称）拖到“行”功能区，并将“Measure Values”（度量值）拖到“列”功能区。
3. 在“行”功能区中右键单击“Measure Names”（度量名称）字段，并选择“显示筛选器”。
4. 单击“Measure Names”（度量名称）筛选器下拉菜单，并选择“自定义”\>“显示应用按钮”。
5. 在筛选器中，选中“Total Allowed Licenses”（允许的许可证总数）和“Total Occupied Licenses”（占用的许可证总数）复选框，然后单击“应用”。

## 利用您的数据做更多的事情

使用 Tableau Prep，您可以在以下字段上将“TS 用户”与其他“在线管理见解”数据源连接起来，以便更深入地了解您的站点。如果您要分析来自多个 Tableau Cloud 站点的数据，您还必须在“站点 LUID = 站点 LUID”上进行联接。

- 在“用户 LUID = 用户 LUID”上将 TS 用户联接到组
- 在“用户 ID = 演员用户 ID”上将 TS 用户联接到 TS 事件
- 在“用户电子邮件 = 所有者电子邮件”或“用户电子邮件 = 项父项目所有者电子邮件”上将 TS 用户联接到站点内容

有关详细信息，请参见 Tableau Prep 帮助中的[聚合、联接或合并数据](https://help.tableau.com/current/prep/zh-cn/prep_combine.htm)。

## 数据架构

下表列出了“TS 用户”数据源中包含的字段。每行数据对应 Tableau Cloud 站点上的唯一用户。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>文件夹</th><th>文件名</th><th>类型</th><th>描述</th></tr><tr><td rowspan="9">License Utilization</td><td>Allowed Creators</td><td>数字</td><td>允许的 Creator 许可证总数</td></tr><tr><td>Allowed Explorers</td><td>数字</td><td>已购买的 Explorer 许可证总数</td></tr><tr><td>Allowed Viewers</td><td>数字</td><td>购买的 Viewer（查看者）许可证总数</td></tr><tr><td>Occupied Creator Licenses</td><td>计算字段</td><td>已占用 Creator 许可证的数量</td></tr><tr><td>Occupied Explorer Licenses</td><td>计算字段</td><td>已占用的 Explorer 许可证数量</td></tr><tr><td>Occupied Viewer Licenses</td><td>计算字段</td><td>已占用的 Viewer（查看者）许可证数量</td></tr><tr><td>Total Allowed Licenses</td><td>数字</td><td><p>允许的许可证总数</p></td></tr><tr><td>Total Occupied Licenses</td><td>计算字段</td><td>已占用的许可证总数</td></tr><tr><td>Total Remaining Licenses</td><td>计算字段</td><td>剩余许可证总数</td></tr><tr><td rowspan="3">Site</td><td>Site Luid</td><td>字符串</td><td>与用户关联的站点的 LUID。主要用于引用 Tableau Server API 中的站点。</td></tr><tr><td>Site Name</td><td>字符串</td><td>Tableau Cloud 站点的名称</td></tr><tr><td>Site Version</td><td>字符串</td><td>托管您的站点的 Tableau Cloud pod 上运行的 Tableau Server 版本</td></tr><tr><td rowspan="4">Traffic to Content - Historical</td><td>Total Traffic - Data Sources</td><td>数字</td><td><p>用户数据源被访问的总次数</p></td></tr><tr><td>Total Traffic - Views</td><td>数字</td><td>用户视图被访问的总次数</td></tr><tr><td>Unique Visitors - Data Sources</td><td>数字</td><td><p>访问用户数据源的唯一用户数</p></td></tr><tr><td>Unique Visitors - Views</td><td>数字</td><td>访问过该用户视图的唯一用户数</td></tr><tr><td rowspan="8">User</td><td>User Creation Date</td><td>日期时间</td><td>用户帐户的创建日期和时间 (UTC)</td></tr><tr><td>User Email</td><td>字符串</td><td>与用户帐户关联的电子邮件地址</td></tr><tr><td>User Friendly Name</td><td>字符串</td><td>与用户帐户关联的用户友好名称</td></tr><tr><td>User ID</td><td>数字</td><td>用户的内部 ID</td></tr><tr><td>User License Type</td><td>字符串</td><td><p>与用户关联的基于用户的许可证：Viewer（查看者）、Explorer 或 Creator。</p></td></tr><tr><td>User LUID</td><td>字符串</td><td>用户的 LUID。主要用于在 Tableau Server API 中引用用户</td></tr><tr><td>User Name</td><td>字符串</td><td>与用户帐户关联的用户名。</td></tr><tr><td>User Site Role</td><td>字符串</td><td>用户的站点角色。确定用户可在站点上具有的最高访问权限级别。</td></tr><tr><td rowspan="4">User Activity - Historical</td><td>Access Events - Data Sources</td><td>数字</td><td>用户访问已发布数据源的次数。</td></tr><tr><td>Access Events - Views</td><td>数字</td><td>用户访问视图的次数。</td></tr><tr><td>Publish Events - Data Sources</td><td>数字</td><td>用户发布数据源的次数。</td></tr><tr><td>Publish Events - Workbooks</td><td>数字</td><td>用户发布工作簿的次数。</td></tr><tr><td rowspan="13">User Activity - Most Recent Event</td><td>Data Source - Last Access Date</td><td>日期时间</td><td>用户上次访问已发布数据源的日期和时间 (UTC)</td></tr><tr><td>Data Source - Last Publish Date</td><td>日期时间</td><td>用户上次发布已发布数据源的日期和时间 (UTC)</td></tr><tr><td>Last Login Date</td><td>日期时间</td><td>用户上次登录的日期和时间 (UTC)。</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - Last Access Date</td><td>日期时间</td><td>用户上次从 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 连接到 Tableau Cloud 的日期和时间 (UTC)。仅在使用基于登录名的许可证管理 (LBLM) 激活 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 时记录。</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - Last Access Date (Local)</td><td>日期时间</td><td>用户上次从 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 连接到 Tableau Cloud 的日期和时间，由时区参数调整。仅在使用基于登录名的许可证管理 (LBLM) 激活 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 时记录。</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> - 最新产品版本</td><td>字符串</td><td>上次用于连接到 Tableau Cloud 的 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 版本。仅在使用基于登录名的许可证管理 (LBLM) 激活 <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> 时记录。</td></tr><tr><td>Tableau Prep - Last Access Date</td><td>日期时间</td><td>用户上次从 Tableau Prep 连接到 Tableau Cloud 的日期和时间 (UTC)。仅在使用基于登录名的许可证管理 (LBLM) 激活 Tableau Prep 时记录。</td></tr><tr><td>Tableau Prep - Last Access Date (Local)</td><td>日期时间</td><td>用户上次从 Tableau Prep 连接到 Tableau Cloud 的日期和时间，由时区参数调整。仅在使用基于登录名的许可证管理 (LBLM) 激活 Tableau Prep 时记录。</td></tr><tr><td>Tableau Prep - Last Product Version</td><td>字符串</td><td>上次用于连接到 Tableau Cloud 的 Tableau Prep 的版本。仅在使用基于登录名的许可证管理 (LBLM) 激活 Tableau Prep 时记录。</td></tr><tr><td>View - Last Access Date</td><td>日期时间</td><td>用户上次访问视图的日期和时间 (UTC)。</td></tr><tr><td>Web Authoring - Last Access Date</td><td>日期时间</td><td>用户上次访问 Web 制作环境的日期和时间 (UTC)。</td></tr><tr><td>Web Authoring - Last Access Date (Local)</td><td>日期时间</td><td>用户上次访问 Web 制作环境的日期和时间，由时区参数调整。</td></tr><tr><td>Web Authoring - Last Publish Date</td><td>日期时间</td><td>用户上次发布工作簿的日期和时间 (UTC)</td></tr><tr><td rowspan="7">User Content</td><td>Certified Data Sources</td><td>数字</td><td>用户拥有的经过认证的数据源的数量。</td></tr><tr><td>Data Sources</td><td>数字</td><td>用户拥有的已发布数据源数量</td></tr><tr><td>Projects</td><td>数字</td><td>用户拥有的项目数量。</td></tr><tr><td>Size of Data Sources (MB)</td><td>数字</td><td>用户拥有的所有已发布数据源的总大小 (MB)。</td></tr><tr><td>Size of Workbooks (MB)</td><td>数字</td><td>用户拥有的所有工作簿的总大小 (MB)。</td></tr><tr><td>Views</td><td>数字</td><td>用户拥有的视图数量。</td></tr><tr><td>Workbooks</td><td>数字</td><td>用户拥有的工作簿数量。</td></tr><tr><td rowspan="2">User Metrics</td><td>Days Since Last Login</td><td>数字</td><td>自用户上次登录以来的天数。</td></tr><tr><td>User Account Age</td><td>数字</td><td>用户帐户创建后的天数</td></tr><tr><td>-</td><td>Admin Insights Published At</td><td>日期时间</td><td>“在线管理见解”数据源上次发布的日期和时间 (UTC)</td></tr></tbody></table>