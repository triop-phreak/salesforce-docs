---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 903b9ead507b66bf6d4836dfaba7993c2559ee4004d27257cda7412402103985
title: WMI 類別
collection: tableau
version: current
locale: zh-tw
portal_url: https://docs.salesforce.com/tableau/current/zh-tw/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/current/server/zh-tw/rmt-admin-wmi-classes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e02ed7e3693938c9b357e5d78ba38290921027603718e1a8e42e482fa39eccb1
description: Reference for the WMI classes queried by RMT agents to monitor server performance.
products:
  - Tableau Advanced Management
---
[跳至主要內容](#main-content)

# WMI 類別

Tableau Resource Monitoring Tool 代理程式會定期查詢數個 WMI 類別，以監視伺服器效能的各個層面。

以下列出查詢的特定 WMI 類別清單。

| 類別 | 監控類別 |
| --- | --- |
| `__InstanceCreationEvent` | 處理序 |
| `__InstanceDeletionEvent` | 處理序 |
| `Win32_LogicalDisk` | 磁碟 |
| `Win32_NetworkAdapter` | 網路 |
| `Win32_OperatingSystem` | 記憶體 |
| `Win32_PerfFormattedData_Tcpip_NetworkInterface` | 網路 |
| `win32_perfrawdata_perfdisk_physicaldisk` | 磁碟 |
| `Win32_PerfRawData_PerfOS_Processor` | CPU |
| `Win32_PerfRawData_PerfProc_Process` | CPU |
| `Win32_PerfRawData_Tcpip_NetworkInterface` | 網路 |
| `Win32_Process` | 處理序 |
| `Win32_Service` | 處理序 |