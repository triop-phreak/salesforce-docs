---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e8b93cba3f7f0fdaf15bd1ca4b04d35c59aaf4e8886e6718c4518d467a6cc4cf
title: Tableau Prep Conductor
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_prep_conductor.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_prep_conductor.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4759070af452154bf1a327d5e63b53341d40231ebe36393c931b42bd9a7331a9
description: Understand the Tableau Prep Conductor process that runs flows.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Tableau Prep Conductor

กระบวนการของ Tableau Prep Conductor จะเรียกใช้ลำดับงานและลำดับงานของกระบวนการของการรับข้อมูลโดยแคตตาล็อกข้อมูล ใช้ประโยชน์จากฟังก์ชันการกำหนดเวลาและการติดตามของ Tableau Server เพื่อให้คุณสามารถเรียกใช้โฟลว์โดยอัตโนมัติเพื่ออัปเดตเอาต์พุตโฟลว์ ตั้งแต่เวอร์ชัน 2020.4 เป็นต้นไป จะต้องใช้เฉพาะ Data Management เพื่อกำหนดเวลาลำดับงานที่จะเรียกใช้บน Tableau Server หากต้องการข้อมูลเพิ่มเติม โปรดดู [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/th-th/prep_publishserver_overview.htm)

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Tableau Prep Conductor</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ Tableau Prep Conductor จะปรากฏบน “หน้าสถานะ” หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ Tableau Prep Conductor จะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>flowprocessor</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

Tableau Prep Conductor จะใช้ส่วนประกอบต่อไปนี้เพื่อเรียกใช้ลำดับงาน

- **แบ็กกราวเดอร์:** Tableau Prep Conductor จะใช้แบ็กกราวเดอร์เพื่อเรียกใช้ลำดับงาน แบ็กกราวเดอร์มีเธรดเดียว ดังนั้นแต่ละอินสแตนซ์ของกระบวนการแบ็กกราวเดอร์บนโหนดจึงสามารถเรียกใช้ลำดับงานได้ครั้งละรายการ การเพิ่มแบ็กกราวเดอร์ให้กับโหนด จะช่วยให้คุณเพิ่มจำนวนลำดับงานที่สามารถทำงานแบบขนานบนโหนดนั้นได้ อาจมีจำนวนกระบวนการแบ็กกราวเดอร์ได้สูงถึงครึ่งหนึ่งของคอร์กายภาพบนโหนดนั้น
- **ตัวเชื่อมต่อ:** Prep Conductor จะใช้ตัวเชื่อมต่อที่ Tableau Data รองรับเพื่อเชื่อมต่อข้อมูล หากต้องการดูตัวเชื่อมต่อที่รองรับ โปรดดู [ตัวเชื่อมต่อที่รองรับ](https://www.tableau.com/th-th/products/techspecs)
- **เครื่องมือสำหรับข้อมูล:** การเปลี่ยนแปลงใดๆ ต่อข้อมูลหรือขั้นตอนการแปลงในลำดับงานของคุณที่ไม่สามารถพุชไปยังแหล่งข้อมูลเบื้องหลังจะได้รับการประมวลผลโดยใช้กระบวนการเครื่องมือสำหรับข้อมูล ยกตัวอย่างเช่น SQL Server ไม่รองรับนิพจน์ทั่วไปแบบเนทีฟ Tableau Prep จึงจะอนุญาตให้คุณเขียนการคำนวณนิพจน์ทั่วไปเมื่อเชื่อมต่อเข้ากับ SQL Server Tableau Prep Conductor จะใช้เครื่องมือสำหรับข้อมูลเพื่อโหลดข้อมูลชั่วคราวแล้วดำเนินการกับนิพจน์ทั่วไป

## คำแนะนำด้านประสิทธิภาพและการวัดขนาด

- **แยกลำดับงานเป็นโหนดแยก:** การเรียกใช้ Tableau Prep Conductor บนโหนดแยกจะแยกเวิร์กโฟลว์ของลำดับงานจากเวิร์กโหลดอื่นๆ ของ Tableau เราขอแนะนำอย่างยิ่ง เนื่องจากลำดับงานของ Prep ต้องใช้ CPU และ RAM สูงมาก
- **จัดการกำหนดเวลาสำหรับลำดับงาน:** คุณสามารถควบคุมการดำเนินการของลำดับงานได้โดยการสร้างกำหนดเวลาสำหรับลำดับงาน กำหนดการเหล่านี้ช่วยให้คุณกำหนดได้ว่าจะเรียกใช้ลำดับงานเมื่อใด ความถี่ที่จะเรียกใช้งาน ลำดับความสำคัญของกำหนดการ และว่าจะเรียกใช้รายการในกำหนดการนั้นแบบอนุกรมหรือแบบขนาน
- **เพิ่มทรัพยากร:** เมื่อปรับขนาดสภาพแวดล้อม Tableau Prep Conductor เราขอแนะนำให้ปรับขนาดกล่องคอร์กายภาพสูงสุด 8 คอร์ต่อโหนดให้ใช้งานแบ็กกราวเดอร์สูงสุด 4 ตัวบนโหนด เมื่อคุณต้องการทรัพยากรเพิ่มเติม เราขอแนะนำให้เพิ่มโหนดให้กับสภาพแวดล้อมของเซิร์ฟเวอร์

คุณสามารถตรวจสอบกิจกรรมของผู้ใช้และประสิทธิภาพของลำดับงานได้โดยใช้มุมมองสำหรับการดูแลระบบ หากต้องการข้อมูลเพิ่มเติม โปรดดู [เฝ้าติดตามสถานะของโฟลว์และประสิทธิภาพการทำงาน](https://help.tableau.com/current/server-linux/th-th/prep_conductor_monitor_flow.htm)

## โทโพโลยีและการกำหนดค่า

ตามค่าเริ่มต้น Tableau Prep Conductor จะเปิดใช้งานโดยอัตโนมัติในโหนดที่เปิดใช้งานแบ็กกราวเดอร์ หากบทบาทโหนดถูกตั้งค่าให้ไม่รวมโฟลว์ แสดงว่าไม่ได้ติดตั้ง Tableau Prep Conductor บนโหนดนั้น หากต้องการข้อมูลเพิ่มเติม โปรดดู[การจัดปริมาณงานผ่านบทบาทโหนด](https://help.tableau.com/current/server-linux/th-th/server_node_roles.htm)

ขอแนะนำให้คุณเปิดใช้งาน Tableau Prep Conductor บนโหนดเฉพาะที่จะเรียกใช้ลำดับงาน หากต้องการข้อมูลเพิ่มเติม โปรดดูหัวข้อต่อไปนี้:

- สำหรับการติดตั้ง Tableau Server ใหม่ โปรดดู [ขั้นตอนที่ 1 (ติดตั้งใหม่): ติดตั้ง Tableau Server ที่มี Tableau Prep Conductor](https://help.tableau.com/current/server-linux/th-th/prep_conductor_new_install.htm)
- หากต้องการเปิดใช้ Tableau Prep Conductor บนการติดตั้ง Tableau Server ที่มี โปรดดู [ขั้นตอนที่ 1 (การติดตั้งที่มีอยู่): เปิดใช้งาน Tableau Prep Conductor](https://help.tableau.com/current/server-linux/th-th/prep_conductor_add_to_existing_install.htm)