---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8b4f0d66a13267b5178bf059877c0bac1e127db6b27623ed4b0605fada91286b
title: 資料收集中使用的工具
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/current/server-linux/zh-tw/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3bef4e552a47618bbe5eb81ae69d6b43538fe2be6bda576d54e6344f8504de8f
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# 資料收集中使用的工具

以下是用於收集監視資料的特定類別清單：

| 類別 | 命令 | 監控類別 |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | top | CPU |
| `LinuxProcessPerformanceCollector` | top | 處理序 |
| `LinuxSystemMemoryCollector` | free | 記憶體 |
| `LinuxDiskQueueLengthCollector` | iostat | 磁碟 |
| `LinuxDiskUsageCollector` | df | 磁碟 |