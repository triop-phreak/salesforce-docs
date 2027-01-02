---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6beb9c33d5e9a94a4458aceef518a4c085989b63045b9e6498da7f2279b2a054
title: Firebird 3
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_firebird.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_firebird.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1bb24f7de3dbbbecafa92151794ac1dc05e33e5095751fd20d44b3b4602c831c
description: Connect Tableau to a Firebird 3 database and set up the data source.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# Firebird 3

本文介绍如何将 Tableau 连接到 Firebird 数据库并设置数据源。

**注意：**在版本 2020.1 中，Firebird 3 连接器取代了 Firebird 连接器。如果您使用的是早期版本的 Tableau，请转到 [Tableau 帮助](https://www.tableau.com/zh-cn/support/help)页面，然后从左侧的下拉列表中选择所需的版本。 然后搜索“Firebird”以查找有关该连接器的信息。

## 开始之前

在开始之前，请收集以下连接信息：

- 承载要连接到的数据库的服务器的名称
- 数据库的位置
- 用户名和密码

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“Firebird 3”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。然后执行以下操作：
    
    1. 输入承载数据库的服务器的名称。
    2. 输入数据库，或浏览到数据库的位置。
    3. 输入用户名和密码，然后选择“登录”。
        
        如果 Tableau 无法建立连接，请验证您的凭据是否正确。如果仍然无法连接，则说明您的计算机在定位服务器时遇到问题。请与您的网络管理员或数据库管理员联系以获得更多帮助。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 选择一个表，将其拖到画布，然后选择工作表标签以开始分析。

从 2019.2 开始，Firebird 连接器不再支持自定义 SQL 连接。

## 登录到 Mac

如果在 Mac 上使用 Tableau Desktop，则在输入服务器名称进行连接时，请使用完全限定的域名（例如 mydb.test.ourdomain.lan）而不是相对域名（例如 mydb 或 mydb.test）。

或者，可以将域添加到 Mac 计算机的“搜索域”的列表中，以便在您连接时，只需要提供服务器名称。若要更新“搜索域”的列表，请转到“系统首选项”\>“网络”\>“高级”，然后打开“DNS”选项卡。

## 升级 Firebird 数据提取

从版本 10.5 开始，Tableau 已将数据提取的格式更改为 .hyper 格式。此格式变化要求先使用较早版本的 Tableau 打开和保存 Firebird 数据提取，然后才能将其用于当前版本的 Tableau 或升级为 .hyper 格式。在较早版本的 Tableau 中打开并保存 Firebird 数据提取后，Firebird 数据提取将升级为 .tde 格式。若要升级 Firebird 数据提取，请执行下列步骤。

1. 获取较早版本的 Tableau Desktop。若要获取较早版本的 Tableau Desktop，请参见 Tableau [备用下载站点](https://www.tableau.com/zh-cn/support/esdalt)页面。
2. 安装较早版本的 Tableau Desktop，然后使用它打开 Firebird 数据提取。
3. 保存数据提取。
4. 使用当前版本的 Tableau Desktop 打开升级的 Firebird 数据提取。数据提取应会预期方式工作。

**注意：**从版本 10.5 开始，Tableau 使用 .hyper 格式。可通过选择“数据”\>“数据提取”\>“升级”，将数据提取从 .tde 升级为 .hyper 格式。有关详细信息，请参见[数据提取升级为 .hyper 格式](https://help.tableau.com/current/pro/desktop/zh-cn/extracting_upgrade.htm)。对于 Tableau 版本 2024.3 及更高版本，您无法再使用或升级 .tde 文件。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。