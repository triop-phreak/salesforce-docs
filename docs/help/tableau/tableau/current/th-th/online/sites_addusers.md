---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 20a1db2e4fe111f086defae371226bbeecea510fbcdb74bfe069a34856a1967a
title: เพิ่มผู้ใช้ไปยังไซต์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/sites_addusers.md
canonical_url: https://help.tableau.com/current/online/th-th/sites_addusers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8c322d85c4f5be6440df0d4fcfdb5552cb188c4bbf94b58625530376b244111d
description: Add users to a Tableau Cloud site individually or via CSV import.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เพิ่มผู้ใช้ไปยังไซต์

ทุกคนที่ต้องการเข้าถึง Tableau Cloud ไม่ว่าจะค้นดู เผยแพร่ แก้ไขเนื้อหา หรือดูแลไซต์จะต้องได้รับการเพิ่มเป็นผู้ใช้ ผู้ดูแลระบบมีตัวเลือกในการเพิ่มผู้ใช้ดังต่อไปนี้

- ป้อนชื่อผู้ใช้ของผู้ใช้ (ที่อยู่อีเมล) เป็นรายบุคคล
- [นำเข้าผู้ใช้](https://help.tableau.com/current/online/th-th/users_import.htm) ผ่านไฟล์ CSV ที่คุณสร้างโดยใช้ [คู่มือไฟล์นำเข้า CSV](https://help.tableau.com/current/online/th-th/csvguidelines.htm)

หัวข้อนี้มีไว้สำหรับผู้ดูแลไซต์และอธิบายวิธีการเพิ่มผู้ใช้ในระดับไซต์ สำหรับผู้ดูแลระบบคลาวด์ที่เพิ่มผู้ใช้ใน Tableau Cloud Manager โปรดดู[จัดการผู้ใช้ด้วย Tableau Cloud Manager](https://help.tableau.com/current/online/th-th/cloud_manager_users.htm)

### เพิ่มผู้ใช้

1. เมื่อคุณเข้าสู่ระบบไซต์ Tableau Cloud แล้ว ให้เลือก **ผู้ใช้**
2. บนหน้าของผู้ใช้ ให้คลิกเพิ่มผู้ใช้ แล้วคลิกเพิ่มผู้ใช้ตามชื่อผู้ใช้
    
    ![](/tableau/current/th-th/online/th-th/Img/users_add_online.png)
3. เลือกวิธีการตรวจสอบสิทธิ์ที่คุณต้องการให้ผู้ใช้ที่นำเข้าใช้เข้าสู่ระบบ Tableau Cloud หากไม่มีการกำหนดค่าการตรวจสอบสิทธิ์บนไซต์ ผู้ใช้ที่นำเข้าจะได้รับการกำหนด Tableau โดยใช้วิธีการตรวจสอบสิทธิ์แบบ MFA
    
    **หมายเหตุ:** คุณสามารถไปที่หน้าของผู้ใช้เพื่อเปลี่ยนประเภทการตรวจสอบสิทธิ์ของผู้ใช้ได้ทุกเมื่อหลังจากที่คุณเพิ่มผู้ใช้
4. ในกล่องข้อความ**ป้อนชื่อผู้ใช้** ให้ป้อนชื่อผู้ใช้ของผู้ใช้ (ในรูปแบบที่อยู่อีเมล) หากคุณเพิ่มผู้ใช้มากกว่าหนึ่งราย ให้แยกชื่อผู้ใช้แต่ละรายด้วยเครื่องหมายอัฒภาค
    
    ตัวอย่างเช่น _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. เลือกบทบาทในไซต์จากรายการดรอปดาวน์ เพื่อกำหนดบทบาทในไซต์นั้นให้กับผู้ใช้ทั้งหมดที่คุณกำลังเพิ่ม
    
    สำหรับนิยามของบทบาทในไซต์ ให้ดูที่ [กำหนดบทบาทในไซต์ของผู้ใช้](https://help.tableau.com/current/online/th-th/users_site_roles.htm)
6. คลิก เพิ่มผู้ใช้

หากชื่อผู้ใช้ของผู้ใช้ใหม่เชื่อมโยงกับบัญชีบน tableau.com แล้ว ผู้ใช้จะได้รับแจ้งให้เข้าสู่ระบบโดยใช้ที่อยู่อีเมลและรหัสผ่านที่มีอยู่สำหรับบัญชีนั้น

หากชื่อผู้ใช้ของผู้ใช้ใหม่ยังไม่ได้เชื่อมโยงกับบัญชีบน tableau.com ผู้ใช้จะได้รับแจ้งให้ระบุชื่อและนามสกุลและรหัสผ่าน

จนกว่าผู้ใช้จะระบุค่าเหล่านี้ รายการในรายชื่อผู้ใช้ Tableau Cloud จะแสดงที่อยู่อีเมลที่นำหน้าด้วยจุด ตัวอย่าง:

`.snguyen@example.com`

หลังจากที่ผู้ใช้เข้าสู่ระบบ รายการจะได้รับการอัปเดตเพื่อแสดงชื่อเต็ม ตัวอย่าง:

`Susan Nguyen`