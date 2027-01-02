---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5edfc1f8923cead04d79f465ffd72291f9b83586836b559e2db215c5424fc2de
title: Teradata
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_teradata.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_teradata.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0c25a284ec095762112fea6793d0cc2be647658425099f48b31fcaee73e53dd2
description: Connect Tableau to a Teradata database or Unity server and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# Teradata

本主题介绍如何将 Tableau 连接到 Teradata 数据库或 Teradata Unity 服务器并设置数据源。

## 开始之前

在开始之前，请收集以下连接信息：

- 对于 Teradata 数据库：要连接到的服务器的名称
- 对于 Teradata Unity 服务器：键入要连接到的服务器的 URL
- 身份验证方法：Teradata 数据库、LDAP 或集成身份验证
- 用户名称和密码，具体取决于环境
- 是否需要加密的连接？
- （可选）要在每次 Tableau 连接时运行的查询分段和初始 SQL 语句

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“Teradata”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    
    1. 输入承载要连接到的数据库的服务器的名称。
        
        注意：可通过在“服务器”文本框中输入适当的 URL 来连接到 Teradata Unity 服务器。
    2. 选择登录到服务器的方式。指定是使用内置的“Teradata 数据库”身份验证、“LDAP”还是“集成身份验证”。
        
        如果该服务器由密码保护，而您不在 Kerberos 环境中，则您必须选择“Teradata 数据库”或“LDAP”并输入用户名和密码。
    3. 如果需要加密连接，请选中“需要加密”复选框。
    4. （可选）选择“查询分段和初始 SQL”。
    5. 选择“登录”。
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或数据库管理员联系以获得更多帮助。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 从“数据库”下拉列表中，选择搜索图标，或在文本框中输入架构名称并选择搜索图标，然后选择数据库。
    3. 在“表”文本框中，选择搜索图标，或输入表名称并选择搜索图标，然后选择表。
        
        还可指定数据库中的存储过程。有关详细信息以及特定于 Teradata 数据库的约束的列表，请参见[使用存储过程](https://help.tableau.com/current/pro/desktop/zh-cn/connect_basic_stored_procedures.htm)。
    4. 将表或存储过程拖到画布，然后选择工作表标签以开始分析。
        
        使用自定义 SQL 连接到特定查询，而非整个数据源。有关详细信息，请参见[连接到自定义 SQL 查询](https://help.tableau.com/current/pro/desktop/zh-cn/customsql.htm)。

## 登录到 Mac

如果在 Mac 上使用 Tableau Desktop，则在输入服务器名称进行连接时，请使用完全限定的域名（例如 mydb.test.ourdomain.lan）而不是相对域名（例如 mydb 或 mydb.test）。

或者，可以将域添加到 Mac 计算机的“搜索域”的列表中，以便在您连接时，只需要提供服务器名称。若要更新“搜索域”的列表，请转到“系统首选项”\>“网络”\>“高级”，然后打开“DNS”选项卡。

## 使用查询范围提高性能

在连接到 Teradata 数据库时，您可以根据需要定义在连接期间运行的查询集束语句。这些语句可提高性能，并且，它们利用数据库的内置安全规则。

可以使用查询集束将参数传入 Teradata 环境。可使用这些参数来设置工作簿，以基于数据库中存在的安全规则来筛选数据。例如，可以传入当前用户的 Tableau Server 用户名，以便在加载视图时仅显示该用户的特定数据。查询集束还有助于提高性能。在连接到 Teradata 时，可以定义传入查询集束的属性名称与 Tableau 中相应值之间的映射。

**注意：**此功能目前不支持用于 Web 制作。

**设置查询集束：**

1. 在数据源页面上，选择“数据”\>“查询分段和初始 SQL”。
2. 在随后显示的对话框中，在上方标有“集束查询”的文本框中指定名称/值对。可使用“插入”下拉菜单添加 Tableau 值。下表说明了 Tableau 值。<table class="FormatA" style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray; border-collapse: collapse;"><colgroup><col title="1" style="width: 25%;"><col title="2" style="width: 50%;"><col title="3" style="width: 25%;"></colgroup><thead><tr><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">值</th><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">描述</th><th style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">示例</th></tr></thead><tbody><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;TableauMode&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">生成查询时 Tableau 的运行模式。在检索元数据时，此值为“Connect”；在检索实际数据时，此值为“Analytical”。</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">“Connect”或“Analytical”</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;LoginUser&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">登录数据库的人员的用户名。</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">jsmith</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;ServerUser&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>登录的服务器用户。不包括域名。</p><p class="note"><strong>注意：</strong>&nbsp;<code>ProxyUser</code> 返回与 <code>ServerUser</code> 相同的值。但是，<code>ProxyUser</code> 会设置模拟并将 Tableau Server 用户存储在查询区间参数中。如果出于安全目的使用查询分段，您应改用 <code>ProxyUser</code>。这将确保查询结果不会在不同用户之间共享。<code>ServerUser</code> 只应用于审计目的。</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">jsmith</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;ServerUserFull&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>登录服务器用户包括域名（如果服务器使用 Active Directory）。</p><p class="note"><strong>注意：</strong>&nbsp;<code>ProxyUserFull</code> 返回与 <code>ServerUserFull</code> 相同的值。但是，<code>ProxyUserFull</code> 会设置模拟并将 Tableau Server 用户存储在查询区间参数中。如果出于安全目的使用查询分段，您应改用 <code>ProxyUserFull</code>。这将确保查询结果不会在不同用户之间共享。<code>ServerUserFull</code> 只应用于审计目的。</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">domain.lan\jsmith</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;ProxyUser&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>在服务器上设置模拟时使用。提供当前服务器用户的用户名。</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">jsmith</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;ProxyUserFull&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><p>在服务器上设置模拟时使用。提供当前服务器用户的用户名和域名。</p></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">domain.lan\jsmith</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;TableauApp&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Tableau 应用程序的名称。</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> Professional 或 Tableau Server</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;TableauVersion&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Tableau 应用程序的版本</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">6100.11.0428.0300</td></tr><tr><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;"><code>&lt;WorkbookName&gt;</code></td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">工作簿名称。请注意，这只适用于嵌入在工作簿中的数据源。</td><td style="border-top-style: solid; border-top-width: thin; border-top-color: gray; border-bottom-style: solid; border-bottom-width: thin; border-bottom-color: gray; border-left-style: solid; border-left-width: thin; border-left-color: gray; border-right-style: solid; border-right-width: thin; border-right-color: gray;">Financial-Analysis</td></tr></tbody></table>

下面显示了一个示例查询分段语句。本示例将传递当前服务器用户的用户名。

ApplicationName=<TableauApp>Version=<TableauVersion>ProxyUser=<ProxyUser>TableauMode=<TableauMode>

在键入时，Tableau 会检查语句有无错误。如果语句是有效语句，文本框的底部会显示一个绿色对勾符号。

![用于验证查询分段并输入初始 SQL 的对话框。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/connectionex_teradata2.png)

## 使用初始 SQL 命令

连接到 Teradata 数据库时，可以根据需要指定将在连接时运行一次的 SQL 命令。请参见[运行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-cn/connect_basic_initialsql.htm)以了解有关将这些命令添加到连接的更多信息。

**注意：** 如果 Tableau 检测到无法在一个查询中提供初始 SQL 有效负载，它会尝试将查询拆分成不同的语句，其中每个语句必须以分号结尾，后跟一个换行符，两者之间不能存在任何其他字符（例如额外的空格）。此要求非常重要，因为如果语句内部存在分号（例如在字符串文本内），则可能无法安全地在该位置拆分语句。如果您在 Tableau 中指定的初始 SQL 代码返回错误，而 Teradata 数据库将该初始 SQL 代码视为有效，则 Tableau 可能已错误地拆分查询。如果出现这种情况，请尝试在 Tableau 中手动重新设置 SQL 代码的格式。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。