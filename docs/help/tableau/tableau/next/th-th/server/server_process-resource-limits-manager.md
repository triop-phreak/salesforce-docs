---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26fa78466cc5b80ac099ce3fc4298e6f1d1ef502cb2811a467eae781f3807c86
title: ตัวจัดการขีดจำกัดทรัพยากร Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/server_process-resource-limits-manager.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/server_process-resource-limits-manager.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8495f8903b64341ea225608071d4c370920726ce0a556a3777662372664f6520
description: Understand the Tableau Server Resource Limits Manager process.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตัวจัดการขีดจำกัดทรัพยากร Tableau Server

เราเปิดกระบวนการนี้ใน Tableau Server เวอร์ชัน 2022.1

ตัวจัดการขีดจำกัดทรัพยากรของ Tableau Server จะติดตามการใช้ทรัพยากรของแบ็กกราวเดอร์ที่เกี่ยวข้องกับขีดจำกัดทรัพยากรที่ตั้งค่าไว้ เพื่อให้แน่ใจว่ามีการใช้ขีดจำกัดทรัพยากรอย่างถูกต้อง

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Resource Limits Manager</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของ  Resource Limits Manager จะปรากฏบน TSM&nbsp;CLI เท่านั้น</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>บันทึกที่สร้างขึ้นโดย  Resource Limits Manager  จะอยู่ใน <code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\allegro</code></p><ul><li>ไฟล์บันทึกการกำหนดค่าจะรวมอยู่ในไฟล์บันทึกแบ็กกราวเดอร์</li><li>บันทึกการใช้ทรัพยากรจะรวมอยู่ในบันทึก vizportal</li></ul><p>หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></p></td></tr></tbody></table>

ระบบจะติดตั้งตัวจัดการขีดจำกัดทรัพยากรโดยอัตโนมัติตามค่าเริ่มต้นบนโหนดเริ่มต้นของ Tableau Server เราไม่แนะนำให้เพิ่มกระบวนการเพิ่มเติมหรือกำหนดค่านี้บนโหนดเพิ่มเติมของ Tableau Server

การใช้หน่วยความจำสูงสุดจะกำหนดเอาไว้ที่ 512 MB

**จะเกิดอะไรขึ้นหากตัวจัดการขีดจำกัดทรัพยากรหยุดทำงาน**

ขีดจำกัดทรัพยากรจะไม่มีผลอีกต่อไปแต่งานจะยังคงทำงานต่อไปโดยใช้ทรัพยากรที่มีของแบ็กกราวเดอร์ ลักษณะจะคล้ายกับสถานการณ์ที่ไม่มีการตั้งค่าขีดจำกัดทรัพยากร

คุณจะเห็นสถานะได้โดยใช้คำสั่ง tsm command - tsm status -v