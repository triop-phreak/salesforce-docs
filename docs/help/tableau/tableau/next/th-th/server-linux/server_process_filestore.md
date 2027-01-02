---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: aa3a423b0aa1a153766f6017c70cbcd0140d52e69bda2b92894a8dc7cb8b40c6
title: จัดเก็บไฟล์ Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/server_process_filestore.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/server_process_filestore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ea8c3bb8885a10d626b1f5a1d0759fe32798abaf4069b225972efce88006f15
description: Understand the Tableau Server File Store process for storing extracts.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# จัดเก็บไฟล์ Tableau Server

หัวข้อนี้อธิบายถึงกระบวนการจัดเก็บไฟล์เมื่อมีการกำหนดค่าเพื่อเรียกใช้ภายในเครื่องบน Tableau Server อย่างไรก็ตาม ระบบสามารถเรียกใช้ที่จัดเก็บไฟล์ได้ทั้งภายในเครื่องและภายนอกไปยัง Tableau Server หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับที่จัดเก็บไฟล์ภายนอกของ Tableau Server โปรดดู[ที่จัดเก็บไฟล์ภายนอกของ Tableau Server](https://help.tableau.com/v0.0/server-linux/th-th/server_external_filestore_storage.htm)

กระบวนการ File Store ของ Tableau Server จะควบคุมการจัดเก็บการแยกข้อมูล เมื่อติดตั้งการจัดเก็บไฟล์ ระบบจะติดตั้งอินสแตนซ์ของ Data Engine จนกัน นอกจากว่าโหนดนั้นจะมีอินสแตนซ์ของเครื่องมือสำหรับข้อมูลอยู่แล้ว ในสภาพแวดล้อมความพร้อมใช้งานสูง (HA) File Store จะรับรองว่าการแยกข้อมูลซิงโครไนซ์กับโหนดจัดเก็บไฟล์อื่น เพื่อให้พร้อมใช้งานหากโหนดจัดเก็บไฟล์อื่นหยุดทำงาน

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">File Store</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ File Store จะปรากฏในหน้าสถานะ หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างขึ้นโดยกระบวนการ File Store จะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>filestore</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/v0.0/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

## คำสั่งยกเลิกการใช้

หากคุณต้องการหรือจำเป็นต้องลบอินสแตนซ์จัดเก็บไฟล์คุณต้องเลิกใช้จัดเก็บไฟล์ก่อน โดยใช้คำสั่ง `tsm topology filestore decommission` หากคุณไม่เลิกใช้จัดเก็บไฟล์ก่อนที่คุณจะลบออก คุณจะได้รับแจ้งให้ดำเนินการเลิกใช้ การเลิกใช้งานจะทำให้อินสแตนซ์จัดเก็บไฟล์อยู่ในโหมดอ่านอย่างเดียว และคัดลอกข้อมูลเฉพาะที่มีอยู่ในอินสแตนซ์ไปยังจัดเก็บไฟล์อื่นในคลัสเตอร์ ในขณะที่อินสแตนซ์จัดเก็บไฟล์กำลังถูกเลิกใช้ ระบบจะแสดงบนหน้าสถานะ และเมื่อคัดลอกเนื้อหาที่ไม่ซ้ำทั้งหมดไปยังโหนดจัดเก็บไฟล์อื่นแล้ว โหนดที่เลิกใช้แล้วจะแสดงว่าพร้อมที่จะลบ

### การเลิกใช้งานจัดเก็บไฟล์เมื่ออยู่ร่วมกับตัวควบคุมการดูแลระบบ

การสำรองข้อมูลของ Tableau จะรวดเร็วที่สุดเมื่ออินสแตนซ์จัดเก็บไฟล์อยู่ในโหนดเดียวกันกับตัวควบคุมการดูแลระบบ TSM หากคุณกำลังลบอินสแตนซ์จัดเก็บไฟล์ที่อยู่ร่วมกับตัวควบคุม จะได้รับคำเตือนเกี่ยวกับผลกระทบด้านประสิทธิภาพการสำรองข้อมูล