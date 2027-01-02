---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d762dbbeef7274ec6773c4c964fd2039c28d4a337dc4a3d61878301749cb7b5
title: 查看数据源属性
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/datasource_view_attributes.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0aed57d3e41e07338ac4afae84a7fafd28ca0cb14afce40f23d242788ab99846
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[跳转到主要内容](#main-content)

# 查看数据源属性

在 Tableau Server Web 制作环境的“内容”区域中，您可以筛选视图以仅显示数据源或连接以及其属性。

## 按名称查看数据源

若要按数据源名称筛选，请在“浏览”下选择“数据源”。

![](/tableau/current/zh-cn/server-linux/zh-cn/Img/ds_connect1.png)

数据源名称列表中的属性包括以下各项：

- **类型** — 数据源名称旁边的图标指明数据源是以实时连接 (![](/tableau/current/zh-cn/server-linux/zh-cn/Img/datasource_icon_published.png)) 形式发布、以数据提取连接 (![](/tableau/current/zh-cn/server-linux/zh-cn/Img/datasource_icon_extract.png)) 形式发布，还是嵌入在工作簿中 (![](/tableau/current/zh-cn/server-linux/zh-cn/Img/datasource_icon_embedded.png))。
    
    - 选择已发布数据源的名称以打开其数据源页面，其中包含用于查看连接及其连接到的工作簿的选项卡。
    - 选择嵌入数据源的名称以打开与其关联的工作簿，以及用于查看它连接到的其他数据的选项卡。
- 连接到 — 指明数据库服务器或数据文件的名称。此对象可能是 Tableau Server 外部的数据库、数据提取或发布的数据源。
- 实时或上次数据提取 — 此列指出数据连接是否为实时连接，或者，如果是数据提取连接，则指出数据提取的上次更新时间。

## 查看连接的列表

若要按连接类型筛选，请在“查看”列表中选择“连接”。

![“显示为”下拉菜单，其中包含用地显示为数据源或连接的选项。](/tableau/current/zh-cn/server-linux/zh-cn/Img/ds_connect2.png)

连接属性包括：

- 连接到 — 指明数据库服务器或数据文件的名称。此对象可能是 Tableau Server 外部的数据库、数据提取或发布的数据源。
- 连接类型 — 显示数据的类型。**Tableau Server** 指明连接指向站点上发布的数据源。Tableau 数据引擎意味着数据源具有存储在 Tableau 数据服务器上的数据提取。