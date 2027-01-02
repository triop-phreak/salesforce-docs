---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce8815a84639557fdf040f760d834fa0e55488f8616f126ff8476b66191d6f3b
title: Cloudera Hadoop
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_hadoop.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_hadoop.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19369b2a871726bac04088b35dce373b72a5d932b20c13598b6597e34c56e918
description: Connect Tableau to a Cloudera Hadoop database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# Cloudera Hadoop

本文介绍如何将 Tableau 连接到 Cloudera Hadoop 数据库并设置数据源。

**注意：**对于与 Impala 数据库的新连接，请使用 [Impala 连接器](https://help.tableau.com/current/pro/desktop/zh-cn/examples_impala.htm)，而不是此连接器。（您可以为现有连接继续使用此连接器。）

## 开始之前

在开始之前，请收集以下连接信息：

- 承载要连接到的数据库的服务器的名称以及端口号
- 数据库的类型：Hive Server 2 或 Impala
- 身份验证方法：
    
    - 无身份验证
    - Kerberos
        
        注意：由于 Kerberos 域控制器 (KDC) 的限制的原因，不支持使用 MIT Kerberos 进行连接。
    - 用户名
    - 用户名和密码
    - Microsoft Azure HDInsight Service（版本 10.2.1 开始）
- 传输选项取决于您选择的身份验证方法，并且可能包括以下各项：
    
    - 二进制
    - SASL
    - HTTP
- 登录凭据取决于您选择的身份验证方法，并且可能包括以下各项：
    
    - 用户名
    - 密码
    - 域
    - 主机 FQDN
    - 服务名称
    - HTTP 路径
- 是否要连接到 SSL 服务器？
- （可选）要在每次 Tableau 连接时运行的初始 SQL 语句

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

注意：确保使用最新的可用驱动程序。若要获取最新的驱动程序，请参见“Tableau 驱动程序下载”页面上的 [Cloudera Hadoop](http://www.tableau.com/zh-cn/support/drivers#hadoophive)。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“Cloudera Hadoop”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    
    1. 输入承载数据库的服务器的名称和要使用的端口号。如果使用 Cloudera Impala 连接，则必须使用端口 21050；这是使用 2.5.x 驱动程序（推荐）时的默认端口。
    2. 在“类型”下拉列表中，选择要连接到的数据库类型。根据 Hadoop 的版本和安装的驱动程序，您可以连接到下列数据源之一：
        
        - Hive Server 2
        - Impala
    3. 在**“身份验证”**下拉列表中，选择要使用的身份验证方法。
    4. 输入提示您提供的信息。提示您输入的信息取决于您选择的身份验证方法。
    5. （可选）选择“初始 SQL”以指定要在每次连接开始时（例如打开工作簿、刷新数据提取、登录到 Tableau Server 或发布到 Tableau Server 时）运行的 SQL 命令。有关详细信息，请参见[运行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-cn/connect_basic_initialsql.htm)。
    6. 选择“登录”。
        
        在连接到 SSL 服务器时，选中“需要 SSL”选项。
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或数据库管理员联系以获得更多帮助。
2. 在数据源页面上，执行下列操作： 
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 从“架构”下拉列表中，选择搜索图标，或在文本框中输入架构名称并选择搜索图标，然后选择架构。
    3. 在“表”文本框中，选择搜索图标，或输入表名称并选择搜索图标，然后选择表。
    4. 将表拖到画布，然后选择工作表标签以开始分析。
        
        使用自定义 SQL 连接到特定查询，而非整个数据源。有关详细信息，请参见[连接到自定义 SQL 查询](https://help.tableau.com/current/pro/desktop/zh-cn/customsql.htm)。
        
        **注意：**此数据库类型只支持等于 (=) 联接运算。

## 登录到 Mac

如果在 Mac 上使用 Tableau Desktop，则在输入服务器名称进行连接时，请使用完全限定的域名（例如 mydb.test.ourdomain.lan）而不是相对域名（例如 mydb 或 mydb.test）。

或者，可以将域添加到 Mac 计算机的“搜索域”的列表中，以便在您连接时，只需要提供服务器名称。若要更新“搜索域”的列表，请转到“系统首选项”\>“网络”\>“高级”，然后打开“DNS”选项卡。

## 使用 Hadoop Hive 数据

### 使用日期/时间数据

Tableau 本机支持 TIMESTAMP 和 DATE 类型。但是，如果您将日期/时间数据存储为 Hive 中的字符串，请确保以 ISO 格式 (YYYY-MM-DD) 进行存储。您可以创建使用 DATEPARSE 或 DATE 函数将字符串转换为日期/时间格式的计算字段。处理数据提取时请使用 DATEPARSE()，否则请使用 DATE()。有关详细信息，请参见[日期函数](https://help.tableau.com/current/pro/desktop/zh-cn/functions_functions_date.htm)。

有关 Hive 数据类型的详细信息，请参见 Apache Hive 网站上的[日期](https://cwiki.apache.org/confluence/display/Hive/Languagemanual+Types#LanguageManualTypes-date)。

### 返回的 NULL 值

当您在 Tableau 9.0.1 及更高版本以及 8.3.5 及更高的 8.3.x 版本中打开在早期版本中创建的工作簿，并且该工作簿以 Hive 不支持的格式将日期/时间数据存储为字符串，则会返回 NULL 值。为了解决此问题，请将字段类型重新更改为“字符串”，并创建使用 DATEPARSE() 或 DATE() 来转换日期的计算字段。处理数据提取时请使用 DATEPARSE()，否则请使用 DATE() 函数。

### 高度延迟限制

Hive 是面向批处理的系统，且还无法以快速的周转时间回答简单的查询。此限制使得探索新的数据集或体验计算字段变得非常困难。一些更新的 SQL-on-Hadoop 技术（如 Cloudera 的 Impala 和 Hortonworks 的 Stringer 项目等）设计为可用于解决此限制。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。