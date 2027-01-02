---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5106f76779929bdb5a91c53157f3c3e82bac839db6b949fa995968747c11d8d
title: เพิ่มความจุให้กับ Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/capacity_add.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/capacity_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 112cdb15c4f805bd18adabde7bd55809167ea991616e6c72f3039e6a9e637160
description: Add user or core capacity to Tableau Server by activating a new product key with existing keys.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เพิ่มความจุให้กับ Tableau Server

คุณอาจต้องเพิ่มความจุให้กับการติดตั้ง Tableau Server เพื่อช่วยให้คุณเพิ่มจำนวนผู้ใช้ (หากมีใบอนุญาตตามผู้ใช้) หรือจำนวนคอร์ (หากมีใบอนุญาตตามจำนวนคอร์) ได้

Tableau จะให้คีย์ผลิตภัณฑ์ใหม่ที่ช่วยเพิ่มความจุให้กับการติดตั้ง Tableau Server ที่มีอยู่ คุณต้องเปิดใช้งานคีย์นี้และใช้ร่วมกับคีย์ผลิตภัณฑ์ที่มีอยู่เพื่อรับความจุแบบรวมที่คุณได้รับอนุญาต ฟีเจอร์ (เช่น "Data Management") และประเภทใบอนุญาต (เช่น "Explorer") แต่ละรายการต้องมีคีย์ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับความสัมพันธ์ระหว่างคีย์และใบอนุญาตที่ [รายการ tsm licenses](https://help.tableau.com/v0.0/server/th-th/cli_licenses_tsm.htm#TSMLicenseList)

ทำตามขั้นตอนด้านล่างเพื่อเพิ่มคีย์ผลิตภัณฑ์ไปยัง Tableau Server

หาก Tableau Server ไม่ได้เชื่อมต่อกับอินเทอร์เน็ต คุณต้องดำเนินการเปิดใช้งานแบบออฟไลน์ โปรดดู[เปิดใช้งาน Tableau Server แบบออฟไลน์](https://help.tableau.com/v0.0/server/th-th/activate_off.htm)

**หมายเหตุ:** หากอัปเกรดเป็น Tableau Server เวอร์ชัน 2021.1 หรือใหม่กว่าแล้ว คุณไม่จำเป็นต้องรีสตาร์ท Tableau Server ในเวลาที่เพิ่มความจุอีกต่อไป หากต้องการข้อมูลเพิ่มเติม โปรดดู [การให้สิทธิ์อนุญาตแบบไม่มีเวลาหยุดทำงาน](https://help.tableau.com/v0.0/server/th-th/license_zero_downtime.htm)

1. หากระบบกำหนดค่าคอมพิวเตอร์ที่คุณเรียกใช้ Tableau Server ให้เชื่อมต่อกับอินเทอร์เน็ตผ่านพร็อกซีแบบส่งต่อ โปรดทำตามขั้นตอนในหัวข้อ [การกำหนดค่าการดำเนินการคีย์ผลิตภัณฑ์ด้วยพร็อกซีส่งต่อ](https://help.tableau.com/v0.0/server/th-th/activate_proxy.htm)ก่อนดำเนินการต่อ
2. เปิด TSM ในเบราว์เซอร์:
    
    `https://<tsm-computer-name>:8850`
3. คลิกการให้สิทธิ์อนุญาตในแท็บการกำหนดค่าแล้วคลิกเปิดใช้งานใบอนุญาต
    
    ![หน้าการกำหนดค่าการให้สิทธิ์อนุญาตแสดงรายการใบอนุญาต Tableau Server และวันที่หมดอายุ](/tableau/next/th-th/server/th-th/Img/licensing.png)
4. ป้อนหรือวางคีย์ผลิตภัณฑ์ใหม่ของคุณ แล้วคลิก **เปิดใช้งาน**
    
    ![ป๊อปอัปการเปิดใช้งานใบอนุญาตที่มีฟิลดิ์สำหรับป้อนคีย์ผลิตภัณฑ์ Tableau Server 20 หลัก](/tableau/next/th-th/server/th-th/Img/license-activate02_tsm.png)
5. หลังจากเปิดใช้งานใบอนุญาต ระบบอาจแจ้งให้คุณลงทะเบียนกับ Tableau ในหน้าลงทะเบียน ให้ป้อนข้อมูลลงในฟิลด์ต่างๆ และคลิกลงทะเบียน
    
    ![ขั้นตอนการลงทะเบียนของตัวช่วยเปิดใช้งาน Tableau Server โดยมีฟิลด์ที่ต้องกรอกข้อมูลติดต่อ ข้อมูลบริษัท และรายละเอียดภูมิภาค](/tableau/next/th-th/server/th-th/Img/install_02_register.png)

1. หากระบบกำหนดค่าคอมพิวเตอร์ที่คุณเรียกใช้ Tableau Server ให้เชื่อมต่อกับอินเทอร์เน็ตผ่านพร็อกซีแบบส่งต่อ โปรดทำตามขั้นตอนในหัวข้อ [การกำหนดค่าการดำเนินการคีย์ผลิตภัณฑ์ด้วยพร็อกซีส่งต่อ](https://help.tableau.com/v0.0/server/th-th/activate_proxy.htm)ก่อนดำเนินการต่อ
2. คัดลอกคีย์ผลิตภัณฑ์ไปยังคอมพิวเตอร์ของคุณ
3. เรียกใช้คำสั่งต่อไปนี้:
    
    `tsm licenses activate --license-key <license key>`
4. หลังจากเปิดใช้งานใบอนุญาต คุณอาจต้องลงทะเบียน Tableau Server หากต้องการลงทะเบียน ให้สร้างไฟล์การลงทะเบียน แล้วส่งผ่านไฟล์เป็นตัวเลือกด้วยคำสั่ง `tsm register`
    
    1. สร้างเทมเพลตที่คุณสามารถแก้ไขได้โดยเรียกใช้คำสั่งต่อไปนี้
        
        `tsm register --template > /path/to/<registration_file>.json`
    2. แก้ไขไฟล์เทมเพลตเพื่อสร้างไฟล์การลงทะเบียนที่เสร็จสมบูรณ์
        
        ตัวอย่างไฟล์การลงทะเบียนในรูปแบบที่กำหนดมีดังนี้
        
        {
         "zip" : "97403",
         "country" : "USA",
         "city" : "Springfield",
         "last\_name" : "Simpson",
         "industry" : "Energy",
         "eula" : "yes",
         "title" : "Safety Inspection Engineer",
         "phone" : "5558675309",
         "company" : "Example",
         "state" : "OR",
         "department" : "Engineering",
         "first\_name" : "Homer",
         "email" : "homer@example.com"
        }
    3. หลังจากบันทึกการเปลี่ยนแปลงไปยังไฟล์แล้ว ให้ส่งผ่านไฟล์ด้วยตัวเลือก `--file` เพื่อลงทะเบียน Tableau Server:
        
        `tsm register --file /path/to/<registration_file>.json`
        
        ตัวอย่าง:
        
        `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`