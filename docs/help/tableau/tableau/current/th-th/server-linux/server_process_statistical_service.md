---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ce4192e0c1edc9237e0f286e8ae8c7c2d27a51669244b10e660738e7daecece
title: Tableau Statistical Service
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_statistical_service.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_statistical_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77f0e7b2a32f9be9581b0e6e7bb2dcb5b76e7f4f7e619c34d8ee9bf27d6b5163
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Tableau Statistical Service

บริการสถิติของ Tableau จะจัดการเครื่องมือสำหรับสถิติเบื้องหลังอธิบายข้อมูลและฟังก์ชันการสร้างแบบจำลองการคาดการณ์บน Tableau Server ความสามารถนี้สามารถใช้งานได้ใน Tableau 2022.1 จนถึง 2023.1.x

**หมายเหตุ:** บริการทางสถิติถูกเลิกใช้ในเวอร์ชัน 2023.3.0 และไม่แสดงบนหน้าสถานะหรือในเอาต์พุตของคำสั่งสถานะ tsm อีกต่อไป

## การกำหนดค่าเซิร์ฟเวอร์

ระบบจะติดตั้งบริการสถิติของ Tableau โดยอัตโนมัติบนโหนดที่ติดตั้ง VizQL

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Statistical Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ  Tableau Statistical Service จะแสดงให้เห็นบนหน้าสถานะ และสามารถเข้าถึงได้โดยใช้ TSM&nbsp;CLI เพื่อดู หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ  Tableau Statistical Service จะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>statsservice</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

## ผลกระทบหากบริการสถิติของ Tableau หยุดทำงาน

หากบริการสถิติของ Tableau หยุดทำงาน จะไม่สามารถใช้งานการอธิบายข้อมูลได้ และมุมมองและการคำนวณที่ใช้ฟังก์ชันการคาดการณ์ MODEL\_PERCENTILE และ MODEL\_QUANTILE จะไม่แสดงผล

## ประสิทธิภาพ

หากมีการใช้งานอธิบายข้อมูลหรือฟังก์ชันการสร้างแบบจำลองการคาดการณ์บน Tableau Server เพิ่มขึ้น คุณอาจได้รับประโยชน์จากการติดตั้งอินสแตนซ์เพิ่มเติมของบริการสถิติของ Tableau บนโหนดที่เรียกใช้ VizQL หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการกำหนดค่าโทโพโลยีของโหนด Tableau Server โปรดดู [กำหนดค่าโหนด](https://help.tableau.com/current/server-linux/th-th/config_nodes.htm)

## ไฟล์บันทึก

บริการสถิติจะสร้างไฟล์บันทึกสองชุด:

- `control_statsservice*.log`: บันทึกเหล่านี้จะประกอบไปด้วยข้อมูลเกี่ยวกับบริการที่กำลังจะเริ่มขึ้นและมีการเปิดใช้งาน
- `stdout_statsservice_*.log`: ไฟล์บันทึกนี้จะมีข้อมูลเกี่ยวกับสถานะและข้อผิดพลาด

หากต้องการข้อมูลเพิ่มเติม โปรดดู [บันทึก Tableau Server และตำแหน่งไฟล์บันทึก](https://help.tableau.com/current/server-linux/th-th/logs_loc.htm)