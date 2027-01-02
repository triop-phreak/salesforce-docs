---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b3ecc985ef7b2d64373722b3e2517643fbbe990bc2307fbbcc05726be63011c2
title: ย้ายจากคีย์การเข้ารหัสที่จัดการโดยลูกค้าไปยัง KMS ภายนอก
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/to_external_kms_migrate.md
canonical_url: https://help.tableau.com/current/online/th-th/to_external_kms_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdb19e03f268d474c8cd3cba0e3ce9d712c4b5c41baf399534fd5d041ee9b2ab
description: "หมายเหตุ: การเปลี่ยนจากคีย์การเข้ารหัสที่จัดการโดยลูกค้าไปเป็นบริการจัดการคีย์ภายนอก (KMS) เป็นการดำเนินการถาวร และไม่สามารถเลิกทำได้ ดูข้อมูลเพิ่มเติมเกี่ยวกับการใช้ KMS ภายนอกได้ที่ใช้ KMS ภายนอกสำหรับการจัดการคีย์"
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ย้ายจากคีย์การเข้ารหัสที่จัดการโดยลูกค้าไปยัง KMS ภายนอก

> [!WARNING]
> 
> **หมายเหตุ:** การเปลี่ยนจากคีย์การเข้ารหัสที่จัดการโดยลูกค้าไปเป็นบริการจัดการคีย์ภายนอก (KMS) เป็นการดำเนินการถาวร และไม่สามารถเลิกทำได้ ดูข้อมูลเพิ่มเติมเกี่ยวกับการใช้ KMS ภายนอกได้ที่[ใช้ KMS ภายนอกสำหรับการจัดการคีย์](https://help.tableau.com/current/online/th-th/to_external_kms.htm)

การย้ายจากคีย์การเข้ารหัสที่จัดการโดยลูกค้า (ซึ่งใช้ KMS ของ Salesforce) ไปยัง KMS ภายนอกนั้นเป็นการดำเนินการที่ไม่ยุ่งยาก แต่ไม่สามารถเลิกทำได้ หลังจากการเปลี่ยนแปลง คุณจะจัดการคีย์ของคุณใน KMS ภายนอกแทน KMS ของ Salesforce ตรวจสอบว่าคุณเข้าใจวิธีใช้งานฟังก์ชันคีย์พื้นฐานใน KMS ภายนอก ก่อนที่คุณจะย้ายจากคีย์การเข้ารหัสที่จัดการโดยลูกค้าไปยัง KMS ภายนอก

หลังจากการย้าย คีย์ที่ได้มาจาก KMS ภายนอกจะเขียนการแยกข้อมูลใหม่ คีย์ Salesforce KMS จะอ่านการแยกข้อมูลที่คีย์นั้นเขียนต่อไป จนกว่าจะรีเฟรชการแยกข้อมูลด้วยคีย์ที่ใช้ KMS ภายนอก

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับคีย์การเข้ารหัสที่จัดการโดยลูกค้าและ Salesforce KMS โปรดดู[คีย์การเข้ารหัสที่จัดการโดยลูกค้า](https://help.tableau.com/current/online/th-th/to_customer_managed_encryption_keys.htm)

วิธีการย้ายจากคีย์การเข้ารหัสที่จัดการโดยลูกค้าไปยัง KMS ภายนอก

1. เข้าสู่ระบบไซต์ Tableau Cloud
2. เลือกการตั้งค่าในบานหน้าต่างนำทางด้านซ้าย
3. เลือกแท็บความปลอดภัย
4. ในส่วนการเข้ารหัสการแยกข้อมูล ให้เปลี่ยนการเลือกจากใช้ Salesforce KMS เป็นใช้ KMS ภายนอก
5. อ่านคำเตือน จากนั้นเลือกสลับไปเป็น KMS ภายนอก