---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15d1de33f03b3727e940457e11385fbc0352443d4eb6fc70b1a5a52155ae1713
title: “令牌”数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/adminview_insights_tokens.md
canonical_url: https://help.tableau.com/current/online/zh-cn/adminview_insights_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4085abde352f29d9d0625caa1c7e17d6a182209e10c3f039e562bccac9ec70c9
description: Build custom views from the Tokens data source to monitor PAT, refresh, and OAuth token expiration.
---
[跳转到主要内容](#main-content)

# “令牌”数据源

令牌包含有关站点上活动的、未过期的用户令牌的信息，包括个人访问令牌 (PAT)、刷新令牌和 OAuth 令牌。站点管理员可以通过数据源监控令牌的使用情况和过期情况，根据需要轮换必要的令牌。

数据源中包含以下标记：

- **OAuth 数据库** - 管理用于 OAuth 连接的访问令牌。令牌在 Tableau Cloud 用户将其删除或数据提供程序撤销它之前一直有效。有关详细信息，请参见 [OAuth 连接](https://help.tableau.com/current/online/zh-cn/protected_auth.htm)。
- **OAuth 客户端** - 管理连接的客户端（例如 Tableau Desktop 和 Tableau Prep）使用的刷新令牌。有关详细信息，请参见[从连接的客户端中访问站点](https://help.tableau.com/current/online/zh-cn/to_connected_clients.htm)。
- **个人访问令牌 (PAT)** - 管理用于登录 Tableau Cloud 的长期身份验证令牌，例如使用 Tableau REST API 创建的自动化脚本和任务。有关详细信息，请参见[个人访问令牌](https://help.tableau.com/current/online/zh-cn/security_personal_access_tokens.htm)。

站点管理员可以随时通过取消使用不需要的令牌的用户许可来快速撤销令牌。需要注意的是，当用户重新获得许可时必须创建新的令牌。有关移除或撤销特定类型令牌的步骤，请点击上一节中的链接。

## 创建自定义视图

如果您是站点管理员或被授予“在线管理见解”项目访问权限的用户，您可以使用“Web 制作”直接从 Tableau Cloud 中访问“在线管理见解”数据源，或通过 Tableau Desktop 访问。有关连接到‘在线管理见解’数据源的详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

### 示例： OAuth 数据库令牌上次更新是什么时候？

使用以下步骤创建一个视图，用于测量 OAuth 数据库令牌的最后更新时间以及组织内的令牌轮换合规性。

1. 连接到“令牌”数据源。
2. 从“数据”窗格中，将“令牌类型”拖到“筛选器”功能区。选择“OAuth 数据库”，并单击“确定”。
3. 将“数据库类型” 、 “数据库用户名”和“上次更新时间”拖到“行”功能区。
4. 在“行”功能区上，右键单击“上次更新时间” ，然后从上下文菜单中选择“确切日期” 。将字段从连续更改为离散。
5. 从菜单中，选择“分析”\>“创建计算字段”。
    
    1. 名称：自上次更新以来的天数
    2. 计算：
        
        ```
        ROUND(TODAY()-[Last Updated])
        ```
6. 单击“确定”。
7. 从“数据”窗格中，将“自上次更新以来的天数”拖到“行”功能区。将字段从连续更改为离散。

### 示例：嵌入式 OAuth 数据库令牌何时过期？

为了防止视图加载错误和数据提取刷新失败等中断，监控嵌入式 OAuth 数据库令牌的过期情况非常重要。使用以下步骤创建一个视图来标识即将过期的令牌，使用户能够主动刷新其凭据。

**注意：**Tableau 不存储 OAuth 数据库令牌的过期时间。若要获取此信息，请联系您的数据库管理员以验证每种数据库类型的到期详细信息。

1. 连接到“令牌”数据源。
2. 从“数据”窗格中，将“令牌类型”拖到“筛选器”功能区。选择“OAuth 数据库”，并单击“确定”。
3. 将“数据库类型”和“所有者电子邮件”拖到“行”功能区。
4. 从菜单中，选择“分析”\>“创建计算字段”。在此示例中，我们使用有效期为 90 天的 Snowflake 数据库。
    
    1. 名称：`Expires At (all tokens)`
    2. 计算：
        
        IF \[Token Type\] = 'OAuth Database'  
        THEN  
        IF \[Database Type\] = 'snowflake'  
        THEN DATEADD('day', 90, \[Last Updated\])  
        // add conditions for other database types here //  
        ELSE NULL  
        END  
        ELSE \[Expires At\]  
        END
5. 从菜单中，选择“分析”\>“创建计算字段”。
    
    1. 名称：`Days Until Expiration`
    2. 计算：
        
        DATEDIFF('day', TODAY(), \[Expires At (all tokens)\])
6. 将“过期前的天数”拖到“行”功能区。将字段从连续更改为离散。
7. 将“到期前的天数”拖到“筛选器”功能区。选择“所有值”，将最大值设置为 14。这会筛选未来 14 天内到期或已过期的令牌。根据需要进行调整。
8. 使用结果值联系令牌设置为即将过期的用户。

### 示例：哪些用户在站点上拥有 PAT？

以下示例显示在站点上拥有 PAT 的用户的名称和站点角色。您可以调整其他令牌类型的筛选器。

1. 连接到“令牌”和“TS 用户”数据源。
2. 选择“数据”\>“编辑混合关系”。
3. 在“混合关系”对话框中，将主数据源设置为“Tokenss”（令牌），然后选择“自定义”单选按钮。
4. 单击“添加”。
5. 在“添加/编辑字段映射”对话框中，将“Owner Email”（所有者电子邮件）映射到“AUser Email”（用户电子邮件），然后单击“确定”\>“确定”。
6. 从“数据”窗格中，将“令牌类型”拖到“筛选器”功能区。选中“PAT”复选框，并单击“确定”。
7. 从“数据”窗格中，将“用户名” 、 “用户站点角色” 、 “过期时间”和“上次使用时间”拖到“行”功能区。
8. 验证“用户电子邮件”是“数据”窗格中的链接字段。如果有断开的链接，请单击字段名称旁边的图标来链接两个数据源。
9. 在“行”功能区上，右键单击“过期时间” ，然后从上下文菜单中选择“确切日期” 。将字段从连续更改为离散。
10. 对“上次使用时间”重复步骤 7。

## 利用您的数据做更多的事情

使用 Tableau Prep，您可以在以下字段上将“令牌”与其他“在线管理见解”数据源连接起来，以便更深入地了解您的站点。如果您要分析来自多个 Tableau Cloud 站点的数据，您还必须在“站点 LUID = 站点 LUID”上进行联接。

- 若要查看令牌所有者的站点角色，请基于“所有者电子邮件”=“用户电子邮件”将令牌联接到 TS 用户
- 若要查看令牌所有者的组成员身份，请基于“所有者电子邮件”=“用户电子邮件”将令牌联接到组

有关详细信息，请参见 Tableau Prep 帮助中的[聚合、联接或合并数据](https://help.tableau.com/current/prep/zh-cn/prep_combine.htm)。

## 数据架构

下表列出了“令牌”数据源中包含的字段。每行数据对应“令牌 ID”和“所有者电子邮件”的组合。

<table class="simple-table" style="max-width: 100%;"><colgroup><col style="width: 25%;"><col style="width: 25%;"><col style="width: 15%;"><col></colgroup><tbody><tr><th>文件夹</th><th>文件名</th><th>类型</th><th>描述</th></tr><tr><td rowspan="5">Database</td><td>Asset Key ID</td><td>数字</td><td>数据库条目的 ID。适用于 OAuth 数据库令牌。</td></tr><tr><td>Database Type</td><td>字符串</td><td>数据库的类型，例如 Salesforce、Snowflake 等。适用于 OAuth 数据库令牌。</td></tr><tr><td>Database User Name</td><td>字符串</td><td>连接到数据库的用户的名称。适用于 OAuth 数据库令牌。</td></tr><tr><td>Instance URL</td><td>字符串</td><td>数据提供程序的实例 URL，例如 https://login.salesforce.com。适用于 OAuth 数据库令牌。</td></tr><tr><td>Last Updated</td><td>日期时间</td><td>数据源凭据上次更改的日期和时间 (UTC)。适用于 OAuth 数据库令牌。</td></tr><tr><td rowspan="2">Devices</td><td>Device ID</td><td>字符串</td><td>与令牌关联的已连接客户端的 ID。适用于 OAuth 客户端令牌。</td></tr><tr><td>Device Name</td><td>字符串</td><td>与令牌关联的已连接客户端的名称。适用于 OAuth 客户端令牌。</td></tr><tr><td rowspan="2">Site</td><td>Site LUID</td><td>字符串</td><td>Tableau Cloud 站点的 LUID。主要用于通过 REST API 引用内容。</td></tr><tr><td>Site Name</td><td>字符串</td><td>Tableau Cloud 站点的名称。</td></tr><tr><td rowspan="8">Token</td><td>Expires At</td><td>日期时间</td><td>令牌过期的日期和时间 (UTC)。适用于 PAT 和 OAuth 客户端令牌。</td></tr><tr><td>GUID</td><td>字符串</td><td>令牌的唯一 ID。适用于 PAT 和 OAuth 客户端令牌。</td></tr><tr><td>Issued At</td><td>日期时间</td><td>令牌发行的日期和时间 (UTC)。</td></tr><tr><td>Last Used At</td><td>日期时间</td><td>令牌上次使用的日期和时间 (UTC)。适用于 PAT 和 OAuth 客户端令牌。</td></tr><tr><td>Owner Email</td><td>字符串</td><td>令牌所有者的电子邮件地址。</td></tr><tr><td>PAT Name</td><td>字符串</td><td>个人访问令牌的名称。适用于 PAT。</td></tr><tr><td>Token Identifier</td><td>字符串</td><td>使用 PAT 和 OAuth 客户端令牌的 GUID 以及 OAuth 数据库令牌的资产密钥 ID 唯一地标识一行数据。</td></tr><tr><td>Token Type</td><td>字符串</td><td>令牌类型的枚举值。个人访问令牌 (PAT)、OAuth 客户端或 OAuth 数据库。</td></tr><tr><td>-</td><td>Admin Insights Published At</td><td>日期时间</td><td>“在线管理见解”数据源上次发布的日期和时间 (UTC)。</td></tr></tbody></table>