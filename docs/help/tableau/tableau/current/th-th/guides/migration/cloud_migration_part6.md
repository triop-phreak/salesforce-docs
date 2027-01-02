---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e13eaae6ad3a47f99a7763eb629d38b49bd3821d88114535831016c096d52b20
title: เพิ่มผู้ใช้ที่เหลือไปยัง Tableau Cloud
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/guides/migration/cloud_migration_part6.md
canonical_url: https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part6.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26d3c064952087ec3269ac882cc5493bd082967bdcfcf23cd49b080273bc2c75
description: คุณอยู่ในคู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud คู่มือนี้อธิบายวิธีการย้ายการปรับใช้ Tableau Server ด้วยตนเองโดยมีผู้ใช้น้อยกว่า 100 คนไปยัง Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เพิ่มผู้ใช้ที่เหลือไปยัง Tableau Cloud

คุณอยู่ใน[คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm) คู่มือนี้อธิบายวิธีการย้ายการปรับใช้ Tableau Server ด้วยตนเองโดยมีผู้ใช้น้อยกว่า 100 คนไปยัง Tableau Cloud

เมื่อคุณย้ายเนื้อหาทั้งหมดและตั้งค่าโปรเจกต์ กลุ่ม และสิทธิ์แล้ว คุณจะเพิ่มผู้ใช้ที่เหลือ (หรือทั้งหมด) ได้

หัวข้อนี้จะอธิบายวิธีการเพิ่มผู้ใช้ภายในไซต์ หากต้องการเพิ่มหรือลบผู้ใช้และแก้ไขบทบาทในไซต์ในหลายๆ ไซต์ ผู้ดูแลระบบคลาวด์สามารถใช้ Tableau Cloud Manager ได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[จัดการผู้ใช้ด้วย Tableau Cloud Manager](https://help.tableau.com/current/online/th-th/cloud_manager_users.htm)

## เพิ่มผู้ใช้

ทันทีที่เพิ่มผู้ใช้ ผู้ใช้จะสามารถเข้าถึงเนื้อหาได้ ตรวจสอบให้แน่ใจว่าได้ทำตามขั้นตอนใน[กำหนดค่าสิทธิ์และการเข้าถึงเนื้อหาสำหรับผู้ใช้ที่ถูกย้าย](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part5.htm)ก่อนที่จะเพิ่มผู้ใช้

เราขอแนะนำให้เรียนรู้เกี่ยวกับบทบาทในไซต์ผู้ใช้ก่อนที่จะย้ายไปยัง Tableau Cloud โปรดดู[กำหนดบทบาทในไซต์ของผู้ใช้](https://help.tableau.com/current/online/th-th/users_site_roles.htm)

คุณสามารถเพิ่มผู้ใช้ด้วยตนเองตามที่แสดงด้านล่าง หากคุณมีผู้ใช้จำนวนมากและต้องการนำเข้าเป็นชุดด้วยไฟล์ CSV โปรดดู[นำเข้าผู้ใช้](https://help.tableau.com/current/online/th-th/users_import.htm)

### เพิ่มผู้ใช้ด้วยตนเอง

1. เมื่อคุณเข้าสู่ระบบไซต์ Tableau Server แล้ว ให้เลือก **ผู้ใช้**
2. บนหน้าของผู้ใช้ ให้คลิกเพิ่มผู้ใช้ แล้วคลิกเพิ่มผู้ใช้ตามชื่อผู้ใช้
    
    ![](/tableau/current/th-th/guides/migration/th-th/Img/users_add_online.png)
3. เลือกวิธีการตรวจสอบสิทธิ์ที่คุณต้องการให้ผู้ใช้ที่นำเข้าใช้เข้าสู่ระบบ Tableau Cloud หากไม่มีการกำหนดค่าการตรวจสอบสิทธิ์บนไซต์ ผู้ใช้ที่นำเข้าจะได้รับการกำหนด Tableau โดยใช้วิธีการตรวจสอบสิทธิ์แบบ MFA
    
    **หมายเหตุ:** คุณสามารถไปที่หน้าของผู้ใช้เพื่อเปลี่ยนประเภทการตรวจสอบสิทธิ์ของผู้ใช้ได้ทุกเมื่อหลังจากที่คุณเพิ่มผู้ใช้
4. ในกล่องข้อความ**ป้อนชื่อผู้ใช้** ให้ป้อนชื่อผู้ใช้ของผู้ใช้ (ในรูปแบบที่อยู่อีเมล) หากคุณเพิ่มผู้ใช้มากกว่าหนึ่งราย ให้แยกชื่อผู้ใช้แต่ละรายด้วยเครื่องหมายอัฒภาค
    
    ตัวอย่างเช่น _tdavis@example.com; jjohnson@example.com; hwilson@example.com_
5. เลือกบทบาทในไซต์จากรายการดรอปดาวน์ เพื่อกำหนดบทบาทในไซต์นั้นให้กับผู้ใช้ทั้งหมดที่คุณกำลังเพิ่ม
    
    สำหรับนิยามของบทบาทในไซต์ ให้ดูที่ [กำหนดบทบาทในไซต์ของผู้ใช้](https://help.tableau.com/current/online/th-th/users_site_roles.htm)
6. คลิก เพิ่มผู้ใช้

หากชื่อผู้ใช้ของผู้ใช้ใหม่เชื่อมโยงกับบัญชีบน tableau.com แล้ว ผู้ใช้จะได้รับแจ้งให้เข้าสู่ระบบโดยใช้ที่อยู่อีเมลและรหัสผ่านที่มีอยู่สำหรับบัญชีนั้น

หากชื่อผู้ใช้ของผู้ใช้ใหม่ยังไม่ได้เชื่อมโยงกับบัญชีบน tableau.com ผู้ใช้จะได้รับแจ้งให้ระบุชื่อและนามสกุลและรหัสผ่าน

จนกว่าผู้ใช้จะระบุค่าเหล่านี้ รายการในรายชื่อผู้ใช้ Tableau Server จะแสดงที่อยู่อีเมลที่นำหน้าด้วยจุด ตัวอย่าง:

`.snguyen@example.com`

หลังจากที่ผู้ใช้เข้าสู่ระบบ รายการจะได้รับการอัปเดตเพื่อแสดงชื่อเต็ม ตัวอย่าง:

`Susan Nguyen`

## เวิร์กโฟลว์การย้ายข้อมูล

คู่มือนี้จัดทำขึ้นตามกระบวนการทีละขั้นตอนสำหรับการย้ายข้อมูลไปยัง Tableau Cloud:

1. [วางแผนการย้ายข้อมูลของคุณ](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part1.htm)
2. [สร้างและกำหนดค่าไซต์ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part2.htm)
3. [ย้ายการเชื่อมต่อแบบเสมือน](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part2-5.htm)
4. [ย้ายแหล่งข้อมูล เวิร์กบุ๊ก และโฟลว์ของ Prep ไปยัง Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part3.htm)
5. [สร้างกำหนดเวลารีเฟรชใหม่สำหรับ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part4.htm)
6. [กำหนดค่าสิทธิ์และการเข้าถึงเนื้อหาสำหรับผู้ใช้ที่ถูกย้าย](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part5.htm)
7. **คุณอยู่ที่นี่**: เพิ่มผู้ใช้ไปยัง Tableau Cloud
8. [รายการตรวจสอบการย้ายผู้ใช้ปลายทาง](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part7.htm)