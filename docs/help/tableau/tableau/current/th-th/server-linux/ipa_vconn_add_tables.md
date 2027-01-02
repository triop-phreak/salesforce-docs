---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 342a99a69edf40e39db52c04e287ad206014676c31ea7690fa9c428cb994996d
title: เพิ่มตารางไปยังการเชื่อมต่อ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ipa_vconn_add_tables.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ipa_vconn_add_tables.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9b6fc353981c068f61a8c8efa36318a0ffbc077766eb0e096381c38cc96dd73f
description: Quick help on adding tables to a virtual connection and setting table mode.
products:
  - Tableau Data Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เพิ่มตารางไปยังการเชื่อมต่อ

บนแท็บตาราง:

เพิ่มตารางไปยังการเชื่อมต่อ

**เพิ่มตาราง**

เลือกตัวเลือก:

- ในด้านซ้าย ในส่วน**ตาราง** ให้ดับเบิลคลิกชื่อตารางหรือเลือกและลากไปยังแผง**ตาราง**ทางด้านขวา รวมตารางการให้สิทธิ์ หากใช้
- เลือก ![ปุ่ม SQL แบบปรับแต่งเองใหม่](/tableau/current/th-th/server-linux/th-th/Img/ipa_New_Custom_SQL_btn.png) เพื่อสร้างสคีมาตารางที่กำหนดเอง หรือเลือกแปลงเป็น SQL แบบปรับแต่งเองในตารางที่มีอยู่และใช้เป็นจุดเริ่มต้นสำหรับ SQL แบบปรับแต่งเอง

เลือก ![ไอคอนรีเฟรชข้อมูลบนแถบเครื่องมือเครื่องมือแก้ไขการเชื่อมต่อเสมือน](/tableau/current/th-th/server-linux/th-th/Img/ipa_vconns_refresh_icon.png) เพื่อรับข้อมูลล่าสุดจากฐานข้อมูลสำหรับการเชื่อมต่อทั้งหมด

**ดูและแก้ไขรายละเอียดตาราง**

1. เลือกตารางในแท็บตาราง
2. ในส่วนรายละเอียดตาราง ให้เลือกค่าคอลัมน์เพื่อทำการแก้ไข เช่น ซ่อนหรือเปลี่ยนชื่อคอลัมน์ หรือเปลี่ยนประเภทข้อมูล

เลือกโหมดสดหรือโหมดการแยกข้อมูลสำหรับตาราง

ตั้งค่าแต่ละตารางเป็นโหมดสดหรือโหมดการแยกข้อมูล:

- สดเท่านั้น\- สืบค้นจากฐานข้อมูลโดยตรง (แบบสดคือค่าเริ่มต้น)
- การแยกข้อมูลเท่านั้น\- แยกข้อมูลและบันทึกลงใน Tableau

ใต้ “ตาราง” ให้เลือกตารางหรือตารางที่คุณต้องการเปลี่ยนโหมดและเลือกการดำเนินการ และเปลี่ยนเป็นสดหรือเปลี่ยนเป็นสการแยกข้อมูล

- เลือกสร้างการแยกข้อมูลที่รอดำเนินการเพื่อสร้างการแยกข้อมูล หรือรีเฟรชการแยกข้อมูลทั้งหมดเพื่อรีเฟรชหลังการสร้าง
- เลือกเมนูการดำเนินการของตาราง (...) > การตั้งค่าการแยกข้อมูลเพื่อกำหนดค่าการแยกข้อมูลสำหรับการรีเฟรชแบบเพิ่มหน่วย
- กำหนดเวลาการรีเฟรชการแยกข้อมูลบนหน้าการเชื่อมต่อแบบเสมือนได้หลังจากที่คุณเผยแพร่การเชื่อมต่อ  
    [อ่านหัวข้อการกำหนดเวลาการแยกข้อมูล](https://help.tableau.com/current/server-linux/th-th/dm_vconn_extract.htm)

ตั้งค่าสถานะการมองเห็นตาราง

ใช้การสลับการมองเห็นเพื่อแสดงหรือซ่อนตารางจากผู้ใช้

![เครื่องหมายถูกหมายถึงแสดง](/tableau/current/th-th/server-linux/th-th/Img/ipa_vconn_check_mark_show.png) ผู้ใช้สามารถดูข้อมูลตารางได้ สร้างนโยบายเพื่อควบคุมข้อมูลที่ผู้ใช้สามารถมองเห็นได้ (มองเห็นได้คือค่าเริ่มต้น)

![เครื่องหมายกากบาทหมายถึงซ่อน](/tableau/current/th-th/server-linux/th-th/Img/ipa_vconn_x_hide.png) ผู้ใช้ไม่สามารถดูข้อมูลตารางได้ คุณสามารถใช้ตารางที่ซ่อนอยู่ในนโยบายข้อมูลเป็นตารางการให้สิทธิ์ได้

ดูรายละเอียดตาราง

เลือกตารางที่ด้านบนของแท็บตารางเพื่อดูรายละเอียดด้านล่าง

สลับข้อมูลตารางที่เห็นโดยใช้ไอคอนเหล่านี้

![ไอคอนแท็กหมายถึงประเภทข้อมูลคอลัมน์](/tableau/current/th-th/server-linux/th-th/Img/ipa_Tag_16px_medium.png) ประเภทข้อมูลของแต่ละคอลัมน์

![ไอคอนตารางหมายถึงข้อมูลตัวอย่างคอลัมน์](/tableau/current/th-th/server-linux/th-th/Img/ipa_Table_16px_medium.png) ตัวอย่างข้อมูลของแต่ละคอลัมน์

![ไอคอนโปรไฟล์หมายถึงช่วงของค่าคอลัมน์](/tableau/current/th-th/server-linux/th-th/Img/ipa_Panes_show_16px_medium.png) ช่วงของค่าในฮิสโตแกรมของแต่ละคอลัมน์ที่เลือก

**คลิปสั้นๆ**: ดูรายละเอียดตารางของคุณ

Your browser does not support the video tag.

ดูคีย์ที่ลิงก์โดยการเลือก ![ไอคอนตาราง](/tableau/current/th-th/server-linux/th-th/Img/ipa_Table_16px_medium.png) เพื่อดูว่าคอลัมน์ใดที่ลิงก์กับตารางอื่น คีย์ที่ลิงก์จะแสดงเมื่อฐานข้อมูลมีข้อมูลคีย์หลักและคีย์นอกเท่านั้น

เผยแพร่การเชื่อมต่อและตั้งค่าสิทธิ์

### บันทึกฉบับร่างหรือเผยแพร่การเชื่อมต่อ

การเชื่อมต่อของคุณจะบันทึกเป็นฉบับร่างโดยอัตโนมัติขณะที่คุณทำงาน บันทึกฉบับร่างด้วยตนเองได้โดยคลิก ![ไอคอนบันทึก](/tableau/current/th-th/server-linux/th-th/Img/ipa_Save_16px_medium.png)

หากต้องการแชร์การเชื่อมต่อแบบเสมือนใหม่กับผู้ใช้รายอื่น คุณต้องเผยแพร่การเชื่อมต่อดังกล่าว

1. คลิก ![ปุ่มเผยแพร่](/tableau/current/th-th/server-linux/th-th/Img/ipa_vconn_publish_btn.png) ที่มุมขวาบนของเครื่องมือแก้ไข
2. พิมพ์ชื่อการเชื่อมต่อลงในฟิลด์ชื่อ
3. เลือกโปรเจกต์ที่จะบันทึกการเชื่อมต่อ
4. คลิก ![ปุ่มเผยแพร่](/tableau/current/th-th/server-linux/th-th/Img/ipa_vconn_publish_btn.png)

เมื่อแก้ไขการเชื่อมต่อที่มีอยู่ การเชื่อมต่อจะยังพร้อมใช้งานสำหรับผู้ใช้ในสถานะที่เผยแพร่อยู่ในปัจจุบัน

- หากต้องการบันทึกการอัปเดตฉบับร่าง ให้คลิก ![ไอคอนบันทึก](/tableau/current/th-th/server-linux/th-th/Img/ipa_Save_16px_medium.png)
- หากต้องการเปิดการเชื่อมต่อที่อัปเดตให้ผู้ใช้ได้ใช้งาน ให้คลิก ![ปุ่มเผยแพร่](/tableau/current/th-th/server-linux/th-th/Img/ipa_vconn_publish_btn.png)

### กำหนดสิทธิ์ให้ผู้อื่นใช้การเชื่อมต่อได้

คุณได้เผยแพร่การเชื่อมต่อแล้ว และพร้อมจะให้ผู้อื่นได้ใช้ด้วย ซึ่งทำได้โดยกำหนดความสามารถในการเชื่อมต่อเป็นอนุญาต

1. ไปที่การเชื่อมต่อแบบเสมือน
2. เปิดเมนูการดำเนินการ (...) และคลิกสิทธิ์
3. เลือกช่องใต้ไอคอนเชื่อมต่อเพื่ออนุญาตการเชื่อมต่อให้ผู้ใช้ทุกราย
    
    ![ช่องทำเครื่องหมายความสามารถในการเชื่อมต่อในส่วนกฎของสิทธิ์](/tableau/current/th-th/server-linux/th-th/Img/ipa_vconn_connect_capability.png)
4. คลิกบันทึก

[อ่านหัวข้อการเผยแพร่และสิทธิ์](https://help.tableau.com/current/server-linux/th-th/dm_vconn_publish_save.htm)

[อ่านหัวข้อการเชื่อมต่อแบบเสมือน](https://help.tableau.com/current/server-linux/th-th/dm_vconn_create_conn.htm)

## งานที่เกี่ยวข้อง

[เกี่ยวกับเครื่องมือแก้ไขการเชื่อมต่อเสมือน](https://help.tableau.com/current/server-linux/th-th/ipa_vconn_about_editor.htm)

[เกี่ยวกับนโยบายข้อมูล](https://help.tableau.com/current/server-linux/th-th/ipa_vconn_about_data_policy.htm)

[สร้างและทดสอบนโยบายข้อมูล](https://help.tableau.com/current/server-linux/th-th/ipa_vconn_create_data_policy.htm)

ไม่พบสิ่งที่คุณต้องการใช่หรือไม่

ไปที่เว็บไซต์เพื่อดู[ความช่วยเหลือของ Tableau ทั้งหมด](https://www.tableau.com/th-th/support/help)