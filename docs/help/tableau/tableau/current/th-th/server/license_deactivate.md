---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 78598f7fb674245818833f2116fab4408af525d8cf753febcbdeac8f68b9df9a
title: ปิดใช้งานคีย์ผลิตภัณฑ์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/license_deactivate.md
canonical_url: https://help.tableau.com/current/server/th-th/license_deactivate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee4d4033bc38f9adc4855c6047571798666067202e4c45bd7ba03fa69fb4ba26
description: Deactivate a Tableau Server product key when needed.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปิดใช้งานคีย์ผลิตภัณฑ์

ตัวอย่างกรณีที่คุณอาจต้องปิดใช้งานคีย์ผลิตภัณฑ์มีดังนี้

- เปลี่ยนการกำหนดค่าฮาร์ดแวร์
- เปลี่ยนคีย์ผลิตภัณฑ์
- ย้ายคีย์ผลิตภัณฑ์ไปยังการติดตั้งใหม่

## ก่อนที่คุณจะเริ่มต้น

ตรวจสอบว่าคุณลบคีย์ผลิตภัณฑ์ที่ถูกต้อง คุณสามารถดูรายละเอียดใบอนุญาตได้โดยเรียกใช้ [รายการ tsm licenses](https://help.tableau.com/current/server/th-th/cli_licenses_tsm.htm#TSMLicenseList) ใน CLI

1. หากคอมพิวเตอร์ที่คุณกำลังเรียกใช้ Tableau Server ได้รับการกำหนดค่าให้เชื่อมต่ออินเทอร์เน็ตผ่านพร็อกซีส่งต่อ ให้ทำตามขั้นตอนในหัวข้อ [การกำหนดค่าการดำเนินการคีย์ผลิตภัณฑ์ด้วยพร็อกซีส่งต่อ](https://help.tableau.com/current/server/th-th/activate_proxy.htm) ก่อนดำเนินการต่อ
2. เปิด TSM ในเบราว์เซอร์:
    
    https://<tsm-computer-name>:8850
3. คลิก**การกำหนดค่า**และการให้สิทธิ์อนุญาต
    
    ![หน้าต่างการให้สิทธิ์อนุญาตที่แสดงใบอนุญาตที่กำลังจะหมดอายุเร็วๆ นี้](/tableau/current/th-th/server/th-th/Img/license_deactivate.png)
4. เลือกคีย์ผลิตภัณฑ์ที่ต้องการปิดใช้งาน แล้วคลิกปิดใช้งานใบอนุญาต
5. หลังจากคีย์ถูกปิดใช้งานแล้ว ให้รีสตาร์ท Tableau Server
    
    **หมายเหตุ:** หากไม่มีคีย์ผลิตภัณฑ์อื่นที่ยังเปิดใช้งานก่อนที่จะรีสตาร์ต Tableau Server จะไม่รีสตาร์ตในสถานะที่ใช้งานได้ หากเกิดเหตุการณ์นี้ คุณจะไม่สามารถใช้ Tableau Server ได้จนกว่าคุณจะเปิดใช้งานคีย์ผลิตภัณฑ์ใหม่ใน TSM

1. เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลระบบบนโหนดเริ่มต้น (โหนดที่ติดตั้ง TSM)
2. เรียกใช้คำสั่งต่อไปนี้:
    
    `tsm licenses deactivate --license-key <product-key>`
    
    `tsm restart`