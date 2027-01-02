---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f374bdb48ee893be2744a25f2af57e7e1f7ebb425628da16933ed5749cb80d56
title: 发布工作簿时计划数据提取刷新
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/publish_workbooks_schedules.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/publish_workbooks_schedules.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 07642030a96db4222c152238d928ce056c3b7c9bb19b26bc2c1a5d479e06c485
description: Schedule extract refreshes when publishing a workbook that uses extracts.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 发布工作簿时计划数据提取刷新

在发布连接到数据提取的工作簿时，可以为这些数据提取设置一个更新（刷新）计划，以便这些工作簿中的视图始终保持最新。

设置和管理数据提取刷新计划的方法取决于您的发布位置和原始数据类型。

- 发布到 **Tableau Server** 时，会在服务器上运行和管理计划。
- 发布到 **Tableau Cloud** 时：
    
    - 如果数据提取来自云数据（例如 Google Analytics 或 Salesforce），则在 Tableau Cloud 上运行和管理计划。
    - 如果数据提取来自本地数据或 Web 数据连接器 (WDC) 数据，则您可以使用 Tableau Bridge 设置和管理刷新计划。

**注意：** 在许多组织中，服务器内容管理者或管理员将管理所有刷新计划。我们建议您在发布之前向您的管理员了解清楚他们是否有这些计划的指南。

## 发布内容时设置计划

在发布过程中，单击“发布”按钮后，将会显示适合您的数据类型和发布目标的计划选项。

如果您要发布多连接数据源，则需要为数据源中的每个数据提取连接设置刷新计划。

若要将刷新计划与需要登录的数据库的连接配合使用，则必须与此连接一起存储（嵌入）数据库用户的凭据。有关详细信息，请参见[设置凭据以访问您发布的数据](https://help.tableau.com/current/public/desktop/zh-cn/publishing_sharing_authentication.htm)。

**针对 Tableau Cloud 发布和刷新** 

关于刷新发布到 Tableau Cloud 的每种数据类型的细微区别，请参见[使数据保持最新](https://help.tableau.com/current/online/zh-cn/help.htm#to_keep_data_fresh.htm)。下面是须知事项的示例：

- 如果您的工作簿连接到云数据，请将 Tableau Cloud 添加到您的云数据提供商的授权列表（允许列表）。[授权访问发布到 Tableau Cloud 的数据](https://help.tableau.com/current/public/desktop/zh-cn/publish_tableau_online_ip_authorization.htm)中列出了您的站点位置的 IP 地址范围。
- 如果您的数据源或工作簿连接到本地数据，则 Tableau Bridge 会在发布过程中启动。
    
    Tableau Bridge 支持标准数据库授权，无法刷新通过 OAuth 连接到的数据。若要了解更多信息，请参见[使用 Tableau Bridge 扩展数据新鲜度选项](https://help.tableau.com/current/online/zh-cn/help.htm#to_sync_local_data.htm)。
- 将多连接数据源发布到 Tableau Cloud，如果任何一个连接需要使用 Tableau Bridge，则您必须使用 Bridge 刷新数据源中的_所有_连接。
    
    例如，假定您使用云中托管的 MySQL 数据的数据提取连接以及本地 SQL Server 数据库的实时连接来发布数据源。虽然 Tableau Cloud 支持刷新托管的 MySQL 数据，但在本例中，您将需要使用 Bridge 客户端以刷新 SQL Server 和 MySQL 连接。
    
    有关在数据源中使用实时和数据提取连接的信息，请参见[关于使用多连接数据源](https://help.tableau.com/current/pro/desktop/zh-cn/joining_tables.html%23aboutmulticonnection)。

### 刷新 Web 数据连接器数据提取

在发布具有 Web 数据连接器 (WDC) 数据源的工作簿时，您必须将 Web 数据连接器_导入_到 Tableau Server，然后才能设置刷新计划。只能在 Tableau Server 上执行此操作。有关信息，请参见 Tableau Server 帮助中的 [Tableau Server 中的 Web 数据连接器](https://help.tableau.com/current/server/zh-cn/help.htm#datasource_wdc.htm#refreshing_extracts)。

有关刷新发布到 Tableau Cloud 的 Web 数据连接器数据源的信息，请参见 Tableau Cloud 帮助中的[使用 Tableau Bridge 扩展数据新鲜度选项](https://help.tableau.com/current/online/zh-cn/help.htm#to_sync_local_data.htm)。