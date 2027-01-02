---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77c91c005f022cd19539f7ca6d0ba62b2aec20f29dc8e03185bc49d1675dac49
title: เซิร์ฟเวอร์แคชของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_cache-server.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_cache-server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c24f6b5e2c1434cfbcad17d219fe3bd592f84418a17e44a6e2edbacf890736bb
description: Understand the Tableau Server Cache Server process for query caching.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เซิร์ฟเวอร์แคชของ Tableau Server

เซิร์ฟเวอร์แคชจะให้แคชการค้นหาภายนอกที่ใช้ร่วมกัน ซึ่งเป็นแคชของคู่คีย์/ค่าที่เก็บข้อมูลจากการค้นหาก่อนหน้าเพื่อเพิ่มความเร็วให้คำขอในอนาคต หากต้องการให้เซิร์ฟเวอร์แคชมีความพร้อมใช้งานสูง ให้กำหนดค่ากระบวนการของเซิร์ฟเวอร์แคชอย่างน้อยหนึ่งกระบวนการบนหลายโหนดของคลัสเตอร์

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>Cache Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ  Cache Server  จะปรากฏบน “หน้าสถานะ” หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ  Cache Server  จะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>cacheserver</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

จะเกิดอะไรขึ้นหากกระบวนการของเซิร์ฟเวอร์แคชหยุดทำงาน ผลที่ตามมาค่อนข้างไม่รุนแรงนัก Tableau Server จะยังคงทำงานได้ แต่การดำเนินการอาจใช้เวลานานขึ้นเนื่องจากไม่มีผลลัพธ์ที่แคชไว้ เมื่อมีการเรียกใช้การค้นหาซ้ำ เซิร์ฟเวอร์แคชที่รีสตาร์ทจะได้รับการเติมข้อมูลอีกครั้ง จนเพิ่มความเร็วให้กับผู้ใช้ปลายทางได้ในที่สุด ผลก็คือ เซิร์ฟเวอร์แคชไม่มีผลกระทบต่อความพร้อมใช้งาน แต่ก็มันมีผลกระทบต่อสถานการณ์ในด้านประสิทธิภาพต่างๆ ของผู้ใช้ปลายทาง

หากต้องการลดผลกระทบที่มีต่อประสิทธิภาพของผู้ใช้ ให้เรียกใช้กระบวนการประเภทนี้หลายกระบวนการทั่วทั้งคลัสเตอร์ เราขอแนะนำให้คุณติดตั้งอินสแตนซ์เซิร์ฟเวอร์แคชไม่เกินหกรายการ โดยจำกัดให้แต่ละโหนดมีได้ไม่เกินสองรายการ การทดสอบของเราระบุว่าการติดตั้งอินสแตนซ์เซิร์ฟเวอร์แคชมากกว่าหกรายการในการติดตั้ง Tableau Server จะไม่เป็นการช่วยปรับปรุง และอาจส่งผลเสียต่อประสิทธิภาพการทำงานได้

หากบริการเซิร์ฟเวอร์แคชที่หยุดทำงานจะรีสตาร์ทโดยอัตโนมัติ ตราบเท่าที่คอมพิวเตอร์ยังอยู่ในสภาพปกติ กระบวนการเซิร์ฟเวอร์แคชจะเริ่มทำงานใหม่