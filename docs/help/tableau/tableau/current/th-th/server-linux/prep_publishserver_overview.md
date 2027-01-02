---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94a702f51e3de6c844261de499499037c482d285dbc06dd969b099f9bf3794cc
title: Tableau Prep Conductor
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/prep_publishserver_overview.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/prep_publishserver_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 56f9f7213e166a63642b363f243fa35c1a358fd25d5976a970c3ae80d74be338
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Server.
products:
  - Tableau Prep
  - Tableau Server
  - Tableau Data Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor ช่วยให้คุณสามารถใช้ประโยชน์จากฟังก์ชันการกำหนดเวลาและการติดตามที่มีอยู่ใน Tableau Server เพื่อเรียกใช้โฟลว์ของคุณโดยอัตโนมัติเพื่ออัปเดตเอาต์พุตโฟลว์ Tableau Prep Conductor เป็นส่วนหนึ่งของ Tableau Data Management ที่เปิดตัวใน Tableau Server เวอร์ชัน 2019.1 และต้องเปิดใช้งานเพื่อกำหนดการเรียกใช้งานลำดับงานของคุณ

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับกระบวนการของ Tableau Prep Conductor บน Tableau Server โปรดดู [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/th-th/server_process_prep_conductor.htm)

**หมายเหตุ**: ตั้งแต่เวอร์ชัน 2020.4 เป็นต้นไป จำเป็นต้องมีใบอนุญาต Data Management เพื่อเรียกใช้โฟลว์ตามกำหนดเวลาและเมื่อใช้ REST API เพื่อเรียกใช้โฟลว์  
ไม่จำเป็นต้องใช้ Data Management เพื่อเผยแพร่และเรียกใช้โฟลว์บนเว็บด้วยตนเองอีกต่อไป รวมถึงการสร้างและแก้ไขโฟลว์โดยตรงในเซิร์ฟเวอร์ของคุณ หากคุณเป็น Creator  

โฟลว์ที่สร้างใน Tableau Prep Builder ต้องได้รับการเผยแพร่ไปยัง Tableau Server ก่อนจึงจะสามารถกำหนดเวลาเพื่อเรียกใช้ได้

การเผยแพร่ลำดับงานมีความใกล้เคียงกับการเผยแพร่แหล่งข้อมูลและเวิร์กบุ๊กด้วย Tableau Desktop คุณสามารถทำไฟล์ต่างๆ เป็นแพ็กเกจได้ด้วยโฟลว์ หรือระบุการเชื่อมต่อโดยตรงกับแหล่งข้อมูล เพื่ออัปเดตอินพุตของโฟลว์เมื่อข้อมูลเปลี่ยนแปลง หากโฟลว์ของคุณเชื่อมต่อกับฐานข้อมูล ให้ระบุประเภทการตรวจสอบสิทธิ์ และตั้งค่าข้อมูลเข้าสู่ระบบเพื่อเข้าถึงข้อมูล

คุณยังสามารถเผยแพร่โฟลว์เพื่อแชร์กับผู้อื่นหรือเพื่อทำการแก้ไขต่อบนเว็บได้ ตัวอย่างเช่น เผยแพร่โฟลว์ที่ยังไม่สมบูรณ์ไปยัง Tableau Server แล้วเปิดโฟลว์บนเว็บในโหมดแก้ไขเพื่อดำเนินการต่อไป คุณยังสามารถสร้างโฟลว์ที่มีเฉพาะขั้นตอนอินพุต (ที่ได้รับการกำหนดค่าอย่างเหมาะสม) และแชร์กับเพื่อนร่วมงานที่สามารถดาวน์โหลดโฟลว์ไปยังคอมพิวเตอร์ของตน และสร้างและเผยแพร่โฟลว์ของตนเองได้

สำหรับโฟลว์ที่จะเรียกใช้ จะต้องมีขั้นตอนเอาต์พุต และไม่มีข้อผิดพลาดหรือฟีเจอร์ที่เข้ากันไม่ได้ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการเผยแพร่โฟลว์ โปรดดู [เผยแพร่โฟลว์ไปยัง Tableau Server หรือ Tableau Cloud](https://help.tableau.com/current/prep/th-th/prep_conductor_publish_flow.htm) หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับความเข้ากันไม่ โปรดดู [ความเข้ากันได้ของเวอร์ชันกับ Tableau Prep](https://help.tableau.com/current/prep/th-th/prep_conductor_compatibility.htm)

การติดตามการทำงานของลำดับงานของคุณนั้นง่ายดาย หากลำดับงานล้มเหลวในการเรียกใช้เนื่องจากข้อผิดพลาด เช่น การคำนวณไม่ถูกต้อง หรือการเชื่อมต่อล้มเหลว คุณสามารถแก้ไขข้อผิดพลาดนั้นได้ใน Tableau Server โดยตรง คุณสามารถแก้ไขการเชื่อมต่อหรือแก้ไขลำดับงานเพื่อแก้ไขข้อผิดพลาดดังกล่าว จากนั้นเผยแพร่มันใหม่เพื่อทำงานต่อได้เลย

ตารางต่อไปนี้แสดงฟีเจอร์การจัดการโฟลว์ที่มีและไม่มีการเปิดใช้งาน Data Management และ Tableau Prep Conductor

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span> ที่เปิดใช้งาน Tableau Prep Conductor</th><th>ไม่มี <span class="mc-variable Variables.DM_sku variable">Data Management</span></th></tr><tr><td><ul><li><p>ดูและตรวจสอบรายละเอียดเกี่ยวกับโฟลว์ของคุณ รวมถึงกิจกรรมล่าสุดในหน้า<span class="uicontrol">เนื้อหา</span></p></li><li><p>แก้ไขโฟลว์ของคุณ (ตั้งแต่ในเวอร์ชัน 2020.4)</p></li><li><p>ดูผลลัพธ์ของการเรียกใช้โฟลว์และข้อผิดพลาดใดๆ ในแท็บ<span class="uicontrol">ประวัติการเรียกใช้</span></p></li><li><p>ใช้<span class="uicontrol">มุมมองของการดูแลระบบ</span>เพื่อตรวจสอบเซิร์ฟเวอร์และกิจกรรมของไซต์ รวมถึงมุมมองใหม่ที่ติดตามประวัติประสิทธิภาพของโฟลว์</p></li><li><p>เรียกใช้โฟลว์โดยใช้ REST API</p></li><li><p>ดูการแจ้งเตือนโดยละเอียดสำหรับการเรียกใช้โฟลว์ที่ล้มเหลว</p></li><li><p>ตั้งค่าการแจ้งเตือนทางอีเมลเพื่อส่งอีเมลไปยังเจ้าของโฟลว์ เพื่อแจ้งให้ทราบเมื่อการเรียกใช้โฟลว์ไม่สำเร็จและสาเหตุ</p><p>หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการตั้งค่าการแจ้งเตือน โปรดดู<a href="https://help.tableau.com/current/server/th-th/prep_conductor_monitor_flow.htm">เฝ้าติดตามสถานะของโฟลว์และประสิทธิภาพ</a></p></li></ul></td><td><ul><li><p>ดูรายละเอียดเกี่ยวกับโฟลว์ของคุณ รวมถึงกิจกรรมล่าสุดในหน้า<span class="uicontrol">เนื้อหา</span></p></li><li><p>แก้ไขโฟลว์ของคุณ (ตั้งแต่ในเวอร์ชัน 2020.4)</p></li><li><p>ดูและแก้ไขการเชื่อมต่อของคุณที่แท็บ <span class="uicontrol">การเชื่อมต่อ</span></p></li></ul></td></tr></tbody></table>

## เปิดใช้งาน Tableau Prep Conductor บน Tableau Server

ก่อนที่คุณจะสามารถเริ่มเผยแพร่ลำดับงานไปยัง Tableau Server ของคุณได้ มีการตั้งค่าระดับเซิร์ฟเวอร์และระดับไซต์ที่คุณต้องกำหนดค่าหรือตรวจสอบความถูกต้องเพื่อเตรียมให้ Tableau Server ของคุณพร้อมสำหรับการอนุญาตเผยแพร่ การตั้งกำหนดการ และการติดตามลำดับงาน

ศึกษาหัวข้อต่อไปนี้เพื่อทำความเข้าใจการให้สิทธิอนุญาต Tableau Prep Conductor และเรียนรู้วิธีการเปิดใช้งาน Tableau Prep Conductor

- [เปิดใช้งานและกำหนดค่า Tableau Prep Conductor บน Tableau Server](https://help.tableau.com/current/server-linux/th-th/prep_conductor_config_server_overview.htm) หมายถึง หัวข้อนี้จะมีคำแนะนำถึงวิธีการเปิดใช้งานและกำหนดค่า Tableau Prep Conductor และเตรียมให้ Tableau Server ของคุณพร้อมสำหรับการอนุญาตเผยแพร่ การตั้งกำหนดการ การจัดการ และคงไว้ซึ่งลำดับงาน
- [สิทธิ์อนุญาต Data Management](https://help.tableau.com/current/server-linux/th-th/dm_license.htm)

## บทความอื่นๆ ในส่วนนี้