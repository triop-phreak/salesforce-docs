---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab50716aa7efc6bdd484e77f3b7a5f8c9f5804f89f6b99207c977293aa584596
title: เอเจนต์การดูแลระบบ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_admin-agent.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_admin-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 695c7f710a453fc1ae4ac49dd90671d3e6a625a67a678aad58d4e8b42c4573a2
description: Understand the Tableau Server Administration Agent process.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เอเจนต์การดูแลระบบ Tableau Server

เอเจนต์การดูแลระบบจะตรวจสอบบริการรวมเพื่อดูเปลี่ยนแปลงการกำหนดค่าหรือโทโพโลยี และส่งมอบการกำหนดค่าใหม่ให้กับแต่ละบริการ (การกำหนดค่า) หรือปรับใช้บริการใหม่และลบบริการเก่า (โทโพโลยี) เอเจนต์การดูแลระบบจะตรวจสอบสถานะของแต่ละรายการและรายงานกลับไปยังบริการรวม ระบบจะกำหนดค่ากระบวนการนี้โดยอัตโนมัติบนโหนดแต่ละโหนดของคลัสเตอร์ระหว่างการติดตั้ง จึงไม่จำเป็นและไม่สามารถกำหนดค่าได้

เอเจนต์การดูแลระบบอาจเรียกอีกอย่างว่าเอเจนต์การดูแลระบบ _TSM_

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Administration Agent</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ  Administration Agent จะไม่ปรากฎในหน้าสถานะ ใช้ TSM&nbsp;CLI เพื่อดูสถานะ หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างขึ้นโดยกระบวนการ  Administration Agent จะอยู่ใน <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>tabadminagent</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

จะเกิดอะไรขึ้นหากเอเจนต์การดูแลระบบหยุดทำงาน กระบวนการอื่นๆ ทั้งหมดของ Tableau Server ที่ทำงานบนโหนดเดียวกันจะแสดงสถานะ “ไม่พร้อมใช้งาน” ในหน้าสถานะของ TSM Tableau Server จะยังคงทำงานต่อไปตามที่คาดไว้ แต่คุณจะไม่สามารถทำการเปลี่ยนแปลงการกำหนดค่า/โทโพโลยีในคลัสเตอร์ได้ เอเจนต์การดูแลระบบที่หยุดทำงานจะรีสตาร์ทโดยอัตโนมัติ ตราบใดที่คอมพิวเตอร์ยังอยู่คงทำงาน หากเอเจนต์การดูแลระบบไม่ได้เริ่มทำงานบนโหนด คุณสามารถลองเริ่มบริการด้วยตนเองได้ โดยใช้คำสั่งต่อไปนี้:

`sudo su -l tableau`

`systemctl --user start tabadminagent_0`