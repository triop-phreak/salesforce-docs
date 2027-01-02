---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b06142ff0967dde664d6084e7846117f74b4d7375ac4f089539b62573096281
title: データの収集で使用されるツール
collection: tableau
version: current
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/current/ja-jp/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/current/server-linux/ja-jp/rmt-admin-linux-perf-counters.htm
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