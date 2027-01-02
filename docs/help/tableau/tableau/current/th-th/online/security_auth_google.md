---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d43146cd997b5427b1c400cbe15046b5c6bd2f0de55c657a4bfca47d4fa21b26
title: การตรวจสอบสิทธิ์ของ Google
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/security_auth_google.md
canonical_url: https://help.tableau.com/current/online/th-th/security_auth_google.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f02a23a62036e0036d913156a26c2523795f8fb6626597aaf54cfdf57649aa03
description: Enable Google accounts for single sign-on to Tableau Cloud using OpenID Connect.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การตรวจสอบสิทธิ์ของ Google

หากองค์กรของคุณใช้ Google คุณสามารถเปิดใช้งาน Tableau Cloud หรือ TCM เพื่อใช้บัญชี Google สำหรับการลงชื่อเพียงครั้งเดียว (SSO) ด้วยการตรวจสอบสิทธิ์หลายปัจจัย (MFA) โดยใช้ OpenID Connect Tableau รองรับการตรวจสอบสิทธิ์ของ Google เป็นประเภทการตรวจสอบสิทธิ์ เมื่อคุณเปิดใช้งานการตรวจสอบสิทธิ์ของ Google ผู้ใช้จะไปยังหน้าเข้าสู่ระบบของ Google เพื่อป้อนข้อมูลเข้าสู่ระบบของตนซึ่ง Google จะจัดเก็บและจัดการ

## กำหนดค่าประเภทการตรวจสอบสิทธิ์

หากองค์กรของคุณใช้ Google อยู่แล้ว การตั้งค่าประเภทการตรวจสอบสิทธิ์เป็น Google ใน Tableau Cloud หรือ TCM

**สำหรับ Tableau Cloud**

1. ลงชื่อเข้าใช้ Tableau Cloud ในฐานะผู้ดูแลไซต์
2. เลือกการตั้งค่า > การตรวจสอบสิทธิ์ คลิกที่ปุ่มการกำหนดค่าใหม่และเลือก Google จากรายการดรอปดาวน์การตรวจสอบสิทธิ์
    
    **หมายเหตุ:** หากไม่มี Google อยู่ในรายการตัวเลือกที่พร้อมใช้งาน แสดงว่าการตรวจสอบสิทธิ์ของ Google ได้เปิดใช้งานสำหรับไซต์ของคุณแล้ว
3. ป้อนชื่อสำหรับการกำหนดค่า แล้วคลิกบันทึกการเปลี่ยนแปลง
    
    ![](/tableau/current/th-th/online/th-th/Img/to_site_auth_google.png)
    
    **หมายเหตุ:** การกำหนดค่าที่สร้างก่อนเดือนมกราคม 2025 (Tableau 2024.3) ไม่สามารถเปลี่ยนชื่อได้
4. เพิ่มผู้ใช้ใหม่ (หรืออัปเดตผู้ใช้ก่อนหน้านี้) เพื่อใช้ Google เป็นประเภทการตรวจสอบสิทธิ์ที่กำหนดค่าไว้
    
    - หากต้องการเพิ่มผู้ใช้ ดู[เพิ่มผู้ใช้ไปยังไซต์](https://help.tableau.com/current/online/th-th/sites_addusers.htm)
    - หากต้องการอัปเดตวิธีการตรวจสอบสิทธิ์ของผู้ใช้ โปรดดู[กำหนดประเภทการตรวจสอบสิทธิ์ผู้ใช้](https://help.tableau.com/current/online/th-th/users_set_auth_type.htm)

**สำหรับ TCM**

1. เข้าสู่ระบบ TCM ในฐานะผู้ดูแลระบบคลาวด์
2. เลือกการตั้งค่า > การตรวจสอบสิทธิ์ และเลือกช่องทำเครื่องหมายเปิดใช้งานวิธีการตรวจสอบสิทธิ์เพิ่มเติม
3. จากเมนูดรอปดาวน์การตรวจสอบสิทธิ์ ให้เลือก Google
4. เพิ่มผู้ใช้ใหม่ (หรืออัปเดตผู้ใช้ก่อนหน้านี้) เพื่อใช้ Google เป็นประเภทการตรวจสอบสิทธิ์ที่กำหนดค่าไว้
    
    - หากต้องการเพิ่มผู้ใช้ โปรดดู[จัดการผู้ใช้ด้วย Tableau Cloud Manager](https://help.tableau.com/current/online/th-th/cloud_manager_users.htm)
    - หากต้องการอัปเดตวิธีการตรวจสอบสิทธิ์ของผู้ใช้ โปรดดู[กำหนดประเภทการตรวจสอบสิทธิ์ผู้ใช้](https://help.tableau.com/current/online/th-th/users_set_auth_type.htm)