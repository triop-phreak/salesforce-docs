---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1953e7cbc74c1e5820f3ffc839d6b622df3200cfae1f7e5738c7dcc4a5a7fd6c
title: ตรวจสอบความถูกต้องของการติดตั้ง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/validate_install_linux.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/validate_install_linux.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a4ef002c938b7150725d043bc991f1558f2d8747b701b6f95791b0c497cebce
description: Validate a Tableau Server installation on Linux using the PostgreSQL driver.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตรวจสอบความถูกต้องของการติดตั้ง

หากต้องการตรวจสอบว่า Tableau Server ได้รับการติดตั้งและทำงานอย่างถูกต้องหรือไม่ และตรวจสอบมุมมองสำหรับการดูแลระบบในตัว คุณต้องติดตั้งไดรเวอร์ PostgreSQL

## ข้อกำหนดเบื้องต้น

ก่อนดำเนินการตามขั้นตอนในหัวข้อนี้ ให้ปฏิบัติตามข้อกำหนดเบื้องต้นต่อไปนี้ตามที่ระบุไว้ใน[ติดตั้งและกำหนดค่า Tableau Server](https://help.tableau.com/current/server-linux/th-th/install_config_top.htm) ดังนี้

- [ติดตั้งและเริ่มต้น TSM](https://help.tableau.com/current/server-linux/th-th/setup.htm)
- [เปิดใช้งานและลงทะเบียน Tableau Server](https://help.tableau.com/current/server-linux/th-th/activate.htm)
- [กำหนดการตั้งค่าโหนดเริ่มต้น](https://help.tableau.com/current/server-linux/th-th/config_general.htm)
- [เพิ่มบัญชีผู้ดุแลระบบ](https://help.tableau.com/current/server-linux/th-th/startup.htm)

## ติดตั้งไดรเวอร์ PostgreSQL และตรวจสอบความถูกต้องของการติดตั้ง

หากต้องการตรวจสอบความถูกต้องของการติดตั้ง ให้ทำดังนี้

1. ดาวน์โหลดไดรเวอร์ PostgreSQL จาก[หน้าดาวน์โหลดไดรเวอร์](https://www.tableau.com/th-th/support/drivers)
2. คัดลอกไฟล์ .jar ไปยังโฟลเดอร์นี้ (คุณอาจต้องสร้างไฟล์ด้วยตนเอง): `/opt/tableau/tableau_driver/jdbc`
3. รีสตาร์ท TSM:
    
    `tsm restart`
4. หากต้องการยืนยันว่ามีการติดตั้งไดรเวอร์จริง ให้ไปที่[มุมมองสำหรับการดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/adminview.htm) ใน Tableau Server