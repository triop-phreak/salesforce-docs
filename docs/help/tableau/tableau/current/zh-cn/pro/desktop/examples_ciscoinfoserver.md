---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: da21ed9f19bad2b399ba1d425649203242e4b6ea189bbff1e78b23b8a6158fed
title: TIBCO Data Virtualization
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_ciscoinfoserver.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_ciscoinfoserver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 13a7d2057309315dca65ab4f6ccaff95d3202903085fb190ff3d769af39ca95a
description: Connect Tableau to a TIBCO Data Virtualization (formerly Cisco Information Server) database.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# TIBCO Data Virtualization

本文介绍如何将 Tableau 连接到 TIBCO Data Virtualization（以前称为 Cisco Information Server）虚拟数据库并设置数据源。

## 开始之前

在开始之前，请收集以下连接信息：

- 承载要连接到的数据的服务器的名称
- （可选）域名
- 数据源名称
- 身份验证方法：Windows 身份验证、Kerberos 或用户名和密码
- 是否要连接到 SSL 服务器？
- （可选）要在每次 Tableau 连接时运行的初始 SQL 语句

在 Windows 计算机上将此连接器与 Tableau Desktop 配合使用。

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“TIBCO Data Virtualization”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    
    1. 输入承载要连接到的数据的服务器的名称。
    2. （可选）输入域的名称。
    3. 输入要连接到的数据源的名称。
    4. 选择登录到服务器的方式。指定是使用 Windows 身份验证、Kerberos 还是用户名和密码。
        
        在连接到 SSL 服务器时，选中“需要 SSL”复选框。
    5. （可选）选择“初始 SQL”以指定要在每次连接开始时（例如打开工作簿、刷新数据提取、登录到 Tableau Server 或发布到 Tableau Server 时）运行的 SQL 命令。有关详细信息，请参见[运行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-cn/connect_basic_initialsql.htm)。
    6. 选择“登录”。
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或数据库管理员联系以获得更多帮助。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 从“目录”下拉列表中，在文本框中输入目录名称，或者从列表中选择目录。
    3. 从“架构”下拉列表中，在文本框中输入架构名称，或者从列表中选择架构。
    4. 从“表”下拉列表中，在文本框中输入表名称，或者从列表中选择表。
    5. 将表拖到画布，然后选择工作表标签以开始分析。
        
        使用自定义 SQL 连接到特定查询，而非整个数据源。有关详细信息，请参见[连接到自定义 SQL 查询](https://help.tableau.com/current/pro/desktop/zh-cn/customsql.htm)。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。