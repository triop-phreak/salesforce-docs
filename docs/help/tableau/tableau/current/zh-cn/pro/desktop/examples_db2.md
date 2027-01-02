---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e62887d1f7d9b1b46efbd9552a36e4eba650e1dd93084d5138060a095666e6ac
title: IBM DB2
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_db2.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_db2.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab0a0513cfd3aaba17e7f0b2bd36621154e86fa787fbe8599d670078d601e5b4
description: 本文介绍如何将 Tableau 连接到 IBM DB2 数据库并设置数据源。您也可以使用此连接器来连接到 IBM DB2 for z/OS 数据库。请参见技术规格来确认支持哪些 DB2 数据库。
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[跳转到主要内容](#main-content)

# IBM DB2

本文介绍如何将 Tableau 连接到 IBM DB2 数据库并设置数据源。您也可以使用此连接器来连接到 IBM DB2 for z/OS 数据库。请参见[技术规格](http://www.tableau.com/zh-cn/products/techspecs)来确认支持哪些 DB2 数据库。

**注意：** Tableau 支持除“i”系列之外的所有版本的 IBM 操作系统平台。

## 开始之前

在开始之前，请收集以下连接信息：

- 承载要连接到的数据库的服务器的名称（主机名）以及端口号
- 数据库名称
- 用户名（用户 ID）和密码
- 是否要连接到 SSL 服务器？
- （可选）要在每次 Tableau 连接时运行的初始 SQL 语句

在 Windows 计算机上将此连接器与 Tableau Desktop 配合使用。

### 端口设置

端口号取决于要连接到的服务器的类型以及是否要连接到加密端口。通常，对非加密端口使用 50000，对加密端口使用 60000。可以将服务器配置为使用非标准端口。如果您不知道要连接到哪个端口，请与管理员联系。

### SSL 要求

此连接器使您能够使用 SSL 身份验证连接到您的服务器。如果您在 SSL 环境中工作，则您的计算机可能已经配置为支持 SSL。如果在与 Tableau 进行 SSL 连接时遇到问题，请确保在您的计算机上安装了以下 IBM 软件：

- IBM Data Server Runtime Client v10.5fp3 或更高版本

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“IBM DB2”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    
    1. 输入承载数据库的服务器的名称（主机名）、端口号，以及要连接到的数据库的名称。
    2. 输入您的用户名（用户 ID）和密码。
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或数据库管理员联系以获得更多帮助。
    3. （可选）选择“初始 SQL”以指定要在每次连接开始时（例如打开工作簿、刷新数据提取、登录到 Tableau Server 或发布到 Tableau Server 时）运行的 SQL 命令。有关详细信息，请参见[运行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-cn/connect_basic_initialsql.htm)。
    4. 选择“登录”。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 在“架构”下拉列表中，选择架构或使用文本框按名称搜索架构。
    3. 在“表”下，选择表或使用文本框按名称搜索表。
    4. 将表拖到画布，然后选择工作表标签以开始分析。
        
        使用自定义 SQL 连接到特定查询，而非整个数据源。有关详细信息，请参见[连接到自定义 SQL 查询](https://help.tableau.com/current/pro/desktop/zh-cn/customsql.htm)。

**注意：**Tableau 不支持 DECFLOAT 数据类型。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。

[将 Tableau 连接到 Db2 数据库](https://www.ibm.com/support/knowledgecenter/SS6NHC/com.ibm.swg.im.dashdb.doc/connecting/connect_connecting_tableau.html) - 在 IBM 网站上查看连接说明。