---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d11615a409d26b008de60dc2698f7093520ae2d03eb5ac44dc562cd8f979e13d
title: การใช้ตัวถอนการติดตั้งอินเทอร์เฟซผู้ใช้
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/desktopdeploy/desktop_deploy_uninstall_ui.md
canonical_url: https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_uninstall_ui.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c90f5ad1e121659fbf4d552fcb1c94463ff3dd2cff399f1035622c19ab3e8e58
description: Uninstall Tableau Desktop or Prep Builder using the user interface uninstaller.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Public
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การใช้ตัวถอนการติดตั้งอินเทอร์เฟซผู้ใช้

คอมพิวเตอร์ของคุณสามารถติดตั้ง Tableau Desktop และ Tableau Prep Builder ได้หลายเวอร์ชัน หากต้องการนำเวอร์ชันเก่าออกหรือต้องการล้างการติดตั้งด้วยการตั้งค่าเริ่มต้น คุณสามารถนำผลิตภัณฑ์ออกทั้งหมด รวมถึงการกำหนดค่า สถานะของแอปพลิเคชันที่บันทึกไว้ และไฟล์ตัวอย่าง

**Windows**

1. ไปที่ แผงควบคุม > โปรแกรม > โปรแกรมและฟีเจอร์
2. จากรายการโปรแกรม คลิกขวาที่ผลิตภัณฑ์ของ Tableau แล้วเลือกถอนการติดตั้ง/เปลี่ยนแปลง
3. จากเมนู “แก้ไขการตั้งค่า” เลือกถอนการติดตั้ง
4. ไปที่ C:/Program Files/Tableau
5. ลบโฟลเดอร์ Tableau <version\> สำหรับเวอร์ชันผลิตภัณฑ์ของ Tableau ที่ต้องการถอนการติดตั้ง

**Mac**

1. ลบแอปพลิเคชัน Tableau จากโฟลเดอร์ “แอปพลิเคชัน”
2. จากโฟลเดอร์ Documents ให้ลบที่เก็บใน Tableau ของฉัน อย่าลืมเก็บรักษาไฟล์ที่ผู้ใช้สร้าง คุณยังลบ “ที่เก็บใน Tableau ของฉัน” ได้อีกวิธีหนึ่ง โดยเปลี่ยนชื่อโฟลเดอร์ เช่น: _ที่เก็บใน Tableau ของฉัน สำรอง_
3. จาก “การกำหนดค่า” ในโฟลเดอร์ Library ให้ลบไฟล์ทั้งหมดที่มีชื่อขึ้นต้นด้วย com.tableau
4. จาก “สถานะของแอปพลิเคชันที่บันทึกไว้” ในโฟลเดอร์ Library ให้ลบไฟล์ทั้งหมดที่มีชื่อขึ้นต้นด้วย com.tableau

บน Mac จะมีบางโฟลเดอร์ที่ถูกซ่อนไว้

- หากต้องการแสดงโฟลเดอร์ที่ถูกซ่อน ให้กด Command+Shift+จุด
- วิธีไปยังโฟลเดอร์ที่ถูกซ่อน
    1. ​​ใน Finder ให้เลือก ไป > ไปที่โฟลเดอร์... (Command+Shift+G)
    2. ในกล่องโต้ตอบ ให้พิมพ์ชื่อโฟลเดอร์ เช่น ~/Library/Preferences

> ปุ่ม ~ เป็นทางลัดไปยังไดเรกทอรีหน้าแรกของผู้ใช้ปัจจุบัน ซึ่งอยู่ที่ /Users/<_username_\> หากมีผู้ใช้หลายรายที่ใช้ Tableau Desktop หรือ Tableau Prep บนคอมพิวเตอร์ที่ได้รับผลกระทบ ให้ทำซ้ำขั้นตอนที่ 2 ถึง 4 สำหรับผู้ใช้แต่ละราย