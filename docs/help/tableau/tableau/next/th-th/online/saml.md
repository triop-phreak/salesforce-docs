---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c7cf758391506603b92cf735cfcc90acb5e47fb63d35422686dfc89fcc320d61
title: SAML
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/online/saml.md
canonical_url: https://help.tableau.com/v0.0/online/th-th/saml.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2db1cce19a55c2f371ff3970fc01e7fbc8f3cd00ee559905b6cac07441ce5f4d
description: Configure Tableau Cloud to use an external identity provider over SAML 2.0.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# SAML

SAML (ภาษามาร์กอัปการยืนยันความปลอดภัย) คือมาตรฐาน XML ที่อนุญาตให้โดเมนเว็บที่ปลอดภัยแลกเปลี่ยนการตรวจสอบสิทธิ์ผู้ใช้และข้อมูลการให้สิทธิ์ได้ คุณสามารถกำหนดค่า Tableau Cloud หรือ Tableau Cloud Manager (TCM) เพื่อใช้ผู้ให้บริการข้อมูลประจำตัวภายนอก (IdP) ในการตรวจสอบสิทธิ์ผู้ใช้บน SAML 2.0 ได้ โดยไม่มีการจัดเก็บข้อมูลเข้าสู่ระบบของผู้ใช้ด้วย Tableau และการใช้ SAML จะช่วยให้คุณเพิ่ม Tableau ไปยังสภาพแวดล้อมการลงชื่อเพียงครั้งเดียวขององค์กรได้

การตรวจสอบสิทธิ์ผู้ใช้ผ่าน SAML ไม่มีผลกับสิทธิ์และการให้สิทธิ์สำหรับเนื้อหา Tableau Cloud เช่น แหล่งข้อมูลและเวิร์กบุ๊ก นอกจากนี้ยังไม่ควบคุมสิทธิ์เข้าถึงข้อมูลทั้งหมดที่เวิร์กบุ๊กและแหล่งข้อมูลเชื่อมต่อด้วย

**หมายเหตุ:** Tableau Cloud รองรับทั้ง SAML ที่เริ่มต้นโดยผู้ให้บริการและ IdP ในเบราว์เซอร์และแอป Tableau Mobile การเชื่อมต่อ SAML จาก Tableau Desktop ต้องเริ่มต้นโดยผู้ให้บริการ

## ภาพรวมของการตรวจสอบสิทธิ์

รูปภาพต่อไปนี้แสดงขั้นตอนในการตรวจสอบสิทธิ์ผู้ใช้ด้วยการลงชื่อเพียงครั้งเดียวในโฟลว์ที่เริ่มต้นนโดยผู้ให้บริการทั่วไป

![](/tableau/next/th-th/online/th-th/Img/saml_about_cloud.png)

1. ผู้ใช้ไปยังหน้าเข้าสู่ระบบ Tableau Cloud หรือ TCM หรือคลิก URL เวิร์กบุ๊กที่เผยแพร่
2. Tableau เริ่มต้นกระบวนการตรวจสอบสิทธิ์โดยการเปลี่ยนเส้นทางไคลเอ็นต์ไปยัง IdP ที่กำหนดค่าไว้
3. IdP ขอชื่อผู้ใช้และรหัสผ่านของผู้ใช้จากผู้ใช้ หลังจากที่ผู้ใช้ส่งข้อมูลเข้าสู่ระบบที่ถูกต้องแล้ว IdP จะตรวจสอบสิทธิ์ผู้ใช้
4. IdP ส่งกลับการตรวจสอบสิทธิ์ที่สำเร็จในรูปแบบของการตอบสนอง SAML ไปยังไคลเอ็นต์ ไคลเอ็นต์ส่งผ่านการตอบสนอง SAML ไปยัง Tableau Cloud หรือ TCM
5. Tableau Cloud หรือ TCM ตรวจสอบว่าชื่อผู้ใช้ในการตอบสนอง SAML ตรงกับผู้ใช้ที่มีใบอนุญาตซึ่งจัดเก็บไว้ในที่เก็บของ Tableau Cloud หากการจับคู่ได้รับการตรวจสอบ Tableau Cloud หรือ TCM จะตอบสนองต่อไคลเอ็นต์ด้วยเนื้อหาหรือข้อมูลที่ร้องขอ

## บทความอื่นๆ ในส่วนนี้