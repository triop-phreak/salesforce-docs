---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c16b259ae6ccf0972875818d7b2d52c28d907af53a9e2dc6119f4635a916a783
title: เปิดใช้บัญชีบริการ “เรียกใช้งานในฐานะ” เพื่อทำหน้าที่เป็นระบบปฏิบัติการ
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/runas_os.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/runas_os.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6de4dc4186f9225baeb8546b957feee5ff5d21487527691829615bbad6240a47
description: Enable the Run As service account to act as the operating system for Kerberos delegation.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เปิดใช้บัญชีบริการ “เรียกใช้งานในฐานะ” เพื่อทำหน้าที่เป็นระบบปฏิบัติการ

หากต้องการใช้การมอบหมาย Kerberos กับ Tableau Server คุณต้องกำหนดค่าบัญชีบริการ “เรียกใช้งานในฐานะ” ให้ทำหน้าที่เป็นระบบปฏิบัติการบนโหนด Tableau Server แต่ละโหนด

1. เลือกเริ่ม > แผงควบคุม > เครื่องมือผู้ดูแลระบบ > นโยบายด้านความปลอดภัยภายในบนคอมพิวเตอร์ที่เรียกใช้ Tableau Server
2. ในหน้าต่าง “นโยบายการรักษาความปลอดภัยในเครื่อง” ให้ขยายนโยบายในเครื่องและคลิกการมอบหมายสิทธิ์ของผู้ใช้ จากนั้นคลิกขวาที่ทำหน้าที่เป็นส่วนหนึ่งของระบบปฏิบัติการและเลือกพร็อพเพอร์ตี้
    
    ![หน้าต่างนโยบายความปลอดภัยในพื้นที่จะแสดงการตั้งค่าการกำหนดสิทธิผู้ใช้ โดยมีการไฮไลต์การตั้งค่า 'ดำเนินการเป็นส่วนหนึ่งของระบบปฏิบัติการ'](/tableau/next/th-th/server/th-th/Img/runas_os.png)
3. ในหน้าต่างพร็อพเพอร์ตี้ “ทำหน้าที่เป็นส่วนหนึ่งของระบบปฏิบัติการ” ให้คลิกเพิ่มผู้ใช้หรือกลุ่ม
4. พิมพ์ `<domain>\<username>` สำหรับบัญชีบริการ “เรียกใช้งานในฐานะ” ของ Tableau Server (เช่น `MYCOMPANY\tableau_server`) แล้วคลิกตรวจสอบชื่อ
5. เมื่อมีการแก้ไขบัญชีอย่างถูกต้อง ระบบจะขีดเส้นใต้ไว้ คลิกตกลง
6. คลิกตกลงเพื่อปิดหน้าต่าง “นโยบายการรักษาความปลอดภัยในเครื่อง”