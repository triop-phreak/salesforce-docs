---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 992d81fbde59893722cc2d92cc092fc51191eeeb8ff8224b73bbc7fd849ee57b
title: กระบวนการเกตเวย์ของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_gateway.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_gateway.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a6d2cd3806dc7edd4a3a33dcb14dfbe222da97911d3367e5598547f92b4ab47a
description: Understand the Tableau Server Gateway process based on Apache web server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กระบวนการเกตเวย์ของ Tableau Server

กระบวนการเกตเวย์ของ Tableau Server คือองค์ประกอบเว็บเซิร์ฟเวอร์ของ Apache (`httpd.exe`) บทบาทของเกตเวย์คือการจัดการคำขอที่ส่งถึงเซิร์ฟเวอร์จากไคลเอ็นต์ทั้งหมด อาทิ Tableau Desktop, อุปกรณ์มือถือ, พร็อกซี, ตัวปรับสมดุลโหลด ฯลฯ

เซิร์ฟเวอร์จะเรียกใช้อินสแตนซ์เดียวของกระบวนการเกตเวย์ คุณจึงไม่สามารถเรียกใช้ได้มากกว่าหนึ่งตัวต่อเครื่อง กระบวนการเกตเวย์มีความสำคัญต่อโหนดที่มีอินสแตนซ์ของ VizQL Server หรือ Vizportal

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">เกตเวย์</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของ Gateway จะแสดงให้เห็นในหน้าสถานะ หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างขึ้นโดยที่เก็บจะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>httpd</code> หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

## การกำหนดพอร์ต

ตามค่าเริ่มต้น กระบวนการเกตเวย์จะรับข้อมูลบนพอร์ต 80 (สำหรับคำขอ HTTP) และ 443 (สำหรับคำขอ SSL) เมื่อคุณติดตั้ง Tableau Server บนคอมพิวเตอร์ ขั้นตอนหนึ่งของการกำหนดค่าเซิร์ฟเวอร์จะตรวจดูว่ามีการเปิดพอร์ตนี้อยู่ในไฟร์วอลล์ของคอมพิวเตอร์ หากคอมพิวเตอร์ใช้กระบวนการอื่นที่ต้องใช้พอร์ต 80 สำหรับ HTTP คุณสามารถเปลี่ยนการกำหนดพอร์ตสำหรับกระบวนการเกตเวย์ได้ระหว่างการติดตั้ง (คุณไม่สามารถเปลี่ยนพอร์ต SSL/HTTPS)

![หมายเลขพอร์ตเกตเวย์เริ่มต้นคือ 80](/tableau/current/th-th/server-linux/th-th/Img/config_setup_gw.png)

หากคุณต้องการตั้งค่าพอร์ต HTTP หลังการติดตั้ง ให้เรียกใช้คำสั่ง TSM ต่อไปนี้ โดยแทนที่ _node_ ด้วยหมายเลขลำดับโหนด (ยกตัวอย่างเช่น `node1`) และ _nn_ คือหมายเลขพอร์ตใหม่:

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

หากคุณกำลังใช้งาน Tableau Server ด้วยเซิร์ฟเวอร์พร็อกซีย้อนกลับ คุณจะต้องกำหนดค่าพอร์ตอื่นๆ และการตั้งค่าที่เกี่ยวข้องกับโฮสต์บน Tableau Server โปรดดู[การกำหนดค่าพร็อกซีและตัวจัดสรรภาระงานสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/proxy.htm)

## ไฟล์บันทึกสำหรับกระบวนการเกตเวย์

กระบวนการเกตเวย์จะสร้างไฟล์บันทึกสองชุด:

- ไฟล์บันทึกของกิจกรรม ชื่อของไฟล์บันทึกเหล่านี้จะอยู่ในรูปแบบ `access._yy_mm_dd_hh_mm_ss_.log.`
- ไฟล์บันทึกข้อผิดพลาด ระบบจะบันทึกข้อผิดพลาดทั้งหมดเป็นไฟล์เดียวชื่อ `error.log`

หากต้องการข้อมูลเพิ่มเติม โปรดดู [สแนปช็อตไฟล์บันทึก (บันทึกแบบเก็บถาวร)](https://help.tableau.com/current/server-linux/th-th/logs_archive.htm)

## กระบวนการเกตเวย์ในคลัสเตอร์

หากมีการกระจายสภาพแวดล้อมเซิร์ฟเวอร์ของคุณไปยังหลายเครื่อง คุณสามารถเรียกใช้กระบวนการเกตเวย์เดียวบนแต่ละโหนดของคลัสเตอร์ได้ สถานการณ์ที่พบได้บ่อยที่สุดสำหรับการเรียกใช้กระบวนการเกตเวย์บนคอมพิวเตอร์หลายเครื่องในคลัสเตอร์คือ คุณมีตัวปรับสมดุลโหลดทางด้านหน้าของคลัสเตอร์ ในสถานการณ์นี้ ตัวปรับสมดุลโหลดจะกระจายคำขอให้กับเกตเวย์ในคลัสเตอร์ หากคุณต้องการให้โหนดออฟไลน์ (ยกตัวอย่างเช่น เพื่อบำรุงรักษาโหนดนั้น) คุณสามารถปิดใช้งานการกำหนดเส้นทางของตัวปรับสมดุลโหลดไปยังเครื่องนั้นได้ เมื่อการบำรุงรักษาเสร็จสิ้น คุณสามารถเปิดใช้งานโหนดบนตัวปรับสมดุลโหลดได้อีกครั้ง

คุณต้องมีกระบวนการเกตเวย์ที่ทำงานบนคอมพิวเตอร์อย่างน้อยหนึ่งเครื่องในคลัสเตอร์ หากคุณลบกระบวนการเกตเวย์ออกจากเซิร์ฟเวอร์หลัก คุณต้องตรวจสอบว่าคอมพิวเตอร์เครื่องอื่นในคลัสเตอร์กำลังเรียกใช้กระบวนการเกตเวย์ คุณต้องตรวจสอบด้วยว่าไคลเอ็นต์สามารถเข้าถึงคอมพิวเตอร์เครื่องนั้นได้

จำเป็นต้องมีอินสแตนซ์ของกระบวนการเกตเวย์บนโหนดที่กำหนดค่าสำหรับหนึ่งในกระบวนการหรือบริการเหล่านี้ VizQL Server, Vizportal หรือ Tableau Prep Flow Authoring.

หากมีการกำหนดค่า Tableau Server ให้ใช้ SSL คุณต้องตรวจสอบว่าใบรับรองสำหรับการสนับสนุน SSL อยู่ในตำแหน่งเดียวกันบนคอมพิวเตอร์แต่ละเครื่องภายในคลัสเตอร์ที่มีกระบวนการเกตเวย์ทำงานอยู่ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการใช้ SSL โปรดดู [กำหนดค่า SSL สำหรับทราฟฟิก HTTP ภายนอกไปยังและจาก Tableau Server](https://help.tableau.com/current/server-linux/th-th/ssl_config.htm)

ในทำนองเดียวกัน หากการติดตั้งเซิร์ฟเวอร์ใช้โลโก้ที่กำหนดเอง โลโก้จะต้องอยู่ในตำแหน่งเดียวกันบนคอมพิวเตอร์ทุกเครื่องที่กำลังเรียกใช้กระบวนการเกตเวย์

หากคุณต้องการเปลี่ยนหมายเลขพอร์ตที่กระบวนการเกตเวย์จะใช้รับข้อมูลตามที่อธิบายไว้ก่อนหน้านี้ คุณสามารถใช้กล่องโต้ตอบการกำหนดค่าหรือเรียกใช้คำสั่งต่อไปนี้กับคอมพิวเตอร์ของผู้ปฏิบัติงานแต่ละเครื่องที่กำลังเรียกใช้กระบวนการเกตเวย์:

tsm topology set-ports --node-name _node_ --port-name gateway:primary --port-value _nn_

## ข้อมูลเพิ่มเติม

[การกำหนดค่าพร็อกซีและตัวจัดสรรภาระงานสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/proxy.htm)

[เพิ่มตัวจัดสรรภาระงาน](https://help.tableau.com/current/server-linux/th-th/distrib_lb.htm)