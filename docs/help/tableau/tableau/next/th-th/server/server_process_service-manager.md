---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c95893667a9ecc05f94967f01d255a60ec1d437958df054c1688fe400f85ab00
title: ตัวจัดการบริการ Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 093d8d5e80a8b1654a952d0a984ebcfa141cc88d0c0e8c07d9e6392ad3cad945
description: Understand the Tableau Server Service Manager process.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตัวจัดการบริการ Tableau Server

ตัวจัดการบริการจะจัดการวงจรชีวิตของกระบวนการทางธุรกิจ Tableau Server:

- เกตเวย์
- ตัวควบคุมคลัสเตอร์และที่เก็บ
- ที่เก็บไฟล์
- บริการแอปพลิเคชัน
- บริการ SAML
- แบ็กกราวเดอร์
- เซิร์ฟเวอร์ข้อมูล
- VizQL Server
- เครื่องมือสำหรับข้อมูล
- เซิร์ฟเวอร์แคช
- ค้นหาและเรียกดู

ระบบจะกำหนดค่ากระบวนการนี้โดยอัตโนมัติบนโหนดแต่ละโหนดของคลัสเตอร์ระหว่างการติดตั้ง

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ  Service Manager จะไม่ปรากฎในหน้าสถานะ ใช้ TSM&nbsp;CLI เพื่อดูสถานะ หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ  Service Manager จะอยู่ใน <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

จะเกิดอะไรขึ้นหากกระบวนการของตัวจัดการบริการหยุดทำงาน ตัวจัดการบริการทั้งหมดบนโหนดนั้นก็จะหยุดทำงานไปด้วย ทั้งนี้ขึ้นอยู่กับบริการที่ทำงานบนโหนด Tableau Server อาจทำงานในสถานะที่ประสิทธิภาพลดลง

ตัวจัดการบริการจะรีสตาร์ทเองโดยอัตโนมัติหากเครื่องยังคงทำงาน หากตัวจัดการบริการไม่ได้เริ่มทำงานบนโหนด คุณสามารถลองเริ่มบริการด้วยตนเองได้ โดยใช้คำสั่งต่อไปนี้:

`sc start tabsvc_0`