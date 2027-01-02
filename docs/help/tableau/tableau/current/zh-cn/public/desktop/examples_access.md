---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bac36791f2292c3b3922797b97cb53e84620f75ca65c894058360d9194c662b1
title: Microsoft Access
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/examples_access.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/examples_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7a5f38a32b1a8aa906619a11b7cc2d3849847c9938e90f8820d5f72d409f3729
description: Connect Tableau to a Microsoft Access database file and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[跳转到主要内容](#main-content)

# Microsoft Access

本文介绍如何将 Tableau 连接到 Microsoft Access 文件（\*.mdb、\*.accdb）并设置数据源。Tableau 支持除 OLE 对象和超链接之外的所有 Access 数据类型。

## 开始之前

在开始之前，请收集以下连接信息：

- Access 文件名。
- 如果该文件受密码保护，您需要数据库密码。
- 如果该文件具有工作组安全性，则您需要工作组安全凭据：
    
    - 工作组文件名
    - 用户
    - 密码

在 Windows 计算机上将此连接器与 Tableau Desktop 配合使用。

### 需要驱动程序

此连接器需要驱动程序才能与数据库通信。如果计算机上未安装该驱动程序，Tableau 将在连接对话框中显示一条错误消息，其中包含指向[驱动程序下载](https://www.tableau.com/zh-cn/support/drivers)页面的链接，您可在该页面中找到驱动程序链接和安装说明。

## 进行连接并设置数据源

1. 启动 Tableau ，并在“连接”下选择“Microsoft Access”，选择要连接到的 Access 文件，然后选择“登录”。
    
    - 密码保护 - 如果 Access 文件受密码保护，请选择“数据库密码”，然后输入密码。
    - 工作组安全性 - 如果 Access 文件受工作组安全性保护，请选择“工作组安全性”，然后在对应的文本字段中输入“工作组文件”名称、“用户”和“密码”。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。 默认名称是基于文件名自动生成的。
    2. 将一个表拖到画布上。可拖动表或查询。
    3. 选择工作表标签以开始分析。
        
        使用自定义 SQL 连接到特定查询，而非整个数据源。有关详细信息，请参见[连接到自定义 SQL 查询](https://help.tableau.com/current/public/desktop/zh-cn/customsql.htm)。

**注意：** 如果 Access 文件中包含宽度超过 254 个字符的列，则 Tableau 将无法使用这些字段。请在连接 Tableau 之前，从表中移除这些列或者修改这些列以使其宽度在 254 个字符以内。

## 另请参见

- [设置数据源](https://help.tableau.com/current/public/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/public/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。