---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e6a061b728e417b47dc62d8b9ddc2d2a7abafb0d137a6da98ae5987810279bd4
title: เปิดใช้งาน Tableau Prep Conductor บนเว็บไซต์ Tableau Cloud ของคุณ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/prep_conductor_configure_online.md
canonical_url: https://help.tableau.com/current/online/th-th/prep_conductor_configure_online.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4afda648f4869306120ec38402c9b48141589d8bb22859f6d0c77b43959f8069
description: Verify Tableau Prep Conductor is enabled on your Tableau Cloud site.
products:
  - Tableau Prep
  - Tableau Data Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เปิดใช้งาน Tableau Prep Conductor บนเว็บไซต์ Tableau Cloud ของคุณ

Prep Conductor จะเปิดใช้งานโดยอัตโนมัติบนไซต์ Tableau Cloud หลังจากที่คุณซื้อ Data Management หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีซื้อ Data Management โปรดติดต่อผู้จัดการบัญชีของคุณ

## ตรวจสอบว่า Tableau Prep Conductor เปิดใช้งานอยู่

1. จาก Tableau Prep Builder ให้เข้าสู่ระบบ Tableau Cloud โดยเลือก **Server** >**เข้าสู่ระบบ**
    
    หากคุณตั้งค่าไซต์ของคุณให้ใช้การตรวจสอบสิทธิ์ของ Tableau ให้ป้อนชื่อผู้ใช้ของคุณ (ที่อยู่อีเมล) และรหัสผ่านที่คุณใช้กับ Tableau Cloud แล้วจึงคลิกเข้าสู่ระบบ หากเปิดใช้งานการยืนยันตัวตนแบบหลายปัจจัย (MFA) ด้วยการยืนยันตัวตนของ Tableau ระบบจะแจ้งเตือนให้คุณตรวจสอบยืนยันตัวตนของคุณโดยใช้การตรวจสอบยืนยันที่คุณเลือกในระหว่างขั้นตอนการลงทะเบียนใช้ MFA หากคุณเข้าสู่ระบบ Tableau Cloud หรือลงทะเบียน MFA เป็นครั้งแรก โปรดดู[ลงทะเบียนใช้การตรวจสอบสิทธิ์หลายปัจจัย](https://help.tableau.com/current/online/th-th/to_signin.htm#mfa_register_user)
    
    หลังจากที่ตรวจสอบข้อมูลประจำตัวแล้ว ระบบจะพาคุณไปที่ไซต์
2. เปิดลำดับงานของคุณ
3. ตรวจสอบดูว่ามีแท็บ**งานที่กำหนดเวลาไว้**หรือไม่ หากมีแท็บ แสดงว่า Prep Conductor มีการเปิดใช้งาน