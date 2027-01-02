---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77168ba68601bb7f5ed61d7d758be84aec1b58c05c2afb4183da619723225a4b
title: Google 云端硬盘
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/public/desktop/examples_googledrive.md
canonical_url: https://help.tableau.com/current/public/desktop/zh-cn/examples_googledrive.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3664fad5d1518b0cca2e5bb03b77f963a23910f7f8f12dda6b8d5ea8710c4297
description: Connect Tableau to Google Drive and set up the data source.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Prep
---
[跳转到主要内容](#main-content)

# Google 云端硬盘

本文介绍如何将 Tableau 连接到 Google Drive 并设置数据源。

**注意：**自 2023.1 起，Google 云端硬盘支持共享文件。

## 开始之前

在开始之前，请收集以下连接信息：

- Google 电子邮件地址和密码

## 进行连接并设置数据源

1. 启动 Tableau，并在“连接”下选择“Google Drive”。有关数据连接的完整列表，请在“至服务器”下选择“更多”。在 Tableau 在默认浏览器中打开的选项卡内，请执行以下操作：
    
    1. 使用您的电子邮件或电话登录 Google Drive，然后选择“下一步”以输入您的密码。如果列出了多个帐户，请选择具有您要访问的 Google Drive 数据的帐户，如果尚未登录，请输入密码。
    
    ![Google 云端硬盘登录屏幕。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/example_googlesheets_signin.png)
    
    3. 选择“允许”，以便 Tableau Desktop 能够访问您的 Google Drive 数据。
    4. 收到通知时关闭浏览器窗口。
    5. 从列表中选择一个文件，或者使用文本框按名称或 URL 搜索文件，然后选择**“连接”**。您还可以在“与我共享”或“共享驱动器”选项卡下选择一个文件。
        
        ![将 Google 云端硬盘上的数据连接到 Tableau。](/tableau/current/zh-cn/public/desktop/zh-cn/Img/connect_to_google_drive.png)
        
        **注意：**此连接器可能不支持所有文件类型。不支持的文件类型呈灰色显示。
2. 在数据源页面上，执行下列操作：
    
    1. （可选）在页面顶部选择默认数据源名称，然后输入要在 Tableau 中使用的唯一数据源名称。例如，使用可帮助其他数据用户推断出要连接的数据源的数据源命名约定。
    2. 如果 Google Drive 文件具有一个表，请选择工作表标签开始进行分析。

## 关于 .ttde 和 .hhyper 文件

在计算机的目录中导航时，您可能会注意到 .ttde 或 .hhyper 文件。当您创建连接到数据的 Tableau 数据源时，Tableau 会创建 .ttde 或 .hhyper 文件。此文件（也称为阴影数据提取）用于帮助提高 Tableau Desktop 中的数据源加载速度。尽管阴影数据提取包含类似于标准 Tableau 数据提取的基础数据和其他信息，但阴影数据提取将以其他格式保存，并且无法用于恢复数据。

**注意**：2024.2 以后的 Tableau 版本不再支持 .tde 文件。现在所有数据提取都为 .hyper 格式。

## 排查 Google Drive 问题

**注意：**Google Drive 禁用了嵌入式密码功能。您可以改用嵌入式 <username>。

### Google Drive 中的数据限制

Google Drive 支持在 Google Sheets 中创建或转换为 Google Sheets 的电子表格的有限数量的单元格（以百万计）。有关详细信息，请参见 Google Drive 帮助中的[可在 Google Drive 中存储的文件](https://support.google.com/drive/answer/37603)。

### 与多个帐户的连接

使用 Web 制作或发布到 Web 时，即便使用不同的连接，您也无法在同一工作簿中使用多个 Google Drive 帐户。Desktop 中可以有多个 Google Drive 帐户连接。

### 使用 Internet Explorer 11 和 Edge 进行 Web 制作

在 Internet Explorer 11 和 Edge 中，您无法使用不安全的连接 (http) 访问服务器。使用安全连接 (https) 或改用另一个浏览器。

## 另请参见

- [设置数据源](https://help.tableau.com/current/public/desktop/zh-cn/datasource_prepare.htm) – 向此数据源中添加更多数据，或者在分析数据之前准备数据。
- [构建图表和分析数据](https://help.tableau.com/current/public/desktop/zh-cn/design_and_analyze.htm) – 开始数据分析。