---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d22956e17a95369a3e76ce9623cb397e313c2c2505dee01bef2e4fb20068183
title: 保存数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/export_connection.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/export_connection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 043c02dd1f313a5106c6b2c737ca7c09058320c61e1c0ba31a97419caa8d948d
description: Save a data source to a .tds or .tdsx file to reuse or share locally.
products:
  - Tableau Desktop
---
[跳转到主要内容](#main-content)

# 保存数据源

如果您创建了可能要与其他工作簿一起使用或要与同事共享的数据连接，则可以将数据源导出（保存）到文件中。如果已将联接表、默认属性或自定义字段（如组、集、计算字段和分桶字段）添加到“数据”窗格中，则也可能需要这样做。

**注意：**本主题介绍在不发布到 Tableau Server 或 Tableau Cloud 的情况下如何保存在本地重新使用的数据源。有关在服务器上共享数据源的信息，请参见[“发布数据源和工作簿”](https://help.tableau.com/current/pro/desktop/zh-cn/publish_overview.htm)。

## 用于保存本地数据源的选项

您可以将数据源保存为以下格式之一：

![导出连接图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/export_connection3.png)数据源（.tds） - 仅包含连接到数据源所需的信息，包括以下内容：

- 数据源类型
- 在数据源页面中指定的连接信息；例如，数据库服务器地址、端口、本地文件的位置、表
- 组、集、计算字段、数据桶
- 默认字段属性；例如，数字格式、聚合和排序顺序

如果将使用数据源的每个人都可以访问连接信息中定义的底层文件或数据库，请使用此格式。例如，基础数据是计算机上的 CSV 文件，您是唯一使用它的人；或者数据托管在云平台上，您的同事们都拥有与您相同的访问权限。

![导出连接图标。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/export_connection4.png)打包数据源 (.tdsx) - 包含数据源 (.tds) 文件中的所有信息以及任何基于本地文件的数据或数据提取的副本。

打包的数据源是单个压缩文件。如果您想要与无权访问连接信息中所定义的基础数据的人分享您的数据源，请使用此格式。

## 保存数据源

1. 在 Tableau Desktop 中，打开工作簿，该工作簿具有要保存为文件的数据的连接。
2. 在“数据”窗格顶部，右键单击（在 Mac 上按住 Control 单击）数据源的名称，然后选择“添加到已保存的数据源”。
3. 输入文件名，选择文件类型（.tds 或 .tdsx），然后单击“保存”。

## 连接到您的数据源

默认情况下，Tableau 会将 .tds 和 .tdsx 文件保存到 Tableau 存储库下面的“数据源”文件夹中。使用默认位置时，可以在“连接”窗格上连接到数据源。

![连接菜单，其中有一个突出显示的按钮，标记为“销售连接”。](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/export_connection2.png)

如果您指定了不同的位置，则可以通过选择“文件”\>“打开”并导航到数据源来连接到数据源。

## 基础数据位置更改后更新数据源

如果您移动本地数据文件，并且 .tds 文件包含对该本地数据文件的引用，那么当您尝试在 Tableau 中打开数据源时，系统将会提示您找到或替换原始数据源。如果替换原始数据源，则替换数据的类型必须与原始数据源的类型相同（例如，Excel 或 MySQL）。为了避免保存特定的文件路径，请将数据源另存为 .tdsx 文件。