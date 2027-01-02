---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 821717d91fef071fa85c2377bad195fa5b83d0ef7bd31feef7a61ada8dfd8e21
title: 发布包含实时连接的私有网络数据源
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/to_bridge_livequery.md
canonical_url: https://help.tableau.com/current/online/zh-cn/to_bridge_livequery.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1b41b6110d38d8c269302fa8ac937d06bb91331649cf05f9b34c17e04c54a00f
description: Publish a private network data source with a live connection using Bridge.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 发布包含实时连接的私有网络数据源

本主题介绍数据源所有者如何发布使用私有数据实时连接的数据源。连接到私有网络（包括私有云）数据的数据源依赖于 Tableau Bridge。本主题中描述的任务假定 Bridge 已设置，并且由站点管理员维护。

- Bridge 支持使工作簿中嵌入的数据源的数据保持最新。若要发布具有嵌入数据源的工作簿，请参见[使用嵌入式数据源](https://help.tableau.com/current/online/zh-cn/to_bridge_eds.htm)。
- 若要发布使用实时连接的基于私有云的数据源，请参见[连接到私有云数据](https://help.tableau.com/current/online/zh-cn/to_bridge_vpc.htm)。
- 若要使用实时连接发布虚拟连接，请参见[创建虚拟连接](https://help.tableau.com/current/online/zh-cn/dm_vconn_create_conn.htm##select-table-mode-live-or-extract)

## 发布数据源

以下过程介绍如何发布使用实时连接的数据源。为了支持连接到私有网络数据的数据源的实时连接，Bridge 使用称为实时查询的功能。为了使数据源保持最新，Bridge 会直接查询数据库并返回查询结果，以供在数据源中使用。

1. 在 Tableau Desktop 中，创建数据源。
2. 选择“服务器”\>“发布数据源”以开始发布过程。如果您尚未登录到 Tableau Cloud，系统将提示您登录。
3. 在“将数据源发布到 Tableau Cloud”对话框中，配置各种数据源选项，并确保执行以下操作：
    
    - 在“身份验证”下，单击“编辑”并选择“嵌入式密码”或“服务器运行身份帐户”，具体取决于您看到的选项。
    - 根据数据源连接到的数据或者您配置数据源的配置方式，该对话框可以默认发布实时连接，或为您提供发布实时连接或数据提取的选项。如果提供了选项，请选择“维护实时连接”。
4. 单击“发布”按钮。这将打开一个浏览器窗口，并显示 Tableau Cloud。
5. 在“发布完成”对话框中，单击“完成”按钮。