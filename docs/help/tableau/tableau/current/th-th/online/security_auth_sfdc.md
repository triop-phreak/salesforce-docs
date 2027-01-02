---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d78071f22d5397b529bfb60cbb63e4adebf6ca00c519af26cd6ba8e86964a334
title: การตรวจสอบสิทธิ์ Salesforce
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/security_auth_sfdc.md
canonical_url: https://help.tableau.com/current/online/th-th/security_auth_sfdc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6e683b7ea4bb0496decf8f37ac626ebf60a441c7c87710995cf97703078819d
description: Enable Salesforce accounts for single sign-on to Tableau Cloud using OpenID Connect.
products:
  - Tableau Desktop
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การตรวจสอบสิทธิ์ Salesforce

หากองค์กรของคุณใช้ Salesforce คุณสามารถเปิดใช้งาน Tableau Cloud หรือ Tableau Cloud Manager (TCM) เพื่อใช้บัญชี Salesforce สำหรับการลงชื่อเพียงครั้งเดียว (SSO) ด้วยการตรวจสอบสิทธิ์หลายปัจจัย (MFA) โดยใช้ OpenID Connect ในฤดูใบไม้ผลิปี 2021 Tableau รองรับการตรวจสอบสิทธิ์ของ Salesforce เป็นประเภทการตรวจสอบสิทธิ์ใหม่ ตั้งแต่เดือนตุลาคม 2024 เป็นต้นไป TCM รองรับการตรวจสอบสิทธิ์ของ Salesforce

เมื่อคุณเปิดใช้งานการตรวจสอบสิทธิ์ Salesforce ระบบจะนำทางผู้ใช้ไปยังหน้าเข้าสู่ระบบของ Salesforce เพื่อป้อนข้อมูลเข้าสู่ระบบ ซึ่งจะจัดเก็บและจัดการภายใน Salesforce สถานการณ์จำลองนี้ยังสนับสนุนสถานการณ์ที่ Salesforce รวมการตรวจสอบสิทธิ์ด้วย IdP อื่น

## ข้อกำหนดชื่อผู้ใช้

ชื่อผู้ใช้ที่ใช้ใน Salesforce Org ของคุณต้องตรงกับฟิลด์ชื่อผู้ใช้ใน Tableau Cloud หรือ TCM ชื่อผู้ใช้ทั้งสองนี้อยู่ในรูปแบบอีเมล แม้ว่าจะไม่สามารถใช้เป็นที่อยู่อีเมลได้ ตรวจสอบว่าแอตทริบิวต์เหล่านี้ตรงกัน หากไม่เป็นเช่นนั้น ให้กำหนดค่าประเภทการตรวจสอบสิทธิ์ของ Salesforce แล้วดูส่วนด้านล่าง[ชื่อผู้ใช้ไม่ตรงกัน](#mismatch)

## เปลี่ยนและกำหนดค่าประเภทการตรวจสอบสิทธิ์

หากองค์กรของคุณใช้ Salesforce อยู่แล้ว การตั้งค่าประเภทการตรวจสอบสิทธิ์เป็น Salesforce ใน Tableau Cloud หรือ TCM จะเป็นกระบวนการสามขั้นตอนต่อไปนี้

**สำหรับ Tableau Cloud**

1. ใน Salesforce ให้ติดตั้ง[แพ็กเกจแอปที่เชื่อมต่อ Tableau Cloud](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB) หากต้องการอนุญาตให้ผู้ใช้เข้าสู่ระบบ Tableau Cloud จากองค์กรของคุณ ให้จัดการการเข้าถึงแอปที่เชื่อมต่อของคุณโดยกำหนดโปรไฟล์หรือชุดสิทธิ์ที่เหมาะสม นอกจากนี้ ให้ตั้งค่าแอปที่เชื่อมต่อเป็นผู้ดูแลที่อนุมัติล่วงหน้า ดูข้อมูลเพิ่มเติมได้ที่[จัดการการตั้งค่าการเข้าถึงอื่นๆ สำหรับแอปที่เชื่อมต่อ](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=en_US)
2. ใน Tableau Cloud ให้เปลี่ยนเป็นการตรวจสอบสิทธิ์ของ Salesforce โดยทำดังต่อไปนี้:
    
    1. ใน Tableau Cloud เข้าสู่ระบบเป็นผู้ดูแลไซต์
    2. เลือกการตั้งค่า > การตรวจสอบสิทธิ์ คลิกที่ปุ่มการกำหนดค่าใหม่และเลือก Salesforce จากเมนูดรอปดาวน์การตรวจสอบสิทธิ์
    3. ป้อนชื่อสำหรับการกำหนดค่า  
        
        **หมายเหตุ:** การกำหนดค่าที่สร้างก่อนเดือนมกราคม 2025 (Tableau 2024.3) ไม่สามารถเปลี่ยนชื่อได้
    4. (ไม่บังคับ) หากคุณได้กำหนดค่าองค์กร Salesforce ของคุณให้ใช้โดเมนที่กำหนดเองสำหรับการเข้าสู่ระบบของผู้ใช้ คุณจะต้องกำหนดค่า Tableau Cloud เพื่อเปลี่ยนเส้นทางผู้ใช้ไปยังหน้าเข้าสู่ระบบ คลิกแก้ไขโดเมนของฉันเพื่อเข้าสู่ Salesforce My Domain Tableau Cloud จะตรวจสอบโดเมนและเพิ่มเป็น URL เข้าสู่ระบบ
    
    ![](/tableau/current/th-th/online/th-th/Img/to_site_auth_salesforce.png)
3. เพิ่มผู้ใช้ใหม่ (หรืออัปเดตผู้ใช้ก่อนหน้านี้) เพื่อใช้ Salesforce เป็นประเภทการตรวจสอบสิทธิ์ที่กำหนดค่าไว้
    
    - หากต้องการเพิ่มผู้ใช้ ดู[เพิ่มผู้ใช้ไปยังไซต์](https://help.tableau.com/current/online/th-th/sites_addusers.htm)
    - หากต้องการอัปเดตวิธีการตรวจสอบสิทธิ์ของผู้ใช้ โปรดดู[กำหนดประเภทการตรวจสอบสิทธิ์ผู้ใช้](https://help.tableau.com/current/online/th-th/users_set_auth_type.htm)

**สำหรับ TCM**

1. ติดตั้ง[แพ็กเกจแอปที่เชื่อมต่อ Tableau Cloud](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB) ใน Salesforce หากต้องการอนุญาตให้ผู้ใช้เข้าสู่ระบบ TCM จากองค์กรของคุณ ให้จัดการการเข้าถึงแอปที่เชื่อมต่อของคุณโดยกำหนดโปรไฟล์หรือชุดสิทธิ์ที่เหมาะสม นอกจากนี้ ให้ตั้งค่าแอปที่เชื่อมต่อเป็นผู้ดูแลที่อนุมัติล่วงหน้า ดูข้อมูลเพิ่มเติมได้ที่[จัดการการตั้งค่าการเข้าถึงอื่นๆ สำหรับแอปที่เชื่อมต่อ](https://help.salesforce.com/articleView?id=connected_app_manage_additional_settings.htm&type=5&language=en_US)
2. ใน TCM ให้เปลี่ยนเป็นการตรวจสอบสิทธิ์ของ Salesforce โดยทำดังต่อไปนี้:
    
    1. ใน TCM ให้เข้าสู่ระบบเป็นผู้ดูแลระบบคลาวด์
    2. เลือกการตั้งค่า > การตรวจสอบสิทธิ์ และเลือกช่องทำเครื่องหมายเปิดใช้งานวิธีการตรวจสอบสิทธิ์เพิ่มเติม
    3. จากเมนูดรอปดาวน์การตรวจสอบสิทธิ์ ให้เลือก Salesforce
    4. (ไม่บังคับ) หากคุณได้กำหนดค่าองค์กร Salesforce ของคุณให้ใช้โดเมนที่กำหนดเองสำหรับการเข้าสู่ระบบของผู้ใช้ คุณจะต้องกำหนดค่า TCM เพื่อเปลี่ยนเส้นทางผู้ใช้ไปยังหน้าเข้าสู่ระบบ คลิกแก้ไขโดเมนของฉันเพื่อเข้าสู่ Salesforce My Domain TCM จะตรวจสอบโดเมนและเพิ่มเป็น URL เข้าสู่ระบบ
3. เพิ่มผู้ใช้ใหม่ (หรืออัปเดตผู้ใช้ก่อนหน้านี้) เพื่อใช้ Salesforce เป็นประเภทการตรวจสอบสิทธิ์ที่กำหนดค่าไว้
    
    - หากต้องการเพิ่มผู้ใช้ โปรดดู[จัดการผู้ใช้ด้วย Tableau Cloud Manager](https://help.tableau.com/current/online/th-th/cloud_manager_users.htm)
    - หากต้องการอัปเดตวิธีการตรวจสอบสิทธิ์ของผู้ใช้ โปรดดู[กำหนดประเภทการตรวจสอบสิทธิ์ผู้ใช้](https://help.tableau.com/current/online/th-th/users_set_auth_type.htm)

## การแก้ปัญหา

### ชื่อผู้ใช้ไม่ตรงกัน

หากผู้ใช้ที่มีอยู่ใน Tableau Cloud ใช้ชื่อผู้ใช้ที่ไม่ตรงกับชื่อผู้ใช้ที่เกี่ยวข้องใน Salesforce ให้ทำตามขั้นตอนนี้:

1. เปลี่ยนผู้ใช้ Tableau Cloud ที่มีอยู่เป็นบทบาทในไซต์ที่ไม่มีใบอนุญาตเพื่อป้องกันการใช้ใบอนุญาต
2. เพิ่มผู้ใช้ Tableau Cloud ใหม่สำหรับการตรวจสอบสิทธิ์ของ Salesforce เพื่อให้แน่ใจว่าชื่อผู้ใช้ตรงกับชื่อผู้ใช้ในองค์กร Salesforce ของคุณ
3. หากจำเป็น ให้ย้ายเนื้อหาก่อนหน้าที่เป็นของชื่อผู้ใช้เก่าใน Tableau Cloud ไปยังผู้ใช้ใหม่

### เข้าสู่ระบบไม่สำเร็จด้วย OAUTH\_APP\_BLOCKED ในการส่งคืน URL

ปัญหานี้เกิดขึ้นเมื่อผู้ใช้ที่ได้รับการกำหนดค่าด้วยการตรวจสอบสิทธิ์ของ Salesforce ที่พยายามเข้าสู่ระบบและไม่ถูกเปลี่ยนเส้นทาง Tableau Cloud จะแสดงข้อความดังนี้

การเข้าสู่ระบบไม่สำเร็จ ลองอีกครั้ง

หากคุณยังคงได้รับข้อความนี้ ให้บันทึกข้อมูลสถานะด้านล่าง และส่งไปที่การสนับสนุนลูกค้า

นอกจากนี้ URL ส่งคืนในเบราว์เซอร์ของผู้ใช้จะมีสตริงต่อไปนี้

/public/oidc/login?error=OAUTH\_APP\_BLOCKED&error\_description=this+app+is+blocked+by+admin&state=...

สิ่งนี้บ่งชี้ว่าองค์กรของคุณบล็อกแอปพลิเคชันที่เชื่อมต่อภายใน Salesforce ลูกค้า Salesforce ที่คำนึงถึงความปลอดภัยบางรายจะบล็อกแอปพลิเคชันที่เชื่อมต่อทั้งหมดและใช้ฟังก์ชันรายการที่อนุญาตของ API ที่จะป้องกันไม่ให้แอปพลิเคชันที่เชื่อมต่อทำงาน

หากต้องการแก้ไขปัญหานี้ ตรวจสอบให้แน่ใจว่าได้ติดตั้ง [Tableau Cloud - การลงชื่อเข้าใช้ผู้ใช้ Salesforce ผ่านแอปพลิเคชันที่เชื่อมต่อ OIDC](https://appexchange.salesforce.com/appxListingDetail?listingId=a0N4V00000GlvlrUAB) แล้ว และมีการใช้โปรไฟล์ผู้ใช้และชุดสิทธิ์ที่เหมาะสม  
หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [จัดการการเข้าถึงแอปที่เชื่อมต่อ](https://help.salesforce.com/articleView?id=sf.connected_app_manage.htm&type=5)
- [จัดการการตั้งค่าการเข้าถึงอื่นๆ สำหรับแอปที่เชื่อมต่อ](https://help.salesforce.com/articleView?id=sf.connected_app_manage_additional_settings.htm&type=5)

### ไม่สามารถแก้ไขชื่อการกำหนดค่าได้

การกำหนดค่าที่สร้างก่อนเดือนมกราคม 2025 (Tableau 2024.3) ไม่สามารถเปลี่ยนชื่อได้