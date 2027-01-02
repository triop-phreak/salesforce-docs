---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9d52152c596a782c31c090157b68fe6241c27812ef1584d15ea7de56f96d7cc1
title: ล้างรหัสผ่านการเชื่อมต่อข้อมูลที่บันทึกไว้
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 80b1017a1c3c5c730fc5ae984ecec9c2c228aef19db2fb8155fe385c5c8945dd
description: Clear saved data connection passwords for all Tableau Server users.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ล้างรหัสผ่านการเชื่อมต่อข้อมูลที่บันทึกไว้

ในฐานะผู้ดูแลเซิร์ฟเวอร์ หากคุณเปิดให้ผู้ใช้สามารถบันทึกรหัสผ่านแหล่งข้อมูลได้ ผู้ใช้เซิร์ฟเวอร์จะสามารถบันทึกรหัสผ่านแหล่งข้อมูลได้ในการเยี่ยมชมหลายครั้งและหลายเบราว์เซอร์ เพื่อไม่ให้ระบบแจ้งให้กรอกข้อมูลเข้าสู่ระบบทุกครั้งที่เชื่อมต่อกับแหล่งข้อมูล

คุณสามารถรีเซ็ตรหัสผ่านแหล่งข้อมูลสำหรับผู้ใช้ Tableau Server ทั้งหมดได้ การดำเนินการนี้จะบังคับให้ผู้ใช้เข้าสู่ระบบแหล่งข้อมูลในครั้งถัดไปที่เยี่ยมชมมุมมองที่ต้องตรวจสอบสิทธิ์ฐานข้อมูล ผู้ใช้เซิร์ฟเวอร์ยังสามารถล้างรหัสผ่านการเชื่อมต่อข้อมูลที่บันทึกไว้ของตนเองได้โดยใช้หน้า[ค่ากำหนดของผู้ใช้](https://help.tableau.com/current/pro/desktop/th-th/useracct.htm)

### วิธีการล้างรหัสผ่านการเชื่อมต่อข้อมูลที่บันทึกไว้สำหรับผู้ใช้เซิร์ฟเวอร์ทั้งหมด:

1. ในเซิร์ฟเวอร์ไซต์เดียว ให้คลิกการตั้งค่า \> ทั่วไป ในเซิร์ฟเวอร์หลายไซต์ ให้เลือกไซต์ทั้งหมด แล้วจึงคลิกการตั้งค่า > ทั่วไป
    
    ![แท็บทั่วไปของหน้าการตั้งค่าไซต์ Tableau](/tableau/current/th-th/server-linux/th-th/Img/maintenance1a.png)
2. ในส่วนข้อมูลเข้าสู่ระบบที่บันทึกไว้ ให้คลิกล้างข้อมูลเข้าสู่ระบบที่บันทึกไว้ทั้งหมด
    
    ![การตั้งค่าข้อมูลเข้าสู่ระบบที่บันทึกไว้พร้อมปุ่มสำหรับล้างข้อมูลเข้าสู่ระบบที่บันทึกไว้ทั้งหมดที่ไฮไลต์](/tableau/current/th-th/server-linux/th-th/Img/maintenance5.png)