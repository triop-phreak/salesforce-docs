---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f7da233fa22615a7db3d803eab5ebcb6cb241db8fb0011972a0a48efd6b87084
title: เซิร์ฟเวอร์ดัชนีและการค้นหา
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_index-and-search.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_index-and-search.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 717f981691f4c76d6e0da7d8dba7691754ef19455a9aad00603213504c9b9d03
description: Understand the Tableau Server Index and Search Server process based on OpenSearch.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เซิร์ฟเวอร์ดัชนีและการค้นหา

กระบวนการของเซิร์ฟเวอร์ดัชนีและการค้นหาของ Tableau Server ที่ใช้ OpenSearch จะจัดการการค้นหา การกรอง การดึงข้อมูล และการแสดงเมตาดาต้าของเนื้อหาได้อย่างรวดเร็วในไซต์ Tableau Server ของคุณ ตั้งแต่ Tableau Server เวอร์ชัน 2023.3 เป็นต้นไป เซิร์ฟเวอร์ดัชนีและการค้นหาจะเข้ามาแทนที่กระบวนการค้นหาและการเรียกดูโดยสิ้นเชิง

## การกำหนดค่าเซิร์ฟเวอร์

เซิร์ฟเวอร์ดัชนีและการค้นหาจะได้รับการติดตั้งโดยอัตโนมัติบนโหนดเริ่มต้น

### การกำหนดค่าในหลายโหนด

หากต้องการกำหนดค่าเซิร์ฟเวอร์ดัชนีและการค้นหาสำหรับความพร้อมใช้งานสูง ให้กำหนดค่ากระบวนการบนหลายโหนด เราขอแนะนำให้คุณกำหนดค่าอินสแตนซ์เซิร์ฟเวอร์ดัชนีและการค้นหาที่เป็นจำนวนคี่ บน Tableau Server Clusters ที่มี 3 โหนดขึ้นไป คุณควรกำหนดค่าเซิร์ฟเวอร์ดัชนีและการค้นหาบนโหนดที่ไม่ซ้ำกันอย่างน้อยสามโหนด

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Index and Search Server</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของ   Index and Search Server จะแสดงให้เห็นบนหน้าสถานะ และสามารถเข้าถึงได้โดยใช้ TSM&nbsp;CLI เพื่อดู หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างขึ้นโดย  Index and Search Server จะอยู่ใน <code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code><code>indexandsearchserver</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

**จะเกิดอะไรขึ้นเมื่อเซิร์ฟเวอร์ดัชนีและการค้นหาหยุดทำงาน**

หากเซิร์ฟเวอร์ดัชนีและการค้นหาทำงานล้มเหลว ผู้ใช้ยังสามารถเข้าสู่ระบบ Tableau Server ได้ อย่างไรก็ตาม ประเภทเนื้อหาที่แตกต่างกัน (เช่น เวิร์กบุ๊ก โปรเจกต์ แหล่งข้อมูล และมุมมอง) จะไม่ปรากฏในหน้าแรก แถบค้นหา หรือหน้าสำรวจ เวิร์กบุ๊กและมุมมองที่มีอยู่ควรยังคงสามารถเข้าถึงได้และทำงานได้อย่างสมบูรณ์หากเข้าถึงจาก URL ที่บุ๊กมาร์กไว้ เนื้อหาจะไม่ได้หายไปจริง แต่ระบบจะไม่แสดงเนื้อหาในผลการค้นหา ระบบจะแสดงเนื้อหาอีกครั้งหลังจากที่เซิร์ฟเวอร์ดัชนีและการค้นหาเริ่มต้นอีกครั้ง เซิร์ฟเวอร์ดัชนีและการค้นหาที่หยุดทำงานจะเริ่มต้นอีกครั้งโดยอัตโนมัติ ตราบเท่าที่คอมพิวเตอร์ยังอยู่ในสภาพปกติ บริการจะเริ่มทำงานใหม่

หากมีการกำหนดค่าเซิร์ฟเวอร์ดัชนีและการค้นหามากกว่าหนึ่งรายการและทำงานบนหลายโหนด หากดำเนินการไม่สำเร็จ คำขอที่ส่งถึงเซิร์ฟเวอร์ดัชนีและการค้นหาที่หยุดทำงานก็จะกลายเป็นคำขอที่ไม่สำเร็จด้วยเช่นกัน แต่ระบบจะส่งคำขอที่ตามมาไปยังอินสแตนซ์เซิร์ฟเวอร์ดัชนีและการค้นหาที่กำลังทำงานอยู่ อินสแตนซ์เซิร์ฟเวอร์ดัชนีและการค้นหาแต่ละรายการจะจัดทำดัชนีในทุกโหนดในคลัสเตอร์ ดังนั้นตราบใดที่อินสแตนซ์เซิร์ฟเวอร์ดัชนีและการค้นหาหนึ่งรายการทำงานอยู่ ระบบจะยังส่งกลับผลลัพธ์ในทุกโหนด

## การปรับแต่งประสิทธิภาพ

ขนาดฮีปของเซิร์ฟเวอร์ดัชนีและการค้นหาสามารถกำหนดค่าได้โดยใช้คำสั่ง `tsm set configuration` ด้วยตัวเลือก `indexandsearchserver.vmopts` หากต้องการข้อมูลเพิ่มเติม โปรดดู [indexandsearchserver.vmopts](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#indexandsearchserver)

## การจัดทำดัชนีขึ้นใหม่

ในระหว่างการกู้คืน กระบวนการกู้คืนจะเริ่มต้นการจัดทำดัชนีเนื้อหาและเนื้อหาภายนอกที่จัดการโดย Tableau Server ขึ้นมาใหม่แบบเต็มรูปแบบ กระบวนการจัดทำดัชนีขึ้นใหม่นี้จะใช้ทรัพยากร CPU ซึ่งอาจสังเกตเห็นได้ในระหว่างการสำรองข้อมูลและคืนค่าข้อมูล