---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0a981d9d3322ff8bc09bd9e31dabba7306ed241a0f689462ff2fb8d147423bc6
title: ตัวจัดการบริการ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/server_process_service-manager.md
canonical_url: https://help.tableau.com/current/server/th-th/server_process_service-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 665c4f46c9ef43df75b01b3ff50935272deaa8bdb560b23b1667f750a6bc2962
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

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Service Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ  Service Manager จะไม่ปรากฎในหน้าสถานะ ใช้ TSM&nbsp;CLI เพื่อดูสถานะ หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ  Service Manager จะอยู่ใน <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabsvc</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

จะเกิดอะไรขึ้นหากกระบวนการของตัวจัดการบริการหยุดทำงาน ตัวจัดการบริการทั้งหมดบนโหนดนั้นก็จะหยุดทำงานไปด้วย ทั้งนี้ขึ้นอยู่กับบริการที่ทำงานบนโหนด Tableau Server อาจทำงานในสถานะที่ประสิทธิภาพลดลง

ตัวจัดการบริการจะรีสตาร์ทเองโดยอัตโนมัติหากเครื่องยังคงทำงาน หากตัวจัดการบริการไม่ได้เริ่มทำงานบนโหนด คุณสามารถลองเริ่มบริการด้วยตนเองได้ โดยใช้คำสั่งต่อไปนี้:

`sc start tabsvc_0`