---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 439ea7ba8dff36425861180a760680bdc925c08b4e1ee2daf143167d2866ac80
title: เครื่องมือที่ใช้ในการรวบรวมข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-admin-linux-perf-counters.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-admin-linux-perf-counters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a24960a82ac3675e198d716053e4029504242e3c7208f97537a13a56fce18c46
description: Reference for the classes used to collect monitoring data in RMT on Linux.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เครื่องมือที่ใช้ในการรวบรวมข้อมูล

ด้านล่างนี้เป็นรายการคลาสเฉพาะที่ใช้ในการรวบรวมข้อมูลการตรวจสอบ

| คลาส | คำสั่ง | หมวดหมู่การตรวจ |
| --- | --- | --- |
| `LinuxSystemCpuCollector` | ด้านบน | CPU |
| `LinuxProcessPerformanceCollector` | ด้านบน | กระบวนการ |
| `LinuxSystemMemoryCollector` | ฟรี | หน่วยความจำ |
| `LinuxDiskQueueLengthCollector` | iostat | ดิสก์ |
| `LinuxDiskUsageCollector` | df | ดิสก์ |