---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fa7654810328b922933f93552f08f9b78955560894f47db900aa3cd921eb4090
title: ล้างรหัสผ่านการเชื่อมต่อข้อมูลที่บันทึกไว้
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/maintenance_clearpw.md
canonical_url: https://help.tableau.com/current/server/th-th/maintenance_clearpw.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 25886a0e23b90df9e47796cde7be63a6918b5a83d4bb8288da69045ffcaff7c5
description: Clear saved data connection passwords for all Tableau Server users.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ล้างรหัสผ่านการเชื่อมต่อข้อมูลที่บันทึกไว้

ในฐานะผู้ดูแลเซิร์ฟเวอร์ หากคุณเปิดให้ผู้ใช้สามารถบันทึกรหัสผ่านแหล่งข้อมูลได้ ผู้ใช้เซิร์ฟเวอร์จะสามารถบันทึกรหัสผ่านแหล่งข้อมูลได้ในการเยี่ยมชมหลายครั้งและหลายเบราว์เซอร์ เพื่อไม่ให้ระบบแจ้งให้กรอกข้อมูลเข้าสู่ระบบทุกครั้งที่เชื่อมต่อกับแหล่งข้อมูล

คุณสามารถรีเซ็ตรหัสผ่านแหล่งข้อมูลสำหรับผู้ใช้ Tableau Server ทั้งหมดได้ การดำเนินการนี้จะบังคับให้ผู้ใช้เข้าสู่ระบบแหล่งข้อมูลในครั้งถัดไปที่เยี่ยมชมมุมมองที่ต้องตรวจสอบสิทธิ์ฐานข้อมูล ผู้ใช้เซิร์ฟเวอร์ยังสามารถล้างรหัสผ่านการเชื่อมต่อข้อมูลที่บันทึกไว้ของตนเองได้โดยใช้หน้า[ค่ากำหนดของผู้ใช้](https://help.tableau.com/current/pro/desktop/th-th/useracct.htm)

### วิธีการล้างรหัสผ่านการเชื่อมต่อข้อมูลที่บันทึกไว้สำหรับผู้ใช้เซิร์ฟเวอร์ทั้งหมด:

1. ในเซิร์ฟเวอร์ไซต์เดียว ให้คลิกการตั้งค่า \> ทั่วไป ในเซิร์ฟเวอร์หลายไซต์ ให้เลือกไซต์ทั้งหมด แล้วจึงคลิกการตั้งค่า > ทั่วไป
    
    ![แท็บทั่วไปของหน้าการตั้งค่าไซต์ Tableau](/tableau/current/th-th/server/th-th/Img/maintenance1a.png)
2. ในส่วนข้อมูลเข้าสู่ระบบที่บันทึกไว้ ให้คลิกล้างข้อมูลเข้าสู่ระบบที่บันทึกไว้ทั้งหมด
    
    ![การตั้งค่าข้อมูลเข้าสู่ระบบที่บันทึกไว้พร้อมปุ่มสำหรับล้างข้อมูลเข้าสู่ระบบที่บันทึกไว้ทั้งหมดที่ไฮไลต์](/tableau/current/th-th/server/th-th/Img/maintenance5.png)