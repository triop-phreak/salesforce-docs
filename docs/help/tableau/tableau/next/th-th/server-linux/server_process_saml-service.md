---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 96dc9f78b5964bcc55b9728a0af12357d04b1ead0d2672f07d60be75bf7387bd
title: บริการ SAML ของ Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/server_process_saml-service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/server_process_saml-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b4b2c643359d537a588784c4424843ce6adeee19b74a103b10082b4273cfdea6
description: Understand the Tableau Server SAML Service for site-specific SAML.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บริการ SAML ของ Tableau Server

สำหรับการติดตั้ง Tableau Server ที่เปิดใช้งาน SAML เฉพาะไซต์ จะมีอินสแตนซ์บริการ SAML ทำงานอยู่บนแต่ละโหนดที่กำหนดค่าด้วยเซิร์ฟเวอร์แอปพลิเคชัน บริการนี้จะได้รับการกำหนดค่าโดยอัตโนมัติเมื่อเปิดใช้งาน SAML เฉพาะไซต์บนเซิร์ฟเวอร์

- ตั้งแต่เวอร์ชัน 2023.1.x ขึ้นไป บริการ SAML บน Tableau Server จะไม่แสดงจนกว่าจะเปิดใช้งาน SAML ของไซต์
- ในเวอร์ชัน 2022.3.x และก่อนหน้า บริการ SAML บน Tableau Server จะแสดงว่าหยุดทำงาน เว้นแต่จะเปิดใช้งาน SAML ของไซต์

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> SAML Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ  SAML Service จะไม่ปรากฎในหน้าสถานะ ใช้ TSM&nbsp;CLI เพื่อดูสถานะ หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างขึ้นโดยกระบวนการ  SAML Service จะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>samlservice</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

หากกระบวนการนี้เข้าสู่สถานะหยุดทำงาน ผู้ใช้จะไม่สามารถเข้าสู่ระบบ Tableau Server หากระบบเปลี่ยนเส้นทางคำขอของผู้ใช้มาที่เซิร์ฟเวอร์แอปพลิเคชันบนโหนดนี้ เช่นเดียวกับกระบวนการอื่นๆ เมื่อโหนดที่มีบริการ SAML หยุดทำงาน กระบวนการที่หยุดทำงานจะรีสตาร์ทโดยอัตโนมัติภายในไม่กี่วินาที