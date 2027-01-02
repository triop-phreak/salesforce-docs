---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 874e2bad1b24f43d90b057f4006ea57289c1fb29ee967599d7d7745dd46649de
title: ตัวควบคุมการดูแลระบบ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/server_process_tsm-admin-controller.md
canonical_url: https://help.tableau.com/current/server/th-th/server_process_tsm-admin-controller.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c4e703b51537c11a16885800b904cad4c225ab853fce4d4fdf307eab258792d3
description: Understand and manage the Tableau Server Administration Controller (TSM Controller).
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตัวควบคุมการดูแลระบบ Tableau Server

กระบวนการของตัวควบคุมการดูแลระบบจะโฮสต์ TSM REST API สำหรับการกำหนดค่าและจัดการการปรับใช้ Tableau Server ซึ่งมีได้เพียงอินสแตนซ์เดียวของตัวควบคุมการดูแลระบบในคลัสเตอร์ทั้งหมด

ระบบจะกำหนดค่ากระบวนการนี้โดยอัตโนมัติบนโหนดเริ่มต้นของคลัสเตอร์ระหว่างการติดตั้ง จึงไม่จำเป็นต้องมีการกำหนดค่า

ตัวควบคุมการดูแลระบบยังมีอีกชื่อว่า_ตัวควบคุม TSM_ และ_ตัวควบคุมการดูแลระบบ TSM_

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Controller</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ  Administration Controller จะปรากฏในหน้าสถานะ โดยแสดงเป็น<span class="uicontrol">ตัวควบคุม TSM&nbsp;Controller</span> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ  Administration Controller จะอยู่ใน <code><code>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\</code>tabadmincontroller</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

## จะเกิดอะไรขึ้นหากกระบวนการของตัวควบคุมการดูแลระบบหยุดทำงาน

หากตัวควบคุมการดูแลระบบหยุดทำงาน คลัสเตอร์ของ Tableau Server จะทำงานต่อ แต่คำสั่ง tsm และ TSM web UI จะไม่สามารถใช้งานได้ คุณจะไม่สามารถทำการเปลี่ยนแปลงหรืออัปเดตการกำหนดค่าหรือโทโพโลยีได้จนกว่าตัวควบคุมการดูแลระบบจะกลับมาทำงานอีกครั้ง เช่นเดียวกับบริการอื่นๆ ของ TSM ตัวควบคุมการดูแลระบบจะรีสตาร์ทโดยอัตโนมัติหากหยุดทำงาน

หากตัวควบคุมการดูแลระบบไม่ได้เริ่มทำงานบนโหนด คุณสามารถลองเริ่มบริการด้วยตนเองได้ โดยใช้คำสั่งต่อไปนี้:

`sc start tabadmincontroller_0`

## การย้ายตัวควบคุมการดูแลระบบ

หากโหนดเริ่มต้นหยุดทำงาน คุณต้องย้ายตัวควบคุมการดูแลระบบและเซิร์ฟเวอร์การให้สิทธิ์อนุญาตไปยังโหนดอื่น เพื่อให้ Tableau Server สามารถทำงานได้ต่อไป หากต้องการรายละเอียดในการย้าย โปรดดู [กู้คืนจากโหนดเริ่มต้นที่ล้มเหลว](https://help.tableau.com/current/server/th-th/distrib_ha_init_node_fail.htm)

## การรีสตาร์ทตัวควบคุมการดูแลระบบ

รีสตาร์ทตัวควบคุมการดูแลระบบ TSM ดังนี้

`net stop tabadmincontroller_0`

`net start tabadmincontroller_0`

**หมายเหตุ:** คุณต้องเรียกใช้คำสั่งเหล่านี้ในฐานะผู้ดูแลระบบจากข้อความแจ้งคำสั่ง คุณอาจจำเป็นต้องเรียกใช้ในโฟลเดอร์ `C:\Windows\System32` ทั้งนี้ขึ้นอยู่กับวิธีกำหนดค่าของคอมพิวเตอร์คุณ

**หมายเหตุ:** การรีสตาร์ท tabadmincontroller อาจใช้เวลาสักครู่ หากคุณพยายามปรับใช้การเปลี่ยนแปลงที่รอดำเนินการในขั้นตอนถัดไปก่อนที่ตัวควบคุมจะรีสตาร์ทอย่างสมบูรณ์ TSM จะไม่สามารถเชื่อมต่อกับตัวควบคุมได้ คุณสามารถตรวจสอบว่าตัวควบคุมกำลังทำงานอยู่หรือไม่โดยใช้คำสั่ง `tsm status -v` ตัวควบคุมการดูแลระบบ Tableau Server ควรจะแสดงเป็น "กำลังทำงาน"