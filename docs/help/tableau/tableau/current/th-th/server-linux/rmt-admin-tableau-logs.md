---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 08e461276b41f68535ff1e256d942ba4b257dfd44fa683680f52f5b0ceec37eb
title: ไฟล์บันทึก Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-admin-tableau-logs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2fa80982618f13a9dca15af7284c37918867cd44bc7f319aa2666961625400b8
description: Understand which Tableau Server log files the RMT Agent monitors.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ไฟล์บันทึก Tableau Server

เอเจนต์ Resource Monitoring Tool ของ Tableau ตรวจสอบไฟล์บันทึก Tableau แบบเกือบจะเรียลไทม์ และส่งข้อความบันทึกไปยังเซิร์ฟเวอร์ RMT เพื่อการประมวลผลและการรายงาน

ด้านล่างนี้เป็นรายการไฟล์บันทึก Tableau เฉพาะที่ถูกตรวจสอบ

เส้นทางไดเรกทอรีทั้งหมดสัมพันธ์กับไดเรกทอรีข้อมูลของ Tableau Server โดยค่าเริ่มต้น ไฟล์จะอยู่ที่:: `/var/opt/tableau/tabrmt/data/tabsvc`

| ไดเรกทอรี | ชื่อไฟล์ |
| --- | --- |
| `logs\backgrounder` | `backgrounder-*.log` |
| `logs\httpd` | `*.log` |
| `logs\vizportal` | `vizportal-*.log` |
| `logs\dataserver` | `dataserver_*.txt` |
| `logs\vizqlserver` | `vizqlserver_*.txt` |