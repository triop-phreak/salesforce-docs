---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ad6a013a7e63864736d60f09d8d29f78c98ffdb20c6cbc608ec53bba2ce5bb51
title: 性能监视概述
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/perf_monitor.md
canonical_url: https://help.tableau.com/current/server/zh-cn/perf_monitor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 06569a7d375333c4ced4a250489b5f57917f63aa631a992813426485ee75fa40
description: Overview of monitoring Tableau Server performance and resource usage.
---
[跳转到主要内容](#main-content)

# 性能监视概述

监视服务器时，您应该收集和分析用于表示服务器是否性能差或者遇到问题的数据。例如，如果您注意到您的服务器长时间使用 100% 的其处理能力，那么您就知道这有问题。

您需要收集和分析的数据可以细分为以下几大类：

- 资源使用量数据 — Tableau Server 使用硬件资源（如磁盘空间、内存和处理器）的情况。
- 会话和加载时间数据 - 用户与 Tableau Server 的交互方式，包括加载视图需要的时长，以及存在的并发用户数。
- 后台任务数据 - Tableau Server 运行与用户操作不直接相关的任务的方式。例如，后台任务包括数据提取刷新任务、订阅任务等等。

此数据的一部分（包括加载时间数据和数据提取刷新数据）已经可以从 Tableau Server 内置的管理视图中访问。然而，若要收集资源使用量数据，您需要使用外部性能监视工具。（对于本节而言，我们将使用 Windows 性能监视器作为示例，因为 Windows Server 附带此监视器。）若要收集其他加载时间数据和后台任务数据，您可以连接到 Tableau Server 存储库。

在收集了想要分析的性能数据之后，您可以使用本节中附带的示例工作簿作为分析性能数据的起点。为了更方便地在同一个地方分析性能数据，您可以将创建的视图作为自定义管理视图发布到 Tableau Server。

有关内置管理视图的详细信息，请参见[管理视图](https://help.tableau.com/current/server/zh-cn/adminview.htm) 。

有关自定义管理视图的详细信息，请参见[创建自定义管理视图](https://help.tableau.com/current/server/zh-cn/adminview_postgres.htm)。

有关高级监视工具的详细信息，请参见[关于 Tableau Resource Monitoring Tool](https://help.tableau.com/current/server/zh-cn/rmt-intro.htm)。

**注意：** 若要使用示例工作簿并将视图发表到 Tableau Server，您必须具有 Tableau Desktop。

## 此部分中的其他文章