---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 14e1baf13734e2a154765347f57022dbc88d6c9c14bda7784410cb64825ad88d
title: 活动日志
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/activity_log_overview.md
canonical_url: https://help.tableau.com/current/server/zh-cn/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8814dd2abb6ae58af6870939e72b425c9b4fd153ec1ee1467037f54f20f5d1e7
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 活动日志

如果您有包含 Advanced Management 的 Tableau Server，则会自动记录活动日志文件以进行详细分析和审计。

使用这些日志可以：

- **查看和分析事件数据：**访问 Tableau Server 的详细事件数据 ，捕获合规性信息并跟踪您站点内的活动。所有事件都包括时间戳和参与者的 Id，如果相关，还包括受影响内容的 ID。
- **审核权限变更：**跟踪和审核权限变更，例如在组中添加或移除用户、在项目之间移动内容以及明确更改内容权限。这对于实施强有力的合规控制至关重要。
- **补充“管理视图”**增强“管理视图”提供的信息，以跟踪站点活动和使用情况指标。您可以将活动日志数据与监控工具（例如 Splunk 或 Amazon EventBridge）集成，以查询日志字段并回答问题，例如用户执行的最后 10 个操作、谁最后对内容执行了事件，以及对内容执行的最后操作是什么。

## 访问活动日志事件

活动日志存储在本地硬盘上的 `vizportal` 和 `vizqlserver` 文件夹中。默认情况下，这些文件夹位于 `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc\logs\`。在每个目录中，您将查找名为 `<process name>-cepp-canonical-events_*.log` 的文件，这些文件记录您的部署的事件和操作。

有关活动日志事件的完整列表，请参见[活动日志站点事件类型参考](https://help.tableau.com/current/server/zh-cn/activity_log_schema.htm)。

## 此部分中的其他文章