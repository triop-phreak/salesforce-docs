---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ed89c9982e18a1a210008a81b62c347bca876599f9e59ec2eea7ff27adaeca3
title: ปิดใช้งานคีย์ผลิตภัณฑ์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/license_deactivate.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40e0ea1b40228097a65f22fac000ae17aa18bb3e549b3aefbf86a713e0830eb6
description: Deactivate a Tableau Server product key when needed.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปิดใช้งานคีย์ผลิตภัณฑ์

ตัวอย่างกรณีที่คุณอาจต้องปิดใช้งานคีย์ผลิตภัณฑ์มีดังนี้

- เปลี่ยนการกำหนดค่าฮาร์ดแวร์
- เปลี่ยนคีย์ผลิตภัณฑ์
- ย้ายคีย์ผลิตภัณฑ์ไปยังการติดตั้งใหม่

## ก่อนที่คุณจะเริ่มต้น

ตรวจสอบว่าคุณลบคีย์ผลิตภัณฑ์ที่ถูกต้อง คุณสามารถดูรายละเอียดใบอนุญาตได้โดยเรียกใช้ [รายการ tsm licenses](https://help.tableau.com/current/server-linux/th-th/cli_licenses_tsm.htm#TSMLicenseList) ใน CLI

1. เปิด TSM ในเบราว์เซอร์:
    
    https://<tsm-computer-name>:8850
2. คลิก**การกำหนดค่า**และการให้สิทธิ์อนุญาต
    
    ![หน้าต่างการให้สิทธิ์อนุญาตที่แสดงใบอนุญาตที่กำลังจะหมดอายุเร็วๆ นี้](/tableau/current/th-th/server-linux/th-th/Img/license_deactivate.png)
3. เลือกคีย์ผลิตภัณฑ์ที่ต้องการปิดใช้งาน แล้วคลิกปิดใช้งานใบอนุญาต
4. หลังจากคีย์ถูกปิดใช้งานแล้ว ให้รีสตาร์ท Tableau Server
    
    **หมายเหตุ:** หากไม่มีคีย์ผลิตภัณฑ์อื่นที่ยังเปิดใช้งานก่อนที่จะรีสตาร์ต Tableau Server จะไม่รีสตาร์ตในสถานะที่ใช้งานได้ หากเกิดเหตุการณ์นี้ คุณจะไม่สามารถใช้ Tableau Server ได้จนกว่าคุณจะเปิดใช้งานคีย์ผลิตภัณฑ์ใหม่ใน TSM

1. เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลระบบบนโหนดเริ่มต้น (โหนดที่ติดตั้ง TSM)
2. เรียกใช้คำสั่งต่อไปนี้:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`