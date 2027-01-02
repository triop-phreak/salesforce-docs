---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1719c618eedfbc064d942968c93ae14c075a5fcf8d92ae2c8265860e68c2eca
title: データの収集で使用されるツール
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/v0.0/server-linux/ja-jp/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bc37de4f446ca578f813bf76381868833360bd29c4e86eab0c9147fd599baae6
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# データの収集で使用されるツール

以下は、監視データの収集に使用される特定のクラスのリストです。

  
| クラス | コマンド | 監視カテゴリ |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | top (上限値) | CPU |
| `LinuxProcessPerformanceCollector` | top (上限値) | プロセス |
| `LinuxSystemMemoryCollector` | 無料 | メモリ |
| `LinuxDiskQueueLengthCollector` | iostat | ディスク |
| `LinuxDiskUsageCollector` | df | ディスク |