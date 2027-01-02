---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63f19507676f86cea503f1f2d573d8e1c95ddb1776952c9035e25f572fcab06e
title: เซิร์ฟเวอร์ข้อมูลของ Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/server_process_data-server.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/server_process_data-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7fe27a114d6a9bb6ce59c840374fbdf912169d797b82a4f38f7f3698b819431c
description: Understand the Tableau Server Data Server process for published data sources.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เซิร์ฟเวอร์ข้อมูลของ Tableau Server

เซิร์ฟเวอร์ข้อมูลจัดการการเชื่อมต่อกับแหล่งข้อมูลที่เผยแพร่บน Tableau Server หากต้องการให้เซิร์ฟเวอร์ข้อมูลมีความพร้อมใช้งานสูง ให้กำหนดค่ากระบวนการของเซิร์ฟเวอร์ข้อมูลอย่างน้อยหนึ่งกระบวนการให้ทำงานบนหลายโหนดของคลัสเตอร์

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Data Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ  Data Server จะปรากฏบน “หน้าสถานะ” หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ  Data Server จะอยู่ใน <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>dataserver</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

จะเกิดอะไรขึ้นหากกระบวนของเซิร์ฟเวอร์ข้อมูลดำเนินการไม่สำเร็จ การค้นหาที่ทำงานผ่านกระบวนการของเซิร์ฟเวอร์ข้อมูลจำไม่สำเร็จ ส่งผลให้การสร้างมุมมองและการรีเฟรชหารแยกข้อมูลไม่สำเร็จ หรืออาจแจ้งเตือน คำขอที่ตามมา รวมถึงการลองดำเนินการที่ไม่สำเร็จอีกครั้ง ควรจะสำเร็จตราบเท่าที่มีเซิร์ฟเวอร์ข้อมูลที่ใช้งานได้เพื่อยอมรับคำขอที่มีการเปลี่ยนเส้นทาง

Tableau Server ไม่ได้อาศัยเพียงแค่เซิร์ฟเวอร์ข้อมูลเพื่อทำงาน อย่างไรก็ตาม หากไม่มีเซิร์ฟเวอร์ข้อมูลที่ทำงาน เวิร์กบุ๊กบนเซิร์ฟเวอร์จะสูญเสียความสามารถในการสืบค้นหรือเชื่อมต่อกับแหล่งข้อมูลที่เผยแพร่ มุมมองที่ไม่ได้ใช้เซิร์ฟเวอร์ข้อมูลกับแหล่งข้อมูลจะยังคงทำงานอย่างถูกต้อง