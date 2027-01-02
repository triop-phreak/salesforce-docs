---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e23ca1d9416d42990b9c5b3d057f69ef37e36ae1d99b97e5579605bc79d2a0d3
title: Dropbox
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_dropbox.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_dropbox.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45babe53330539b3673b2ef56ebaf7ad6306a455f7b0dd9b743d9ab58531e145
description: Connect Tableau to Dropbox data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[跳转到主要内容](#main-content)

# Dropbox

本文介绍如何将 Tableau 连接到 Dropbox 数据并设置数据源。

**注意：**“Team”文件夹当前无法通过 Dropbox 连接器使用。

## 开始之前

在开始之前，请获取您的 Dropbox 帐户的电子邮件地址和密码。

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“Dropbox”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。在 Tableau 在默认浏览器中打开的选项卡内，请执行以下操作：
    
    1. 输入您的电子邮件和密码，然后选择“登录”。
    2. 选择“允许”，让 Tableau Desktop 能够访问您的 Dropbox 文件和文件夹。
    3. 收到通知时关闭浏览器窗口。
    4. 搜索或选择要连接到的文件，然后选择“连接”。
        
        **注意：**此连接器可能不支持所有文件类型。不支持的文件类型呈灰色显示。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 选择工作表标签以开始分析。

注意：Tableau 不支持 Dropbox 中的转置表。

## 使用 Data Interpreter 清理您的数据

如果 Tableau 检测到它可以帮助优化数据源以进行分析，则会提示您使用数据解释器。数据解释器能够检测您可以使用的子表，并且能够删除以后可能会在分析中引起问题的唯一格式。有关详细信息，请参见[使用 Data Interpreter 清理 Excel、CSV、PDF 和 Google Sheets 中的数据](https://help.tableau.com/current/pro/desktop/zh-cn/data_interpreter.htm)。

## 排查 Dropbox 问题

### 与多个帐户的连接

使用 Web 制作或发布到 Web 时，您无法在同一工作簿中使用多个 Dropbox 帐户。Desktop 中可以有多个 Dropbox 帐户连接。

### 使用 Internet Explorer 11 和 Edge 进行 Web 制作

在 Internet Explorer 11 和 Edge 中，您无法使用不安全的连接 (http) 访问服务器。使用安全连接 (https) 或改用另一个浏览器。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。