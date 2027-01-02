---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 32195170147158dbb118886415b308b693dc4186bf0175c924aa4a6eeadd2ef6
title: WMI 클래스
collection: tableau
version: current
locale: ko-kr
portal_url: https://docs.salesforce.com/tableau/current/ko-kr/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/current/server/ko-kr/rmt-admin-wmi-classes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4f07bbe437a411ba8ad41770158f84e19c67de0d3e2cb572e198807a395e1e37
description: Reference for the WMI classes queried by RMT agents to monitor server performance.
products:
  - Tableau Advanced Management
---
[주요 콘텐츠로 건너뛰기](#main-content)

# WMI 클래스

Tableau Resource Monitoring Tool 에이전트는 정기적인 간격으로 여러 WMI 클래스를 쿼리하여 서버 성능의 다양한 측면을 모니터링합니다.

아래에는 쿼리되는 특정 WMI 클래스의 목록이 나와 있습니다.

| 클래스 | 모니터링 범주 |
| --- | --- |
| `__InstanceCreationEvent` | 프로세스 |
| `__InstanceDeletionEvent` | 프로세스 |
| `Win32_LogicalDisk` | 디스크 |
| `Win32_NetworkAdapter` | 네트워크 |
| `Win32_OperatingSystem` | 메모리 |
| `Win32_PerfFormattedData_Tcpip_NetworkInterface` | 네트워크 |
| `win32_perfrawdata_perfdisk_physicaldisk` | 디스크 |
| `Win32_PerfRawData_PerfOS_Processor` | CPU |
| `Win32_PerfRawData_PerfProc_Process` | CPU |
| `Win32_PerfRawData_Tcpip_NetworkInterface` | 네트워크 |
| `Win32_Process` | 프로세스 |
| `Win32_Service` | 프로세스 |