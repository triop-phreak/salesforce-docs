---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3f5481a0a180555f4a73683c8021db154221c95cc5bf999885298251de30d68
title: WMI 类
collection: tableau
version: current
locale: zh-cn
portal_url: https://docs.salesforce.com/tableau/current/zh-cn/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/current/server/zh-cn/rmt-admin-wmi-classes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4641f748c78ce365b630aded8fccf5808cd2f2ee0303c71eff8e1153557eb002
description: Reference for the WMI classes queried by RMT agents to monitor server performance.
products:
  - Tableau Advanced Management
---
[跳转到主要内容](#main-content)

# WMI 类

Tableau Resource Monitoring Tool 代理会定期查询若干 WMI 类，以便监视服务器性能的各个方面。

下面列出了所查询的特定 WMI 类。

| 类 | 监视类别 |
| --- | --- |
| `__InstanceCreationEvent` | 进程 |
| `__InstanceDeletionEvent` | 进程 |
| `Win32_LogicalDisk` | 磁盘 |
| `Win32_NetworkAdapter` | 网络 |
| `Win32_OperatingSystem` | 内存 |
| `Win32_PerfFormattedData_Tcpip_NetworkInterface` | 网络 |
| `win32_perfrawdata_perfdisk_physicaldisk` | 磁盘 |
| `Win32_PerfRawData_PerfOS_Processor` | CPU |
| `Win32_PerfRawData_PerfProc_Process` | CPU |
| `Win32_PerfRawData_Tcpip_NetworkInterface` | 网络 |
| `Win32_Process` | 进程 |
| `Win32_Service` | 进程 |