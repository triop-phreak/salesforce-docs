---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 011012127c250e0dd11934ae1af3266afa8d9f7d6c9b0375a183d1d1f434a0a6
title: "เริ่มต้นใช้งานด่วน: ใช้การจัดการใบอนุญาตตามข้อมูลเข้าสู่ระบบกับ Tableau Server"
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/license_lblm_quick_start.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/license_lblm_quick_start.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c683d1fe29a7636a845943372aa936f150ab862b9a2563554c79bbadd9a99ee
description: Quick start for using login-based license management with Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เริ่มต้นใช้งานด่วน: ใช้การจัดการใบอนุญาตตามข้อมูลเข้าสู่ระบบกับ Tableau Server

คุณสามารถใช้ขั้นตอนต่อไปนี้เพื่อเริ่มใช้งาน การจัดการใบอนุญาตตามการเข้าสู่ระบบ ได้อย่างรวดเร็ว

### ขั้นตอนที่ 1: ติดตั้ง Tableau Server

หากต้องการใช้ การจัดการใบอนุญาตตามการเข้าสู่ระบบ เพื่อเปิดใช้งาน Tableau คุณต้องติดตั้ง Tableau Server เวอร์ชัน 2021.1 หรือใหม่กว่า แล้วเปิดใช้งานด้วยคีย์ผลิตภัณฑ์ที่เปิดใช้งานสำหรับ การจัดการใบอนุญาตตามการเข้าสู่ระบบ การจัดการใบอนุญาตตามการเข้าสู่ระบบ ทำให้ผู้ใช้ Tableau Creator สามารถเข้าสู่ระบบและเปิดใช้งาน Tableau Desktop หรือ Tableau Prep Builder

**หมายเหตุ:** หากคีย์ผลิตภัณฑ์ Tableau Server ของคุณไม่ได้เปิดใช้งานสำหรับ การจัดการใบอนุญาตตามการเข้าสู่ระบบ ในพอร์ทัลลูกค้า Tableau โปรดติดต่อตัวแทนบัญชี Tableau ของคุณ

หัวข้อต่อไปนี้ให้ข้อมูลเพิ่มเติมเกี่ยวกับการติดตั้ง Tableau Server และการใช้ การจัดการใบอนุญาตตามการเข้าสู่ระบบ เพื่อเปิดใช้งาน Tableau Desktop และ Tableau Prep Builder:

- [ติดตั้งและกำหนดค่า Tableau Server](https://help.tableau.com/current/server-linux/th-th/install_config_top.htm)
- [เริ่มต้นใช้งาน Tableau Server บน Linux](https://help.tableau.com/current/server-linux/th-th/get_started_server.htm)

หากต้องการเปลี่ยนการตั้งค่าการกำหนดค่าของ การจัดการใบอนุญาตตามการเข้าสู่ระบบ หรือปิดใช้งาน การจัดการใบอนุญาตตามการเข้าสู่ระบบ บน Tableau Server โปรดดู[เปลี่ยนการตั้งค่าการจัดการใบอนุญาตตามข้อมูลเข้าสู่ระบบ](https://help.tableau.com/current/server-linux/th-th/license_lblm.htm#Step_2)

### ขั้นตอนที่ 2: เพิ่มผู้ใช้ที่ได้รับสิทธิ์ไปยัง Tableau Server

หลังจากคุณเปิดใช้ Tableau Server คุณจะสามารถ[เพิ่มผู้ใช้ที่ได้รับสิทธิ์](https://help.tableau.com/current/server-linux/th-th/users_add.htm) เมื่อเพิ่มผู้ใช้ คุณจะต้องเลือกบทบาทไซต์ให้กับผู้ใช้ดังกล่าว ตัวอย่างเช่น Creator, Explorer หรือผู้ดูแลไซต์ ผู้ใช้ที่ได้เปิดใช้งาน Tableau Desktop หรือ Tableau Prep Builder ต้องได้รับการกำหนดบทบาทในไซต์ให้เป็น Creator (Creator หรือ Creator ผู้ดูแลระบบไซต์) หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับบทบาทในไซต์ โปรดดู[กำหนดบทบาทในไซต์ของผู้ใช้](https://help.tableau.com/current/server-linux/th-th/users_site_roles.htm)

### ขั้นตอนที่ 3: เปิดใช้งาน Tableau Desktop หรือ Tableau Prep Builder

ผู้ใช้ที่เป็น Creator ต้องดาวน์โหลดและติดตั้ง Tableau Desktop และ/หรือ Tableau Prep Builder บนคอมพิวเตอร์ก่อนจึงจะสามารถเปิดใช้งานได้โดยใช้ การจัดการใบอนุญาตตามการเข้าสู่ระบบ หากต้องการข้อมูลเพิ่มเติม โปรดดู[ติดตั้ง Tableau Desktop หรือ Tableau Prep Builder จากอินเทอร์เฟซผู้ใช้](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_download_and_install.htm)

1. เปิดใช้ Tableau Desktop หรือ Tableau Prep Builder
    
    หากนี่เป็นครั้งแรกที่คุณได้เปิดใช้ Tableau Desktop หรือ Tableau Prep Builder คุณมีตัวเลือกในการเริ่มทดลองใช้งาน Tableau Prep Builder ฟรี 14 วัน ดาวน์โหลด Tableau Desktop Free Edition หรือเปิดใช้งาน Tableau
2. คลิกเปิดใช้งาน Tableau
3. บนหน้าจอเปิดใช้งาน Tableau ให้คลิกเปิดใช้งานด้วยการเข้าสู่ระบบเซิร์ฟเวอร์ เพื่อเข้าสู่ระบบและเปิดใช้งาน Tableau โดยใช้ การจัดการใบอนุญาตตามการเข้าสู่ระบบ
4. เมื่อได้รับการแจ้งเตือน โปรดระบุ URL สำหรับ Tableau Server เพื่อลงชื่อเข้าใช้โดยใช้ข้อมูลเข้าสู่ระบบของคุณ
5. หลังจากที่คุณได้รับการตรวจสอบสิทธิ์โดย Tableau Server Tableau Desktop และ/หรือ Tableau Prep Builder จะถูกเปิดใช้งานและพร้อมสำหรับการใช้