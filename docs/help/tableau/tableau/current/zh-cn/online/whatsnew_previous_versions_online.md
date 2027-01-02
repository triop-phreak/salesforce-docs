---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18e89c8f8a598246b535ae9309725ad47c6a284a039526643e6464993e8281e7
title: 以前版本的 Tableau Cloud 中引入的功能
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/whatsnew_previous_versions_online.md
canonical_url: https://help.tableau.com/current/online/zh-cn/whatsnew_previous_versions_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f72c55c758a5ff03c9a63c3869972b18c610b58c2fe9b8d9c0bfdf147005d51b
description: Browse features introduced in previous versions of Tableau Cloud.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 以前版本的 Tableau Cloud 中引入的功能

> [!TIP]
> 
> 若要查看自 2022 年 6 月以来添加的最新 Tableau Cloud 内容，请使用[Tableau Cloud 发行说明](https://help.tableau.com/current/online/zh-cn/whatsnew_online.htm)中的“Tableau Release Navigator”。

浏览以前发布的版本功能的摘要。

[所有 Tableau Cloud 发行说明](https://www.tableau.com/zh-cn/support/releases/online "所有 Tableau Cloud 发行说明") | [所有已知问题](https://issues.salesforce.com/ "所有已知问题")

## 早期版本中的新增功能

2022 年 6 月新增

### 使用 Azure Active Directory 预置用户和组

站点管理员现在可以自动完成用户管理、预置组，并通过 Azure Active Directory 分配 Tableau Cloud 角色。有关详细信息，请参见[使用 Microsoft Entra ID 配置 SCIM](https://help.tableau.com/current/online/zh-cn/scim_config_azure_ad.htm)。

### 使用 Tableau 已连接应用授权访问 Tableau REST API

使用已连接应用，您可以使用 JSON Web 令牌 (JWT) 以编程方式代表用户授权访问 REST API。

有关详细信息，请参见[已连接应用的访问范围](https://help.tableau.com/current/online/zh-cn/connected_apps_scopes.htm)。

### 默认情况下为每个站点启用“数据解释”功能

默认情况下，站点管理员可以使用站点设置和“数据解释”功能权限启用“数据解释”功能。作者不再需要在“数据解释设置”对话框中设置工作簿选项“允许在线查看时在此工作簿中使用‘数据解释’功能”（该工作簿设置已移除）。在查看模式下访问“数据解释”功能取决于站点设置、站点角色和“数据解释”功能权限。

有关详细信息，请参见[控制对“数据解释”功能的访问](https://help.tableau.com/current/online/zh-cn/explain_data_control_access.htm)。

### 调整指标的比较和日期范围

您现在可以编辑指标的配置以更改比较、日期范围和状态指标。以前，您只能在创建指标时配置这些选项。有关详细信息，请参见[编辑指标的配置](https://help.tableau.com/current/online/zh-cn/metrics_create.htm#config)。

### 将 Tableau 数据故事添加到仪表板

现在，您可以在 Tableau Cloud 中创建数据故事，并且只能创建英文版本。数据故事会在您的仪表板中自动生成叙述性见解，从而节省时间并呈现相关见解。当您与仪表板交互时，数据故事编写的故事会调整，让您更深入地研究数据并更快地识别关键见解。有关详细信息，请参见[创建 Tableau 数据故事（仅限英文）](https://help.tableau.com/current/online/zh-cn/data_stories.htm)。

### 编辑已发布数据源

自 6 月起，您现在可以编辑更多类型的连接，包括 Amazon Athena、OData、Databricks 和 SharePoint 列表。有关详细信息，请参见[编辑已发布数据源](https://help.tableau.com/current/online/zh-cn/edit_datasources.htm)。

### 自动暂停加速视图

您现在可以为消耗不必要资源的视图自动暂停加速。设置加速任务在每天、每周或每月自动挂起加速之前的失败次数阈值。有关详细信息，请参见[“视图加速”](https://help.tableau.com/current/server/zh-cn/data_acceleration.htm)。

### 了解 ICU 68.2 升级

为了提高安全性和提供更好的语言支持，我们正在升级到当前的 Unicode 国际化组件 (ICU) 库 68.2。此更新解决了排序问题，并能更好地处理新的 Unicode 字符。此更新可能会影响仪表板排序、筛选和计算。如果您在计算字段中使用字符串比较，请确认您的计算仍按预期工作。有关详细信息，请参见[字符串函数](https://help.tableau.com/current/pro/desktop/zh-cn/functions_functions_string.htm)。

### Tableau Catalog - 数据管理的一部分

**“数据问答”(Ask Data) 功能镜头出现在世系中** - 世系窗格现在包含镜头信息。有关详细信息，请参见[为影响分析使用世系](https://help.tableau.com/current/online/zh-cn/dm_lineage.htm)。

### 虚拟连接 - 数据管理的一部分

**虚拟连接支持修订历史** - 修订历史可让您查看对连接的更改、删除修订或将连接还原到以前的版本。

**数据策略测试的增强筛选器功能** - 在虚拟连接编辑器中，当您预览应用了数据策略的数据时，您现在可以看到策略允许的值和被筛选掉的值。

### Tableau Bridge 对 Oauth 的支持

Tableau Bridge 现在支持将 OAuth 作为一种身份验证方法来连接到：Snowflake、Google BigQuery、Google 云端硬盘、Salesforce 和 OneDrive。使用 OAuth 提供比基本用户名和密码身份验证更好的安全性，并且更易于管理。有关详细信息，请参见[发布基于已启用 OAuth 的私有云的数据源](https://help.tableau.com/current/online/zh-cn/to_bridge_vpc.htm#oauth_bridge)。

2022 年 5 月新增

### “在线管理见解”作业性能数据源

使用“在线管理见解”更深入地了解您的站点。您现在可以连接到“作业性能”数据源以查看站点上后台作业的事件和运行时信息。作业包括数据提取刷新、Bridge 刷新和流程运行。有关详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

2022 年 3 月新增

### Bridge 池的 IPv4 地址支持

将域映射到 Bridge 池时，站点管理员可以在专用网络允许列表中指定 IPv4 地址，以刷新在其连接中使用 IPv4 地址的数据源和虚拟连接。有关详细信息，请参见[配置池](https://help.tableau.com/current/online/zh-cn/to_enable_bridge_live_connections.htm#ip)。

### 加快视图的加载时间

工作簿所有者、站点管理员和服务器管理员现在可以加快其视图的加载时间。“视图加速”预先计算长时间运行的查询，因此加速工作簿的加载速度更快。有关详细信息，请参见[“视图加速”](https://help.tableau.com/current/server/zh-cn/data_acceleration.htm)。

![“视图加速”窗口](/tableau/current/zh-cn/online/zh-cn/Img/view_acceleration.png)

### 自定义“查看数据”窗口

在工作表中，您可以在“查看数据”窗口中自定义数据的表格显示。从默认视图中移除列、更改列顺序、对列进行排序或添加列以提供更深入的上下文。然后，您可以将基础数据的自定义视图下载为 CSV 文件以与您的团队共享。

**注意**：当您自定义“查看数据”窗口时，更改仅在“查看数据”窗口打开时保留。

Tableau Cloud、Tableau Server 和 Tableau Desktop 中提供了新的“查看数据”窗口和自定义选项。有关详细信息，请参见[查看基础数据](https://help.tableau.com/current/pro/desktop/zh-cn/inspectdata_viewdata.htm)。

Tableau Cloud、Tableau Server 和 Tableau Desktop 中的键盘导航和屏幕阅读器可以访问“查看数据”窗口及其选项。有关详细信息，请参见“Tableau 的键盘辅助功能”中的[“查看数据”窗口](https://help.tableau.com/current/pro/desktop/zh-cn/access_keyboard_navigation.htm#view-data-window)。

### 在 Web 上打开工作簿的工作表描述

Tableau Cloud 和 Tableau Server 中现在提供工作表描述。在 Web 上编辑工作簿时，在“工作表”菜单中选择“工作表描述”。字段描述也在 Web 上提供。有关详细信息，请参见[获取有关工作簿中的字段和工作表的详细信息](https://help.tableau.com/current/pro/desktop/zh-cn/inspectdata_describe.htm)。

### Tableau 中搜索行为的变化

从 2022 年春季版本开始，Tableau 中“搜索结果”页面上的搜索功能发生了变化。在此版本之前，内容被编入索引以允许“部分令牌匹配”。这意味着您可以搜索部分字符串。举例来说，如果您搜索“super”，结果可能包括在标题、描述和列中包含“Superstore”一词的内容，即使“super”一词本身并不存在。

从 2022 年春季开始，索引以一种新的方式完成，同时支持“完全令牌匹配”和“模糊令牌匹配”。这意味着您看到的结果将基于完整的字符串，并且不会进行部分匹配。模糊匹配提供对完整字符串的部分匹配。若要查找“Superstore”，您需要搜索“superstore”或整个字符串的某些变体，例如“supertor”、“sperstore”，或者”superstores”。仅搜索“super”不会返回该匹配项。这种方法的目标和好处是减少噪音，将结果限制为与您的搜索字符串更匹配的内容。

关于利用此更改的建议：

- 在查询中使用完整的单词
- 搜索出现在内容标题或描述中的单词

#### 快速搜索

快速搜索的行为没有改变，因此仍然支持部分令牌匹配，但这意味着快速搜索中的结果可能与“搜索结果”页面中的结果不同。

### Tableau Catalog - 数据管理的一部分

**虚拟连接的认证和数据质量警告**\- 您现在可以认证和设置虚拟连接的数据质量警告。

**虚拟连接出现在世系中**\- 世系窗格现在包含虚拟连接和虚拟连接表信息。有关详细信息，请参见[为影响分析使用世系](https://help.tableau.com/current/online/zh-cn/dm_lineage.htm)。

#### 开发人员资源

**元数据 API 中的虚拟连接** - 虚拟连接和虚拟连接表现在可以使用元数据 API 进行寻址，并且可以在使用时出现在输出中。有关详细信息，请参见 Tableau 元数据 API 参考中的[了解元数据模型](https://help.tableau.com/current/api/metadata_api/zh-cn/docs/meta_api_model.html)。

### 虚拟连接 - 数据管理的一部分

**Salesforce 连接器支持虚拟连接**\- 您可以将 Tableau 连接到您的 Salesforce 数据，并创建实现行级安全性的虚拟连接和数据策略。有关虚拟连接的详细信息，请参见[关于虚拟连接和数据策略](https://help.tableau.com/current/online/zh-cn/dm_vconn_overview.htm)。

**添加到空间使用视图的虚拟连接** - 虚拟连接作为对象类型添加到“空间使用情况统计数据”视图中，因此管理员可以查看虚拟连接使用了多少磁盘空间。

2022 年 1 月新增

### 为 Salesforce CDP 设置 OAuth

作为 Tableau Cloud 站点管理员，您可以为 Salesforce CDP 设置 OAuth。有关详细信息，请参见[将 Tableau Cloud Web 制作连接到 Salesforce Data Cloud](https://help.tableau.com/current/online/zh-cn/config_oauth_sfdc_cdp_online.htm)。

### 更新“在线管理见解”数据源

作为 Tableau Cloud 站点管理员，您现在可以指定在您的站点上更新“在线管理见解”数据源的频率。有关详细信息，请参见[管理“在线管理见解”](https://help.tableau.com/current/online/zh-cn/adminview_insights_manage.htm)。

### Tableau Cloud 登录更新

对于添加到多个 Tableau Cloud 站点的用户，登录过程现在将提示用户输入他们尝试访问的站点的站点 URI。有关详细信息，请参见[登录 Tableau Cloud](https://help.tableau.com/current/online/zh-cn/to_signin.htm)。

### 使用“在线管理见解”获取视图加载时间

使用新的“在线管理见解”数据源更深入地了解您的 Tableau Cloud 站点。您现在可以连接到“可视化项加载时间”以查看您的站点上发布的视图的加载时间信息。有关详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

2021 年 12 月新增

### 重置 MFA 验证方法

站点管理员现在可以为丢失所有常用 MFA 验证方法并被锁定在站点之外的用户重置 MFA。有关详细信息，请参见[多重身份验证和 Tableau Cloud](https://help.tableau.com/current/online/zh-cn/to_security_mfa.htm#mfa_locked_out)。

### 支持 IdP 发起的 SLO

除了支持服务提供商 (SP) 发起的单点注销 (SLO) 之外，Tableau Cloud 还支持身份提供程序 (IdP) 发起的 SLO。有关 SAML 和要求的详细信息，请参见[Tableau Cloud 的 SAML 要求](https://help.tableau.com/current/online/zh-cn/saml_online_requ.htm)。

### 使用 Tableau 已连接应用为嵌入式内容启用 SSO

在 2022 年 1 月初，作为站点管理员，您可以使用 Tableau 已连接应用来创建和管理 Tableau Cloud 站点与嵌入 Tableau 内容的自定义应用程序之间的显式信任关系。通过已连接应用连接，您可以限制可以嵌入的内容以及可以嵌入内容的位置，并使用户能够使用单点登录 (SSO) 访问嵌入式内容，而无需与身份提供程序 (IdP) 集成。有关详细信息，请参见[使用 Tableau 已连接应用进行应用程序集成](https://help.tableau.com/current/online/zh-cn/connected_apps.htm)。

### 在多个私有网络中使更多数据保持最新

站点管理员现在可以配置多个 Bridge 池对数据新鲜度任务进行负载平衡。池可以映射到域，使您能够通过限制对私有网络中受保护域的访问，将池专用于使特定数据保持最新和维护安全。有关详细信息，请参见[配置池](https://help.tableau.com/current/online/zh-cn/to_enable_bridge_live_connections.htm)。

### 直接在 Tableau Cloud 中计划和管理基于文件的数据源的刷新

从 Bridge 版本 2021.4.3 开始，使用 Bridge 的基于文件的数据源的刷新将与 Online 计划集成。发布者可以直接从 Tableau Cloud 中计划和管理基于文件的数据源的刷新计划。有关详细信息，请参见[设置私有网络刷新计划](https://help.tableau.com/current/online/zh-cn/to_sync_schedule.htm)。

**注意：**您的站点管理员必须在映射到基于文件的数据源所在域的池中至少拥有一个 Bridge 2021.4.3 客户端。

### 虚拟连接的数据新鲜度支持

使用 Bridge 使连接到私有网络数据的新虚拟连接保持最新。必须为您的站点启用 Data Management 才能创建和使用虚拟连接。有关虚拟连接的详细信息，请参见[关于虚拟连接和数据策略](https://help.tableau.com/current/online/zh-cn/dm_vconn_overview.htm)。

### 编辑已发布数据源

在 Tableau Cloud 中，您现在可以编辑已发布数据源。以前，只能编辑嵌入在工作簿中的数据源。

无论您是创建新的已发布数据源还是编辑现有的已发布数据源，您都可以从“数据源”页面创建联接并编辑架构。然后，在发布数据源之前使用 Scratchpad 测试您的更改、创建文件夹、组织层次结构以及重命名字段和别名 — 所有这些操作都无需离开 Tableau。有关详细信息，请参见[编辑已发布数据源](https://help.tableau.com/current/online/zh-cn/edit_datasources.htm)。

![“编辑数据源”按钮](/tableau/current/zh-cn/online/zh-cn/Img/edit_published_data_source.png)

### 复制和粘贴仪表板对象

您现在可以在当前仪表板内或从其他工作表和文件中的仪表板复制和粘贴对象。但是请注意，您无法复制仪表板中的工作表、依赖特定工作表的项（例如筛选器）或设备布局上的对象。有关不受支持的项的完整列表和详细说明，请参见[“复制对象”](https://help.tableau.com/current/pro/desktop/zh-cn/dashboards_create.htm#Copy)。

![展开的仪表板对象上下文菜单，其中已选中“复制仪表板项”选项。](/tableau/current/zh-cn/online/zh-cn/Img/dashboard_copy_object.png)

### 在仪表板、故事和工作表中重播动画

现在，无论您在何处使用 Tableau，都可以在仪表板、故事和工作表中重放动画。单击“重播”按钮可倒带并重播最近的动画。您还可以选择所需的动画重播速度：实际速度、2 倍速度或 1/2 倍速度。动画可帮助您查看上下文中的数据变化情况，以便您可以对数据做出更好的结论。有关详细信息，请参见[设置动画格式](https://help.tableau.com/current/online/zh-cn/formatting_animations.htm)。

![单击“重播”按钮并更改重播速度的动画](/tableau/current/zh-cn/online/zh-cn/Img/replay_animations.gif)

### 与 Slack 共享“数据问答”(Ask Data) 功能可视化项

如果您的 Tableau 管理员已配置 Slack 集成，您可以与有权访问镜头的任何人快速共享“数据问答”(Ask Data) 功能可视化项。在浏览器的右上角，单击“共享”图标，然后在文本框中输入特定的用户名。

![“共享”图标。](/tableau/current/zh-cn/online/zh-cn/Img/ask_data_link.png)

有关详细信息，请参见[通过电子邮件、Slack 或链接共享“数据问答”(Ask Data) 功能可视化项](https://help.tableau.com/current/online/zh-cn/ask_data.htm#Share)。

### 使用先前为“数据问答”(Ask Data) 功能中的分析功能保留的术语

以前，“数据问答”(Ask Data) 功能会忽略在数据源字段名称和值中找到的分析术语。但现在它像处理任何其他形式的数据一样处理“平均”、“组”、“筛选”、“限制”、“排序”和“日期”等术语，让您无需修改其内容即可分析数据源。

### 在“数据问答”(Ask Data) 功能中查询具有表计算的字段

“数据问答”(Ask Data) 功能现在可让您查询具有表计算的字段。请注意，您不能在这些计算的查询表达式中包含筛选器、限制或“年度差异”比较。

### 将“数据问答”(Ask Data) 功能镜头添加到收藏夹

您现在可以将“数据问答”(Ask Data) 功能镜头添加到站点的“收藏夹”列表中，帮助您轻松返回它们。

### 向“数据问答”(Ask Data) 功能镜头作者提供反馈

如果您对镜头的结构或如何最好地将其与“数据问答”(Ask Data) 功能结合使用有疑问，可以将反馈直接发送给作者。

在“数据问答”(Ask Data) 功能查询框的左侧，单击“i”图标。

![将鼠标悬停在信息图标上，显示“数据问答”(Ask Data) 功能提示工具提示。](/tableau/current/zh-cn/online/zh-cn/Img/ask_data_tips_button.png)

然后，在提示对话框底部，单击“联系镜头作者”。

默认情况下启用此选项，但镜头作者可以按照[让用户通过电子邮件向您发送有关镜头的问题](https://help.tableau.com/current/online/zh-cn/ask_data_lenses.htm#Let)中的步骤将其隐藏。

### 在制作“数据问答”(Ask Data) 功能镜头时重命名字段和表

如果数据源中的字段和表名称未反映您的用户会识别的术语，镜头作者现在可以为每个镜头重命名这些项。

在左侧，将鼠标悬停在单个表或字段上，然后单击铅笔图标：

![字段列表，其中某个值旁边带有编辑图标。](/tableau/current/zh-cn/online/zh-cn/Img/ask_data_synonyms.png)

然后单击右侧的铅笔图标，提供更具代表性的名称。

![带有编辑图标的字段详细信息。](/tableau/current/zh-cn/online/zh-cn/Img/ask_data_rename.png)

有关详细信息，请参见[在 Tableau 站点上创建或配置镜头页面](https://help.tableau.com/current/online/zh-cn/ask_data_lenses.htm#Create)。

### 将指标嵌入网页

通过嵌入指标，在相关的网页和应用中包含指标。若要嵌入指标，请复制 Tableau 站点上提供的嵌入代码或编写您自己的嵌入代码。嵌入的指标遵循与 Tableau Cloud 或 Tableau Server 上嵌入指标的站点相同的登录和权限限制，因此您的指标数据是安全的。有关详细信息，请参见[“将指标嵌入网页”](https://help.tableau.com/current/pro/desktop/zh-cn/embed_metrics.htm)。

### 为指标配置新的比较和状态

创建指标时，您现在可以调整日期范围、配置历史比较和设置状态指标。您设置的比较和状态显示在指标卡上，为用户提供一个易于理解的指标，表明与之前的时间点或您定义的特定值相比，指标的表现如何。有关详细信息，请参见[创建指标并排查其问题（已停用）](https://help.tableau.com/current/online/zh-cn/metrics_create.htm)。

![具有良好和不良状态的利润指标网格](/tableau/current/zh-cn/online/zh-cn/Img/metrics_grid.png)

### Salesforce 在线管理见解和非营利云

连接到 Salesforce 后，您现在可以为 Salesforce 在线管理见解和非营利云发布其他工作簿和数据源。内容是为您的组织定制的，允许您在 Tableau Cloud 中浏览您的 Salesforce 数据。有关详细信息，请参见[使用 Salesforce 数据创建工作簿](https://help.tableau.com/current/online/zh-cn/to_connect_salesforce.htm)。

### Data Management

### 虚拟连接和数据策略 - Data Management 的一部分

虚拟连接和数据策略包含在 Tableau Cloud 单独许可的 Data Management 功能中。这些新的数据管理功能使您能够为用户提供单一、集中的数据库连接，并使用数据策略在连接中的表上定义行级安全性。有关详细信息，请参见[关于虚拟连接和数据策略](https://help.tableau.com/current/online/zh-cn/dm_vconn_overview.htm)。

#### 通过虚拟连接，您可以获得快速帮助

在您创建和测试新的虚拟连接时，只需单击一下即可获得帮助。产品中提供的快速帮助会根据您在虚拟连接编辑器中的位置或正在执行的操作显示相关的即时帮助内容。只需单击屏幕右上角的“?”图标即可打开可移动的帮助窗口。

![产品中出现快速帮助窗格](/tableau/current/zh-cn/online/zh-cn/Img/dm_vconn_quick_help.png)

### Tableau Catalog - 数据管理的一部分

**内容世系页面上的自定义 SQL 信息**\- Catalog 世系页面显示的信息可帮助用户更多地了解其内容中的自定义 SQL。

- 世系页面上的横幅标识使用自定义 SQL 的内容。
- 您可以查看自定义 SQL 查询。
- 对于可能导致世系不完整的自定义 SQL 查询，会显示一条警告。

有关详细信息，请参见 Tableau Desktop 和 Web 制作帮助中的[支持的世系](https://help.tableau.com/current/pro/desktop/zh-cn/customsql.htm#supported-lineage)。

**Tableau Catalog 在自定义 SQL 查询中支持 T-SQL 方言** - 支持 T-SQL 方言意味着 Tableau Catalog 在使用自定义 SQL 时可以提供更完整的世系。有关详细信息，请参见 Tableau Desktop 和 Web 制作帮助中的[支持的查询](https://help.tableau.com/current/pro/desktop/zh-cn/customsql.htm#supported-queries)。

**电子邮件中的数据质量警告链接会自动打开“数据详细信息”窗格** - 当您单击订阅电子邮件中的数据质量警告时，该视图将打开并显示“数据详细信息”窗格。此外，新的嵌入参数 showDataDetails 可用于打开显示“数据详细信息”窗格的视图。有关详细信息，请参见 Tableau Desktop 和 Web 制作帮助中的[嵌入代码的参数](https://help.tableau.com/current/pro/desktop/zh-cn/embed_list.htm)。

**继承的描述出现在世系页面上的字段列表中** - 如果字段上游存在字段描述，则该描述现在会显示在世系页面上的字段列表中，并提供有关该描述从何处继承的信息。有关详细信息，请参见 Tableau Desktop 和 Web 制作帮助中的[如何继承字段描述](https://help.tableau.com/current/pro/desktop/zh-cn/qs_content_page.htm#how-field-descriptions-are-inherited-if-tableau-catalog-is-enabled)。

**基于外部资产轻松创建 Prep 流程** - 您现在可以使用数据库和表作为 Prep Web 制作中新流程的起点。有关详细信息，请参见 Tableau Prep 帮助中的[启动新流程](https://help.tableau.com/current/prep/zh-cn/prep_startflow.htm#start-a-new-flow)。

2021 年 9 月新增

### 在 Slack 中共享、协作和跟踪您的数据

您现在可以使用 Tableau for Slack 应用程序在 Slack 中查看 Tableau 通知，该应用程序允许 Tableau Cloud 站点管理员连接到 Slack 工作区。连接之后，获得许可的 Tableau 用户可以在团队成员与他们共享内容、在评论中提及他们或数据达到数据驱动型通知中的指定阈值时在 Slack 中接收通知。有关详细信息，请参见[将 Tableau 与 Slack 工作区集成](https://help.tableau.com/current/online/zh-cn/slack_admin.htm)。

### 在个人空间中保存工作簿

Creator 和 Explorer 现在可以编辑内容并将其保存到个人空间，这是 Tableau 站点上每个 Web 作者的私有位置。保存到个人空间的内容对用户是私有的，并由新增的资源管控功能控制。在“设置”中，您可以启用个人空间并设置用户存储限制。管理员可以继续访问和管理所有内容，包括个人空间内容。有关详细信息，请参见[在个人空间中创建和编辑私有内容](https://help.tableau.com/current/online/zh-cn/personal_space.htm)。

### 设置您的工作簿数据新鲜度策略

通过使用工作簿数据新鲜度策略在性能和数据新鲜度之间取得平衡。尽管缓存数据对于实时连接工作簿的性能非常有用，但在可视化项中看到陈旧的缓存数据可能会导致工作簿用户感到困惑和沮丧。现在有了数据新鲜度策略，工作簿所有者或管理员可以选择精细的数据新鲜度策略，以便在您的业务需要时显示最新鲜的数据。

从 Tableau Cloud 或 Tableau Server 的“工作簿详细信息”对话框中，选择**“编辑数据新鲜度策略”**。然后选择以下各项之一：

- **站点默认值**（在 Tableau Cloud 中为 12 小时）
- **始终为实时**（Tableau 将始终获取最新数据。）
- **确保数据保持最新的间隔**...然后设置您的时间间隔，例如每 12 小时一次。
- **确保数据保持最新的时间**...然后设置您的日期和时间，例如星期一、星期三和星期五太平洋时间上午 09:00。

数据新鲜度策略允许您按满足业务需求的计划优化工作簿性能。有关详细信息，请参见[为查询缓存设置数据新鲜度策略](https://help.tableau.com/current/online/zh-cn/data_freshness_policy.htm)。

![编辑数据新鲜度策略的动画](/tableau/current/zh-cn/online/zh-cn/Img/data_freshness.gif)

### 重命名已发布数据源

在 Tableau Cloud 和 Tableau Server 中，您现在可以重命名您具有**“保存”**权限的已发布数据源。若要重命名已发布数据源，请单击**“更多操作”**菜单，然后选择**“重命名”**— 就像重命名工作簿一样。您还可以使用[更新数据源 REST API](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_ref.htm#update_data_source)重命名已发布数据源。重命名已发布数据源后，使用该数据源的所有工作簿将在下一次数据源刷新完成后使用新名称。有关详细信息，请参见[“发布的数据源的最佳做法”](https://help.tableau.com/current/pro/desktop/zh-cn/publish_datasources_about.htm)。

### 使用轴动画查看和理解比例变化

Tableau Desktop、Tableau Cloud 或 Tableau Server 中现在提供了轴动画。例如，当您筛选可视化项以包含新数据组时，您会看到轴的比例因添加了新值而发生变化。轴动画允许您查看上下文中的比例变化，以便您可以对数据做出更好的结论。有关详细信息，请参见[“设置动画格式”](https://help.tableau.com/current/pro/desktop/zh-cn/formatting_animations.htm)。

![筛选类别时轴变化的动画](/tableau/current/zh-cn/online/zh-cn/Img/axes_animations.gif)

### 使用高级筛选

无论您在何处使用 Tableau，现在都可以使用以前仅在 Tableau Desktop 中提供的高级筛选。使用通配符筛选来筛选与您的筛选条件匹配的字符串。或者，制作适用于“条件”或“前 N 个”筛选器的公式。有关详细信息，请参见[筛选分类数据（维度）](https://help.tableau.com/current/pro/desktop/zh-cn/filtering.htm#filter-categorical-data-dimensions)。

### 为指标设置新的权限能力

已为工作簿添加了“创建/刷新指标”权限能力。有关详细信息，请参见“权限”主题中的[权限能力和模板](https://help.tableau.com/current/online/zh-cn/permissions_capabilities.htm)。

在 2021.3 之前，“创建/刷新指标”能力由“下载完整数据”能力控制。在 2021.3 之前创建的工作簿上，具有“下载完整数据”能力的用户将具有“创建/刷新指标”能力。

这个新能力提供了对数据的更细粒度控制，允许您授予用户创建指标的能力，同时拒绝查看或下载完整视图数据的能力。

### 使用新站点设置和“运行‘数据解释’功能”权限能力控制对“数据解释”功能的访问

Tableau 管理员现在可以在站点设置中控制“数据解释”功能的可用性。在 2021.3 之前，仅使用 tsm configuration set 选项 ExplainDataEnabled 在服务器级别控制启用或禁用“数据解释”功能的能力。

作者现在可以使用“运行‘数据解释’功能”权限能力在工作簿级别控制“数据解释”功能的可用性。有关详细信息，请参见“权限”主题中的[“数据解释”功能](https://help.tableau.com/current/online/zh-cn/permissions.htm#explain-data)。

**注意**：若要在查看模式下使“数据解释”功能可用，工作簿作者还必须在“解释数据设置”对话框中选择**“允许在线查看时在此工作簿中使用‘数据解释’功能”**。有关详细信息，请参见[控制对“数据解释”功能的访问](https://help.tableau.com/current/online/zh-cn/explain_data_control_access.htm)。

### 限制每个项目的标记数量

新设置允许您限制用户可以添加到 Tableau 内容（例如工作簿和指标）以及外部资产（例如数据库和表）的标记数量。此设置可确保标记不会造成资源消耗问题。当您降低标记限制时，它会阻止添加的新标记超出该限制，但不会移除超过限制的项上的现有标记。有关详细信息，请参见[站点设置参考](https://help.tableau.com/current/online/zh-cn/sites_add.htm)。

### 确保 Bridge 使用 JDBC 或 ODBC 连接自定义项

如果 [Tableau 数据源自定义 (TDC) 文件](https://help.tableau.com/current/pro/desktop/zh-cn/connect_customize.htm)用于自定义通用 JDBC 或 ODBC 连接，您可以使用[将 .tdc 文件用于通用 JDBC 或 ODBC 连接](https://help.tableau.com/current/online/zh-cn/to_sync_client_settings.htm#tdc)描述的步骤来确保 Bridge 也使用这些自定义项。

### 使用 JSON 日志监控 Bridge 刷新

通过连接到 Bridge 客户端的 JSON 日志文件，创建数据源和视图以监控刷新作业。有关详细信息，请参见[配置池](https://help.tableau.com/current/online/zh-cn/to_enable_bridge_live_connections.htm#json)。

### 向“数据问答”(Ask Data) 功能镜头作者提供反馈

如果您对镜头的结构或如何最好地将其与“数据问答”(Ask Data) 功能结合使用有疑问，可以将反馈直接发送给作者。

1.在“数据问答”(Ask Data) 功能查询框的左侧，单击“i”图标。

![将鼠标悬停在信息图标上，显示“数据问答”(Ask Data) 功能提示工具提示。](/tableau/current/zh-cn/online/zh-cn/Img/ask_data_tips_button.png)

3.在提示对话框底部，单击“联系镜头作者”。

默认情况下启用此选项，但镜头作者可以按照[让用户通过电子邮件向您发送有关镜头的问题](https://help.tableau.com/current/online/zh-cn/ask_data_lenses.htm#Let)中的步骤将其隐藏。  

### 使用先前为“数据问答”(Ask Data) 功能中的分析功能保留的术语

以前，“数据问答”(Ask Data) 功能会忽略在数据源字段名称和值中找到的分析术语。但现在它像处理任何其他形式的数据一样处理“平均”、“组”、“筛选”、“限制”、“排序”和“日期”等术语，让您无需修改其内容即可分析数据源。

### 在“数据问答”(Ask Data) 功能中访问表计算

如果已发布的数据源包含具有进行聚合或排序的表计算的计算字段，“数据问答”(Ask Data) 功能现在可以像其他字段一样对这些字段进行索引和分析。（不支持对数据进行筛选或限制的表计算。）

### 在“数据问答”(Ask Data) 功能中使用更长的字段值

“数据问答”(Ask Data) 功能现在对长度最多为 200,000 个字符的字段值进行索引，远高于之前的限制 10,000。

### 为 Dremio 设置自定义 OAuth

从版本 2021.3 开始，您可以为 Dremio 设置自定义 OAuth。有关详细信息，请参见 [OAuth 连接](https://help.tableau.com/current/online/zh-cn/protected_auth.htm#custom)。

### Data Management

#### Tableau Catalog - 数据管理的一部分

**继承的描述出现在 Web 制作中** - 如果字段上游存在字段描述，则该描述会显示在 Web 制作中，并提供有关该描述从何处继承的信息。有关详细信息，请参见 Tableau Desktop 和 Web 制作帮助中的[描述已发布数据源中的字段](https://help.tableau.com/current/pro/desktop/zh-cn/qs_content_page.htm)。

**个人空间中的资产已编入索引** - Tableau Catalog 为个人空间中的资产编制了索引，但浏览世系工具的用户会看到**“需要权限”**，而不是有关个人空间中工作簿的信息。

**数据质量警告出现在订阅电子邮件中** - 如果工作簿或视图的上游资产有警告，则订阅电子邮件可以包含工作簿或视图的数据质量警告。有关详细信息，请参见[订阅中的数据质量警告](https://help.tableau.com/current/online/zh-cn/dm_dqw.htm#subscriptions)。

2021 年 8 月新增

### 查看“数据问答”(Ask Data) 功能中的颜色编码数据类型和简化的限制和排序措辞

在“数据问答”(Ask Data) 功能中创建查询时，您会看到有用的颜色编码图标，用于标识诸如数字、文本字符串、表等数据类型。限制筛选器和排序的措辞也得到了简化，使“数据问答”(Ask Data) 功能对您的查询的解释更加清晰。

![“数据问答”(Ask Data) 功能 UI，显示带有字段名称的模块化短语。 ](/tableau/current/zh-cn/online/zh-cn/Img/ask_data_simple_phrasing.png)

### 确定“数据问答”(Ask Data) 功能的解释中使用的元素

“数据问答”(Ask Data) 功能添加了关于如何在解释中使用您的输入的视觉反馈。被忽略的词会变灰；将鼠标悬停在剩余单词上突出显示它们是如何被纳入上述解释的。

![“数据问答”(Ask Data) 功能映射。](/tableau/current/zh-cn/online/zh-cn/Img/ask_data_mapping.gif)

### 编辑“数据问答”(Ask Data) 功能镜头的字段描述

镜头作者现在可以自定义用户将鼠标悬停在某个字段上时显示的描述，从而更好地向镜头用户的受众解释其目的。若要更改“描述”条目，请单击字段名右侧的铅笔图标 。

![仪表板上选择了“Order Profitable?”（订单盈利吗？）值，并突出显示了以下描述：计算每个订单盈利能力的详细级别表达式。](/tableau/current/zh-cn/online/zh-cn/Img/ask_data_description.png)

2021 年 6 月新增

### 带有 MFA 的 Tableau

随着安全形势的发展和可能危及用户凭据的威胁变得越来越普遍，实施强大的安全措施来保护您的组织和用户非常重要。如果您的组织不直接使用单点登录 (SSO) 身份提供程序 (IdP)，您可以使用 Tableau 身份验证启用多重身份验证 (MFA) 以更好地保护您的用户登录过程。

有关详细信息，请参见以下各项之一：

- 如果您是站点管理员，请参见[关于多重身份验证和 Tableau Cloud](https://help.tableau.com/current/online/zh-cn/security_auth.htm#mfa_requirement)。
- 如果您是用户，请参见[注册多重身份验证](https://help.tableau.com/current/online/zh-cn/to_signin.htm#mfa_register_user)。

### “数据问答”(Ask Data) 功能的简化站点设置

“数据问答”(Ask Data) 功能的简化站点设置现在可以在站点范围内为所有数据源禁用或启用该功能。如果它在站点范围内启用，索引频率仍然可以为每个数据源自定义。有关详细信息，请参见[为站点禁用或启用“数据问答”(Ask Data) 功能](https://help.tableau.com/current/online/zh-cn/ask_data_enable.htm)。

### 组织集合中的项

集合就像播放列表，让用户以对他们有意义的方式组织内容。Viewer（查看者）、Explorer 和 Creator 都可以创建和共享集合。有关详细信息，请参见[组织集合中的项](https://help.tableau.com/current/pro/desktop/zh-cn/collections.htm)。

请注意，如果您参与了集合的有限预览，则用于控制公共集合的站点设置将不再存在。现在，集合的权限的控制方式与其他类型的内容相同。有关详细信息，请参见[集合的权限](https://help.tableau.com/current/online/zh-cn/permissions.htm#collections)。

### 使用 Salesforce 数据创建工作簿

您现在可以将 Salesforce 数据集成到 Tableau Cloud 中，为您站点上的用户创建入门内容。连接到 Salesforce 后，Tableau 会发布即用型工作簿和数据源，以帮助您快速启动对销售和服务云的分析。有关详细信息，请参见[使用 Salesforce 数据创建工作簿](https://help.tableau.com/current/online/zh-cn/to_connect_salesforce.htm)。

### 为 Web 制作中的数据提取配置设置

您现在可以为您在 Web 制作中创建的数据提取配置设置。（可选）配置选项来指示 Tableau 如何存储、定义筛选器并限制数据提取中的数据量：有关详细信息，请参见[在 Web 上创建数据提取](https://help.tableau.com/current/online/zh-cn/datasource_extract.htm)。

### 在 Web 上将 Einstein Discovery 预测引入您的 Prep 流程

从版本 2021.2 开始，您可以在 Web 上将在 Einstein Discovery 中构建的预测模型直接引入您的 Prep 流程。

**注意**：您必须拥有配置为访问 Einstein Discovery 的 Salesforce 许可证和用户帐户才能使用此功能。

借助机器学习和人工智能的强大功能，您可以对流程数据进行批量评分并在行级别为预测结果生成新字段，还可以添加首要预测因子和推荐改进字段，以包含有关哪些字段对预测结果有贡献的数据。将预测步骤添加到您的流程中，登录 Einstein Discovery 并从部署的模型中进行选择，然后将其应用于您的流程数据。然后生成您的流程输出，并使用新数据源在 Tableau 中分析预测结果。此功能是 Tableau Prep Builder 版本 2021.1.3 中首次引入的。有关详细信息，请参见 Tableau Prep 帮助中的[将 Einstein Discovery 预测添加到您的流程](https://help.tableau.com/current/prep/zh-cn/prep_predictions.htm)和[在 Web 上创建流程并与其进行交互](https://help.tableau.com/current/online/zh-cn/web_author_flows.htm)。

### 站点中的多个分析扩展程序

从版本 2021.2 开始，您现在可以为每个站点创建多个分析扩展程序连接。这意味着具有不同语言或连接要求的组织可以在同一个 Tableau Server 站点上使用分析扩展程序，不同的工作簿使用不同的连接。有关为站点配置分析扩展程序的详细信息，请参见[配置与分析扩展程序的连接](https://help.tableau.com/current/online/zh-cn/config_r_tabpy.htm)。有关使用分析扩展程序的详细信息，请参见[使用分析扩展程序传递表达式](https://help.tableau.com/current/pro/desktop/zh-cn/r_connection_manage.htm)（Tableau Desktop 和 Web 制作帮助）。  
  
**注意：**自 2021.2 起，Einstein Discovery 分析扩展程序仍仅限于每个站点一个。

### 在已发布仪表板中共享来自“数据解释”功能的解释

“数据解释”功能具有重新设计的用户界面，针对更广泛的业务用户受众进行了优化。作者（具有编辑权限的 Creator 或 Explorer）现在可以为已发布工作簿中仪表板和工作表的 Viewer（查看者）启用“数据解释”功能。Viewer（查看者）可以在视图中选择感兴趣的标记，并运行“数据解释”功能比以前更深入地探索他们的数据。

默认情况下不启用在查看模式下访问“数据解释”功能，因此作者将需要启用此选项。有关如何在查看模式下启用“数据解释”功能的信息，请参见[控制对“数据解释”功能的访问](https://help.tableau.com/current/online/zh-cn/explain_data_control_access.htm#EnableExplainData)。

有关“数据解释”功能的详细信息，请参见[使用“数据解释”功能更快地发现见解](https://help.tableau.com/current/online/zh-cn/explain_data.htm)、[“数据解释”功能入门](https://help.tableau.com/current/online/zh-cn/explain_data_basics.htm)和[使用“数据解释”功能的要求和注意事项](https://help.tableau.com/current/online/zh-cn/explain_data_requirements.htm#Control)。

### 配置自定义 OAuth

作为站点管理员，您现在可以为站点配置自定义 OAuth 客户端以覆盖默认 OAuth 客户端。有关详细信息，请参见 [配置自定义 OAuth](https://help.tableau.com/current/online/zh-cn/protected_auth.htm#custom_oauth_server)。

### 使用 Bridge 使更多数据保持最新

Bridge 新增了对以下连接器的支持：

- Alibaba AnalyticsDB for MySQL
- Alibaba Data Lake Analytics
- Databricks
- Denodo
- Impala
- Kyvos

有关 Bridge 连接的详细信息，请参见[与 Bridge 的连接](https://help.tableau.com/current/online/zh-cn/to_sync_local_data.htm)。

### 探索新的“在线管理见解”数据源

使用新的“在线管理见解”数据源更深入地了解您的 Tableau Cloud 站点。您现在可以连接到组数据源以识别用户的组成员身份，或连接到站点内容数据源以获取有关站点上内容项的管控信息。有关详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

### Tableau Catalog - 数据管理的一部分

**添加字段描述** - 您可以为已发布数据源中的字段添加描述，该描述随后将显示在数据源页面“世系”选项卡上的“描述”列中。您还可以在构建可视化项时在“数据”选项卡上看到描述。有关详细信息，请参见 Tableau Desktop 和 Web 制作帮助中的[描述已发布数据源中的字段](https://help.tableau.com/current/pro/desktop/zh-cn/qs_content_page.htm#describe-fields-in-a-published-data-source)。

**数据质量警告更新**

- **警告消息的格式化文本支持** - 创建或编辑数据质量警告消息时，您可以使用粗体、下划线和斜体设置文本格式，并包括链接或图像。有关详细信息，请参见[设置数据质量警告](https://help.tableau.com/current/online/zh-cn/dm_dqw.htm#how-to-set-a-quality-warning)。
- **警告所需的消息** - 创建数据质量警告时，您现在需要输入一条消息以显示给用户。（这不适用于将 Tableau 设置为监视数据提取刷新或流程故障时生成的警告。）有关详细信息，请参见[设置数据质量警告](https://help.tableau.com/current/online/zh-cn/dm_dqw.htm#how-to-set-a-quality-warning)。

**继承的描述出现在 Tableau Desktop 中** - 如果字段上游存在字段描述，则该描述会显示在 Tableau Desktop 中，并提供有关该描述从何处继承的信息。有关详细信息，请参见 Tableau Desktop 和 Web 制作帮助中的[描述已发布数据源中的字段](https://help.tableau.com/current/pro/desktop/zh-cn/qs_content_page.htm#describe-fields-in-a-published-data-source)。

**显示完整的表名称** - 完整的表名称已添加到表页面。

**按标记筛选** - 您现在可以在“连接到”对话框中按标记筛选数据库、文件和表。

**按嵌入式或非嵌入式进行筛选** - 在“外部资产”页面上，您可以按资产类别（嵌入式和非嵌入式）筛选数据库、文件和表。

### 在 Web 上创建参数动作

您现在可以在 Tableau Cloud 和 Tableau Server 中创建参数动作。创建参数动作时，您可以自定义数据在可视化项中的显示方式。用户可以通过直接与可视化项交互来更改参数值。有关详细信息，请参见[参数动作](https://help.tableau.com/current/pro/desktop/zh-cn/actions_parameters.htm)。

### 在 Web 上创建集动作

您现在可以在 Tableau Cloud 和 Tableau Server 中创建集操作。使用集来定义数据子集，然后使用集动作来控制集中的成员如何与视图中的其他数据进行比较。有关详细信息，请参见[集动作](https://help.tableau.com/current/pro/desktop/zh-cn/actions_sets.htm)。

2021 年 4 月新增

### Salesforce 身份验证

如果您的组织使用 Salesforce，则您可以启用 Tableau Cloud 以使用 Salesforce 帐户通过 OpenID Connect 进行单点登录。当您启用 Salesforce 身份验证时，系统会将用户定向到 Salesforce 登录页面，以便输入在 Salesforce 中存储和管理的凭据。可能需要最少的配置。请参见[Salesforce 身份验证](https://help.tableau.com/current/online/zh-cn/security_auth_sfdc.htm)。

2021 年 3 月新增

### 在重新设计的通知中心查看新评论和共享通知

用户现在可以通过选择 Tableau 站点右上角的钟形图标来查看新评论和共享的通知。重新设计的通知中心还显示流程和数据提取作业的更新。此更新后，旧通知将继续通过电子邮件发送，但不会显示在通知中心。若要继续通过电子邮件接收较旧的通知，请导航到站点设置。在“管理通知”下，为每个通知类型选择“电子邮件”。有关详细信息，请参见[浏览 Tableau 站点](https://help.tableau.com/current/pro/desktop/zh-cn/navigating.htm)。有关详细信息，请参见[站点设置参考](https://help.tableau.com/current/online/zh-cn/sites_add.htm)。

### Tableau Catalog - 数据管理的一部分

**自动数据质量警告**\- 您可以设置 Tableau 来监控数据提取刷新失败和流程运行失败。当发生故障时，Tableau 会生成向用户显示的数据质量警告。有关详细信息，请参见[设置数据质量警告](https://help.tableau.com/current/online/zh-cn/dm_dqw.htm)。

**快速搜索结果已扩展** \- 快速搜索结果现在包括外部资产上的标签。

#### 将 Einstein Discovery 预测添加到 Tableau 仪表板

使用新的 Einstein Discovery 仪表板扩展程序，当用户在视图中选择标记时，他们会看到预测和建议的动态更新，以改进预测结果。作者可以将扩展程序对象拖动到仪表板画布上，从扩展程序库中选择 Einstein Discovery，然后在 Tableau Cloud 中配置扩展程序。有关详细信息，请参见[“使用 Einstein Discovery 仪表板扩展程序在 Tableau 中浏览预测”](https://help.tableau.com/current/pro/desktop/zh-cn/einstein_discovery_dashboard_extension.htm)。

有关 Salesforce 和 Tableau 中必需的许可证，访问和权限的信息，请参见[访问要求](https://help.tableau.com/current/pro/desktop/zh-cn/einstein_discovery_predictions.htm#Requirem)。

有关 Tableau 中的 Einstein Discovery 的简介，请参见 [tableau.com](https://www.tableau.com/zh-cn/) 上的 [Tableau 中的 Einstein Discovery](https://www.tableau.com/zh-cn/products/add-ons/einstein-discovery) 页面和[演示](https://www.tableau.com/zh-cn/learn/webinars/einstein-discovery-tableau-demo)。

有关启用 Einstein Discovery 仪表板扩展程序所需的配置步骤的详细信息，请参见[配置 Einstein Discovery 集成](https://help.tableau.com/current/online/zh-cn/config_einstein_extensions.htm)。

2020 年 12 月新增

### 在 Web 上创建数据提取

现在，您可以在 Web 制作中直接创建数据提取，而无需使用 Tableau Desktop。有关详细信息，请参见[在 Web 上创建数据提取](https://help.tableau.com/current/online/zh-cn/datasource_extract.htm)。除了现有工作簿之外，还可以提取新的工作簿。或者，数据提取创建可以在后台运行，完成后可以通知您。这将允许您在创建数据提取时关闭制作会话，这可能有助于可能需要很长时间的大型数据提取。

### 在 Web 上创建流程并与其进行交互

现在，您可以使用 Tableau Prep Builder、Tableau Server 或 Tableau Cloud 创建流程来清理和准备数据。连接到数据、构建新流程或编辑现有流程，您的工作每隔几秒钟会自动保存一次。创建只有您可用的草稿流程，或发布流程以使其可供其他人使用。如果您具有 Data Management 功能，则从 Web 中运行单个流程，或者使用 Tableau Prep Conductor 按计划自动运行流程。有关详细信息，请参见[在 Web 上创建流程并与其进行交互](https://help.tableau.com/current/online/zh-cn/web_author_flows.htm)。

### 组织集合中的项（有限预览）

集合就像播放列表，允许您组织 Tableau 内容。创建用于个人参考的私有集合，或创建可由您站点上其他用户查看的公共集合。有关详细信息，请参见[组织集合中的项](https://help.tableau.com/current/pro/desktop/zh-cn/collections.htm)。

作为 Tableau 管理员，您可以通过更改站点设置“允许公共集合”来控制用户是否可将集合设置为公共。

集合可作为 Tableau Cloud 的有限预览获得。除非您的站点是预览的一部分，否则您不会看到集合。如果您是希望加入预览版功能的 Tableau 管理员， [请在此处注册](https://www.surveymonkey.com/r/WPJSL6D)。

### Tableau Catalog 更新 -Data Management 的一部分

Tableau Catalog 包括在单独许可的 Tableau Server 和 Tableau Cloud Data Management 功能中。有关详细信息，请参见[关于 Tableau Catalog](https://help.tableau.com/current/online/zh-cn/dm_catalog_overview.htm)。

此版本中包括以下功能：

**“数据质量警告历史记录”** - 站点管理员可以使用预先构建的管理视图“数据质量警告历史记录”查看站点上数据质量警告的使用情况。有关详细信息，请参见[数据质量警告历史记录](https://help.tableau.com/current/online/zh-cn/dm_adminview_dqw.htm)

**查看 Tableau Desktop 中的质量警告详细信息**\- Tableau Desktop 用户可以将鼠标悬停在“数据”选项卡上的警告图标上，以查看有关影响其工作簿中数据的数据质量警告的详细信息。有关详细信息，请参见[设置数据质量警告](https://help.tableau.com/current/online/zh-cn/dm_dqw.htm)。

**指标出现在世系中并显示数据质量警告** \- 数据质量警告现在显示在受警告影响的指标上。指标也会显示在“世系”工具中，使您能够查看在执行影响分析时数据更改会对指标产生怎样的影响。有关详细信息，请参见[创建指标并排查其问题（已停用）](https://help.tableau.com/current/online/zh-cn/metrics_create.htm#metrics-appear-in-tableau-catalog)。

### Tableau Prep Conductor 更新 - Data Management 的一部分

现在，Data Management 只需要使用 Tableau Prep Conductor 来计划和监视流程。其他与流程相关的任务不再需要您具有 Data Management。有关详细信息，请参见[Tableau Prep Conductor](https://help.tableau.com/current/online/zh-cn/prep_conductor_online_intro.htm)。

### 分析扩展程序

分析扩展程序允许您使用 R 和 python 等语言以及其他工具和平台在工作簿中扩展 Tableau 动态计算。这些设置端点使您能够在 Tableau Cloud 中的站点上配置分析扩展程序。请参见[配置与分析扩展程序的连接](https://help.tableau.com/current/online/zh-cn/config_r_tabpy.htm)。

### “数据问答功能数据使用情况和采用”管理视图

现在，您可以使用新的“数据问答功能使用情况”管理视图查看用户如何与站点上的“数据问答”（Ask Data）功能交互。仪表板突出显示了顶部“数据问答”（Ask Data）功能用户、数据源和数据源所有者，以及标题值指标。有关详细信息，请参见[数据问答功能使用情况](https://help.tableau.com/current/online/zh-cn/adminview_ask_data_usage.htm)。

2020 年 9 月和 10 月新增

### Bridge（旧版）计划已移至新位置

对于需要使用 Bridge（旧版）计划来使数据保持最新的数据提取数据源，您可以在数据源页面上的操作菜单中，从新位置查找和配置 Bridge（旧版）计划。有关详细信息，请参见[设置私有网络刷新计划](https://help.tableau.com/current/online/zh-cn/to_sync_schedule.htm)。

![Tableau Bridge 下拉菜单，其中包含使用 Bridge 进行计划的选项。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_schedule_leg_actions_menu.png)

**注意**：建议的计划没有改变位置，并继续与 Online 刷新计划集成。但是，“建议”计划不再标记为“建议”，以便更好地反映集成。此处描述的所有与 Bridge 相关的更新都已进行，以支持新的 Online [计划体验](https://help.tableau.com/current/online/zh-cn/schedule_add.htm#Add)。

### 自定义数据提取刷新计划

数据提取刷新计划现在可以完全自定义，不再需要从预先填充的计划列表中选择。现在，您可以创建和管理自定义的每小时、每天、每周和每月数据提取刷新计划。

有关详细信息，请参见[“在 Tableau Cloud 上计划刷新”](https://help.tableau.com/current/online/zh-cn/schedule_add.htm)。

### 关闭网页对象

若要防止仪表板中的网页对象显示目标 URL，请在站点设置中取消选择“启用网页对象”。

2020 年 8 月新增

### 为数据提取设置站点时区

站点中基于数据提取的数据源的默认时区是协调世界时 (UTC)。站点管理员现在可以选择设置其他时区。

有关详细信息，请参见[更改时间设置](https://help.tableau.com/current/online/zh-cn/tz_for_extracts.htm)。

### 自动挂起非活动工作簿的数据提取刷新

为了节省资源，Tableau 可以自动挂起非活动工作簿的数据提取刷新任务。此功能仅适用于完全数据提取刷新，不适用于增量数据提取刷新。此功能仅适用于每周运行一次或更频繁运行的刷新计划。

有关详细信息，请参见[自动挂起非活动工作簿和数据源的数据提取刷新](https://help.tableau.com/current/online/zh-cn/extract_auto_suspend.htm)。

### 使用“登录时授予角色”管理用户组的许可证

管理员可以为用户组设置最低站点角色，并在创建或修改该用户组时选择“登录时授予角色”。启用“登录时授予角色”可减少管理许可证的手动工作，因为管理员可以按组指定站点角色能力，并在用户实际需要时预配许可证。通过在用户登录前等待授予许可证，管理员可以简化许可证预配，而无需向非活动用户授予许可证。有关详细信息，请参见[登录时授予许可证](https://help.tableau.com/current/online/zh-cn/grant_role.htm)。

### 标记用于存档的过时内容

2020.2 中引入的“过时内容管理”视图现在增加了一个功能，允许您将内容标记为过时内容。然后可以选择将标记的内容存档。有关详细信息，请参见“过时内容”。

### Tableau Catalog 更新 -Data Management 的一部分

Tableau Catalog 包括在单独许可的 Tableau Server 和 Tableau Cloud Data Management 中。有关 Tableau Catalog 的详细信息，请参见[关于 Tableau Catalog](https://help.tableau.com/current/online/zh-cn/dm_catalog_overview.htm)。

此版本中包括以下功能：

**在 Tableau Desktop 中查看数据质量警告** - 当您在 Tableau Desktop 中打开带有数据质量警告的工作簿时，警告图标（蓝色圆圈或带感叹号的黄色三角形）会出现在工作簿工作表页面的“数据”选项卡上。有关详细信息，请参见[设置数据质量警告](https://help.tableau.com/current/online/zh-cn/dm_dqw.htm)

**添加了“敏感数据”警告类型** - 您可以使用此新警告类型为组织中的敏感数据设置数据质量警告。有关详细信息，请参见[设置数据质量警告](https://help.tableau.com/current/online/zh-cn/dm_dqw.htm)

**嵌入资产列在外部资产中** - 您现在可以看到列在“外部资产”页面中的嵌入资产。有关详细信息，请参见[为影响分析使用世系](https://help.tableau.com/current/online/zh-cn/dm_lineage.htm#embedded-asset-appears-in-external-assets)。

**标记外部资产** - 向数据库、表和列中添加标记，这样，除其他内容外，您可以标记具有个人身份信息 (PII) 的表和列。有关详细信息，请参见 Tableau Desktop 和 Web 制作帮助中的[标记项](https://help.tableau.com/current/pro/desktop/zh-cn/tags.htm)。

### Web 制作和与视图交互

与 Web 制作和与 Web 上的视图交互相关的新功能及增强功能列在[Tableau 中针对用户的新增功能和 Web 制作](https://help.tableau.com/current/pro/desktop/zh-cn/whatsnew_previous_versions_desktop_webauthor.htm#version-20203)和 [Tableau Desktop 功能比较](https://help.tableau.com/current/pro/desktop/zh-cn/server_desktop_web_edit_differences.htm)中。有关与 Web 制作和视图交互相关的主题，请参见[在 Web 上使用 Tableau](https://help.tableau.com/current/pro/desktop/zh-cn/web_author_home.htm)。

2020 年 6 月新增

### Tableau Bridge

**无需升级或安装 Bridge – 适用于发布者**

对于专门使用连接到本地关系数据的数据源的发布者，您不再需要维护当前客户端或升级到最新版本。只要使用建议计划（下一个要点）迁移刷新计划，并且管理员已安装并设置了至少一个 Bridge 2020.2 客户端，您就已全部设置完毕。有关详细信息，请参见[设置私有网络刷新计划](https://help.tableau.com/current/online/zh-cn/to_sync_schedule.htm)。

**集成刷新计划**

Bridge 的刷新计划现在与 Tableau Cloud 刷新计划集成。对于发布者，称为建议计划的的集成刷新计划意味着：

- 您可以更好地控制和灵活地管理自己的数据源。
- 对于某些数据源管理任务（比如更新连接凭据），您对于站点管理员的依赖性会降低。

![“计划数据提取刷新”对话框，其中包含建议的刷新计划。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_schedule_rec.png)

有关详细信息，请参见[Bridge 刷新计划与 Bridge 旧版计划](https://help.tableau.com/current/online/zh-cn/to_sync_schedule.htm#schedules)。

**使私有云数据保持最新**

使用 Bridge 使只能从专用网络内访问的云数据保持最新。有关详细信息，请参见[连接到私有云数据](https://help.tableau.com/current/online/zh-cn/to_bridge_vpc.htm)。

**为数据提取刷新启用的池化功能**

除了实时查询之外，客户端还可以跨网络中的所有 2020.2 客户端对数据提取刷新进行池化。对于站点管理员，数据提取刷新池化意味着：

- 您可以专注于提供可用性、吞吐量和延迟。
- 您可以优化客户端池的组成，以匹配实时查询的特征和数据提取刷新工作负载。

有关详细信息，请参见[配置池](https://help.tableau.com/current/online/zh-cn/to_enable_bridge_live_connections.htm)。

**更新的“设置”页面**

对于站点管理员，简化的“Bridge 设置”页面允许您配置要在池中包括或排除哪些客户端，并显示一个警告图标，以便于了解哪些客户端需要升级到最新版本。有关详细信息，请参见[配置池](https://help.tableau.com/current/online/zh-cn/to_enable_bridge_live_connections.htm#registered)。

![显示客户端连接状态的表格。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_settings_pooling_warning.png)

**注意：**仅当有较新的客户端可供下载时，警告图标才会显示。警告图标并不表示客户端或相关 Bridge 数据源存在问题。

2020 年 5 月新增

### 数据提取刷新的站点容量更新

为了提高站点性能并确保一致的计划体验，每天分配站点和并发数据提取刷新容量。有关详细信息，请参见[Tableau Cloud 容量](https://help.tableau.com/current/online/zh-cn/to_site_capacity.htm)。

### 使用关系为多表分析合并数据

关系是在 Tableau 中合并数据进行多表分析的一种灵活的新方法。数据源现在支持新逻辑层中的多表数据模型。Tableau 可识别数据源中的单独表，并在本机详细级别为每个表执行聚合。

Creator 可以使用关系合并表。在逻辑表之间使用关系可以更轻松地在正确的详细级别探索和分析多表数据，而无需编写专用计算来控制平均值和总计等聚合。

您无需为关系指定联接类型；在分析期间，Tableau 将根据工作表中的字段和分析上下文自动选择适当的联接类型。

**注意**：您的工作簿必须使用嵌入式数据源，您才能在 Tableau Server 或 Tableau Cloud 中的 Web 制作中的“数据源”页面中编辑关系。无法编辑已发布数据源的数据模型。

为了支持多表分析，Tableau 界面的几个部分已更改。“数据源”页面（画布、数据网格）、“查看数据”窗口和工作表中的“数据”窗格均已更新，以支持多表分析体验。有关详细信息，请参见[界面不同部分的变化](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_datamodel_whatschanged.htm#data-source-page-changes)。

**注意**：在 Tableau 2020.2 及更高版本中，“查看数据”列顺序已更改。为了支持关系和逻辑表，此更改是必需的。有关详细信息，请参见 [Tableau 2020.2 及更高版本中的“查看数据”列顺序更改](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_datamodel_whatschanged.htm#ViewDataColOrderChange)。

有关关系和数据源更改的详细信息，请参见以下主题：

- [2020.2 中数据源和分析的变化](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_datamodel_whatschanged.htm)
- [有关 2020.2 中关系、数据模型和数据源的问题](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_datamodel_faq.htm)
- [Tableau 数据模型](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_datamodel.htm)
- [关联您的数据](https://help.tableau.com/current/pro/desktop/zh-cn/relate_tables.htm)和[使用性能选项优化关系](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_relationships_perfoptions.htm)
- [分析如何适用于使用关系的多表数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_multitable_analysis_overview.htm)
- [多表分析疑难解答](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_multitable_analysis_overview.htm#Troubles)
- [演练：不要害怕关系](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_dont_be_scared.htm)

另请参见此 Tableau 博客文章：[关系，第 1 部分：在 Tableau 中引入新的数据建模](https://www.tableau.com/about/blog/2020/5/relationships-part-1-meet-new-tableau-data-model)

### 创建指标以跟踪数据

指标可帮助用户跟踪其数据的更改。用户可以从视图中创建指标，并使用它们来监视关键数字（如每日销售额）。有关用户如何创建指标的信息，请参见[创建指标并排查其问题（已停用）](https://help.tableau.com/current/online/zh-cn/metrics_create.htm)。

![网格中的多个指标](/tableau/current/zh-cn/online/zh-cn/Img/metrics_grid.png)

Tableau Cloud 管理员可以确保用户能够为站点创建指标或禁用指标。有关详细信息，请参见[针对指标进行设置](https://help.tableau.com/current/online/zh-cn/metrics_admin.htm)。

### 添加集控件，允许用户快速修改集的成员

使用集控件，受众无需编辑模式即可选择集的成员。用户只需直接与视图中的卡片交互，即可添加或移除集成员。再加上“集动作”，您拥有两个功能强大的补充功能，便于对您感兴趣的集进行可视化。

有关详细信息，请参见[创建集](https://help.tableau.com/current/pro/desktop/zh-cn/sortgroup_sets_create.htm)，或查看此博客文章：[使用集控件在用户友好的包中进行强大的分析](https://www.tableau.com/about/blog/2020/4/powerful-analytics-user-friendly-package-set-control)。

### 通过与可视化项直接交互，在集内添加或移除值

现在，使用“集动作”，您和您的受众可以使用可视化项本身以增量方式向集内添加值或从中移除值。只需与可视化项交互，并选择要包含或排除的标记。再加上新的“集控件”功能，您可以通过两种强大的方式来深入了解数据。

有关详细信息，请参见[集动作](https://help.tableau.com/current/pro/desktop/zh-cn/actions_sets.htm)。

### 使用浏览器上载和打开工作簿

用户现在可以将 Tableau 工作簿上载到 Tableau 站点，而无需通过 Tableau Desktop、REST API 或 TabCmd 进行发布。在 Tableau 站点中，具有“Creator”或“Explorer（可发布）”站点角色的用户可以选择“新建”\>“工作簿上载”以将 .twb 或 .twbx 文件（最多 50 MB）上载到项目。有关详细信息，请参见[将工作簿上载到 Tableau 站点](https://help.tableau.com/current/pro/desktop/zh-cn/upload.htm)。

![带有用于创建新项目、工作簿或流程，或上载现有工作簿的选项的菜单。](/tableau/current/zh-cn/online/zh-cn/Img/uploadworkbook.png)

### 通过 Tableau Cloud 的主页访问仪表板起始模板

站点管理员 Creator 现在可以从 Tableau Cloud 的主页中访问仪表板起始模板。使用这些预先设计的仪表板可以对来自常见业务应用程序（如 Salesforce 或 ServiceNow ITSM）的数据进行快速可视化。有关详细信息，请参见[使用加速器快速可视化数据](https://help.tableau.com/current/online/zh-cn/accelerators.htm)。

### Tableau Catalog 更新 -Data Management 的一部分

Tableau Catalog 包括在单独许可的 Tableau Server 和 Tableau Cloud Data Management 功能中。有关 Tableau Catalog 的详细信息，请参见[关于 Tableau Catalog](https://help.tableau.com/current/online/zh-cn/dm_catalog_overview.htm)。

此版本中包括以下功能：

**提高重要警告的可见性** \- 您可以将数据质量警告设置为高度可见，以便受警告影响的可视化项的用户看到通知，并且警告在 Tableau 的其他地方以更突出的黄色显示。有关详细信息，请参见[设置数据质量警告](https://help.tableau.com/current/online/zh-cn/dm_dqw.htm)，以及 Tableau Desktop 和 Web 制作帮助中[在视图中浏览和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information)中的“使用‘数据详细信息’查看可视化项信息”。

**仪表板显示在“世系”窗格中** \- 当您在世系中选择“仪表板”项时，可以看到下游仪表板的列表。有关详细信息，请参见[为影响分析使用世系](https://help.tableau.com/current/online/zh-cn/dm_lineage.htm)。

**针对“已认证”和数据质量警告进行筛选外部资产** \- 除了使用搜索来缩小针对外部资产的选择之外，您现在还可以按“已认证”和数据质量警告筛选数据库、文件和表。

**连接时有更多的筛选器** \- 连接到数据时，可以依据连接类型筛选数据库和表。

### 有关新增功能的详细信息

与 Web 制作和与 Web 上的视图交互相关的其他新功能及增强功能列在 [Tableau 中针对用户的新增功能](https://help.tableau.com/current/pro/desktop/zh-cn/whatsnew_previous_versions_desktop_webauthor.htm#version-20202)以及 [Web 制作和 Tableau Desktop 功能比较](https://help.tableau.com/current/pro/desktop/zh-cn/server_desktop_web_edit_differences.htm)中。有关与 Web 制作和视图交互相关的主题，请参见[在 Web 上使用 Tableau](https://help.tableau.com/current/pro/desktop/zh-cn/web_author_home.htm)。

2020 年 2 月新增

### 使用动态参数自动刷新参数

现在，您可以将参数的当前值设置为独立于视图的单值计算的结果。此外，还可以基于某个数据源列刷新参数的值列表（或域）。这意味着，每次打开工作簿且 Tableau 连接到参数引用的数据源时，工作簿中引用该参数的每个位置都将使用最新的值或域。

有关详细信息，请参见[创建参数](https://help.tableau.com/current/pro/desktop/zh-cn/parameters_create.htm)。

### 通过外部身份提供程序自动进行用户配置和组同步

您可以使用标识提供程序 (IdP) 自动在 Tableau Cloud 中组添加或移除用户，或者从组中添加或移除成员。Tableau Cloud IdP 用户管理使用跨域身份管理 (SCIM) 标准，这是一种用于自动交换用户身份信息的开放式标准。目前我们支持具有以下 IdP 的 SCIM：

- Okta
- OneLogin

SCIM 用于对诸如 Tableau Cloud 等云应用程序中的用户进行配置。云 IdP 集中管理用户身份，包括将用户分配给应用程序和组。IdP 使用 SCIM 标准来确保“下游”应用程序与使用 IdP 设置的这些配置分配保持同步。通过这种方式管理用户可以提高安全性，并且可大大减少 Tableau Cloud 站点管理员管理站点用户和组成员身份所需执行的手动工作量。

有关详细信息，请参见[SCIM](https://help.tableau.com/current/online/zh-cn/scim_config_online.htm)。

### 支持基于登录名的许可证管理

基于登录名的许可证管理 可帮助您为在 Tableau Server 和 Tableau Cloud 上具有 Creator 角色的用户管理许可。具有 Explorer 或 Viewer（查看者）角色的用户无法使用此功能。如果将基于角色的订阅与 Tableau Server 或 Tableau Cloud 结合使用，则可以使用 基于登录名的许可证管理 来简化许可证管理，从而不必使用单独的 Tableau Desktop 和 Tableau Prep Builder 产品密钥。您只需要管理本地 Tableau Server 的一个或多个产品密钥，或者，如果是 Tableau Cloud，您根本无需管理任何产品密钥。

有关详细信息，请参见[使用基于登录名的许可证管理激活 Tableau](https://help.tableau.com/current/online/zh-cn/license_lblm.htm)。

### 权限对话框的更新

使用新的权限对话框更快地设置权限。新的权限[模板](https://help.tableau.com/current/online/zh-cn/permissions.htm#templates)和功能分组与常见用户方案匹配。使用直接编辑（双击进入编辑模式），编辑权限规则比以往更容易。在不预先选择的情况下同时搜索组和用户。[复制](https://help.tableau.com/current/online/zh-cn/permissions.htm#copy-and-paste-permissions)自定义权限规则并将为其他组或用户粘贴该规则。通过新的设置，更直观地将项目管理交给[项目主管](https://help.tableau.com/current/online/zh-cn/permissions.htm#set-a-project-leader)。有关权限的详细信息，请参见[权限](https://help.tableau.com/current/online/zh-cn/permissions.htm)。

### 锁定嵌套项目

监管权限现在更加灵活。可以针对嵌套项目单独锁定项目权限。顶层项目可以充当具有不同权限模型的项目的组织容器。非管理员可以创建新的锁定项目。有关详细信息，请参见[“锁定内容权限”](https://help.tableau.com/current/online/zh-cn/permissions.htm#lock-content-permissions)。

### **“立即运行”**设置

这个新的设置允许服务器管理员配置是允许还是阻止用户手动运行数据提取刷新、流程运行和订阅。“立即运行”设置位于“常规设置”页面上，并且默认情况下处于选定状态以允许允许用户手动运行作业。

### Tableau Catalog 更新 -Data Management 的一部分

Tableau Catalog 包括在单独许可的 Tableau Server 和 Tableau Cloud Data Management 功能中。有关 Tableau Catalog 的详细信息，请参见[关于 Tableau Catalog](https://help.tableau.com/current/online/zh-cn/dm_catalog_overview.htm)。

此版本中包括以下功能：

**增加了连接器**\- 连接到来自外部资产的更多数据。我们增加了对以下连接器的支持：Google Big Query、Google 云端硬盘、Google 表格、Box、Dropbox 和 OneDrive。

**创建工作簿**\- 从“外部资产”页面或者数据库或表页面为 Catalog 支持的连接创建工作簿。有关详细信息，请参见 Tableau Desktop 和 Web 制作帮助中 [Creator：Web 制作入门](https://help.tableau.com/current/pro/desktop/zh-cn/getstarted_web_authoring.htm#tableau-catalog-users-create-workbooks-from-external-assets)中的“Tableau Catalog 用户通过外部资产创建工作簿”。

**针对“已认证”和数据质量警告进行筛选** \- 按“已认证”筛选数据源、数据库、文件和表，按连接筛选数据源，以及按数据质量警告筛选数据库和表。有关详细信息，请参见 Tableau Desktop 和 Web 制作帮助中 [Creator：连接到 Web 上的数据](https://help.tableau.com/current/pro/desktop/zh-cn/creator_connect.htm#open-the-connect-to-data-page)中的“打开‘连接到数据’页面”或[使用 Tableau Server 或 Tableau Cloud 连接到数据](https://help.tableau.com/current/pro/desktop/zh-cn/examples_tableauserver.htm#connect-from-tableau-desktop)中的“通过 Tableau Desktop 连接”。

**增强的“数据详细信息”窗格** -

- 查看一个迷你图，其中包含过去 12 周内查看工作表或仪表板的次数。
- 很容易看到视图上有警告。
- 展开字段以查看字段元数据，例如说明或计算。
- 当工作簿中的字段继承其说明时，查看说明的来源。
    
    有关详细信息，请参见 Tableau Desktop 和 Web 制作帮助中[在视图中浏览和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/data_explore_analyze_interact.htm#use-data-details-to-see-visualization-information)中的“使用‘数据详细信息’查看可视化项信息”。

2020 年 10 月新增

### Web 制作和与视图交互

有关与 Web 制作和 Web 视图交互相关的新功能及增强功能的列表，请参见 [Tableau 中针对用户的新增功能](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#whatsnew_desktop.htm)以及 [和 Web 制作和Tableau Desktop 功能比较](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#server_desktop_web_edit_differences.htm)中的“准备、制作和查看数据”下列出的功能。有关与 Web 制作和视图交互相关的主题，请参见[在 Web 上使用 Tableau](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#web_author_home.htm)。

### 视图建议

Tableau Cloud 现在提供视图建议，以帮助用户发现相关内容。若要详细了解这些建议，请参见[发现建议的视图](https://help.tableau.com/current/pro/desktop/zh-cn/recommendations.htm)。

通过“设置”页面上“视图建议”下的选项，可以控制建议是否显示在您的站点上，或者用户名是否显示在建议工具提示中。

### 表可视化项增强功能

作者现在可以创建最多包含 50 列的宽表。具有离散字段的宽表现在也可以水平滚动。有关更多详细信息，请参见[定义表结构](https://help.tableau.com/current/pro/desktop/zh-cn/formatting_tableoptions.htm)。此外，请参见 [datavis.blog](https://datavis.blog/) 上 Tableau Public 大使 Ambassador Marc 发布的有关[包含 50 列的表](https://datavis.blog/2019/10/07/50-column-tables/)的这篇博文。

### 在 Web 上创建数据提取

现在，您可以在浏览器中创建数据提取，而无需使用 Tableau Desktop。有关详细信息，请参见[在 Web 上创建数据提取](https://help.tableau.com/current/online/zh-cn/datasource_extract.htm)。您还可以使用 tabcmd 中新的 `createextracts` 和 `deleteextracts` 命令为已发布工作簿或数据源创建或删除数据提取。有关详细信息，请参见 [tabcmd 命令](https://help.tableau.com/current/online/zh-cn/tabcmd_cmd.htm)。

### 使用“在线管理见解”（测试版）获取视图加载时间

最新版本的“在线管理见解”附带了“可视化项加载时间向下钻取”仪表板和“TS Web 请求”数据源。您可以使用这两种资源来帮助制作视图的用户更好地了解使用这些视图的用户的体验。有关详细信息，请参见[浏览预先构建的工作簿](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm#dashboards)和[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm#datasources)。

仪表板和数据源可_按请求_作为版本内测试版功能提供给您。要加入测试版计划或提供有关新的“在线管理见解”内容的想法和理念，请登录[早期反馈](https://prerelease.tableau.com/key/online_admin)站点。

### 在 Tableau Bridge 客户端未运行时禁用电子邮件通知

如果计划刷新似乎未按计划运行，或者要停止接收有关客户端未运行的通知，您可以禁用电子邮件通知。有关详细信息，请参见[更改 Bridge 客户端设置](https://help.tableau.com/current/online/zh-cn/to_sync_change_computer_site.htm#notrunning)。

### 请求访问权限

当用户没有查看权限时，他们现在可以请求访问权限以查看项目、工作簿或视图。当有人请求访问内容时，Tableau 会通过电子邮件将电子邮件发送给控制该内容权限的人员，其中包含有关请求的信息以及有关进行访问权限更改的说明。有关管理权限的信息，请参见[权限](https://help.tableau.com/current/online/zh-cn/permissions.htm)。

### 限制用户信息的可见性

“用户可见性”站点设置允许管理员管理具有“Viewer”（查看者）和“Explorer”站点角色的用户是否能查看站点上的其他用户和组，这一点对于多个客户端使用的站点非常重要。当“用户可见性”设置为“受限”时，Explorer 和 Viewer（查看者）将无法查看其他用户的相关信息，其中包括别名、项目所有权、注释等。Creator 和管理员（包括站点管理员 Explorer）仍可以查看用户信息。默认情况下，“用户可见性”设置为“完整”。有关详细信息，请参见[管理站点用户可见性](https://help.tableau.com/current/online/zh-cn/user_visibility.htm)。

### 为站点启用或禁用“数据问答”(Ask Data) 功能

作为站点管理员，您可以在站点设置的“常规”区域控制“数据问答”（Ask Data）功能的可用性。有关详细信息，请参见[为站点禁用或启用“数据问答”(Ask Data) 功能](https://help.tableau.com/current/online/zh-cn/ask_data_enable.htm)。

### 管理沙盒化扩展程序

Tableau 现在支持沙盒化扩展程序，这是一种在 Tableau 托管的受保护环境中运行的新型仪表板扩展程序。像支持网络的扩展程序一样，沙盒化扩展程序是一些 Web 应用程序，这些应用程序运行在自定义仪表板区域中，并可使用 [Tableau Extensions API](https://tableau.github.io/extensions-api/) 与仪表板的其他部分交互。尽管支持网络的扩展程序具有对 Web 的完全访问权限，但沙盒化扩展程序无法共享数据或在 Tableau 外部进行网络调用。沙盒化扩展程序为 Tableau 用户和管理员提供了新的安全级别。

若要了解有关控制扩展程序的详细信息，请参见[在 Tableau Cloud 中管理仪表板扩展程序和可视化项扩展程序](https://help.tableau.com/current/online/zh-cn/dashboard_extensions_server.htm)。若要详细了解扩展程序安全性和部署策略，请参见 Tableau Server 帮助中的[扩展程序安全性](https://help.tableau.com/current/server/zh-cn/security_extensions.htm)。

2019 年 9 月新增

### 增加了对意大利语的支持

Tableau 已增加了对意大利语的支持。现在可将 Tableau 设置为用十一种语言之一来显示用户界面：

- 中文（简体）
- 中文（繁体）
- 英语（英国）
- 英语（美国）
- 法语
- 德语
- 意大利语
- 日语
- 朝鲜语
- 葡萄牙语
- 西班牙语

有关详细信息，请参见 Tableau 用户帮助中的[更改语言和区域设置](https://help.tableau.com/current/pro/desktop/zh-cn/useracct.htm#change-language-and-locale)。

除了在所有 Tableau 产品中支持意大利语之外，还提供了这些语言版本的帮助。若要阅读您的首选语言版本的帮助，请在 Tableau 网站上导航到 [Tableau 帮助](https://www.tableau.com/zh-cn/support/help)页面的底部，并从页脚中选择语言。

![语言选项菜单](/tableau/current/zh-cn/online/zh-cn/Img/language_footer_generic.png)

### Tableau Data Management

Data Management 能力通过一个新许可证提供，可帮助客户在其 Tableau Server 或 Tableau Cloud 环境中管理 Tableau 内容和数据资产。Tableau Prep Conductor 和 Tableau Catalog 包含在 Data Management 中。有关详细信息，请参见[关于 Data Management](https://help.tableau.com/current/online/zh-cn/dm_overview.htm)。

### Tableau Prep Conductor — Data Management 的一部分

Tableau Prep Conductor 包括在单独许可的 Tableau Server 和 Tableau Cloud Data Management 功能中。Tableau Prep Conductor 利用 Tableau Cloud 的计划和跟踪功能，因此您可以自动运行流程来更新流程输出，而不是在数据更改时登录到 Tableau Prep 来手动运行单个流程。有关详细信息，请参见[Tableau Prep Conductor](https://help.tableau.com/current/online/zh-cn/prep_conductor_online_intro.htm)。

### Tableau Catalog 功能 — Data Management 的一部分

Tableau Catalog 包括在单独许可的 Tableau Server 和 Tableau Cloud Data Management 功能中，为您在数据管理空间中提供了各种各样的功能。您可以使用 Tableau Catalog 来发现数据、呈现数据资产、传达数据质量、执行影响分析，以及跟踪 Tableau 内容中使用的数据的世系。有关详细信息，请参见[关于 Tableau Catalog](https://help.tableau.com/current/online/zh-cn/dm_catalog_overview.htm)。

### Tableau 元数据 API

如果您是开发人员，并且有兴趣访问通过 Tableau Catalog 建立索引或显示的元数据，请参见 [Tableau 元数据 API 帮助](https://help.tableau.com/current/api/metadata_api/zh-cn/index.html)。

### 使用“数据解释”功能浏览和检查视图

使用“数据解释”功能检查、发现和深入了解可视化项中的标记。“数据解释”功能可为所选标记提出统计解释的建议，包括不在当前视图中的数据源中可能相关的数据，使您能通过一种新的方式来浏览数据。

当具有编辑权限的 Creator 和 Explorer 在 Desktop 中编辑视图，或者在 Tableau Cloud 或 Tableau Server 中的 Web 上编辑视图时，他们可以使用“数据解释”功能。

解释为您提供有关数据点可能会如何影响标记值的相关信息及可视化项。您可以随后打开可视化项以进一步研究。有关详细信息，请参见 Tableau 用户帮助中的[使用“数据解释”功能检查视图](https://help.tableau.com/current/pro/desktop/zh-cn/explain_data.htm)。

![选择一个标记并选择“数据解释”功能以了解有关基础数据的详细信息。](/tableau/current/zh-cn/online/zh-cn/Img/explaindata_overview.gif)

### “数据问答”（Ask Data）功能（Ask Data）改进之处

用户现在能够在 HTML 页面中嵌入“数据问答”（Ask Data）功能（Ask Data）、调整相对日期筛选器，以及查看上下文中的顶部和底部离群值。有关详细信息，请参见 Tableau 用户帮助中的[使用“数据问答”（Ask Data）功能（Ask Data）自动生成视图](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data.htm)。

![仪表板部分中突出显示的嵌入图标。](/tableau/current/zh-cn/online/zh-cn/Img/ask_data_embed.png)

除了字段名之外，数据源所有者和 Tableau 管理员现在可以为字段值添加同义词。有关详细信息，请参见 Tableau 用户帮助中的[针对“数据问答”（Ask Data）功能（Ask Data）优化数据](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data_optimize.htm)。

![行业字段详细信息窗口，其中的 85 个唯一值已展开，显示行业值及其同义词的示例。例如，贷款人和信用合作社显示为银行业的同义词。](/tableau/current/zh-cn/online/zh-cn/Img/ask_data_value_synonyms_expanded.png)

### 作业管理

站点管理员现在可以查看、监视和管理作业。有关详细信息，请参见[在 Tableau Cloud 中管理后台作业](https://help.tableau.com/current/online/zh-cn/server_backgrounder_job_management.htm)。  

2019 年 5 月新增

### 为 Tableau 选择十种不同的语言

Tableau 新增了对两种新语言的支持：中文（繁体）和英语（英国）。现在可将 Tableau 设置为用十种语言之一来显示用户界面：

- 中文（简体）
- 中文（繁体）
- 英语（英国）
- 英语（美国）
- 法语
- 德语
- 日语
- 朝鲜语
- 葡萄牙语
- 西班牙语

有关详细信息，请参见 Tableau 用户帮助中的[更改语言和区域设置](https://help.tableau.com/current/pro/desktop/zh-cn/useracct.htm#change-language-and-locale)。

除了在所有 Tableau 产品中支持两种新语言之外，还提供了这些语言版本的帮助。若要阅读您的首选语言版本的帮助，请在 Tableau 网站上导航到 [Tableau 帮助](https://www.tableau.com/zh-cn/support/help)页面的底部，并从页脚中选择语言。

![语言选项菜单](/tableau/current/zh-cn/online/zh-cn/Img/language_footer.png)

### 帮助设计

每个帮助页面的右下角会显示一个蓝色的“发送反馈”图标，使您能更轻松地发送有关主题中的内容的反馈。单击该图标可以让我们知道主题对您是否有帮助，还可以针对需要改进的方面提出意见。  

### 使用“在线管理见解”创建自定义管理视图

为站点用户启用“在线管理见解”，以便创建有关 Tableau Cloud 采用情况、站点流量、许可证分配的自定义管理视图。有关详细信息，请参见[使用“在线管理见解”创建自定义视图](https://help.tableau.com/current/online/zh-cn/adminview_insights.htm)。

### 针对未完成的数据提取刷新配置电子邮件通知

作为 Tableau Bridge 执行的数据提取刷新的数据源所有者，您可以将 Tableau Cloud 配置为针对未完成的刷新向您发送电子邮件通知。有关详细信息，请参见[更改 Bridge 客户端设置](https://help.tableau.com/current/online/zh-cn/to_sync_change_computer_site.htm#refresh-alert)。

### Tableau Bridge 改进之处

下面是对 Tableau Bridge 客户端和工作流的一些其他改进之处。

- 从客户端菜单访问 Tableau Bridge 相关管理视图。
- 直接客户端中快速确定是否支持实时查询。
    
    ![Tableau Bridge 链接到您的数据源，站点上禁用了实时连接。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_client_livequery_disabled.png)
- 当计划的刷新由于客户端未运行而无法启动时，会收到电子邮件通知。  
    **注意：**Tableau Cloud 升级到 2019.2 后，某些数据源所有者可能会看到有关 Tableau Bridge 客户端未运行的通知大量出现。有关详细信息，请参见[计划刷新似乎未按计划运行：](https://help.tableau.com/current/online/zh-cn/to_bridge_troubleshoot.htm#notrunning)。

### “数据问答”（Ask Data）功能（Ask Data）改进之处

对于用户，“数据问答”（Ask Data）功能（Ask Data）现在允许您以对话方式提出问题，应用简单的计算，并创建多个工作表。有关详细信息，请参见 Tableau 用户帮助中的[使用“数据问答”（Ask Data）功能（Ask Data）自动生成视图](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data.htm)。

![用于向可视化项中添加字段或筛选器的搜索字段。](/tableau/current/zh-cn/online/zh-cn/Img/ask_data_adjust_textbox.png)

对于数据管理员和站点管理员：

- 诸如“year”和“date”等单词为分析函数保留，应避免在字段名中使用。
- 现有只有数据源所有者和 Tableau 管理员才能为字段名添加同义词，从而为用户提供了更一致的体验。
- “使用情况分析”仪表板显示最常用的查询、主要的用户和其他有用信息。
    
    ![仪表板显示“数据问答”(Ask Data) 功能 使用情况分析，例如唯一用户、用户查询、建议结果、随时间推移的使用情况、主要用户和主要字段。](/tableau/current/zh-cn/online/zh-cn/Img/ask_data_usage_viz.png)

有关详细信息，请参见 Tableau 用户帮助中的[针对“数据问答”（Ask Data）功能（Ask Data）优化数据](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data_optimize.htm)。

### 主页和导航改进之处

对于用户和管理员，新的导航更改和页面使他们可以更轻松地开始操作和找到相关内容：

- 使用新的主页可以访问最近的视图、查找收藏夹内容以及查看站点上的热门内容。欢迎横幅和操作由站点角色定制，可帮助用户开始操作。

![主页内容概述](/tableau/current/zh-cn/online/zh-cn/Img/home_overview.png)

- 专用的“收藏夹”和“最近”页面使用户可以访问他们所有最重要的内容。使用每页右侧的排序和筛选选项查找相关内容。
- 利用左侧新的导航面板，用户能够在站点上的重要页面之间快速跳转，包括“浏览”页面，他们可在该页面上集中看到所有站点内容。该面板会根据屏幕大小自动调整，并且可以折叠。

![导航面板折叠](/tableau/current/zh-cn/online/zh-cn/Img/Site_menu.gif)

- 当用户查看或创建可视化项时，左侧的导航面板会消失，以便为分析留出更多空间。紧凑的标题让您可以轻松地浏览项目分层结构、搜索网站以及根据需要访问收藏夹。

若要了解详细信息，请参见 Tableau 用户帮助中的[浏览 Tableau 站点](https://help.tableau.com/current/pro/desktop/zh-cn/navigating.htm)。

### “通知”侧边面板

当用户在任何视图中选择“通知”时，一个新的面板将显示可视化项已存在的通知。若要创建其他人可见的通知，请在创建通知时选择“对其他人可见”。在 2019.2 之前创建的通知对其他人不可见，但可以更新为对其他人可见。若要了解详细信息，请参见 Tableau 用户帮助中的[从 Tableau Cloud 或 Tableau Server 中发送数据驱动型通知](https://help.tableau.com/current/pro/desktop/zh-cn/data_alerts.htm)。

### 对于 Viewer（查看者）角色支持的自定义视图

以前，创建自定义视图需要 Creator 或 Explorer 许可证，但现在 Viewer（查看者）也可以创建视图。有关详细信息，请参见 Tableau 用户帮助中的[使用自定义视图](https://help.tableau.com/current/pro/desktop/zh-cn/customview.htm)。

### 设置默认站点开始页面

管理员可以为站点上的每个人设置默认开始页面。当站点用户登录到 Tableau Cloud，他们将进入管理员设置的开始页面。有关详细信息，请参见[为所有用户设置默认开始页面](https://help.tableau.com/current/online/zh-cn/maintenance_startpg.htm)。

### Web 制作改进之处

- 在创建数据源时添加带有参数的存储过程。
- 查看 Web 制作中的状态栏以查找有关视图的信息，包括选定标记与总标记之比、行和列以及聚合。有关状态栏的详细信息，请参见 Tableau 用户帮助中的[状态栏信息](https://help.tableau.com/current/pro/desktop/zh-cn/environment_workspace.htm#StatusBar)。
- 使用下拉字段菜单更改字段的聚合。右键单击并拖动（在 macOS 上，右键单击并按住 Option，然后拖动）任何卡或功能区上的字段，并选择一种聚合类型。这会将该字段与所选的聚合一起放在卡或功能区上。
- 创建、编辑和移除参数。

2019 年 2 月新增

### 改进的内容浏览

您可以通过一种新方式来浏览共享内容。打开某个项目时，您将能够看到在一个网格或列表中看到该项目包含的所有内容（工作簿、视图、数据源、流程和嵌套项目）。由于您不再需要为不同的内容类型导航单独的页面，因此查找内容更加容易。有关详细信息，请参见[浏览 Tableau 站点](https://help.tableau.com/current/pro/desktop/zh-cn/navigating.htm)。

![显示内容类型混合的项目](/tableau/current/zh-cn/online/zh-cn/Img/mycontent_project.png)

### 进行“数据问答”（Ask Data）以自动创建可视化项

“数据问答”（Ask Data）功能引入了一种全新的数据交互方式，使您能键入问题并立即在 Tableau 中得到回答。答案以自动数据可视化项的形式体现，不再需要手动拖放字段或了解数据结构的细微差别。

利用对像时间系列和空间分析这样的关键分析概念的支持，以及对像“last year”（去年）、“earliest”（最早）和“most popular”（最热门）这样的对话短语的理解，“数据问答”（Ask Data）使您能自然地提出复杂的问题。

拥有数据源直接访问权限的所有用户角色（Creator、Explorer 和交互者）都可使用“数据问答”（Ask Data）功能（Ask Data）。

有关详细信息，请参见 Tableau 用户帮助中的[使用“数据问答”（Ask Data）功能（Ask Data）自动生成视图](https://help.tableau.com/current/pro/desktop/zh-cn/ask_data.htm)。

![按国家/地区和品种划分的葡萄酒总价的树状图。](/tableau/current/zh-cn/online/zh-cn/Img/ask_data_intro.png)

### 矢量平铺背景地图

在 Tableau Cloud 或 Tableau Public 上创建或发布到其中的地图现在使用矢量平铺图来提高地理数据浏览速度。现在，当您平移或缩放时，地图显示得更清晰且更平滑，并且标签和图标可动态调整大小或形状以适应视图。新的矢量平铺地图取代了驱动 Tableau 背景地图的基础技术，带来了更平滑且更清晰的体验。Tableau 地图的背景绘图法也已更新。

![放大地图。](/tableau/current/zh-cn/online/zh-cn/Img/MapZoom.gif)

### 新的用于 Web 制作的云连接器

使用 Box、Dropbox、Google 云端硬盘、Google BigQuery 和 OneDrive 连接器将 Tableau Cloud Tableau Server 连接到您的数据。有关详细信息，请参见 [Creator：连接到 Web 上的数据](https://help.tableau.com/current/online/zh-cn/creator_connect.htm)。

### 项目卡图像

项目卡图像将不再显示在项目卡上，除非它们作为项目说明中的最后一项添加，并且括在 **!** （感叹号）内。有关详细信息，请参见[添加项目图像](https://help.tableau.com/current/online/zh-cn/custom_projectimage.htm)。

### 挂起的订阅通知

如果订阅了视图或工作簿，您将会定期收到包含该内容的电子邮件快照。现在，如果某些原因导致订阅失败，您将收到电子邮件通知，其中包含用于恢复或删除失败通知的链接。有关详细信息，请参见[创建视图或工作簿订阅](https://help.tableau.com/current/online/zh-cn/subscribe_user.htm)。

### 在 Tableau Cloud 和 Tableau Public 中查看新的人口统计数据

Tableau Cloud 和 Tableau Public 具有与 Tableau Desktop 相比不同的新人口统计数据来源。如果您的地图在 Tableau Desktop 中使用人口统计数据层，则在将地图发布到 Tableau Cloud 或 Tableau Public 时，您可能会注意到一些细微差异，包括时间段和图例中的值间断。此外，当发布到 Tableau Cloud 或 Tableau Public 时，Tableau Desktop 中使用“块组”数据层选项的地图将自动更新为“人口普查区”。将地图发布到 Tableau Cloud 或 Tableau Public 时，Tableau Desktop 中出现的六个人口统计数据层将不会出现：

- 人口增长预测
- 家庭增长预测
- 住房单元增长预测
- 有效购买收入（中值）
- 年建造建筑（中值）
- 居住时间（年平均值）

将地图从 Tableau Desktop 发布到 Tableau Server 不会导致任何差异。

### 筛选器改进

按住 Ctrl 并单击（在 Mac 上按住 Control 并单击）可以在视图的多值筛选器中选择多个值。所选值可以是非连续的，并用灰色突出显示指明。选择了值之后，您可以单击其中任何一个复选框来同时清除或选择值。

### Web 制作增强功能

- 新的用于 Web 制作的云连接器：使用 Box、Dropbox、Google 云端硬盘、Google BigQuery 和 OneDrive 连接器将 Tableau Cloud 或 Tableau Server 连接到您的数据。
- 数据改进：在 Tableau Cloud 或 Tableau Server 中连接到新数据源的作者现在可以运行初始 SQL，并可以连接到自定义 SQL 查询，以及添加联接计算来解决联接中字段之间的不匹配。
- 为了更好地区分仪表板项目，您现在可以使用“布局”窗格的“项目分层结构”区域或画布上每个对象的下拉菜单来重命名这些项目。
- 发布到 Web 后，在浏览器中单击“预览设备布局”可查看您的设计在台式计算机、平板电脑和手机上的外观。

有关新功能的相关信息，另请参见 Tableau Desktop 和 Web 制作帮助中的[新增功能](https://help.tableau.com/current/pro/desktop/zh-cn/whatsnew_desktop.htm)。

### 使用管理视图查看和监视 Tableau Bridge 数据提取刷新任务

使用管理员视图查看和监视 Tableau Bridge 执行的数据提取刷新任务。有关详细信息，请参见[Bridge 数据提取](https://help.tableau.com/current/online/zh-cn/adminview_bridge_extract.htm)。

### 在 Tableau Bridge 中为数据提取刷新配置超时限制

为了确保长时间运行的刷新任务不会阻止其他数据提取刷新，您可以为 Tableau Bridge 客户端执行的刷新任务强制实施超时限制。有关详细信息，请参见[更改 Bridge 客户端设置](https://help.tableau.com/current/online/zh-cn/to_sync_change_computer_site.htm#timeout)。

### 在 Tableau Cloud 上查找 Tableau Bridge 客户端版本号

作为站点管理员，您可以在 Tableau Cloud 上检查与您的站点关联的 Tableau Bridge 客户端的版本号。

![“客户端状态”表，其中“版本”列突出显示。 ](/tableau/current/zh-cn/online/zh-cn/Img/to_sync_admin_client_version.png)

**注意：**如果客户端的版本号缺失，请登录到安装了客户端的计算机，并从客户端登录到 Tableau Cloud。如果执行该操作后版本号未显示，请考虑升级到最新的客户端。

### 帮助设计

已经进行了更新来帮助您在我们的内容中导航，其中包括用于快速扫描并在页面上选择不同主题的新的右键菜单。

2018 年 10 月新增

### Web 制作增强功能

- 构建密度地图和图表。使用密度标记来创建可帮助您标识数据中的“热点”的地图和图表。
- 向仪表板中添加图像对象。轻松调整您的图像，添加目标 URL，并添加替代文本来改善仪表板的辅助功能。
- 向仪表板中添加导航按钮。按钮可帮助用户导航到另一个仪表板、工作表或故事。根据需要使用您自己的图像自定义按钮，或者添加引导性工具提示文本。
- 通过将工作表背景颜色设置为“无”，使工作表变为透明。
- 选择“复制为交叉表”以向工作簿中插入一个新工作表，并用原始工作表中的数据交叉表视图来填充该工作表。
- 创建、移动点、标记和区域注释并调整其大小。

有关新功能的相关信息，另请参见 Tableau Desktop 和 Web 制作帮助中的[新增功能](https://help.tableau.com/current/pro/desktop/zh-cn/whatsnew_desktop.htm)。

### 产品帮助搜索、导航和布局改进

产品帮助内的搜索结果已扩展为包括所有 Tableau 产品和帮助文章的结果。帮助布局和导航（例如目录位置和浏览路径）已更新，创造出更加一致的跨产品帮助体验。

### 在行级别保护数据提取数据的安全

使用现有方法在行级别保护数据提取数据的安全，在 Tableau 中实现行级别安全性。有关详细信息，请参见 Tableau 用户帮助中的[在数据行级别限制访问权限](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#publish_userfilters.htm)。

2018 年 7 月新增

Tableau Cloud 已迁移到 Linux 服务器。有关详细信息，请参见 Tableau 网站上的 [Tableau Cloud Pod 迁移](https://www.tableau.com/zh-cn/support/online-upgrade#tpVxeRf3YBvOXQLW.99)。

### Tableau 帮助的更改

产品帮助内的搜索结果已扩展为包括所有 Tableau 产品和帮助文章的结果。帮助布局和导航（例如目录位置和浏览路径）已更新，创造出更加一致的跨产品帮助体验。

### 独立于 Tableau Desktop 安装 Tableau Bridge

从版本 2018.2 开始，您可以独立于 Tableau Desktop 安装 Tableau Bridge。有关 Tableau Bridge 要求、与 Tableau Desktop 以前版本的兼容性以及 Tableau Bridge 客户端安装的详细信息，请参见[“安装 Tableau Bridge”](https://help.tableau.com/current/online/zh-cn/to_bridge_install.htm)。

### Tableau Bridge 不会自动重新启动

独立的 Tableau Bridge 客户端不会使用自动重新启动间隔来自动重新启动。有关以前版本的 Tableau Bridge 需要的自动重新启动间隔的详细信息，请参见 Tableau 知识库中的 [Tableau Bridge 常见问题](https://kb.tableau.com/articles/HowTo/tableau-online-sync-client-frequently-asked-questions?lang=zh-cn)。

**注意：**如果从 Tableau Bridge 2018.1 及更低版本升级到 Tableau Bridge 2018.2，则会忽略配置文件中保留的自动重新启动间隔。

### Tableau Cloud 中的字体支持

Tableau Cloud 包括以下“可在 Web 上正常显示的”字体：Arial、Courier New、Georgia、Tableau、Times New Roman、Trebuchet MS 和 Verdana。

如果可视化项使用 Tableau Cloud 上没有的字体，Tableau Cloud 将改用默认系统字体显示可视化项。有关详细信息，请参见 Tableau 网站上的[发布后未按预期显示字体](http://kb.tableau.com/articles/Issue/fonts-not-displaying-as-expected-after-publishing-to-public?lang=zh-cn)知识库文章。

### 使用“应用程序”模式在 Tableau Bridge 中验证实时连接

您现在可以使用“应用程序”模式在 Tableau Bridge 中快速验证实时连接。这意味着，如果站点管理员启用了此选项，则只有在登录到 Windows 后，您还可以选择运行实时查询。有关详细信息，请参见 [Tableau Bridge 的工作方式](https://help.tableau.com/current/online/zh-cn/to_sync_local_data.htm#how-sync-works)。

### 在 Tableau Cloud 中管理仪表板扩展程序

仪表板扩展程序是一些 Web 应用程序，它们为用户提供了直接在 Tableau 中与其他应用程序中的数据交互的新方式。您可以控制允许在 Tableau 中运行的仪表板扩展程序，并可管理扩展程序对数据的访问权限。若要了解有关控制扩展程序的详细信息，请参见[在 Tableau Cloud 中管理仪表板扩展程序和可视化项扩展程序](https://help.tableau.com/current/online/zh-cn/dashboard_extensions_server.htm)。

### 借助 @提及让同事加入数据对话

若要让用户参与到讨论您在视图中找到引人注目的数据的对话中来，请在注释中 @提及他们。在您开始键入名称时，组织中具有 Tableau 帐户的匹配用户将出现在列表中，您可从中进行选择。有关详细信息，请参见 Tableau 用户帮助中的[向视图添加注释](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#comment.htm?)。

![用于添加要在评论中提及的个人姓名的字段。](/tableau/current/zh-cn/online/zh-cn/Img/comment_mention.png)

站点管理员可在站点设置的“常规”部分禁用 @提及。

### Web 制作增强功能

- 通过使用仪表板扩展程序连接到外部应用程序来增强仪表板功能。请参见 Tableau 用户帮助中的[使用仪表板扩展程序](https://help.tableau.com/current/pro/desktop/zh-cn/dashboard_extensions.htm)。
- 将仪表板项目与可视网格对齐。请参见 Tableau 用户帮助中的[设置仪表板大小和布局](https://help.tableau.com/current/pro/desktop/zh-cn/dashboards_organize_floatingandtiled.htm#Grid)。

- 使用键盘快捷方式在 Web 上快速创建和编辑视图。请参见 Tableau 用户帮助中的[键盘快捷方式](https://help.tableau.com/current/pro/desktop/zh-cn/shortcut.htm#Shortcuts_webauth)。
- 创建多连接数据源并联接来自不同数据库的数据（跨数据库联接）。请参见 Tableau 用户帮助中的[联接数据](https://help.tableau.com/current/pro/desktop/zh-cn/joining_tables.htm)。
    
    ![连接列表和图表，显示了“Orders”（订单）数据源如何连接到包含销售数据的数据源。](/tableau/current/zh-cn/online/zh-cn/Img/online_crossjoin.png)
- 在 Web 上合并来自同一数据连接的数据。请参见 Tableau 用户帮助中的[合并数据](https://help.tableau.com/current/pro/desktop/zh-cn/union.htm)。
- 在处理基于文件的数据源时，您可以对数据进行转置，从交叉表格式转换为分列格式。请参见 Tableau 用户帮助中的[对数据进行转置（从列到行）](https://help.tableau.com/current/pro/desktop/zh-cn/pivot.htm)。
- 通过按 Ctrl+C (Windows) 或 (Command+C) (macOS) 复制数据网格中的选定值。或者，若要复制元数据网格中的选定值，请右键单击，并选择“复制”。
- 使用架构搜索在“数据”窗格中查找字段。
    
    ![数据窗格上的“搜索”功能。](/tableau/current/zh-cn/online/zh-cn/Img/search_schema_web.png)
- 更好地控制排序。使用嵌套排序在每个区的上下文内对维度值进行排序。您不再需要创建计算字段或合并维度。有关详细信息，请参见 Tableau 用户帮助中的[对可视化项中的数据排序](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#sortgroup_sorting_computed_howto.htm#nested)。
    
    此外，您现在可以通过在视图中的“行”或“列”功能区上右键单击维度字段来访问“排序”对话框。
- 如果更改了视图（例如，通过调整筛选器），您现在可以创建数据通知，而无需先保存自定义视图。
- 现在可通过两种方式打开“编辑轴”对话框。将光标悬停在靠近轴顶部（垂直轴）或右侧（水平轴）的位置，并单击出现的下拉箭头。或者双击轴。
    
    ![光标悬停在散点图轴上的向下箭头图标上。](/tableau/current/zh-cn/online/zh-cn/Img/editaxis_web_arrow1.png) ![向下箭头图标展开以显示“编辑轴”选项。](/tableau/current/zh-cn/online/zh-cn/Img/editaxis_web_arrow.png)
- 为轴选择“对数”标度时，您现在可以选择指定 “对称”以在对数标度轴上显示包含 0 或负值的数据。有关详细信息，请参见 Tableau 用户帮助中的[编辑轴](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#formatting_editaxes.htm#Scale)。
    
    ![散点图说明了销售额和利润之间的相关性，并附有“编辑轴”对话框，其中突出显示了“比例”选项。](/tableau/current/zh-cn/online/zh-cn/Img/editaxis_symlog.png)
- 通过右键单击视图（在工作表或仪表板中），然后选择点或标记注释来创建和删除注释。再次右键单击注释可编辑或移除注释。
    
    ![显示带有标记和点的地图，并带有注释标记或注释点的选项。](/tableau/current/zh-cn/online/zh-cn/Img/annotate_web1.png) ![突出显示地图上带注释的图标，并带有删除或编辑注释的选项。](/tableau/current/zh-cn/online/zh-cn/Img/annotate_web.png)

### 在已发布到 Tableau Cloud 的数据提取中实现计算

如果需要以追溯方式在已发布到 Tableau Cloud 的数据提取中实现计算，您可以使用 tabcmd 通过 `--addcalculations` 选项来刷新发布的数据提取。有关在数据提取中实现计算的详细信息，请参见 Tableau 用户帮助中的[在数据提取中实现计算](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#extracting_optimize.htm#materialize_on_server)。有关 tabcmd 选项的详细信息，请参见[refreshextracts workbook-name 或 datasource-name](https://help.tableau.com/current/online/zh-cn/tabcmd_cmd.htm#id4cdb3410-1c41-4dad-b1d2-306542ac9b32)。

2018 年 4 月新增

### 新的基于用户的短期许可证现在可用

Tableau 现在提供了不同类型基于用户的短期许可证，以各种价位授予一系列 Web 制作及其他能力。这样，组织将能更灵活地使用适合的许可证来满足不同用户的数据分析和可视化需求。若要了解详细信息，请参见[基于用户的许可证](https://help.tableau.com/current/server/zh-cn/license_server_overview.htm#user-based)，或者，若要查看每个许可证的能力，请参见 [Tableau 定价](https://www.tableau.com/zh-cn/pricing)。

### 使用仪表板起始模板快速分析基于云的数据

仪表板起始模板可帮助您快速制作并对来自基于云的系统（比如 Salesforce、ServiceNow、Oracle Eloqua 和 Marketo）的数据进行分析。只需创建一个新工作簿，并选择若干针对关键业务指标量身定制的美观、信息丰富的设计即可。有关详细信息，请参见[使用加速器快速可视化数据](https://help.tableau.com/current/online/zh-cn/accelerators.htm)。

### 配置附加 Tableau Bridge 客户端来平衡实时连接的负载

站点管理员可以在不同计算机上配置附加 Tableau Bridge 客户端，以便平衡实时查询的负载。有关详细信息，请参见[允许发布者维护本地数据的实时连接](https://help.tableau.com/current/online/zh-cn/to_enable_bridge_live_connections.htm#set-up-more-clients)。

### 使用 Tableau Bridge 取消正在进行的已计划数据提取刷新

在某些情况下，您可能需要取消正在进行的数据提取刷新。如果已将数据提取配置为按计划刷新，您可以使用 Tableau Bridge 取消正在进行的数据提取刷新。有关详细信息，请参见[为 Tableau Bridge 数据源创建计划](https://help.tableau.com/current/online/zh-cn/to_sync_schedule.htm#cancel)。

![包含站点、订单和模式选项的 Tableau Bridge 窗口。](/tableau/current/zh-cn/online/zh-cn/Img/bridge_cancelrefresh.png)

### 在 Web 上连接到数据

利用 Creator 用户许可证，您可以在浏览器中直接连接到数据。上载 Excel 或基于文本的数据源、连接到云数据库中或企业中的服务器上存储的数据，或连接到保存到站点的已发布数据。有关详细信息，请参见 [Creator：在 Web 上连接到数据](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#creator_connect.htm)。

### 在 Web 上准备数据

通过“Creator”用户许可证，使用“数据源”选项卡来准备数据进行分析。创建联接、添加新数据源、使用 Data Interpreter 清理数据等。有关详细信息，请参见 [Creator：在 Web 上准备数据](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#creator_data_prep.htm)。

### 向嵌入视图中添加可访问工具栏

作者可以启用可访问工具栏，以便所有用户都能添加注释、下载视图或将其与其他人共享。有关详细信息，请参见[针对辅助功能制作视图](https://help.tableau.com/current/pro/desktop/zh-cn/accessibility_create_view.htm)中的[发布和嵌入视图](https://help.tableau.com/current/pro/desktop/zh-cn/accessibility_create_view.htm#Publish)。

### 在较早版本的 Tableau 中下载工作簿

![下载图标，带有选择下载格式的选项。](/tableau/current/zh-cn/online/zh-cn/Img/export1_92.png)

举例来说，如果需要在较早版本的 Tableau Desktop 中打开工作簿，您可能需要将工作簿下载到其他版本的 Tableau。您可以选择下载工作簿的当前版本，或将其降级为较早版本。有关版本兼容性的详细信息，请参见[使工作簿在版本之间兼容](https://help.tableau.com/current/pro/desktop/zh-cn/publish_version_compatibility.htm)。

### Web 制作增强功能

- 在 Web 上编辑视图时，您可以调整行标题的宽度和列标题的高度。
    
    ![Tableau Cloud 调整标题大小图标，左右调整标题大小。](/tableau/current/zh-cn/online/zh-cn/Img/online_resizeheader2.png) ![Tableau Cloud 调整标题大小图标，上下调整标题大小。](/tableau/current/zh-cn/online/zh-cn/Img/online_resizeheader1.png)
- “智能显示”现在可用于仪表板。
- 双击注释可编辑其文本。
- 隐藏或显示工具提示内部可视化项工作表。在用作工具提示内容可视化项的目标工作表中，单击“隐藏”。若要再次显示工具提示内部可视化项工作表，请在源工作表中单击“取消隐藏所有工作表”。
- 通过使用“分层结构中的所有值”筛选选项来筛选视图中的分层数据。
- 通过在“标记”卡中单击“路径”属性，将“线”标记类型更改为阶梯线或跳跃线。
- 双击轴可编辑轴设置。

2018 年 2 月新增

### 通过删除注释来简化讨论主题

如果注释不必要或不准确，您可以快速将其删除。只需单击右上角的“X”。有关详细信息，请参见 Tableau 用户帮助中的[向视图添加注释](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#comment.htm)。

2018 年 1 月新增

Tableau Cloud 服务器已升级到版本 10.5。

### 推荐的数据源

推荐的数据源向 Tableau Desktop 用户显示发布到 Tableau Server 和 Tableau Cloud 的相关数据源。这些建议基于组织中使用行为与当前用户类似的其他用户所使用的已发布数据源。

为了保持建议的准确性和最新状态，服务器每天都会检查以下内容：

- 新内容 - 例如新的或更新的数据源。
- 新的使用信息 - 例如，Laura Rodriguez 使用“Food Catering”（食品餐饮）数据源，Henry Wilson 使用“Monthly Sales”（月销售额）数据源。

有关推荐的数据源的信息，请参见 Tableau 用户帮助中的[使用已认证和已推荐数据源及表](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#datasource_recommended.htm)。

### 嵌套项目

如果要将内容分段为更大区域内的小节，您现在可以创建项目分层结构。例如，您可能会为每个部门创建一个项目。在每个顶级项目中，您可以根据受众使用内容的方式（例如，正在连接到验证的数据相对于正在进行协作）分离内容。有关详细信息，请参见以下文章：

- [使用项目管理内容访问权限](https://help.tableau.com/current/online/zh-cn/projects.htm)
- [在 Web 上导航 Tableau](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#navigating.htm "在单独的浏览器选项卡中打开文章")一文中的“**项目导航**”

### 数据提取使用新的 .hyper 格式

当您创建数据提取时，它将使用新的 .hyper 格式。这种新格式的数据提取利用改善的数据引擎，后者支持的分析和查询性能与之前的数据引擎相同，但适用于更大的数据提取。同样，当您对 .tde 数据提取执行数据提取任务，数据提取将升级为 .hyper 数据提取。有关详细信息，请参见[“数据提取升级为 .hyper 格式”](https://help.tableau.com/current/online/zh-cn/extracting_upgrade.htm)。

### 值计算方式的更改

为了提高数据源效率和可扩展性，并生成与商用数据库一致的结果，版本 10.5 中数据源中值的计算方式可能不同。在某些情况下，这些变化可能会导致版本 10.4（及更早版本）与版本 10.5（及更高版本）之间视图中的值和标记出现差异。这适用于数据提取数据源，并且可能适用于多连接数据源、使用文件数据实时连接的数据源、连接到 Google Sheets 数据的数据源、基于云的数据源、纯数据提取数据源以及 WDC 数据源。有关详细信息，请参见 Tableau 用户帮助中的[视图中值和标记的变化](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#extracting_data.htm#semantics)。

### 桌面操作系统要求（64 位取代 32 位）

从版本 10.5 开始，Tableau Desktop、Tableau Reader 和 Tableau Public（桌面版）只能在 64 位操作系统上运行。版本 10.4 是 Tableau Desktop、Tableau Reader 和 Tableau Public 支持 32 位 Windows 操作系统的最后一个版本。

### 在 Web 制作中新建

- 向仪表板中添加文本对象并对其进行编辑。
- 编辑工作表和仪表板标题。双击标题打开“编辑标题”对话框。
- 编辑趋势线并查看趋势模型的说明。若要查看趋势模型，请将光标悬停在趋势线的任何部分上。若要在 Web 上编辑趋势线，请单击趋势线并将光标保持在原处，然后单击“编辑”菜单。
- 趋势线现在包括“幂次”选项。
- 通过将一个维度拖到“数据”窗格中的另一个维度上来创建分层结构。
- 为字段设置默认颜色属性。
- 对于定量颜色图例，提供了高级设置（未包括日期）。
- 在 Web 上编辑轴。若要在 Web 上打开“编辑轴”对话框，请在视图中双击轴。“编辑轴”对话框中可用的选项包括“**同步双轴”**、清除轴范围（“**重置**”）以及编辑刻度线。您还可以在字段上下文菜单（在“行”或“列”功能区上右键单击度量字段）中启用或禁用“**双轴**”。

### 默认情况下隐藏的经筛选的搜索

经筛选的搜索选项现在位于页面的右侧，默认情况下处于隐藏状态。如果“筛选器”窗格已打开，则切换图标为深色 (![筛选器类型滑块图标。](/tableau/current/zh-cn/online/zh-cn/Img/qs_content_filters_icon01.png))，如果“筛选器”窗格已关闭，则切换图标为浅色 (![筛选器类型滑块图标。](/tableau/current/zh-cn/online/zh-cn/Img/qs_content_filters_icon02.png))。有关搜索的详细信息，请参见[搜索内容](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#search.htm)。

若要使用经筛选的搜索，请单击 ![筛选器类型滑块图标。](/tableau/current/zh-cn/online/zh-cn/Img/qs_content_filters_icon02.png)。

![切换筛选器以显示搜索框。](/tableau/current/zh-cn/online/zh-cn/Img/filtered_search_toggle.gif)

2017 年新增

## 2017 年 9 月新增

Tableau Cloud 服务器已升级到版本 10.4。

### 数据驱动型通知

当数据达到重要业务阈值时，数据驱动型通知会自动向您指定的关键人员发送电子邮件通知。有关如何创建和管理这些通知的信息，请参见 Tableau 用户帮助中的[发送数据驱动型通知](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#data_alerts.htm)。

### 数据源认证

认证提供了一种通过策展来提升数据源的方法。站点管理员和项目负责人可以验证符合组织安全和合规标准或您定义的任何其他标准的数据源。有关详细信息，请参见[使用认证来帮助用户查找受信任的数据](https://help.tableau.com/current/online/zh-cn/datasource_certified.htm)。

### Tableau Bridge 对实时连接的支持

Tableau Bridge 中的实时查询功能现在可以由站点管理员启用，而无需向 Tableau 请求访问权限。使用 Tableau Bridge 来维持与本地关系数据的实时连接并执行计划的数据提取刷新。有关详细信息，请参见[使用 Tableau Bridge 扩展数据新鲜度选项](https://help.tableau.com/current/online/zh-cn/to_sync_local_data.htm)。

### 视图上的增强注释

注释已经完全重新设计，以启动有关数据发现的对话。新的“注释”窗格显示在视图右侧，而不是底部，因此您可以同时查看讨论和数据。个人资料图片也会自动显示，可帮助您快速识别其他用户。若要与他们共享已筛选的视图，请添加交互式快照以及您的注释，以突出显示您要描述的数据。

您在台式机浏览器中添加的任何注释也会出现在 Tableau Mobile 中（反之亦然），因此您可以轻松地在行动中与同事沟通。即使修改包含内容的工作簿（只要视图名称保持不变），视图仍将保留注释。有关详细信息，请参见[向视图添加注释](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#comment.htm)。

### 了解谁查看了视图

如果您拥有自己的视图，则可以快速找出组织中何人查看了您的视图。在主站点页面顶部，单击“视图”。然后将光标悬停在您感兴趣的具体视图中，从右上角的菜单中选择“谁查看了此视图？”。

### 嵌入式视图中符合 WCAG 标准的下拉式筛选器

在嵌入式视图中访问时，单值（下拉）和多值（下拉）筛选器现在符合 WCAG 标准。有关详细信息，请参见[针对辅助功能构建数据视图](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#accessibility_overview.htm)和[针对辅助功能制作视图](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#accessibility_create_view.htm)。

### Web 制作的新增功能

#### 精确的仪表板间距，带边框和背景颜色控制

如果您以前使用空白对象来完善仪表板布局，则您真的会非常喜欢新的间距控件。利用填充，您可以精确地在仪表板上放置各个项，同时边框和背景颜色可使其非常醒目。有关更多详细信息，请参见[在项周围添加填充、边框和背景颜色](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#dashboards_organize_floatingandtiled.htm)。

#### 在 Web 上打开视图工具栏

在以前的版本中，当在 Web 上制作时，您只能在使用地图视图时查看和使用“视图工具栏”。现在，您可以在 Web 制作过程中为工作簿中的任何视图或仪表板打开视图工具栏。从顶部菜单中，选择“工作表”\>“显示视图工具栏”，并选择选项。

#### 编辑组

从 Tableau 版本 10.4 开始，您可以编辑组。若要编辑组，请在“数据”窗格中，右键单击组字段，并选择“编辑组”。在打开的“编辑组”对话框中，可以在现有组中添加或删除成员，以及在组字段中创建新组。您也可以选择“包括其他组”。有关详细信息，请参见[对数据进行分组](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#sortgroup_groups_creating.htm)。

#### 创建别名

从 Tableau 版本 10.4 开始，您可以为维度中的成员创建别名，以使其标签在视图中以不同方式显示。若要为字段创建别名，请在**“数据”**窗格中，右键单击维度，并选择“别名”。在“编辑别名”对话框的“**值(别名)**”下，选择成员并输入新名称。有关详细信息，请参见[在视图中创建别名以重命名成员](https://help.tableau.com/current/pro/desktop/zh-cn/datafields_fieldproperties_aliases_ex1editing.htm)。

#### 设置线条格式

当您在 Web 上制作时，您可以快速更改工作簿中的所有行。选择“格式”\>“工作簿”，然后展开“设置工作簿格式”中的“线条”部分，并进行选择。有关详细信息，请参见[在工作簿级别设置格式](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#formatting_workbook.htm)。

## 2017 年 7 月新增

### 订阅计划的用户特定时区

订阅计划以前局限于一个时区，但现在用户可以选择任何时区。在浏览器窗口的顶部，单击您的姓名，然后选择**“我的帐户设置”**。然后，在**“订阅时区”**下面，选择您创建的计划的时区。

## 2017 年 6 月新增

### 所有数据提取刷新的默认任务优先级

为了确保所有 Tableau Cloud 客户处理的合理分布，我们移除了站点管理员为计划数据提取刷新设置任务优先级的能力。所有以前设置的优先级将恢复为默认值。

## 2017 年 5 月新增

Tableau Cloud 服务器已升级到版本 10.3。

### Tableau Cloud sync client 发展成为 Tableau Bridge

**受限版本，依照请求提供。**Tableau Online sync client 已经获得了一些新的功能和一个新的名称。使用 Tableau Bridge 来维持与本地关系数据的实时连接。Bridge 还具有 sync client 中提供的所有功能，以用于计划数据提取刷新。您现有的计划将继续按照 sync client 中以前定义的方式运行。 

站点管理员只有发出请求才能使用实时查询功能。有关详细信息，请参见[使用 Tableau Bridge 扩展数据新鲜度选项](https://help.tableau.com/current/online/zh-cn/to_sync_local_data.htm)。

### 身份提供程序的 SAML 加密断言

Tableau Cloud 现在支持身份提供程序的 SAML 加密断言。若要了解有关配置 SAML 单点登录的更多信息，请参见[在站点上启用 SAML 身份验证](https://help.tableau.com/current/online/zh-cn/saml_config_site.htm)。

### 支持用户的站点访问权限

Tableau Cloud 管理员可以允许批准的 Tableau 支持技术人员访问其 Tableau Cloud 站点，以帮助进行客户支持案例疑难解答。若要了解更多信息，请参见[启用支持访问权限](https://help.tableau.com/current/online/zh-cn/enable_support_access.htm)。

### 帮助重新设计

从版本 10.3 开始，Tableau Desktop 帮助现在称为 Tableau 帮助。Tableau 帮助包含与在 Tableau Desktop、Tableau Server 和 Tableau Cloud 中分析和使用数据相关的所有帮助主题。此帮助适用于创建工作簿或数据源并发布它们的人员，以及想要在 Tableau 中查看视图、与视图交互和共享视图的人员。

我们欢迎您提供有关此更改的反馈，以及您可能具有的关于如何使我们的内容更好的任何反馈或想法。请使用任何页面顶部的反馈栏（“此页面是否有帮助？”），以打开注释字段并提交您的反馈。

[在 Web 上使用 Tableau](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#web_author_home.htm) 提供了曾位于 Tableau Server 和 Tableau Cloud 帮助中的主题链接。

### Web 制作的新增功能

从版本 10.3 开始，Tableau Server 和 Tableau Cloud 的 Web 制作主题现在位于 [Tableau 帮助](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm)中。

#### 保存数据源

现在，您可以选择将已发布工作簿中嵌入的数据源另存为 Tableau Server 和 Tableau Cloud 上其他用户可以连接到的已发布的单独数据源。保存数据源时，可以选择更新工作簿以连接到新保存的数据源。

![下拉菜单中包含刷新、关闭、保存和查看当前维度的选项。](/tableau/current/zh-cn/online/zh-cn/Img/datasource_saveonweb1.png) ![出现一个对话框，询问您是否要保存数据源“Sales Target”（销售目标）以供服务器上共享使用。](/tableau/current/zh-cn/online/zh-cn/Img/datasource_saveonweb2.png)

#### 编辑定量颜色图例

您现在可以在 Web 制作中编辑连续颜色图例的调色板。您可以从“标记”卡中或通过单击图例上的下拉箭头打开“编辑颜色”对话框。

<table><tbody><tr><td><b>“标记”卡：</b></td><td><b>图例：</b></td></tr><tr><td><img src="https://help.tableau.com/current/online/zh-cn/Img/editquantiativecolors_markscard.png" alt="“标记”卡上突出显示的“编辑颜色”按钮以及单击该按钮时打开的“编辑颜色”对话框。"></td><td><img src="https://help.tableau.com/current/online/zh-cn/Img/editquantiativecolors_legend.png" alt="“编辑颜色”对话框，其中包含用于自定义利润图表颜色的选项，图表图例的快照显示了打开对话框的向下箭头菜单。"></td></tr></tbody></table>

您还可以通过输入十六进制值为起始和结束颜色设置自定义颜色。

![“编辑颜色”对话框，其中包含用于自定义利润图表颜色的选项。](/tableau/current/zh-cn/online/zh-cn/Img/editquantiativecolors_hex.png)

#### 在分离的图例上编辑颜色

当您为视图中的度量创建单独的颜色图例时，您不再仅限于从 Tableau Desktop 中发布视图后只能使用默认调色板或分配给每个颜色图例的调色板。

在 Web 制作模式下，您可以为每个图例选择不同的调色板。单击图例上的下拉箭头以打开“编辑颜色”对话框，然后选择调色板。您还可以使用十六进制值设置自定义的开始和结束颜色。

![“图例”上下文菜单展开以显示编辑图例调色板的选项。](/tableau/current/zh-cn/online/zh-cn/Img/LPM_separatecolor.png)

#### 自定义用户与您的地图交互的方式

在 Web 制作模式下，您现在可以使用“地图选项”对话框，通过以下方式来自定义受众与地图视图的交互方式。

- 显示地图标度
- 隐藏地图搜索
- 隐藏视图工具栏
- 关闭平移和缩放

有关详细信息，请参见[自定义用户与地图的交互方式](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#maps_customize_interaction.htm)。

#### 在 Web 上设置数字格式

现在，您可以在 Tableau Server 和 Tableau Cloud 上指定视图中度量的基本数字格式。有关详细信息，请参见“在 Tableau Server 或 Tableau Cloud 上设置数字和 Null 值的格式”。

![一个下拉菜单中，包含用于将数字格式设置为自动、标准数字、自定义数字、标准货币、自定义货币、百分比、科学或自定义的选项。](/tableau/current/zh-cn/online/zh-cn/Img/format_numbers_web2.png)

#### 创建故事

在 Web 制作模式下，您现在可以创建故事以讲述数据，提供上下文，演示决策与结果的关系，或者只是创建一个极具吸引力的案例。有关详细信息，请参见[创建故事](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#story_create.htm)。

![Tableau Cloud 上的故事。](/tableau/current/zh-cn/online/zh-cn/Img/story_web.png)

#### 创建和编辑数据桶

在 Tableau Server 和 Tableau Cloud 中依据连续度量创建数据桶并编辑它们，这类似于您在 Tableau Desktop 中的操作方法。有关详细信息，请参见[依据连续度量创建数据桶](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#calculations_bins.htm)。

#### 在视图中将字段拖到“智能显示”

选择感兴趣的维度和度量并将其拖到视图区域。“智能显示”视图会自动创建。然后，您可以单击其他“智能显示”选项来尝试不同的视图类型。

![将字段拖到视图上即可查看“智能显示”框。](/tableau/current/zh-cn/online/zh-cn/Img/showme_drag_web.gif)

#### 在视图中向上和向下钻取连续的层次结构

在具有连续层次结构的视图中，将鼠标悬停在连续轴上的标题附近以显示 + 和 - 控件。单击以向下或向上钻取。

![在 Web 上进行上钻和下钻查询。](/tableau/current/zh-cn/online/zh-cn/Img/drillupdown_web1.gif)

## 2017 年 3 月新增

### Google 身份验证

Google 验证使您能方便地将您的 Google ID 和密码用于 Tableau Cloud，从而可减少访问 Tableau Cloud 时出现的登录提示的数量。站点管理员可以集中管理这些凭据，因此您不再需要重置多个密码。有关 Google 身份验证的详细信息，请参见[身份验证](https://help.tableau.com/current/online/zh-cn/security_auth.htm)。

### 自定义订阅计划

订阅计划过去常常被限制为一组标准选项，但现在您可以收到有关最适合您的计划的电子邮件。若要了解详细信息，请参见[订阅视图](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#subscribe_user.htm)。

![数据订阅表单，提供多种订阅频率选项。](/tableau/current/zh-cn/online/zh-cn/Img/self_subscribe_whatsnew.png)

## 2017 年 2 月新增

Tableau Cloud 服务器已升级到版本 10.2。

[Tableau Server 新增功能](https://help.tableau.com/current/server/zh-cn/whatsnew_server.htm)中的以下各项也适用于 Tableau Cloud。

- 支持辅助功能合规性
    
    此项中提到的功能适用于想要创建发布到 Tableau Cloud 或 Tableau Server 的可访问视图的 Tableau Desktop 作者。
- Web 制作增强功能

2016 年新增

## 2016 年 11 月新增

Tableau Cloud 服务器已升级到版本 10.1。

### Web 制作增强功能

- 在视图中显示或隐藏标题。
- 查看仪表板的只读设备布局。

### 全屏视图

若要扩展视图，请单击工具栏最右侧的“全屏”。若要将视图恢复为以前的大小，请按 Esc。

![用于扩大窗口以填满屏幕的选项。](/tableau/current/zh-cn/online/zh-cn/Img/full_screen.png)

### 发送高优先级通知的订阅

如果您已将视图配置为仅当存在高优先级信息时才包含数据，请选择新的订阅选项“视图为空的情况下不发送”。有关详细信息，请参见[订阅视图](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#subscribe_user.htm)和[管理订阅设置](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#useracct.htm)。

### 用于下载 tabcmd 的新位置

tabcmd 安装程序现在可从 Tableau 网站上的 [Tableau Server Releases](https://www.tableau.com/zh-cn/support/releases/server) 页面中获得。在此位置中，您始终可找到 tabcmd 的最新版本。

tabcmd 下载位于发行说明上的版本号下方。

Tableau Cloud 帮助中的链接也已更改。如果将此链接加入书签，您可以在[安装 tabcmd](https://help.tableau.com/current/online/zh-cn/tabcmd.htm#tabcmd-install) 时对其进行更新。