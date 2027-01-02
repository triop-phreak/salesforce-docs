---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44033f24361f02649a0ff16465b8eb0d4e2078426bb9b67bc484716be4980fb8
title: Box
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/examples_box.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/examples_box.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c9a644efe1bb31afb6a43a5fc4871114c7f8a934e8cccaa5c3d0acdce1125aae
description: Connect Tableau to Box data and set up the data source.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Cloud
  - Tableau Prep
---
[跳转到主要内容](#main-content)

# Box

本文介绍如何将 Tableau 连接到 Box 数据并设置数据源。

## 开始之前

在开始之前，请获取您的 Box 帐户的电子邮件地址和密码。

## 进行连接并设置数据源

1. 在开始页面上的“连接”下，单击“Box”。有关连接的完整列表，请在“至服务器”下面选择“更多”。在 Tableau 在默认浏览器中打开的选项卡内，请执行以下操作：
    
    1. 输入您的电子邮件和密码，然后单击“授权”。
    2. 单击“授权访问 Box”。
    3. 收到通知时关闭浏览器窗口。
    4. 搜索或选择要连接到的文件，然后单击“连接”。
        
        **注意：**此连接器可能不支持所有文件类型。不支持的文件类型呈灰色显示。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据源用户推断出要连接的数据源的数据源命名约定。
    2. 单击工作表标签以开始分析。

## 使用 Data Interpreter 清理您的数据

如果 Tableau 检测到它可以帮助优化数据源以进行分析，则会提示您使用数据解释器。数据解释器能够检测您可以使用的子表，并且能够删除以后可能会在分析中引起问题的唯一格式。有关详细信息，请参见[使用 Data Interpreter 清理 Excel、CSV、PDF 和 Google Sheets 中的数据](https://help.tableau.com/current/pro/desktop/zh-cn/data_interpreter.htm)。

## 将 Tableau 添加到您的 Box 帐户

您可以正式启用 Tableau 作为您的 Box 帐户的核准应用。有关启用此功能的信息，请参见 Box 网站上的 [Box 应用中心简介](https://support.box.com/hc/en-us/articles/360043692634-Introducing-Box-App-Center "外部链接")。

## 限制和已知问题

Box 连接器只能连接到单一 Excel、JSON 或文本文件。

### 已知问题

- 如果在身份验证阶段中重复单击“授权访问 Box”，将会产生错误。
- 长文件名会导致列不整齐。
- 文件窗口不会调整大小。
- 使用 Web 制作或发布到 Web 时，您无法在同一工作簿中使用多个 Box 帐户。Desktop 中可以有多个 Box 帐户连接。
- 在 Internet Explorer 11 和 Edge 中，您无法使用不安全的连接 (http) 访问服务器。使用安全连接 (https) 或改用另一个浏览器。

## 另请参见

- [设置数据源](https://help.tableau.com/current/pro/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/pro/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。