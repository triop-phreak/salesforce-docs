---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64eba4c9231ccf9a2ad249038bbd7c9200623cc59c64eff5d89201ede838120e
title: บริการพร็อพเพอร์ตี้แหล่งข้อมูล Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/server_process_data-source_service.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/server_process_data-source_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c696938c04fe6cc3bd4dd876a2d13eb2137f183a8db1f8dd25e213dbd68a1068
description: Understand the Tableau Server Data Source Properties service.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บริการพร็อพเพอร์ตี้แหล่งข้อมูล Tableau Server

บริการพร็อพเพอร์ตี้แหล่งข้อมูล Tableau Server เปิดตัวในเวอร์ชัน 2020.1.0 เพื่อให้ข้อมูลเมตาสำหรับแหล่งข้อมูลที่เผยแพร่จากเซิร์ฟเวอร์แอปพลิเคชัน (VizPortal) ไปยังบริการไคลเอ็นต์เช่น สอบถามข้อมูล

> [!WARNING]
> 
> **หมายเหตุ**: ฟีเจอร์ “สอบถามข้อมูล” ของ Tableau เลิกใช้ใน Tableau Cloud ในเดือนกุมภาพันธ์ 2024 และ Tableau Server เวอร์ชัน 2024.2

ระบบจะกำหนดค่าอินสแตนซ์หนึ่งของบริการพร็อพเพอร์ตี้แหล่งข้อมูลบนโหนดเริ่มต้นของ Tableau Server คุณสามารถเพิ่มอินสแตนซ์เพิ่มเติมบนโหนดเริ่มต้นหรือบนโหนดอื่นในการติดตั้งแบบหลายโหนดได้ คุณต้องกำหนดอินสแตนซ์ของบริการพร็อพเพอร์ตี้แหล่งข้อมูลอย่างน้อยหนึ่งอินสแตนซ์บนโหนดที่มีอินสแตนซ์ของเซิร์ฟเวอร์แอปพลิเคชัน

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">บริการคุณสมบัติแหล่งข้อมูล</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ระบบจะแสดงสถานะของบริการพร็อพเพอร์ตี้แหล่งข้อมูลบนหน้าสถานะและจากบรรทัดคำสั่งโดยใช้คำสั่ง <code>tsm status -v</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างขึ้นโดยบริการพร็อพเพอร์ตี้แหล่งข้อมูลจะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>tdsservice</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

## ไฟล์บันทึกสำหรับบริการพร็อพเพอร์ตี้แหล่งข้อมูล

บริการพร็อพเพอร์ตี้แหล่งข้อมูลจะสร้างไฟล์บันทึกสองชุด:

- `control-tdsservice*.log` บันทึกเหล่านี้จะประกอบไปด้วยข้อมูลเกี่ยวกับบริการที่กำลังจะเริ่มขึ้นและมีการเปิดใช้งาน
- `tdsservice_*.log` ระบบจะเก็บข้อมูลข้อผิดพลาดหรือปัญหาใดๆ ไว้ที่นี่

หากต้องการข้อมูลเพิ่มเติม โปรดดู [สแนปช็อตไฟล์บันทึก (บันทึกแบบเก็บถาวร)](https://help.tableau.com/v0.0/server-linux/th-th/logs_archive.htm)

## บริการพร็อพเพอร์ตี้แหล่งข้อมูลในคลัสเตอร์แบบหลายโหนด

วิธีที่คุณกำหนดค่าบริการพร็อพเพอร์ตี้แหล่งข้อมูลในคลัสเตอร์แบบหลายโหนดจะขึ้นอยู่กับว่าคุณกำหนดค่าโหนดของคุณอย่างไร ในการติดตั้ง Tableau Server คุณต้องมีอินสแตนซ์ของบริการอย่างน้อยหนึ่งอินสแตนซ์ นอกจากนี้ คุณต้องกำหนดอินสแตนซ์ของพร็อพเพอร์ตี้แหล่งข้อมูลอย่างน้อยหนึ่งอินสแตนซ์บนโหนดที่กำหนดค่าด้วยเซิร์ฟเวอร์แอปพลิเคชัน (VizPortal)