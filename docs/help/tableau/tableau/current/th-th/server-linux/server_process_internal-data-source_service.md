---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8a968d3ca69091ee5f164f7acd2f5754aaa033b15b9eb81f36d54985ed6468f
title: บริการพร็อพเพอร์ตี้แหล่งข้อมูลภายใน Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_internal-data-source_service.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_internal-data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6c9534d60a68d044960e6b59b15fe781ee9099a6d09841c05da31f628e45d8a
description: Understand the Tableau Server Internal Data Source Properties service.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บริการพร็อพเพอร์ตี้แหล่งข้อมูลภายใน Tableau Server

บริการพร็อพเพอร์ตี้แหล่งข้อมูลภายใน Tableau Server เปิดตัวครั้งแรกในเวอร์ชัน 2020.1.0 และสื่อสารกับบริการพร็อพเพอร์ตี้แหล่งข้อมูล บริการจะได้รับการจัดการภายในโดย Tableau Server และผู้ดูแลระบบไม่สามารถกำหนดค่าได้

ระบบจะกำหนดค่าอินสแตนซ์ของบริการพร็อพเพอร์ตี้แหล่งข้อมูลภายในโดยอัตโนมัติบนโหนดที่มีอินสแตนซ์ของบริการคุณสมบัติแหล่งข้อมูล

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">บริการคุณสมบัติแหล่งข้อมูลภายใน</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ระบบจะแสดงสถานะของบริการพร็อพเพอร์ตี้แหล่งข้อมูลภายในบนหน้าสถานะและจากบรรทัดคำสั่งโดยใช้คำสั่ง <code>tsm status -v</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างขึ้นโดยบริการพร็อพเพอร์ตี้แหล่งข้อมูลภายในจะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsnativeservice</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

## ไฟล์บันทึกสำหรับบริการพร็อพเพอร์ตี้แหล่งข้อมูลภายใน

บริการพร็อพเพอร์ตี้แหล่งข้อมูลภายในจะสร้างไฟล์บันทึกสองชุด:

- `control-tdsnativeservice_*.log` บันทึกเหล่านี้จะประกอบไปด้วยข้อมูลเกี่ยวกับบริการที่กำลังจะเริ่มขึ้นและมีการเปิดใช้งาน
- `nativeapi_tdsnativeservice_*.log` ระบบจะเก็บข้อมูลข้อผิดพลาดหรือปัญหาใดๆ ไว้ที่นี่

หากต้องการข้อมูลเพิ่มเติม โปรดดู [สแนปช็อตไฟล์บันทึก (บันทึกแบบเก็บถาวร)](https://help.tableau.com/current/server-linux/th-th/logs_archive.htm)

## บริการพร็อพเพอร์ตี้แหล่งข้อมูลภายในในคลัสเตอร์แบบหลายโหนด

ระบบจะเพิ่มอินสแตนซ์หนึ่งของบริการพร็อพเพอร์ตี้แหล่งข้อมูลภายในไปยังโหนดที่มีการกำหนดค่าอินสแตนซ์ของพร็อพเพอร์ตี้แหล่งข้อมูล เนื่อจาก Tableau จัดการบริการพร็อพเพอร์ตี้แหล่งข้อมูลภายในเป็นการภายใน ผู้ดูแลระบบจึงไม่สามารถกำหนดค่าใดๆ ที่เกี่ยวข้องกับบริการได้