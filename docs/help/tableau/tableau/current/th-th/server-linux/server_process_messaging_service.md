---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6c3ca5bbeb5e61bd758d9d771968cc867d7181cd1cb4e8bad35357b3ef672681
title: บริการรับส่งข้อความของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_messaging_service.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_messaging_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b6b4f4eadcc116bab6a00af8b06608b5285a76bd7c6d748e27c455780247e4f
description: Understand the Tableau Server Messaging Service based on Apache ActiveMQ.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# บริการรับส่งข้อความของ Tableau Server

บริการรับส่งข้อความของ Tableau Server จะใช้ Apache ActiveMQ ตั้งแต่เวอร์ชัน 2019.4. ซึ่งเป็นแพลตฟอร์มการเผยแพร่/สมัครรับข้อมูลที่ช่วยให้สามารถสื่อสารด้วยข้อความที่มีความปลอดภัย ปรับขนาดได้ มีประสิทธิภาพ และพร้อมใช้งานสูงสำหรับไมโครเซอร์วิส บริการส่งข้อความจะใช้เพื่อรองรับการสื่อสารระหว่างไมโครเซอร์วิสใน Tableau Server

เซิร์ฟเวอร์จะเรียกใช้อินสแตนซ์เดียวของบริการรับส่งข้อความตามค่าเริ่ม ในเวอร์ชัน 2020.1 ขึ้นไป หากคุณมีอินสแตนซ์แบบหลายโหนดของ Tableau Server คุณสามารถกำหนดค่าอินสแตนซ์ที่สองของบริการรับส่งข้อความได้

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">บริการรับส่งข้อความ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ระบบจะแสดงสถานะของบริการรับส่งข้อความบนหน้าสถานะและจากบรรทัดคำสั่งโดยใช้คำสั่ง <code>tsm status -v</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างขึ้นโดยที่เก็บจะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>activemqserver</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

## ผลกระทบหากบริการรับส่งข้อความทำงานไม่ถูกต้อง

หากบริการรับส่งข้อความหยุดทำงานหรือล้มเหลวในการเริ่มต้นผลที่ตามมาจะขึ้นอยู่กับว่าคุณได้กำหนดค่าบริการส่งข้อความไว้หนึ่งหรือสองอินสแตนซ์

### บริการรับส่งข้อมูลแบบหลายอินสแตนซ์ (หลายโหนด เวอร์ชัน 2020.1 ขึ้นไป)

คุณสามารถกำหนดค่าบริการรับส่งข้อความได้สองอินสแตนซ์ หากคุณใช้เวอร์ชัน 2020.1 ขึ้นไป _และ_ติดตั้ง Tableau Server แบบหลายโหนด ในกรณีนี้ หากอินสแตนซ์หนึ่งล้มเหลว อีกอินสแตนซ์จะจัดการการรับส่งข้อมูลทั้งหมด และคุณสามารถลบและติดตั้งอินสแตนซ์ที่ล้มเหลวอีกครั้งได้

### บริการรับส่งข้อความแบบหนึ่งอินสแตนซ์

หากคุณติดตั้ง Tableau Server แบบโหนดเดียว คุณจะถูกจำกัดให้ใช้งานบริการรับส่งข้อมูลได้เพียงอินสแตนซ์เดียว ในกรณีนี้ หากอินสแตนซ์ที่กำหนดค่าไว้ล้มเหลว Tableau Server จะยังคงทำงานต่อไป แต่สถานะจะแสดงเป็น “ลดระดับ” และข้อความเหตุการณ์ใดๆ ที่ส่งไปยังบริการรับส่งข้อความในขณะที่ปิดอยู่อาจสูญหาย แม้ว่าบริการจะรีสตาร์ทก็ตาม ข้อความเหตุการณ์รวมถึงการเปลี่ยนแปลงสิทธิ์สำหรับโปรเจกต์

หากบริการรับส่งข้อความหยุดทำงาน บริการจะรีสตาร์ทโดยอัตโนมัติตราบใดที่คอมพิวเตอร์ยังอยู่คงทำงาน

## บริการรับส่งข้อความในคลัสเตอร์แบบหลายโหนด

วิธีที่คุณจะกำหนดค่าบนิการรับส่งข้อความในคลัสเตอร์แบบหลายโหนดขึ้นอยู่กับเวอร์ชันของ Tableau Server ที่คุณกำลังใช้งาน ในทุกกรณี คุณต้องเรียกใช้บริการรับส่งข้อความหนึ่งอินสแตนซ์

ตั้งแต่เวอร์ชัน 2020.1 เป็นต้นไป คุณสามารถเรียกใช้บริการแบบสองอินสแตนซ์ได้ในสภาพแวดล้อมแบบหลายโหนด เราขอแนะนำให้เรียกใช้สองอินสแตนซ์ เพื่อให้เป็นบริการซ้อน คุณสามารถเพิ่มอินสแตนซ์ที่สองไปยังโหนดใดที่ยังไม่ได้กำหนดค่าบริการรับส่งข้อความได้ คุณไม่สามารถเพิ่มอินสแตนซ์มากกว่าสองอินสแตนซ์รวมกันในคลัสเตอร์แบบหลายโหนดได้