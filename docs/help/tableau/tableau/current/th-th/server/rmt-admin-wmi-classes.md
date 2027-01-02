---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 037afe34dd704b7e8dc41c55c1eeb309784c08e69ba280dc747aa0ffb71903b2
title: คลาส WMI
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/rmt-admin-wmi-classes.md
canonical_url: https://help.tableau.com/current/server/th-th/rmt-admin-wmi-classes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 441d9b6139401710e0c2261160564b44cd00b3a53544817f9326a7e58ba21bf4
description: Reference for the WMI classes queried by RMT agents to monitor server performance.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# คลาส WMI

เอเจนต์ Resource Monitoring Tool ของ Tableau ค้นหาคลาส WMI หลายรายการในการคาดการณ์ปกติเพื่อตรวจสอบมุมมองที่หลากหลายของประสิทธิภาพเซิร์ฟเวอร์ของคุณ

ด้านล่างนี้เป็นรายการคลาส WMI เฉพาะที่ถูกค้นหา

| คลาส | หมวดหมู่การตรวจ |
| --- | --- |
| `__InstanceCreationEvent` | กระบวนการ |
| `__InstanceDeletionEvent` | กระบวนการ |
| `Win32_LogicalDisk` | ดิสก์ |
| `Win32_NetworkAdapter` | เครือข่าย |
| `Win32_OperatingSystem` | หน่วยความจำ |
| `Win32_PerfFormattedData_Tcpip_NetworkInterface` | เครือข่าย |
| `win32_perfrawdata_perfdisk_physicaldisk` | ดิสก์ |
| `Win32_PerfRawData_PerfOS_Processor` | CPU |
| `Win32_PerfRawData_PerfProc_Process` | CPU |
| `Win32_PerfRawData_Tcpip_NetworkInterface` | เครือข่าย |
| `Win32_Process` | กระบวนการ |
| `Win32_Service` | กระบวนการ |