---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0f3e9a30a77e3875156a0bcbd20b409787bd1082ef6b75935781cadd0c16266e
title: VizQL Data Service สำหรับ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/server_process_vizql-data-service.md
canonical_url: https://help.tableau.com/current/server/th-th/server_process_vizql-data-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26313cbcc0be599b6ac18207f84abe0bec2f12bef9e2954840f2f0b5f8cf9b79
description: Understand the Tableau Server VizQL Data Service (VDS) API.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# VizQL Data Service สำหรับ Tableau Server

VizQL Data Service (VDS) คือ API ที่ช่วยให้คุณสามารถเข้าถึงแหล่งข้อมูลที่เผยแพร่ใน Tableau ผ่านการค้นหาทางโปรแกรมแทนการแสดงเป็นภาพ

หากต้องการให้ VizQL Data Service มีความพร้อมใช้งานสูง ให้กำหนดค่ากระบวนการของ VizQL Data Service อย่างน้อยหนึ่งกระบวนการให้ทำงานบนหลายโหนดของคลัสเตอร์

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">VizQL Data Service</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ VizQL Data Service จะปรากฏในหน้าสถานะ เว้นแต่จะปิดใช้งานบริการ หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ VizQL Data Service จะอยู่ใน <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>vizqldataservice</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

จะเกิดอะไรขึ้นหากกระบวนของ VizQL Data Service ดำเนินการไม่สำเร็จ การค้นหาที่ดำเนินการผ่านกระบวนการของ VizQL Data Service จะล้มเหลว ส่งผลให้การค้นหาทางโปรแกรมทั้งหมดสูญเสียการเข้าถึงแหล่งข้อมูลที่เผยแพร่ในแอปพลิเคชันของลูกค้าโดยตรง การทำงานของเวิร์กโฟลว์เป็นอัตโนมัติ เป็นต้น UI ของ Tableau Server และการสร้างการแสดงเป็นภาพไม่ได้ขึ้นอยู่กับการทำงานของ VizQL Data Service

กระบวนการของ VizQL Data Service เริ่มต้นที่ทำงานบนโหนดคือหนึ่งกระบวนการ ความพร้อมใช้งานสูงต้องใช้การกำหนดค่าอินสแตนซ์ VizQL Data Service และ VizData Service ที่ซ้ำซ้อน หากกระบวนการของ VizQL Data Service หลายตัวกำลังทำงาน กระบวนการเดียวที่ดำเนินการไม่สำเร็จจะส่งผลให้การค้นหาไม่สำเร็จและผลการค้นหาที่ดำเนินการไม่สำเร็จก็จะเสียไปด้วย ระบบจะส่งคำขอในอนาคตไปที่กระบวนการของ VizQL Data Service อื่นที่ยังทำงานบนคลัสเตอร์ Tableau Server