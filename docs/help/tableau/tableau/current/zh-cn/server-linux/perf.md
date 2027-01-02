---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7d83c01b14d89c41a58c540a7e469261e5020ffaba74361653b9a462568689a9
title: Tableau Server 性能概述
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server-linux/perf.md
canonical_url: https://help.tableau.com/current/server-linux/zh-cn/perf.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a5e6b45a94dc561eb57754b90be580d3a1c12e2aa89faaa1cfe2242e77571a32
description: Overview of understanding and acting on Tableau Server performance.
---
[跳转到主要内容](#main-content)

# Tableau Server 性能概述

在花时间了解 Tableau Server 的性能之后，通过提高 Tableau Server 的效率，可以更加轻松地为您的用户提供服务。尽管每个服务器环境都具有独特性，并且有许多可变因素可能会影响性能，但用于在 Tableau Server 中了解和处理性能数据的一般步骤却是相同的。

- **通知。**配置重要服务器事件的电子邮件通知。例如，当服务器进程变得不可用，以及服务器磁盘空间不足时，您可能会收到通知。
- **监视**。收集和分析有关 Tableau Server 的数据，以了解服务器的性能如何。
- **调整**。对任务、进程配置等等进行调整以提高 Tableau Server 的性能。
- **故障排除**。确定资源、工作簿等等中的瓶颈以提高 Tableau Server 的性能。