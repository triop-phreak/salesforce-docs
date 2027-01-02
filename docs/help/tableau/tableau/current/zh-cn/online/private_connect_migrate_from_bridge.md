---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2de03443fd165d602f77f9df8d04e46b7fdac435cdbe9ddfd02a3fb0c7fba823
title: 从 Tableau Bridge 迁移到出站私人连接
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/private_connect_migrate_from_bridge.md
canonical_url: https://help.tableau.com/current/online/zh-cn/private_connect_migrate_from_bridge.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fc745b53c2cedbf3d7c9869bdb2a9976c5b745522be3c2f9388f79d30a88e362
description: Migrate a data source or workbook from Tableau Bridge to Private Connect.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 从 Tableau Bridge 迁移到出站私人连接

Tableau Bridge、Data Connect 和私人连接都满足处理 Tableau Cloud 和专用数据时常见的安全和网络要求。在某些情况下，私人连接提供比 Tableau Bridge 或 Data Connect 更简单、维护成本更低的解决方案，并且您可能希望更新工作簿或数据源，使其使用私人连接，而不是 Tableau Bridge 或 Data Connect。您可以通过更改连接服务器名称（和端口，如果需要）来更新工作簿或数据源以使用私人连接。

## 更新数据源或工作簿以使用专用连接

### 先决条件

您需要知道以下各项：

- 专用连接的连接地址 。站点管理员和云管理员有权访问连接地址。
- 数据库的端口号（如果与当前端口号不同）。端口号取决于 AWS 中端点服务的配置，配置该服务（或与配置该服务的一方交互）的人员应该知道是否需要不同的端口号。站点管理员和云管理员也应该知道该信息。

### 更新连接信息

1. 在左侧导航栏中，选择“浏览”。
2. 转到已发布数据源或工作簿。
3. 如果是数据源，请转到“连接”选项卡。如果是工作簿，请转到“数据源”选项卡。
4. 选择连接或数据源的“操作”菜单 (...)，然后选择“编辑连接”。
5. 将“服务器名称”更改为专用连接的“连接地址”。
6. 将“服务器端口”更改为新端口（如果需要更改）。
7. 将“网络类型”更改为“Tableau Cloud”。
8. 选择“保存”。

### 具有计划数据提取刷新的资产的注意事项

- 将“网络类型”从“专用网络”更改为“Tableau Cloud”不会更改现有数据提取刷新计划使用的网络类型。如果更改具有与其关联的现有数据提取刷新计划的资产使用的网络类型，则必须创建新数据提取刷新计划。
- 通过专用连接进行的数据提取刷新计入[并发刷新](https://help.tableau.com/current/online/zh-cn/to_site_capacity.htm#site-extract-refresh-capacity)，而使用 Tableau Bridge 的某些数据提取刷新则不会计入。