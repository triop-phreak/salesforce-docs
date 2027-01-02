---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 91fff138bb0866dc862d594802947d650cf7027e24b0129dc30fc25dd1c7c39e
title: Tableau Server VizData Service
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_vizdata-service.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_vizdata-service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0092ff2050505b85cf29e8228f6e26b2bab64e3f308b5e4a663042aad4340885
description: Understand the Tableau Server VizData Service for published data sources.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Tableau Server VizData Service

VizData Service (vizdataservice) เป็นบริการใหม่ที่จัดการการเชื่อมต่อไปยังแหล่งข้อมูลที่เผยแพร่บน Tableau Server การค้นหาเวิร์กบุ๊กทั้งหมดไปยังแหล่งข้อมูลที่เผยแพร่บน Tableau Server จะได้รับการประมวลผลโดยบริการ VizData การค้นหาโฟลว์ของ Prep และแค็ตตาล็อกข้อมูลจะได้รับการจัดการโดยเซิร์ฟเวอร์ข้อมูล

เพื่อให้แน่ใจว่า VizData Service มีความพร้อมใช้งานสูง ให้กำหนดค่ากระบวนการ VizData Service หนึ่งกระบวนการหรือมากกว่านั้นบนโหนดหลายโหนดในคลัสเตอร์ Tableau Server

**หมายเหตุ:** ตั้งแต่ 3.2.2024 เป็นต้นไป จำเป็นต้องมี VizData Service อย่างน้อยหนึ่งอินสแตนซ์สำหรับการติดตั้ง Tableau Server

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> VizData Service</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของกระบวนการ  VizData Service จะปรากฏบน “หน้าสถานะ” หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ  VizData Service จะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>vizdataservice</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

จะเกิดอะไรขึ้นหาก VizData Service ดำเนินการไม่สำเร็จ คำขอไปยังแหล่งข้อมูลที่เผยแพร่ซึ่งกำลังจัดการโดยอินสแตนซ์นั้นจะล้มเหลว (ไม่สามารถแสดงมุมมองเวิร์กบุ๊กได้) แต่คำขอต่อมาจะถูกส่งไปยังอินสแตนซ์ VizData Service อื่นที่กำลังทำงานอยู่ สมมติว่าโหนดที่มี VizData Service ที่ดำเนินการไม่สำเร็จยังคงทำงานอยู่ กระบวนการที่ดำเนินการไม่สำเร็จจะรีสตาร์ทโดยอัตโนมัติโดย Tableau Server

`control_vizdataservice_node*.log` ประกอบไปด้วยข้อมูลเกี่ยวกับบริการที่กำลังจะเริ่มขึ้นและมีการเปิดใช้งาน

`vizdataservice_node*.log` มีข้อผิดพลาดหรือปัญหาที่พบ

VizData Service จะแทนที่ส่วนหนึ่งของปริมาณการรับส่งข้อมูลไคลเอ็นต์จากเซิร์ฟเวอร์ข้อมูลไปยัง VizData Service เมื่อไคลเอ็นต์ค้นหาและเชื่อมต่อกับแหล่งข้อมูลที่เผยแพร่บน Tableau Server หากกระบวนการ VizData Service ล้มเหลว แบบสอบถามที่รันผ่านบริการ VizData ก็จะล้มเหลว เวิร์กบุ๊กจะสูญเสียความสามารถในการค้นหาหรือเชื่อมต่อกับแหล่งข้อมูลที่เผยแพร่

### คำแนะนำ

เราขอแนะนำให้คุณกำหนดค่าอินสแตนซ์ของ VizData Service บนโหนดที่มีอินสแตนซ์เดียวกันกับ Data Server และเปิดใช้งานทั้งสองบริการบนโหนดเพื่อให้และจัดการการเชื่อมต่อสำหรับเผยแพร่แหล่งข้อมูลบน Tableau Server สำหรับไคลเอ็นต์ต่างๆ

เราขอแนะนำให้กำหนดค่าอินสแตนซ์ของ VizData Service ในแต่ละโหนดที่ปรับใช้บริการประสานงาน บริการเหล่านี้จะร่วมกันให้และจัดการการเชื่อมต่อกับแหล่งข้อมูลที่เผยแพร่บน Tableau Server การเพิ่มอินสแตนซ์ของ VizData Service เพิ่มเติมไปยังโหนดอื่นทำให้เกิดกระบวนการที่ซ้ำกันมากขึ้นและลดโอกาสที่เวิร์กบุ๊กจะหยุดทำงานจากโหนด VizData Service

ท้ายที่สุด VizData Service จะเข้ามาแทนที่ Data Server ในแง่ของการเชื่อมต่อกับแหล่งข้อมูลที่เผยแพร่บน Tableau Server ในระหว่างนี้จะยังคงทำงานร่วมกับบริการ Data Server เพื่อความเข้ากันได้แบบย้อนหลัง