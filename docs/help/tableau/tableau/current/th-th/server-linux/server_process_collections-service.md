---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3d7c57d6cfc71e49fb8f10be79eee2ca5f1f90094b12764aa9540bfd3d14c8f
title: บริการคอลเลกชัน Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_collections-service.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_collections-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b678b887bb4d3749e6efec77370e19c0504e2f1d2ae2574a2494c26a46f0a52a
description: Understand the Tableau Server Collections Service that powers collections and favorites.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บริการคอลเลกชัน Tableau Server

เราได้เพิ่มบริการคอลเลกชัน Tableau Server เข้ามาใน Tableau Server เวอร์ชัน 2021.2 บริการคอลเลกชันช่วยเสริมประสิทธิภาพให้กับฟีเจอร์คอลเลกชัน โดยให้ข้อมูลเกี่ยวกับคอลเลกชันและเชื่อมต่อกับบริการสำรวจเนื้อหาเพื่อรับข้อมูลเมตาที่เกี่ยวกับคอลเลกชันและรายการภายในคอลเลกชัน บริการคอลเลกชันยังรองรับคุณสมบัติรายการโปรดด้วย

## การกำหนดค่าเซิร์ฟเวอร์

ระบบจะติดตั้งบริการคอลเลกชันโดยอัตโนมัติบนโหนดแรกที่ติดตั้งเซิร์ฟเวอร์แอปพลิเคชัน (vizportal)

### การกำหนดค่าในหลายโหนด

หากต้องการความพร้อมใช้งานสูงและประสิทธิภาพที่ดีขึ้น เราขอแนะนำให้คุณติดตั้งอินสแตนซ์ของบริการคอลเลกชันหนึ่งอินสแตนซ์บนทุกโหนดที่เรียกใช้เซิร์ฟเวอร์แอปพลิเคชัน (vizportal)

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Collections Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของ  Collections Service จะปรากฏในหน้าสถานะของ และจากบรรทัดคำสั่งโดยใช้คำสั่ง <code> tsm status -v</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างขึ้นโดยกระบวนการ  Collections Service จะอยู่ใน <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>collections</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

## ผลกระทบหากบริการคอลเลกชันทำงานไม่ถูกต้อง

หากบริการคอลเลกชันหยุดทำงาน บริการจะรีสตาร์ทโดยอัตโนมัติ ตราบใดที่คอมพิวเตอร์ยังอยู่คงทำงาน

### บริการคอลเลกชันแบบหนึ่งอินสแตนซ์

หากคุณกำหนดค่าบริการคอลเลกชันที่มีหนึ่งอินสแตนซ์และอินสแตนซ์ดำเนินการไม่สำเร็จ คอลเลกชันและรายการโปรดจะไม่สามารถใช้งานได้

### บริการคอลเลกชันแบบหนึ่งหลายสแตนซ์

หากคุณติดตั้ง Tableau Server แบบหลายโหนดและกำหนดค่าอินสแตนซ์ของบริการคอลเลกชันบนหลายโหนด เมื่ออินสแตนซ์หนึ่งดำเนินการไม่สำเร็จ ผู้ใช้บางส่วนยังอาจใช้คอลเลกชันและรายการโปรดได้

## ไฟล์บันทึก

บริการคอลเลกชันจะสร้างไฟล์บันทึกสองชุด:

- `control_collections*.log`: บันทึกเหล่านี้จะประกอบไปด้วยข้อมูลเกี่ยวกับบริการที่กำลังจะเริ่มขึ้นและมีการเปิดใช้งาน
- `collections_*.log`: ระบบจะเก็บข้อมูลข้อผิดพลาดหรือปัญหาใดๆ ไว้ที่นี่

หากต้องการข้อมูลเพิ่มเติม โปรดดู [บันทึก Tableau Server และตำแหน่งไฟล์บันทึก](https://help.tableau.com/current/server-linux/th-th/logs_loc.htm)