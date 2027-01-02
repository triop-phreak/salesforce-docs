---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 95cb9ba6673e891288d63b1ba9e38d0b6636d6b36e89bcb77d2414a7bd030a56
title: Teradata OLAP 连接
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_teradata_olap.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_teradata_olap.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f93e83a97ec13bcd3b63e9c5be429fd15e7e00c0fda71426a6d992d695a6e99c
description: Establish a Teradata OLAP connection in Tableau and set up the data source.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# Teradata OLAP Connector

本文介绍如何建立 Teradata OLAP 连接。

## 开始之前

在开始之前，请收集以下连接信息：

- 连接名称
- 用户名和密码

在 Windows 计算机上将此连接器与 Tableau Desktop 配合使用。

连接到 Teradata OLAP 数据时，您将从连接的列表中进行选择，其中每个连接都代表一个系统数据源名称 (DSN)。一个连接将出现在下拉列表中（如果存在适用于该连接的系统 DSN）。您可以使用 Windows ODBC Data Source Administrator 实用工具创建系统 DSN，或与数据库管理员联系。

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“Teradata OLAP 连接器”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    
    1. 从下拉列表中选择连接。
    2. 输入用于登录服务器的用户名和密码。
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或数据库管理员联系以获得更多帮助。
    3. 选择“登录”。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 搜索或选择目录。
    3. 从目录中搜索或选择多维数据集。
    4. 选择工作表标签以开始分析。

## 使用 Teradata OLAP 数据

来自 Teradata OLAP 数据源的命名集显示在 Tableau 的“数据”窗格的“集”区域中。您可与这些命名集进行交互，交互方式与您同 Tableau 中的其他自定义集交互的方式相同。有关详细信息，请参见[创建集](https://help.tableau.com/current/pro/desktop/zh-cn/sortgroup_sets_create.htm)。您可以查看 Teradata OLAP 数据源的基础数据，前提条件是数据库管理员已启用此功能。有关详细信息，请参见[查看基础数据](https://help.tableau.com/current/pro/desktop/zh-cn/inspectdata_viewdata.htm)。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。