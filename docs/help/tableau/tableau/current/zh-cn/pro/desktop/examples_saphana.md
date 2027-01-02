---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c4d6aada30f67ba440e58253f6e901358431b83125ed67094ffff144155ca34
title: SAP HANA
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_saphana.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_saphana.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28bed6ff1067677c7e547c199e2e2491972e58f2412ad13f6f8124ee5d1080e9
description: Connect Tableau to an SAP HANA database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[跳转到主要内容](#main-content)

# SAP HANA

本文介绍如何将 Tableau 连接到 SAP HANA 数据库并设置数据源。

**注意：**此连接器使用适用于 Mac、Linux 和 Windows 的 JDBC 驱动程序。使用 JDBC 驱动程序 2.7.15 或更高版本以避免问题连接。

## 开始之前

在开始之前，请收集以下连接信息：

- 您是在建立单节点还是多节点连接？
    - 单节点：数据库服务器名称和端口号。
    - 多节点：数据库服务器名称、主机名和端口号。

- 身份验证：
    - Windows 身份验证（仅限 Windows）
    - Kerberos（仅限 Mac）
    - 用户名和密码
    - OAuth 2.0/OIDC。有关如何配置此功能的详细信息，请参见[配置 SAP HANA 的外部 OAuth](https://help.tableau.com/current/pro/desktop/zh-cn/config_oauth_hana.htm)。
- 是否要连接到 SSL 服务器？
- （可选）要在每次 Tableau 连接时运行的初始 SQL 语句

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“SAP HANA”。
    
    1. 选择连接的类型：
        
        - 单节点：输入承载要连接到的数据库的服务器的名称，以及端口号（如果使用非默认端口）。
        - 多节点：输入每个服务器的主机名和端口号，由逗号分隔。例如：
            
            `host1:30015,host2:30015,host3:30015`
    2. 选择登录到服务器的方式：
        
        **Windows：**
        
        - 如果您的环境支持单点登录 (SSO) ，请选择“使用 Windows 身份验证”。
        - 选择“使用特定用户名和密码”。如果服务器有密码保护，而您不在 Kerberos 环境中，则您必须输入用户名和密码。
        - 选择“使用 OAuth 登录”，使用 OAuth 2.0/OIDC 将外部 IdP 的身份与 HANA 联合，并选择您配置的 OAuth 提供程序。有关如何配置此功能的详细信息，请参见[配置 SAP HANA 的外部 OAuth](https://help.tableau.com/current/pro/desktop/zh-cn/config_oauth_hana.htm)。
        
        **Mac：**
        
        - 选择“Kerberos”
        - 选择“使用特定用户名和密码”。
        - 选择“使用 OAuth 登录”，使用 OAuth 2.0/OIDC 将外部 IdP 的身份与 HANA 联合，并选择您配置的 OAuth 提供程序。有关如何配置此功能的详细信息，请参见[配置 SAP HANA 的外部 OAuth](https://help.tableau.com/current/pro/desktop/zh-cn/config_oauth_hana.htm)。
    3. 在连接到 SSL 服务器时，选中“需要 SSL”选项。
    4. （可选）选择“初始 SQL”以指定要在每次连接开始时（例如打开工作簿、刷新数据提取、登录到 Tableau Server 或发布到 Tableau Server 时）运行的 SQL 命令。有关详细信息，请参见[运行初始 SQL](https://help.tableau.com/current/pro/desktop/zh-cn/connect_basic_initialsql.htm)。
    5. 选择“登录”。
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或数据库管理员联系以获得更多帮助。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 从“架构”下拉列表中，选择搜索图标，或在文本框中输入架构名称并选择搜索图标，然后选择架构。
    3. 在“表”文本框中，选择搜索图标，或输入表名称并选择搜索图标，然后选择表。
        
        Tableau Desktop 还支持连接到 SAP HANA 表函数，这些函数出现在“数据源”页面左侧窗格中的“存储过程”下。
    4. 将表拖到画布，然后选择工作表标签以开始分析。
        
        默认显示为列标签。
        
        使用自定义 SQL 连接到特定查询，而非整个数据源。有关详细信息，请参见[连接到自定义 SQL 查询](https://help.tableau.com/current/pro/desktop/zh-cn/customsql.htm)。
        
        注意：使用分析视图创建自联接时，并且其中一个表包含变量时，请确保包含变量的表位于左侧。否则，联接可能无法返回预期结果。

## 登录到 Mac

如果在 Mac 上使用 Tableau Desktop，则在输入服务器名称进行连接时，请使用完全限定的域名（例如 mydb.test.ourdomain.lan）而不是相对域名（例如 mydb 或 mydb.test）。

或者，可以将域添加到 Mac 计算机的“搜索域”的列表中，以便在您连接时，只需要提供服务器名称。若要更新“搜索域”的列表，请转到“系统首选项”\>“网络”\>“高级”，然后打开“DNS”选项卡。

## 将 SAP HANA 级别分层结构转换为用户分层结构

当您创建 SAP HANA 数据源或工作簿时，可以创建自己的分层结构以在 Tableau 中使用。从版本 2019.4 开始，Tableau 支持在 SAP HANA 中创建的级别分层结构。在将 Tableau 连接到具有级别分层结构的 SAP HANA 计算视图时，“数据”窗格中将显示 SAP HANA 级别分层结构的结构。如果要在 Tableau 中修改 SAP HANA 级别分层结构，则必须将 SAP HANA 级别分层结构转换为用户分层结构。

> [!WARNING]
> 
> **警告：**将 SAP HANA 级别分层结构转换为用户分层结构后，将无法撤消。如果您决定要使用 SAP HANA 级别分层结构而不是用户分层结构，则必须重新开始。

若要转换为用户分层结构，请完成以下步骤：

1. 在“数据”窗格中，选择分层结构。
2. 在下拉菜单中，选择“转换为用户分层结构”。

![维度字段组，可选择转换为用户分层结构。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/sap_hana_hierarchy.png)

## 自定义 JDBC 连接

在 Mac 和 Linux 上，SAP HANA 使用 JDBC 连接。您可以使用 .properties 文件自定义 JDBC 连接。有关详细信息，请参见 Tableau 社区中的[使用 .properties 文件自定义 JDBC 连接](https://community.tableau.com/s/question/0D54T00000F339uSAB/customize-jdbc-connections-using-a-properties-file)。

## 在 Mac 上安装受信任的 SSL 证书

如果要使用 SSL/TLS 对 Tableau Desktop 和数据库之间的通信进行加密，您必须将证书添加到 Java 证书信任存储库。如果数据库使用自签名证书，则必须这样做。若要使用 SSL/TLS 将 Tableau Desktop 连接到数据库，请完成以下步骤：

1. 启动终端应用程序，并导航到您的 Java 主目录。它位于 /Library/Internet Plug-Ins/JavaAppletPlugin.plugin/Contents/Home，除非您已安装 JDK 或设置 JAVA\_HOME 环境变量。
2. 运行以下命令：
    
    bin/keytool -importcert -keystore cacerts -alias <certificate name>  -file <path to certificate file>

**注意：**从 Tableau 版本 2020.2 开始，您可以将自定义证书导入到“系统”钥匙串中。有关详细信息，请参见[适用于 JDBCP 连接的单向 SSL](https://help.tableau.com/current/pro/desktop/zh-cn/jdbc_ssl_config.htm)。

## 选择变量和输入参数

如果您使用的表包括必需或可选的变量或参数，则“变量和输入参数”对话框将打开。在 Tableau Prep 中，您需要在“输入”步骤中“设置”选项卡上的“变量和参数”部分输入该数据以设置这些值。有关详细信息，请参见[连接到数据](https://help.tableau.com/current/prep/zh-cn/prep_connect.htm#connect-via-builtin-connectors-for-popular-data-types)中的“连接到 SAP HANA 数据”。

![用于输入变量和参数值或添加新变量的窗口。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/example_variables_input_parameters.png)

- 必需的变量和参数将显示其当前值或**“\*必填”**。
- 可选的变量和参数显示其当前值或显示为空白。
- 通过选中“提示”下的复选框，在工作簿打开时提示输入变量。

选择一个变量或参数并为其键入或选择值。为所有必填值和您要包括的任何可选值重复此步骤，然后选择**“确定”**。

注意：您可以使用基于 SQL 查询的 SAP HANA 提示。

## 支持 SAP HANA 单点登录 (SSO)

通过将 SAP HANA 配置为支持单点登录 (SSO)，您可以访问数据、发布数据源并将工作簿发布到 Tableau Server，而不必重新输入您的用户名和密码。若要使用 SSO，您必须使用“Viewer（查看者）凭据”身份验证将数据源和工作簿发布到 Tableau Server。若要启用“Viewer（查看者）凭据”身份验证，您必须在 Windows 计算机上使用 Windows 身份验证或在 Mac 上使用 Kerberos 连接到 SAP HANA。有关详细信息，请参见[发布到服务器](#hana_publish_sso)。

- Tableau Desktop 需要 SAP HANA 驱动程序版本 1.00.85 或更高版本。
- 您必须将 Tableau Server 设置为针对 SAP HANA 支持 SSO。有关信息，请参见 Tableau Server 帮助中的[配置 SAP HANA 以进行单点登录](https://help.tableau.com/current/server/zh-cn/help.htm#config_sap_hana_sso.htm "SAP HANA SSO")。

### 登录到服务器

您可以通过输入服务器名称登录 SAP HANA 服务器。或者，您可以选择在 Windows 计算机上使用 Windows 身份验证或在 Mac 上选择 Kerberos。若要完成，请选择“登录”。

### 发布到服务器

您不必输入其凭据即可访问该数据源或工作簿（如果将其发布到启用了 SSO 的 Tableau Server）。若要在将数据源或工作簿发布到 Tableau Server 时启用 SSO，请完成以下步骤：

1. 选择“服务器”、“发布数据源”或“服务器”、“发布工作簿”。
2. 在**“数据源”**下，选择“编辑”。
3. 在“管理数据源”对话框中，执行以下操作：
    
    - 选择“发布类型”： “嵌入工作簿中”或“单独发布”。
    - 为“身份验证”选择“Viewer（查看者）凭据”。
4. 选择“发布”。

## 如何在使用 SSO 时刷新 HANA 数据提取

您可以使用 Tableau 数据提取实用工具来自动执行数据提取刷新任务。例如，以下命令刷新名为“mydatasource”的已发布 SAP HANA 数据提取。此命令指定以下内容：

- Tableau Server 的名称
- 要刷新的数据源的名称

`C:\Program Files\Tableau\Tableau 10.2\bin>tableau refreshextract --server https://mytableauserver --datasource mydatasource`

有关该实用工具的详细信息，请参见[Tableau 数据提取命令行实用工具](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_TDE.htm)。

## 性能提示

### 使用列元数据集合

Tableau 支持列元数据集合，这可以改善某些视图的加载时间。

当 Tableau 读取表或视图的列元数据时，默认情况下它会使用表上的已准备好的查询。

**注意：**列元数据收集通常是最准确的选项，但处理时间可能更长。

您可以使用 TDC 文件禁用准备好的查询元数据。使用列元数据集合时，Tableau 将使用 ODBC API SQLColumns。虽然此方法速度更快，但可能不太准确。请谨慎使用此选项，并且仅当它看起来是适合您的数据的好方法才使用。使用以下功能通过 SQLColumns 启用列元数据：

- CAP\_ODBC\_METADATA\_SUPPRESS\_EXECUTED\_QUERY
- CAP\_ODBC\_METADATA\_SUPPRESS\_PREPARED\_QUERY

**注意：**若要将这些功能应用于临时表，您必须安装 Tableau Server 2019.3.6 或更高版本。

### SAP HANA 的 TDC 示例

您的 TDC 文件看起来应类似于以下示例。

<?xml version='1.0' encoding='utf-8' ?>
<connection-customization class='saphana' enabled='true' version='9.3'>
<vendor name='saphana' />
<driver name='saphana' />
<customizations>
<customization name='CAP\_ODBC\_QUERY\_USE\_PREPARE\_PARAMETER\_MARKER' value='yes' />
</customizations>
</connection-customization>

有关使用 TDC 文件的详细信息，请参见[自定义和调整 ODBC 连接](https://help.tableau.com/current/pro/desktop/zh-cn/odbc_customize.htm)主题中的“创建 TDC 文件”。

> [!IMPORTANT]
> 
> **重要信息：**确保在 connection-customization 行中包括 enabled=’true’。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。

- [配置 SAP HANA 的外部 OAuth](https://help.tableau.com/current/pro/desktop/zh-cn/config_oauth_hana.htm) - 配置您的连接以使用外部 IdP。
- [针对 JDBC 连接配置 SSL](https://help.tableau.com/current/pro/desktop/zh-cn/jdbc_ssl_config.htm) - 有关针对 JDBC 连接安装可信 SSL 证书的常规信息。
- [自定义 SAP HANA 连接以启用 SAML 加密](https://community.tableau.com/s/question/0D54T00000G54siSAB/customize-sap-hana-connections-to-enable-saml-encryption) - 有关通过创建 TDC 文件启用加密的文章。
- [Tableau 和 JDBC](https://help.tableau.com/current/pro/desktop/zh-cn/jdbc_tableau.htm) - 有关在 Tableau 中使用 JDBC 驱动程序和对其进行故障排除的提示。
- [自定义和调整连接](https://help.tableau.com/current/pro/desktop/zh-cn/connect_customize.htm) - 描述如何使用 TDC 和 .properties 文件自定义连接。
- [将 TDC 文件与 Tableau Server 配合使用](https://kb.tableau.com/articles/howto/using-a-tdc-file-with-tableau-server?lang=zh-cn) - 有关将 TDC 文件与 Tableau Server 配合使用的 Tableau 知识库文章。

## 此部分中的其他文章