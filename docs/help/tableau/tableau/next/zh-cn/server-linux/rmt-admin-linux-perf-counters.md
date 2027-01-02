---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ecfe1fc0fcfcd8ee1f178bf7cff6104d9cd6b2682ce56d217471e1959b866f88
title: 数据收集中使用的工具
collection: tableau
version: next
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/next/zh-cn/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-cn/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3574591d184b4f53c885ce86fb6c7eace201680ab832b945884f841682a7138a
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# 数据收集中使用的工具

下面列出了用于收集监视数据的特定类：

| 类 | 命令 | 监视类别 |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | top | CPU |
| `LinuxProcessPerformanceCollector` | top | 进程 |
| `LinuxSystemMemoryCollector` | free | 内存 |
| `LinuxDiskQueueLengthCollector` | iostat | 磁盘 |
| `LinuxDiskUsageCollector` | df | 磁盘 |