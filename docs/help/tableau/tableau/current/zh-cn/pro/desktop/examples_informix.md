---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8757b1e7bb18c23e3f7a51bb41c311788847235af054e4c1a19bbf3b921db8b7
title: IBM Informix
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_informix.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_informix.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50666a595c43fc3428c4286020435e47d1bb312bfa2f9c3154eb424e45c24a66
description: Connect Tableau to an IBM Informix database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[跳转到主要内容](#main-content)

# IBM Informix

本文介绍如何将 Tableau 连接到 IBM Informix 数据库并设置数据源。

## 开始之前

在开始之前，请收集以下连接信息：

- 承载要连接到的数据库的服务器的名称（主机名）以及端口号
- 数据库名称
- 用户名（用户 ID）和密码
- 是否要连接到 SSL 服务器？

### 端口设置

端口号取决于要连接到的服务器的类型以及是否要连接到加密端口。通常，对非加密端口使用 50000，对加密端口使用 60000。可以将服务器配置为使用非标准端口。如果您不知道要连接到哪个端口，请与管理员联系。

### SSL 要求

此连接器使您能够使用 SSL 身份验证连接到您的服务器。如果您在 SSL 环境中工作，则您的计算机可能已经配置为支持 SSL。如果在与 Tableau 进行 SSL 连接时遇到问题，请确保在您的计算机上安装了以下 IBM 软件：

- IBM Data Server Runtime Client v10.5fp3 或更高版本
- GSK8 SSL 库

**注意：**IBM Data Server Runtime Client 和 GSK8 库必须具有相同的位。例如，二者必须都是 32 位或 64 位。有关详细信息，请参阅 IBM 网站上的[安装 GSK8 SSL 库](https://www.ibm.com/support/knowledgecenter/SSEPGG_11.1.0/com.ibm.db2.luw.admin.sec.doc/doc/t0053518.html)。

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果您的计算机上未安装该驱动程序，请转到[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面获取说明。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“Informix”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    
    1. 输入承载数据库的服务器的名称（主机名）、端口号，以及要连接到的数据库的名称。
    2. 输入您的用户名（用户 ID）和密码。
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或数据库管理员联系以获得更多帮助。
    3. 选择“登录”。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 在“架构”下拉列表中，选择架构或使用文本框按名称搜索架构。
    3. 在“表”下，选择表或使用文本框按名称搜索表。
    4. 将表拖到画布，然后选择工作表标签以开始分析。
        
        使用自定义 SQL 连接到特定查询，而非整个数据源。有关详细信息，请参见[连接到自定义 SQL 查询](https://help.tableau.com/current/pro/desktop/zh-cn/customsql.htm)。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。