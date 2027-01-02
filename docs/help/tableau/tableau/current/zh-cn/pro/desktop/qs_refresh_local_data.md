---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 764c7422300e7f288b5a845fbd966ff23cb2d72b3f73f332782d4b22deb6068b
title: 使用 Bridge 使数据保持最新
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/pro/desktop/qs_refresh_local_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/zh-cn/qs_refresh_local_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3211559546bd5fbdcb1eb78bada763dfa0c25ea05b1f615608b5a464de37c250
description: Use Tableau Bridge to keep data behind a firewall fresh in Tableau Cloud.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 使用 Bridge 使数据保持最新

对于 Tableau Cloud 无法直接访问的数据源或虚拟连接数据，您可以使用 Tableau Bridge 来使数据保持最新。例如，当数据源连接到防火墙后托管的数据时，请使用 Bridge。

**注意：**如果数据源连接到云中托管的基础数据，并可通过公共互联网访问，则连接会直接从 Tableau Cloud 中运行。

## 什么是 Bridge

Tableau Bridge 客户端是一种在网络中的计算机上运行的客户端软件。客户端与 Tableau Cloud 结合使用，可以使连接到私有网络数据（Tableau Cloud 无法直接访问）的数据源保持最新。私有网络数据包括本地数据和虚拟网络云数据。

## Tableau Bridge 的工作方式

Tableau Bridge 的功能类似于私有网络数据（例如 Excel 文件和 SQL Server 数据）和 Tableau Cloud 之间的管道。客户端通过出站加密连接与 Tableau Cloud 通信，以便在防火墙后面的数据与 Tableau Cloud 站点之间实现连通性。

![显示防火墙后面的数据与 Tableau Cloud 之间的连接](/tableau/current/zh-cn/pro/desktop/zh-cn/Img/bridge_basic_overview_cloud2_sz.png)

有关 Bridge 如何与 Tableau Cloud 通信的详细信息，请参见[Tableau Bridge 安全性](https://help.tableau.com/current/online/zh-cn/to_bridge_security.htm)。

## 谁可以使用它

尽管 Tableau Cloud 的任何授权用户都可以使用 Bridge，但 Bridge 已针对在组织中执行以下功能的用户进行了优化：站点管理员和数据源所有者。

**站点管理员**，或在 Tableau Cloud 上具有“站点管理员”或“站点管理员 Creator”角色的用户负责安装和管理 Bridge 客户端。有关详细信息，请参见[计划 Bridge 部署](https://help.tableau.com/current/online/zh-cn/to_bridge_scale.htm)。

**内容所有者**，或在 Tableau Cloud 上具有“Creator”或“Explorer（可发布）”角色的用户通常负责发布和管理其自己的内容。内容所有者使用 Bridge 来促进 Tableau Cloud 和私有网络数据之间的实时连接和数据提取连接。

- 对于**实时连接**，在数据源或虚拟连接发布过程中会自动检测 Bridge。通过池化启用对实时连接的支持。
    
    **有关数据源的更多信息：**用户可以在发布过程中看到通过实时连接发布数据源的选项。当只有从网络内部才能访问的关系数据库或云数据库支持实时连接时，此选项可用。
    
    用户发布数据源后，池中的可用客户端便于实时查询。就是这样。
    
    首先，用户将数据源发布到 Tableau Cloud，并选择该选项来维护实时连接。或者，发布工作簿，然后指定实时连接。有关发布数据源的详细信息，请参见[发布包含实时连接的 Bridge 数据源](https://help.tableau.com/current/online/zh-cn/to_bridge_livequery.htm)。
    
    **注意**：如果发布连接到私有云数据库的数据源，请按照[发布基于云的私有数据源](https://help.tableau.com/current/online/zh-cn/to_bridge_vpc.htm)中所述的步骤进行操作，以确保使用 Bridge 来促进数据新鲜度任务。
- 对于**数据提取连接**，用户可以为数据源或虚拟连接设置刷新计划。有关详细信息，请参见[设置 Bridge 刷新计划](https://help.tableau.com/current/online/zh-cn/to_sync_schedule.htm)。
    
    **注意**：如果发布连接到私有云数据库的数据源，请按照[为基于云的私有数据源设置计划](https://help.tableau.com/current/online/zh-cn/to_bridge_vpc.htm)中所述的步骤进行操作，以使用 Bridge 来促进刷新计划。