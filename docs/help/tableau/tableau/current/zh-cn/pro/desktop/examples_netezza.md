---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c9fd23881ad8b33f766895f7575da14d820e4e0f6aa0204b5e53f0b77da8611d
title: IBM Netezza Performance Server
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_netezza.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_netezza.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e060b214ec410eadaa2b57189764e969c4c69d63064bb646dcb58ed1b3812dc4
description: Connect Tableau to an IBM Netezza Performance Server database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳转到主要内容](#main-content)

# IBM Netezza Performance Server

本文介绍如何将 Tableau 连接到 IBM Netezza Performance Server 数据库并设置数据源。

## 开始之前

在开始之前，请收集以下连接信息：

- 承载要连接到的数据库的服务器的名称
- 数据库名称
- 用户名和密码
- 是否要连接到 SSL 服务器？
- （可选）要在每次 Tableau 连接时运行的初始 SQL 语句

在 Windows 计算机上将此连接器与 Tableau Desktop 配合使用。

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“IBM Netezza Performance Server”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    
    1. 输入承载数据库的服务器的名称。
    2. 输入要连接到的数据库的名称。
    3. 输入用户名和密码。
        
        连接到 SSL 服务器时选择“需要 SSL”选项。
    4. （可选）选择“初始 SQL”以指定要在每次连接开始时（例如打开工作簿、刷新数据提取、登录到 Tableau Server 或发布到 Tableau Server 时）运行的 SQL 命令。有关详细信息，请参见[运行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-cn/connect_basic_initialsql.htm)。
    5. 选择“登录”。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 在“表”下，选择表或使用文本框按名称搜索表。
    3. 将表拖到画布，然后选择工作表标签以开始分析。
        
        使用自定义 SQL 连接到特定查询，而非整个数据源。有关详细信息，请参见[连接到自定义 SQL 查询](https://help.tableau.com/current/pro/desktop/zh-cn/customsql.htm)。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。