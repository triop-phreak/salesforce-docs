---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4e4b0437f73b90e9f27a4317b69372f791db5fe495185b297433d9820e52c5b
title: สร้างและทดสอบนโยบายข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ipa_vconn_create_data_policy.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ipa_vconn_create_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2fc65a07979c34860b77db491473d603127470c122d232c02933e57205a89365
description: Quick help on creating and testing data policies in a virtual connection.
products:
  - Tableau Data Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างและทดสอบนโยบายข้อมูล

ใช้นโยบายข้อมูลเพื่อกรองข้อมูลในมุมมอง แหล่งข้อมูล หรือโฟลว์ใดๆ ที่ใช้การเชื่อมต่อเสมือน ใช้คอลัมน์ในตารางนโยบายหรือตารางการให้สิทธิ์เพื่อกรองข้อมูลเฉพาะสิ่งที่ผู้ใช้ควรเห็นเท่านั้น

- **ตารางนโยบาย** - ตารางที่กรองแล้ว
- **คอลัมน์นโยบาย** - คอลัมน์ที่ใช้เพื่อกรองข้อมูล
- **ตารางการให้สิทธิ์** - ตารางที่ประกอบด้วยคอลัมน์ที่คุณสามารถใช้กรองข้อมูล ใช้เมื่อตารางนโยบายไม่มีคอลัมน์นโยบาย

เพิ่มตารางเข้าในนโยบาย

วิธีการสร้างนโยบาย

1. คลิก ![ปุ่มสร้างนโยบายใหม่](/tableau/current/th-th/server-linux/th-th/Img/ipa_Create_New_Policy_btn.png)
2. คลิกชื่อตามค่าเริ่มต้นบนแท็บเพื่อเปลี่ยนชื่อนโยบาย
3. ดับเบิลคลิกที่ชื่อตารางในแผงด้านซ้ายเพื่อเพิ่มตารางเข้าในนโยบายข้อมูล

[อ่านหัวข้อเต็ม](https://help.tableau.com/current/server-linux/th-th/dm_vconn_create_conn.htm#select-tables-to-include-in-the-connection)

แมปคอลัมน์ตาราง

สำหรับตารางนโยบายแต่ละตาราง ให้แมปคอลัมน์ในตารางนโยบายเป็นคอลัมน์นโยบายหรือตารางการให้สิทธิ์

### แมปกับคอลัมน์นโยบาย

1. คลิก ![ปุ่มเพิ่มคอลัมน์ลงในแผนที่](/tableau/current/th-th/server-linux/th-th/Img/ipa_vconn_add_col_map_btn.png) เพื่อเพิ่มคอลัมน์อย่างน้อยหนึ่งคอลัมน์ที่จะใช้กรองข้อมูล
2. ตั้งชื่อคอลัมน์ของนโยบาย คุณจะใช้ชื่อนี้ในเงื่อนไขของนโยบาย
3. สำหรับนโยบายข้อมูลแต่ละนโยบาย ให้ใช้เมนูดร็อปดาวน์เพื่อเลือกคอลัมน์ตารางที่แมปกับคอลัมน์นโยบาย
4. ทำซ้ำกระบวนการนี้ตามจำนวนคอลัมน์ของนโยบายที่คุณต้องการใช้ในเงื่อนไขของนโยบาย

**คลิปด่วน:** แมปคอลัมน์ตารางกับคอลัมน์นโยบายแล้วเขียนเงื่อนไขนโยบายให้นโยบายข้อมูลที่กรองใบแจ้งหนี้ตามพนักงานขาย

Your browser does not support the video tag.

[อ่านหัวข้อเต็ม](https://help.tableau.com/current/server-linux/th-th/dm_vconn_create_rlspolicy.htm#filter-with-a-policy-column-from-a-policy-table)

### แมปกับตารางการให้สิทธิ์

1. เลือกตารางการให้สิทธิ์ ลากไปทางขวาแล้วปล่อยลงบนตารางเพิ่มเป็นการให้สิทธิ์ คุณสามารถใช้ตารางจากการเชื่อมต่อหรือฐานข้อมูลใดก็ได้เป็นตารางการให้สิทธิ์ส่วนกลางที่รักษาความปลอดภัยของตารางในฐานข้อมูลอื่นๆ จำนวนมาก
2. สำหรับตารางนโยบายแต่ละตาราง ให้คลิกเมนูดรอปดาวน์และเลือกคอลัมน์ที่จะแมปตารางนโยบายกับตารางการให้สิทธิ์

**คลิปด่วน:** แมปตารางการให้สิทธิ์ (ที่มีคอลัมน์ EmployeeId และ Full Name) กับคอลัมน์ตารางนโยบายแล้วเขียนเงื่อนไขนโยบายให้นโยบายข้อมูล

Your browser does not support the video tag.

[อ่านหัวข้อเต็ม](https://help.tableau.com/current/server-linux/th-th/dm_vconn_create_rlspolicy.htm#filter-with-policy-column-from-an-entitlement-table)

เขียนเงื่อนไขของนโยบาย

เงื่อนไขนโยบายคือการคำนวณที่มักใช้ฟังก์ชันผู้ใช้เพื่อกำหนดการเข้าถึงในระดับแถว เพิ่มเติมเกี่ยวกับ[ฟังก์ชันผู้ใช้](https://help.tableau.com/current/pro/desktop/th-th/functions_functions_user.htm)ในความช่วยเหลือออนไลน์

เงื่อนไขของนโยบาย:

- ต้องมีอยู่ในนโยบายข้อมูล
- ต้องประเมินเป็นจริงหรือเท็จ
- แสดงแถวเมื่อเงื่อนไขของนโยบายเป็น TRUE

ตัวอย่าง:

`FULLNAME() = [EmployeeName]`

[อ่านหัวข้อเต็ม](https://help.tableau.com/current/server-linux/th-th/dm_vconn_create_rlspolicy.htm#write-a-policy-condition)

ทดสอบนโยบายข้อมูลของคุณโดยใช้ “ดูตัวอย่างในฐานะผู้ใช้”

ทดสอบนโยบายของคุณเพื่อดูข้อมูลที่ผู้ใช้จะเห็นและรับรองว่านโยบายของคุณทำงานตามที่คาดเอาไว้

1. เลือกตาราง
2. ในส่วนรายละเอียดตาราง ให้เลือก ![ฟิลด์ทำเครื่องหมายที่ระบุว่า "ใช้นโยบายแล้ว"](/tableau/current/th-th/server-linux/th-th/Img/ipa_vconns_with_policy_applied.png)
3. คลิกแสดงตัวอย่างในฐานะผู้ใช้ แล้วเลือกกลุ่ม (ไม่บังคับ) และผู้ใช้
4. ตรวจสอบในรายละเอียดตารางว่านโยบายแสดงข้อมูลที่ถูกต้องสำหรับผู้ใช้รายนั้น
5. ทำซ้ำสำหรับผู้ใช้รายอื่นตามความจำเป็น

[อ่านหัวข้อเต็ม](https://help.tableau.com/current/server-linux/th-th/dm_vconn_test_preview.htm)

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

## งานที่เกี่ยวข้อง

[เกี่ยวกับเครื่องมือแก้ไขการเชื่อมต่อเสมือน](https://help.tableau.com/current/server-linux/th-th/ipa_vconn_about_editor.htm)

[เพิ่มตารางไปยังการเชื่อมต่อ](https://help.tableau.com/current/server-linux/th-th/ipa_vconn_add_tables.htm)

[เกี่ยวกับนโยบายข้อมูล](https://help.tableau.com/current/server-linux/th-th/ipa_vconn_about_data_policy.htm)

ไม่พบสิ่งที่คุณต้องการใช่หรือไม่

ไปที่เว็บไซต์เพื่อดู[ความช่วยเหลือของ Tableau ทั้งหมด](https://www.tableau.com/th-th/support/help)