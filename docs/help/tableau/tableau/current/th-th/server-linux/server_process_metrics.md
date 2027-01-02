---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b84cc219a8b9cd4d48d97f48b2213556fdeed5f09e0a9b807b052dee676b8e5
title: บริการเมตริก Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_metrics.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_metrics.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd164751fe7d1eff4a882ca70636752f27e08c9edf805a95cf1b3021156865dd
description: Understand the retired Tableau Server Metrics Service.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บริการเมตริก Tableau Server

**การเลิกใช้ฟีเจอร์เมตริกแบบเดิม**

ฟีเจอร์เมตริกแบบเดิมของ Tableau เลิกใช้ใน Tableau Cloud ในเดือนกุมภาพันธ์ 2024 และ Tableau Server เวอร์ชัน 2024.2 ในเดือนตุลาคม 2023 Tableau ได้เลิกใช้ความสามารถในการฝังเมตริกเดิมใน Tableau Cloud และ Tableau Server เวอร์ชัน 2023.3 สำหรับ Tableau Pulse เราได้พัฒนาประสบการณ์การใช้งานให้ดีขึ้นในการติดตามเมตริกและถามคำถามเกี่ยวกับข้อมูลของคุณ หากต้องการข้อมูลเพิ่มเติม โปรดดู[สร้างเมตริกด้วย Tableau Pulse](https://help.tableau.com/current/online/th-th/pulse_create_metrics.htm) เพื่อเรียนรู้ประสบการณ์การใช้งานแบบใหม่และ[สร้างและแก้ปัญหาเมตริก (เลิกใช้แล้ว)](https://help.tableau.com/current/online/th-th/metrics_create.htm) สำหรับฟีเจอร์ที่เลิกใช้แล้ว

บริการเมตริกมีหน้าที่ในการอ่านและเขียนข้อมูลเมตริกใน Tableau Server ต้องมีบริการเพื่อให้เมตริกทำงานได้อย่างถูกต้อง หากต้องการให้บริการเมตริกมีความพร้อมใช้งานสูง ให้กำหนดค่าอินสแตนซ์ของบริการตั้งแต่หนึ่งรายการขึ้นไปให้กับหลายโหนดของคลัสเตอร์ เราขอแนะนำให้คุณกำหนดค่าอย่างน้อยหนึ่งอินสแตนซ์ในทุกโหนดที่เรียกใช้เซิร์ฟเวอร์แอปพลิเคชัน (VizPortal)

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Metrics Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของ Metrics Service จะปรากฏในหน้าสถานะของ TSM และจากบรรทัดคำสั่งโดยใช้คำสั่ง <code>tsm status -v</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ  Metrics Service จะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>metrics</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

## ผลกระทบหากบริการเมตริกหยุดทำงาน

จำเป็นต้องใช้บริการเมตริกเพื่อให้เมตริกทำงานอย่างถูกต้องใน Tableau Server เพื่อลดปัญหา ให้ติดตั้งอินสแตนซ์หลายรายการสำหรับบริการในการติดตั้งเซิร์ฟเวอร์ของคุณ หากคุณมีอินสแตนซ์แบบโหนดเดียวของ Tableau Server ให้กำหนดค่าอย่างน้อยสองอินสแตนซ์ของบริการบนโหนด หากบริการเมตริกหยุดทำงาน คำขอเมตริกที่อยู่ระหว่างดำเนินการจะดำเนินการไม่สำเร็จ ระบบจะส่งคำขอที่ตามมาไปยังอินสแตนซ์ที่ยังทำงานของบริการ

## บริการเมตริกในคลัสเตอร์แบบหลายโหนด

จำเป็นต้องใช้บริการเมตริกเพื่อให้เมตริกทำงานอย่างถูกต้องใน Tableau Server เพื่อลดปัญหา ให้ติดตั้งอินสแตนซ์หลายรายการสำหรับบริการในการติดตั้งเซิร์ฟเวอร์ของคุณ ในการติดตั้งแบบหลายโหนด เราขอแนะนำให้คุณกำหนดค่าอย่างน้อยหนึ่งอินสแตนซ์ของบริการเมตริกในทุกโหนดที่เรียกใช้เซิร์ฟเวอร์แอปพลิเคชัน (VizPortal) เพื่อทำให้เกิดบริการซ้อนและเพิ่มประสิทธิภาพ

## ไฟล์บันทึกสำหรับบริการเมตริก

บริการเมตริกจะสร้างไฟล์บันทึกสองชุด:

- `control-metrics*.log` บันทึกเหล่านี้จะประกอบไปด้วยข้อมูลเกี่ยวกับบริการที่กำลังจะเริ่มขึ้นและมีการเปิดใช้งาน
- `metrics_*.log` ระบบจะเก็บข้อมูลข้อผิดพลาดหรือปัญหาใดๆ ไว้ที่นี่

หากต้องการข้อมูลเพิ่มเติม โปรดดู [สแนปช็อตไฟล์บันทึก (บันทึกแบบเก็บถาวร)](https://help.tableau.com/current/server-linux/th-th/logs_archive.htm)