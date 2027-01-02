---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b7a38c409407b8ce176a2649da08bd98c14d11add1bf20a73e3a9b53be39929
title: Tableau Prep Conductor
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/prep_conductor_online_intro.md
canonical_url: https://help.tableau.com/current/online/th-th/prep_conductor_online_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1baa5b01bb6cfb2c228e3c984c53493a318d9e36739a91742e377c88c5963737
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Cloud.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Tableau Prep Conductor

Tableau Prep Conductor ช่วยให้คุณสามารถใช้ประโยชน์จากฟังก์ชันการกำหนดเวลาและการติดตามที่มีอยู่ใน Tableau Cloud เพื่อเรียกใช้โฟลว์ของคุณโดยอัตโนมัติเพื่ออัปเดตเอาต์พุตโฟลว์ Tableau Prep Conductor เป็นส่วนหนึ่งของ Data Management และต้องเปิดใช้งานเพื่อกำหนดเวลาให้โฟลว์ของคุณทำงาน

**หมายเหตุ**: ต้องใช้เฉพาะ Data Management เท่านั้นหากคุณต้องการเรียกใช้โฟลว์ตามกำหนดเวลาหรือตั้งค่าการแจ้งเตือนทางอีเมล คุณไม่จำเป็นต้องมีใบอนุญาต Data Management ในการเผยแพร่โฟลว์และเรียกใช้โฟลว์ด้วยตนเองบนเว็บ ในฐานะ Creator คุณยังสามารถสร้างและแก้ไขโฟลว์โดยตรงบนเซิร์ฟเวอร์ของคุณได้ด้วย หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการเขียนโฟลว์บนเว็บ โปรดดู [Tableau Prep บนเว็บ](https://help.tableau.com/current/online/th-th/prep_web_auth.htm)

โฟลว์ที่สร้างใน Tableau Prep Builder ต้องได้รับการเผยแพร่ไปยัง Tableau Cloud ก่อนจึงจะสามารถกำหนดเวลาเพื่อเรียกใช้ได้ การเผยแพร่โฟลว์คล้ายกับการเผยแพร่แหล่งข้อมูลและเวิร์กบุ๊ก คุณสามารถทำไฟล์ต่างๆ เป็นแพ็กเกจได้ด้วยโฟลว์ หรือระบุการเชื่อมต่อโดยตรงกับแหล่งข้อมูล เพื่ออัปเดตอินพุตของโฟลว์เมื่อข้อมูลเปลี่ยนแปลง หากโฟลว์ของคุณเชื่อมต่อกับฐานข้อมูล ให้ระบุประเภทการตรวจสอบสิทธิ์ และตั้งค่าข้อมูลเข้าสู่ระบบเพื่อเข้าถึงข้อมูล

คุณยังสามารถเผยแพร่โฟลว์เพื่อแชร์กับผู้อื่นหรือเพื่อทำการแก้ไขต่อบนเว็บได้ ตัวอย่างเช่น เผยแพร่โฟลว์ที่ยังไม่สมบูรณ์ไปยัง Tableau Cloud แล้วเปิดโฟลว์บนเว็บในโหมดแก้ไขเพื่อดำเนินการต่อไป คุณยังสามารถสร้างโฟลว์ที่มีเฉพาะขั้นตอนอินพุต (ที่ได้รับการกำหนดค่าอย่างเหมาะสม) และแชร์กับเพื่อนร่วมงานที่สามารถดาวน์โหลดโฟลว์ไปยังคอมพิวเตอร์ของตน และสร้างและเผยแพร่โฟลว์ของตนเองได้

สำหรับโฟลว์ที่จะเรียกใช้ จะต้องมีขั้นตอนเอาต์พุต และไม่มีข้อผิดพลาดหรือฟีเจอร์ที่เข้ากันไม่ได้ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการเผยแพร่โฟลว์ โปรดดู [เผยแพร่โฟลว์ไปยัง Tableau Server หรือ Tableau Cloud](https://help.tableau.com/current/prep/th-th/prep_conductor_publish_flow.htm) หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับความเข้ากันไม่ โปรดดู [ความเข้ากันได้ของเวอร์ชันกับ Tableau Prep](https://help.tableau.com/current/prep/th-th/prep_conductor_compatibility.htm)

ตารางต่อไปนี้แสดงฟีเจอร์การจัดการโฟลว์ที่มีและไม่มีการเปิดใช้งาน Data Management และ Tableau Prep Conductor

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span> ที่เปิดใช้งาน Tableau Prep Conductor</th><th>ไม่มี <span class="mc-variable Variables.DM_sku variable">Data Management</span></th></tr><tr><td><ul><li><p>ดูและตรวจสอบรายละเอียดเกี่ยวกับโฟลว์ของคุณ รวมถึงกิจกรรมล่าสุดในหน้า<span class="uicontrol">เนื้อหา</span></p></li><li>แก้ไขโฟลว์ของคุณ (ตั้งแต่ในเวอร์ชัน 2020.4)</li><li><p>ดูผลลัพธ์ของการเรียกใช้โฟลว์และข้อผิดพลาดใดๆ ในแท็บ<span class="uicontrol">ประวัติการเรียกใช้</span></p></li><li><p>ใช้<span class="uicontrol">มุมมองของการดูแลระบบ</span>เพื่อตรวจสอบเซิร์ฟเวอร์และกิจกรรมของไซต์ รวมถึงมุมมองใหม่ที่ติดตามประวัติประสิทธิภาพของโฟลว์</p></li><li><p>เรียกใช้โฟลว์โดยใช้ REST API</p></li><li><p>ดูการแจ้งเตือนโดยละเอียดสำหรับการเรียกใช้โฟลว์ที่ล้มเหลว</p></li><li><p>ตั้งค่าการแจ้งเตือนทางอีเมลเพื่อส่งอีเมลไปยังเจ้าของโฟลว์ เพื่อแจ้งให้ทราบเมื่อการเรียกใช้โฟลว์ไม่สำเร็จและสาเหตุ</p><p>หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการตั้งค่าการแจ้งเตือน โปรดดู<a href="https://help.tableau.com/current/online/th-th/prep_conductor_monitor_flow.htm">เฝ้าติดตามประสิทธิภาพของโฟลว์และประสิทธิภาพการทำงาน</a></p></li></ul></td><td><ul><li><p>ดูรายละเอียดเกี่ยวกับโฟลว์ของคุณ รวมถึงกิจกรรมล่าสุดในหน้า<span class="uicontrol">เนื้อหา</span></p></li><li><p>แก้ไขโฟลว์ของคุณ (ตั้งแต่ในเวอร์ชัน 2020.4)</p></li><li><p>ดูและแก้ไขการเชื่อมต่อของคุณที่แท็บ <span class="uicontrol">การเชื่อมต่อ</span></p></li></ul></td></tr></tbody></table>

## การเปิดใช้งาน Tableau Prep Conductor บน Tableau Cloud

หลังจากที่ซื้อและให้สิทธิ์อนุญาต Data Management คุณต้องเปิดใช้งาน Prep Conductor บน Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู[](https://help.tableau.com/current/online/th-th/prep_conductor_configure_online)[เปิดใช้งาน Tableau Prep Conductor บนเว็บไซต์ Tableau Cloud ของคุณ](https://help.tableau.com/current/online/th-th/prep_conductor_configure_online.htm) และ [สิทธิ์อนุญาต Data Management](https://help.tableau.com/current/online/th-th/dm_license.htm)

## บทความอื่นๆ ในส่วนนี้