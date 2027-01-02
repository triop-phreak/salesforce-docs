---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d4029458ac25de138a0ff93dba497b299fa4b360726aa6ff484daa41b8f83728
title: ไฟล์บันทึก Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d570ba194fecbc00b6fb98492a4a5daf6b4e1750ea9ff961e6bad734bd47ac3f
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ไฟล์บันทึก Tableau Server

เอเจนต์ Resource Monitoring Tool ของ Tableau ตรวจสอบไฟล์บันทึก Tableau แบบเกือบจะเรียลไทม์ และส่งข้อความบันทึกไปยังเซิร์ฟเวอร์ RMT เพื่อการประมวลผลและการรายงาน

ด้านล่างนี้เป็นรายการไฟล์บันทึก Tableau เฉพาะที่ถูกตรวจสอบ

เส้นทางไดเรกทอรีทั้งหมดสัมพันธ์กับไดเรกทอรีข้อมูลของ Tableau Server โดยค่าเริ่มต้น ไฟล์จะอยู่ที่:: `%PROGRAMDATA%\Tableau\Tableau Server\data\tabsvc`

| ไดเรกทอรี | ชื่อไฟล์ |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |