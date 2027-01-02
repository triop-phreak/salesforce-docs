---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 767a573bea08dfe21711c72f7e77981f1c0c190f5e72b6c40c23c9c9979c0902
title: ไฟล์บันทึก Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server/th-th/rmt-admin-tableau-logs.htm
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