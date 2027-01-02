---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4586ef6fc70539dc3a1a1fc0017365379d5a6cfed54bb6f423eea1dc76aaea69
title: บันทึกกิจกรรม
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/activity_log_overview.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/activity_log_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 35ae63603ef7adac3a1361807f6b9a7998f19689d4c7d06d0d7de344b4102302
description: Overview of Activity Log tenant and site events used to audit Tableau Cloud activity, with retention details.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บันทึกกิจกรรม

หากคุณมี Tableau Server ที่มี Advanced Management ไฟล์บันทึกกิจกรรมจะได้รับการบันทึกโดยอัตโนมัติเพื่อวิเคราะห์และตรวจสอบโดยละเอียด

ใช้บันทึกเหล่านี้เพื่อ:

- **ดูและวิเคราะห์ข้อมูลเหตุการณ์:** เข้าถึงข้อมูลเหตุการณ์โดยละเอียดสำหรับ Tableau Server โดยการรวบรวมข้อมูลการปฏิบัติตามข้อกำหนดและการติดตามกิจกรรมทั่วทั้งไซต์ของคุณ เหตุการณ์ทั้งหมดรวมการประทับเวลาและ ID ของผู้ดำเนินการ และหากเกี่ยวข้อง ID ของเนื้อหาที่ได้รับผลกระทบ
- **การเปลี่ยนแปลงสิทธิ์การตรวจสอบ:** ติดตามและตรวจสอบการเปลี่ยนแปลงสิทธิ์ต่างๆ เช่น การเพิ่มหรือลบผู้ใช้จากกลุ่ม การย้ายเนื้อหาระหว่างโปรเจกต์ และการเปลี่ยนแปลงสิทธิ์เนื้อหาอย่างชัดเจน สิ่งนี้ถือเป็นสิ่งสำคัญสำหรับการนำการควบคุมที่มีประสิทธิภาพมาใช้เพื่อวัตถุประสงค์ในการปฏิบัติตามข้อกำหนด
- **เสริมมุมมองผู้ดูแล:** ปรับปรุงข้อมูลที่ได้รับจากมุมมองผู้ดูแลเพื่อติดตามกิจกรรมไซต์และเมตริกการใช้งาน คุณสามารถผสานรวมข้อมูลบันทึกกิจกรรมเข้ากับเครื่องมือการตรวจสอบ เช่น Splunk หรือ Amazon EventBridge เพื่อค้นหาฟิลด์บันทึกและตอบคำถาม เช่น การดำเนินการ 10 รายการล่าสุดโดยผู้ใช้ ใครเป็นผู้ดำเนินเหตุการณ์ล่าสุดกับเนื้อหา และการดำเนินการล่าสุดกับเนื้อหาคืออะไร

## การเข้าถึงเหตุการณ์บันทึกกิจกรรม

เหตุการณ์บันทึกกิจกรรมเหล่านี้จะจัดเก็บไว้ในโฟลเดอร์ `vizportal` และ `vizqlserver` บนฮาร์ดไดรฟ์ในเครื่อง ตามค่าเริ่มต้น โฟลเดอร์อยู่ที่: `/var/opt/tableau/tableau_server/data/tabsvc/logs/` ภายในแต่ละไดเรกทอรี คุณจะค้นหาไฟล์ชื่อ `<process name>-cepp-canonical-events_*.log` ซึ่งจะบันทึกเหตุการณ์และการดำเนินงานสำหรับการปรับใช้ของคุณ

หากต้องการรายการทั้งหมดของเหตุการณ์บันทึกกิจกรรม โปรดดู[การอ้างอิงประเภทเหตุการณ์ของไซต์สำหรับบันทึกกิจกรรม](https://help.tableau.com/v0.0/server-linux/th-th/activity_log_schema.htm)

## บทความอื่นๆ ในส่วนนี้