---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8e8783f39be9c108e5abe1a8f0a4267a36955a9eca0f598f73d0956bd4ed7024
title: 使用 Data Connect 进行发布
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/online/data_connect_publish.md
canonical_url: https://help.tableau.com/current/online/zh-cn/data_connect_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6a44bc09c92c8fe4b1b7a57e2173a230ef17b7156806ea50b58306bab379b22a
description: Publish and query private data with Data Connect, including query error troubleshooting.
products:
  - Tableau Cloud
---
[跳转到主要内容](#main-content)

# 使用 Data Connect 进行发布

自 2025 年 9 月起，Tableau Data Connect 不再可用于新部署。我们建议现有客户将其 Data Connect 部署迁移到[私人连接](https://help.tableau.com/current/online/zh-cn/private_connect_migrate_from_bridge.htm)或 [Tableau Bridge](https://help.tableau.com/current/online/zh-cn/data_fresh_sync_section.htm)。Data Connect 将来将停用。

Data Connect 是由站点管理员管理的产品。但它可以为 Tableau Cloud Site 上的所有用户提供查询服务。发布内容的 Creator 在使用 Data Connect 连接到私有网络数据时需要记住一些事项。这些事项概述如下。Explorer 和 Viewer（查看者）将使用 Data Connect，但基本上不知道它是否正在使用。

## 数据库连接

Data Connect 部署了提供数据库查询服务的 Bridge 客户端。Data Connect 中使用的 Bridge 客户端是适用于容器的 Linux 版 Tableau Bridge 的单独部署。因此，Data Connect 支持适用于容器的 Linux 版 Tableau Bridge 支持的所有数据库连接器和数据库身份验证模式。有关详细信息，请参见[与 Bridge 的连接](https://help.tableau.com/current/online/zh-cn/to_sync_local_data.htm)。

Data Connect 支持实时数据源和数据提取数据源。

Data Connect 仅支持为 Linux 构建的数据库驱动程序。驱动程序必须包含在站点管理员在 Data Connect 设置期间配置的基础映像中。

## 使用 Data Connect 查询私人数据

需要使用 Data Connect 连接私有网络数据的 Creator [遵循的流程与用 Tableau Desktop 连接数据并发布到 Tableau Cloud 的流程相同](https://help.tableau.com/current/pro/desktop/zh-cn/basicconnectoverview.htm)。使用 Data Connect 保持数据最新还需要两个额外步骤：

- 设置 Data Connect 时，站点管理员会创建池。池定义将使用 Data Connect 的数据库域。对该数据库域的查询被发送到 Data Connect Bridge 客户端。
- （仅限已发布的数据源）将每个数据源发布到 Tableau Cloud 后，数据源所有者必须对每个数据源执行一项额外操作才能使用 Data Connect。

发布数据源后，您可以轮换该数据源的凭据并更新连接信息的其他方面。请参见[更新 Bridge 连接信息](https://help.tableau.com/current/online/zh-cn/to_sync_client_settings.htm)。

- **使用嵌入式数据源**：Data Connect 支持查询嵌入式数据源。使用已发布数据源来扩展集中式数据源有很多优点。有关详细信息，请参见[使用嵌入式数据源](https://help.tableau.com/current/online/zh-cn/to_bridge_eds.htm)。
- **设置刷新计划**：Data Connect 允许您定期计划数据提取数据的刷新。请参见[设置私有网络刷新计划](https://help.tableau.com/current/online/zh-cn/to_sync_schedule.htm)。
- **管理电子邮件通知**：如果站点管理员已启用，您将收到有关您拥有的所有数据源刷新失败情况的电子邮件通知。当通过 Data Connect 管理数据源刷新时，您接收的通知的类型、接收通知的时间以及您可以配置的通知将与 Tableau Cloud 通知不同。请参见[针对 Bridge 管理电子邮件通知](https://help.tableau.com/current/online/zh-cn/to_bridge_eds.htm)。

## 解决单个查询的错误

单个作业由 Data Connect Bridge 客户端处理。若要确定根本原因，所需的故障排除步骤将取决于用户场景。

站点管理员可以访问有关 Data Connect 提供的所有刷新作业的数据。有关访问此数据的详细信息，请参见[监控 Data Connect 查询运行状况](https://help.tableau.com/current/online/zh-cn/data_connect_admin.htm#Monitori)。

“在线管理见解”作业性能数据源对于识别问题是普遍发生在同一个数据库还是发生在同一个 Data Connect 代理上特别有用。

如果节点运行状态不佳，Bridge 客户端及其执行的查询可能会失败。若要排除节点运行状况故障，请参见[服务初始化和运行状况故障排除](https://help.tableau.com/current/online/zh-cn/data_connect_admin.htm#Troubles)。

### 实时查询错误

当用户打开配置为使用 Data Connect 的实时数据源的仪表板时，会出现实时查询错误。这些错误表明数据库连接存在问题。有关常见故障排除步骤，请参见[确定实时查询问题的原因](https://help.tableau.com/current/online/zh-cn/to_bridge_troubleshoot.htm#livequery)。

### 数据提取刷新失败

如果数据提取刷新不成功，数据源所有者将收到电子邮件通知。这些电子邮件通知将包含可支持解决问题的错误消息。有关数据源所有者如何排查其作业问题的详细信息，请参见[确定已计划刷新问题的原因](https://help.tableau.com/current/online/zh-cn/to_bridge_troubleshoot.htm#refresh)。