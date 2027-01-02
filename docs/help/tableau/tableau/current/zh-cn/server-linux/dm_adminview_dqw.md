---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31e8b927d79759ba047f734e05fa7fb24989fe437fff6252a7348a46aa14addd
title: 数据质量警告历史记录
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/dm_adminview_dqw.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/dm_adminview_dqw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4322a753be412561cbf9e7d05a0831db1424a76261b5918bac2d86d2894f566d
description: Use the Data Quality Warning History admin view to see how warnings are used on a site.
products:
  - Tableau Data Management
---
[跳转到主要内容](#main-content)

# 数据质量警告历史记录

在环境中启用 Tableau Catalog 后，站点管理员可以使用预先构建的管理视图“数据质量警告历史记录”查看站点上数据质量警告的使用情况。

有关 Tableau Catalog（Data Management 的一部分）的详细信息，请参见 [Tableau Server](https://help.tableau.com/current/server/zh-cn/dm_catalog_overview.htm) 或 [Tableau Cloud](https://help.tableau.com/current/online/zh-cn/dm_catalog_overview.htm) 帮助中的“关于 Tableau Catalog”。

从“站点状态”页面中选择“数据质量警告历史记录”仪表板：

![数据质量警告历史记录管理视图](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_dqw_admin_view0.png)

该仪表板显示一段时间内有多少数据质量警告处于活动状态。它还显示在同一时间段内更改（创建、更新和删除）的警告数。

## 查看警告详细信息

折线图下是有关数据质量警告的详细信息，其中包括：

- **日期和时间** \- 创建或上次更改警告的时间。
- **内容类型** - 在其上设置警告的资产类型，例如数据库、表或数据源。
- **内容名称** - 在其上设置警告的资产的名称。
- **更改者** \- 创建或上次更改警告的用户的姓名。
- **状态** \- 警告是处于活动状态还是非活动状态。
- **类型** \- 警告类型可能为“过时数据”、“警告”、“已弃用”、“敏感数据”或“正在维护”。
- **可见性** \- 可将警告配置为具有正常（默认值）或高可见性。
- **消息** \- 警告创建者在用户看到警告的详细信息时，向其发送的消息。

## 筛选警告历史记录

查看数据质量警告历史记录时，可以单击视图上的标记以筛选视图下方显示的详细信息。

![“数据质量警告历史记录”仪表板，显示一段时间内有效和已修改的数据质量警报的数量](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_dqw_admin_view.png)

“日”轴上的数字表示时间范围内的日期。举例来说，如果今天是 11 月 18 日，并且您筛选了过去 7 天，则“日”轴会显示 12-18。

单击右上角的筛选器图标时，可使用更多筛选器：按时间范围和内容类型进行筛选。

### 按时间范围筛选

您可以配置从年到分钟的时间范围。

![允许您选择时间范围的筛选器菜单](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_dqw_admin_view_filter_time.png)

### 按内容类型筛选

可以查看站点上的所有数据质量警告，也可以筛选以查看特定类型的资产（如数据源或表）的警告：

![带有时间范围和内容类型选项的筛选器菜单](/tableau/current/zh-cn/server-linux/zh-cn/Img/dm_dqw_admin_view_filter_type.png)

## 访问数据质量警告历史记录数据

除了使用“数据质量警告历史记录”管理视图外，您还可以在 Tableau Server 存储库的“workgroup”工作组中访问数据质量警告历史记录数据。您必须[启用对 Tableau Server 存储库的访问](https://help.tableau.com/current/server/zh-cn/perf_collect_server_repo.htm#enable-access-to-the-tableau-server-repository)，然后才能访问此数据。

请参见[关于 Tableau 数据字典](https://help.tableau.com/current/server/zh-cn/data_dictionary.htm)获取用于打开最新数据字典的链接，您可以在其中搜索具有质量警告历史记录数据的表：

- historical\_events
- historical\_event\_types
- hist\_data\_quality\_indicators
- data\_quality\_indicators

## 谁可以执行此操作

若要设置数据质量警告，您必须是服务器或站点管理员。