---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5658d2917905530fb7762510cec4ad503b3cbfd7194e3f4f1d4cd56c977cad90
title: 通过 Bridge 停止使数据保持最新
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/online/to_sync_signout_unlink.md
canonical_url: https://help.tableau.com/v0.0/online/zh-cn/to_sync_signout_unlink.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb60fad6ebe7f1ee73519653d16f489a1645699292566c2d4de760952e0638d4
description: Stop keeping data fresh through Tableau Bridge.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 通过 Bridge 停止使数据保持最新

运行 Bridge 计划时，您可以停止通过 Tableau Bridge 刷新数据。

如果停止使用 Bridge，则依赖于 Bridge的数据源的视图将不再显示数据，而是会生成空白页面。

Bridge 旧版计划不支持虚拟连接的刷新。

## 更改刷新的连接类型以使用 Tableau Cloud

默认情况下，当已发布数据源具有多个数据连接时，Tableau Cloud 使用 Bridge。多种数据连接类型是至少具有一个公共云连接和一个本地连接的数据源。您可以编辑 Bridge 刷新计划的数据提取刷新连接类型，以使用 Tableau Cloud 而不是 Bridge。

若要更改连接类型，请执行以下操作：

1. 从数据源的“连接”选项卡中，单击“编辑连接”。
    
    ![名为 World Indicators 的数据源出现在数据连接列表中。](/tableau/next/zh-cn/online/zh-cn/Img/bridge_network_edit.png)
2. 若要停止为网络连接类型使用 Bridge，请选择 **“Tableau Cloud”**。若要为连接类型使用 Bridge，请选择**“专用网络”**。
    
    **注意**：您必须将与数据源相关的所有数据连接更改为相同的连接类型。
    
    ![“编辑数据连接”对话框允许您编辑数据连接并在 Tableau Cloud 或专用网络之间、进行选择。](/tableau/next/zh-cn/online/zh-cn/Img/bridge_network_edit_private.png)

## 此部分中的其他文章