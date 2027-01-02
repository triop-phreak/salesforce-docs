---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a12978f3fc77fffd3279de55de14e8fd6119f7dcba48fe016e90c425883323ed
title: WMI クラス
collection: tableau
version: next
locale: ja-jp
portal_url: https://docs.salesforce.com/tableau/next/ja-jp/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/v0.0/server/ja-jp/rmt-admin-wmi-classes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 01c14ada65d5527aba3af771da874aa9d2ece8604e6f1245c65f46e800eef7e4
description: Reference for the WMI classes queried by RMT agents to monitor server performance.
products:
  - Tableau Advanced Management
---
[メイン コンテンツに進む](#main-content)

# WMI クラス

Tableau Resource Monitoring Tool エージェントは、さまざまな WMI クラスを一定の間隔でクエリし、サーバーのパフォーマンスをさまざまな側面から監視します。

次に、クエリされる特定の WMI クラスのリストを示します。

| クラス | 監視カテゴリ |
| --- | --- |
| `__InstanceCreationEvent` | プロセス |
| `__InstanceDeletionEvent` | プロセス |
| `Win32_LogicalDisk` | ディスク |
| `Win32_NetworkAdapter` | ネットワーク |
| `Win32_OperatingSystem` | メモリ |
| `Win32_PerfFormattedData_Tcpip_NetworkInterface` | ネットワーク |
| `win32_perfrawdata_perfdisk_physicaldisk` | ディスク |
| `Win32_PerfRawData_PerfOS_Processor` | CPU |
| `Win32_PerfRawData_PerfProc_Process` | CPU |
| `Win32_PerfRawData_Tcpip_NetworkInterface` | ネットワーク |
| `Win32_Process` | プロセス |
| `Win32_Service` | プロセス |