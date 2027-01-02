---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c4887f002108a95ebc846398046366399d9f2cd244372a99f61bd9c6043c5982
title: Tableau Cloud：允许实时连接到云中基于 SQL 的数据
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_connect_live_sql.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_connect_live_sql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99f10e7be78253f98efc448787299a1462dfc7da75de0deeaa0493e05dd2d76b
description: Allow live connections to SQL-based cloud data on Tableau Cloud.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 允许实时连接到云平台上托管的数据

您可以通过多种方式管理 Tableau Cloud 工作簿的基础数据。您可以根据业务需求选择如何保持数据最新。根据数据源，您可以利用实时连接，也可以创建数据提取并定义数据提取计划以保持数据最新。您还可以嵌入凭据，或要求用户在打开连接到内容的视图时提供用于访问数据的凭据。

如果在云平台上维护关系数据，您可以在将工作簿和数据源发布到 Tableau Cloud 时使用与该数据的实时连接。使用实时连接时，您无需发布数据的静态数据提取。

## 启用加密连接

使用 SSL 对连接进行加密是适用于基础数据源的一种选项。在 Tableau Desktop 中创建连接时，您可以为与托管 SQL 数据的连接启用 SSL 加密。完成以下步骤以启用加密连接。

> [!TIP]
> 
> **提示：**确保 Tableau Cloud 位于数据提供程序的授权列表（安全列表）上。

1. 在 Tableau Desktop 中，连接到数据。
2. 在“服务器连接”对话框中，选中“需要 SSL”复选框。
3. 对于 PostgreSQL、SQL Server 兼容的连接以及其他没有在数据源中嵌入证书选项的连接，请单击“确定”完成。
    
    对于某些兼容连接，链接的文本将出现在“需要 SSL”复选框下方。这表明您可以指定要使用的备用证书文件，例如自签名证书。
4. （可选）使用自签名证书或其他自定义证书通过 SSL 连接到此数据。
    
    1. 选择显示的链接文本。
        
        ![](/tableau/current/zh-cn/online/zh-cn/Img/to_connect_live_sql1.png)
    2. 在“配置和使用 SSL 证书”对话框中，指定证书的 **.pem** 文件。
        
        例如，对于 Amazon RDS 上托管的数据的 MySQL 连接，您可以指向 Amazon 上位于[此地址](https://rds.amazonaws.com/doc/mysql-ssl-ca-cert.pem)的自签名证书文件。

### 不受信任的证书

如果您使用的是 Tableau Cloud 不信任的证书，例如自签名证书或公司内部 CA 签名的证书，则从 Tableau Cloud 连接时可能会出现问题。尝试以下解决方案之一：

- 果您的连接器允许嵌入自定义证书，请使用它。（这是上一部分用到的方法）
- 为您的数据库获取由可信公共 CA 签署的新证书。
- 使用 [Tableau Bridge](https://help.tableau.com/current/online/zh-cn/to_sync_local_data.htm)，它是 Tableau 的连接代理。您可以通过使用 TDC 文件、属性文件或在 Windows 系统信任存储中安装您的证书，将您的证书配置为在运行 Bridge 的计算机上受信任。

### 支持的连接器

有关支持的连接器列表，请参见 [Creators：连接到 Web 上的数据](https://help.tableau.com/current/online/zh-cn/creator_connect.htm#connector_list)主题中的“Tableau Cloud”选项卡。

有关连接器支持的功能的详细信息，请参见 Tableau 用户帮助的[支持的连接器](https://help.tableau.com/current/pro/desktop/zh-cn/exampleconnections_overview.htm)部分中的特定连接器主题。

**注意：**并非此列表中的所有连接器都受 Tableau Prep Conductor 支持。若要查看支持的连接器的列表，请打开 Tableau Prep Builder 并展开“连接”窗格。

## 另请参见

- Tableau 帮助中的[连接器示例](https://help.tableau.com/current/pro/desktop/zh-cn/help.htm#exampleconnections_overview.htm)