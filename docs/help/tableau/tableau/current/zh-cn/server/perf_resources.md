---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3cca624af7cfabd581cf40452b490cb38eab484dd293f05b0fed66527b2f5d6
title: 性能监视工具
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/perf_resources.md
canonical_url: https://help.tableau.com/current/server/zh-cn/perf_resources.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 75a415d9842b01d8b7f109ec765656be938775de4f8d7074ffc0b48a24629370
description: Overview of external tools for monitoring and tuning Tableau Server performance.
---
[跳转到主要内容](#main-content)

# 性能监视工具

本主题介绍您可用于监控和调整性能的外部资源。

Tableau Server 包括多种可用于监视服务器性能和运行状况的工具。有关这些工具的详细信息，请参见[性能监视概述](https://help.tableau.com/current/server/zh-cn/perf_monitor.htm)。

**免责声明**：本主题包括有关第三方和社区支持的产品的信息。请注意，尽管我们尽最大努力使对第三方和社区内容的引用保持准确，但我们在此处提供的信息可能会发生变化，恕不另行通知。有关最新信息，请查阅此处引用的产品的文档。要了解有关社区支持的工具的详细信息，请参阅 [IT 和开发人员工具的支持级别](https://www.tableau.com/zh-cn/support-levels-it-and-developer-tools)。

- [TabJolt](https://github.com/tableau/tabjolt)。一种负载和性能测试工具，可用来了解您的环境中的 Tableau Server 如何随工作负载一起扩展，并将可扩展性和容量需求告知您。下面是您使用 TabJolt 时的一些关键使用案例：
    
    - 在将测试部署推送到生产环境之前建立服务器性能和测试部署基准。
    - 在新的 Tableau Server 中，帮助了解新的服务器如何在您的环境中扩展，特别是针对硬件和工作负载进行扩展。
    - 在升级之前，了解新版本将在您的环境中扩展。
    - 在考虑到您的硬件、工作簿和环境的情况下，找到最佳的服务器部署配置。
- [Replayer](https://community.tableau.com/s/question/0D54T00000CWd7cSAD/replayer)。一种可以从 Tableau Server 中针对任何其他服务器或配置重播基于日志的真实用户流量的工具。它将重插 Tableau Server 单用户或多用户会话。以下是可以使用重播的一些方法：
    
    - 回放特定的 Tableau Server 会话，并根据开始时间或 RequestID 筛选会话。
    - 使用它来模拟负载情况，以便测试如何扩展和平衡 Tableau Server 安装。
    - 通过运行和比较 Tableau Server 升级的端到端用户方案来执行回归测试。
    - 捕获和报告单用户会话中发生的 HTTP 异常。
    - 重播缺陷，以便您可以排除故障并确认是否已修复故障。
- [Scout](https://community.tableau.com/s/question/0D54T00000G54CP/getting-started-scout)。在 Tableau Desktop 和 Tableau Server 中的任何工作簿中捕获性能指标的实验性工具。以下是 Scout 可以使用的某些方法：
    
    - 在 Server 上查找缓慢的工作簿。
    - 在进行服务器配置或拓扑更改后验证性能改进或回归。
    - 验证升级到新 Tableau Server 后工作簿和仪表板是否正确加载。
    - 验证数据源更改后工作簿是否仍然正常工作。
- [TabMon](https://github.com/tableau/TabMon)。一种监视工具，该工具使用 Windows 性能监视器和 Java 管理扩展程序记录将有关 Tableau Server 的性能数据记录到 PostGreSQL 数据库。
- [Microsoft System Center](https://www.microsoft.com/zh-cn/cloud-platform/system-center-2012-r2)。一组用于监视、配置和自动化等操作的服务器管理产品。
- [Sitescope](https://software.microfocus.com/en-us/products/sitescope-application-monitoring/overview).一种无代理应用程序监视工具。
- [Zabbix](http://www.zabbix.com/)。一种开放源代码的实时监视工具。
- [Splunk](http://www.splunk.com/)。一种用于监视和分析计算机数据（包括日志）的工具。
- [Graylog](https://www.graylog.org/)。一种开放源代码的日志管理工具。