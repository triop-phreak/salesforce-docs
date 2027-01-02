---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0eff9542b993d5042944fd509fdbe4476e547650f325b992792c7d4ec877326b
title: ไฟล์บันทึก Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/rmt-admin-tableau-logs.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/rmt-admin-tableau-logs.htm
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