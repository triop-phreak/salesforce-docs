---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 92aed1bd9a670e8a3323014b5ba01944ebb1a7d2ad3101494856eb646e8b2dd5
title: 資料收集中使用的工具
collection: tableau
version: next
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/next/zh-tw/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/v0.0/server-linux/zh-tw/rmt-admin-linux-perf-counters.htm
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