---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b1743c49d6621ab3e6135ff2d9b0ae2962f9dd9dae972e494e60d1948fbcd07
title: เปิดใช้งานและลงทะเบียน Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/activate.md
canonical_url: https://help.tableau.com/current/server/th-th/activate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b5307ac2c06e1e2f6266a6cd146a1183935023aa3c538c73de8c0240db6c674
description: Activate and register Tableau Server with a product key to enable it and assign user license levels.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เปิดใช้งานและลงทะเบียน Tableau Server

ก่อนที่คุณจะสามารถใช้ Tableau Server คุณต้องเปิดใช้งานใบอนุญาตและลงทะเบียนก่อน

Tableau Server ต้องใช้รหัสผลิตภัณฑ์ที่เปิดใช้งานเซิร์ฟเวอร์และระบุจำนวนระดับของใบอนุญาตที่คุณสามารถกำหนดให้กับผู้ใช้ได้อย่างน้อยหนึ่งรหัส คุณสามารถเข้าถึงคีย์ผลิตภัณฑ์ของคุณได้จาก [พอร์ทัลลูกค้า](https://customer.tableau.com/)

หากคุณต้องเปิดใช้งาน Tableau Server บนคอมพิวเตอร์ที่ออฟไลน์ โปรดดู [เปิดใช้งาน Tableau Server แบบออฟไลน์](https://help.tableau.com/current/server/th-th/activate_off.htm) หากคุณต้องเปิดใช้งานคีย์ผลิตภัณฑ์เพิ่มเติมเพื่อเพิ่มความจุให้กับ Tableau Server ที่ติดตั้งอยู่แล้ว โปรดดู [เพิ่มความจุให้กับ Tableau Server](https://help.tableau.com/current/server/th-th/capacity_add.htm)

## ข้อกำหนดเบื้องต้น

ก่อนดำเนินการตามขั้นตอนในหัวข้อนี้ ให้ปฏิบัติตามข้อกำหนดเบื้องต้นต่อไปนี้ตามที่ระบุไว้ใน [ติดตั้งและกำหนดค่า Tableau Server](https://help.tableau.com/current/server/th-th/install_config_top.htm) ดังนี้

- [ติดตั้ง TSM](https://help.tableau.com/current/server/th-th/setup.htm)
- TSM ใช้พอร์ต 8850 หากคุณใช้ไฟร์วอลล์ในเครื่อง ให้เปิดพอร์ต 8850
- [การกำหนดค่าการดำเนินการคีย์ผลิตภัณฑ์ด้วยพร็อกซีส่งต่อ](https://help.tableau.com/current/server/th-th/activate_proxy.htm)

1. หากคอมพิวเตอร์ที่คุณกำลังติดตั้ง Tableau Server ได้รับการกำหนดค่าให้เชื่อมต่ออินเทอร์เน็ตผ่านพร็อกซีส่งต่อ ให้ทำตามขั้นตอนในหัวข้อ [การกำหนดค่าการดำเนินการคีย์ผลิตภัณฑ์ด้วยพร็อกซีส่งต่อ](https://help.tableau.com/current/server/th-th/activate_proxy.htm) ก่อนดำเนินการต่อ
2. [เข้าสู่ระบบ Tableau Services Manager Web UI](https://help.tableau.com/current/server/th-th/sign_in_tsm.htm)
    
    บัญชีที่คุณใช้จะต้องมีสิทธิ์ของผู้ดูแลบนคอมพิวเตอร์เครื่องที่ TSM ติดตั้งอยู่
3. ในหน้า **เปิดการใช้งาน** ให้ป้อนหรือวางคีย์ผลิตภัณฑ์ของคุณและคลิก **เปิดใช้งานคีย์ผลิตภัณฑ์**
    
    **หมายเหตุ:** ในเวอร์ชันก่อน 2023.3.0 ตัวเลือกในการเปิดใช้งานใบอนุญาตการทดลองใช้จะปรากฏขึ้น ตัวเลือกนี้ถูกเลิกใช้ (นำออก) ตั้งแต่เวอร์ชัน 2023.3.0 หากต้องการเรียนรู้เกี่ยวกับตัวเลือกในการลองใช้ Tableau Server ติดต่อตัวแทนบัญชีของคุณ
    
    หลังจากเปิดใช้งานคีย์ผลิตภัณฑ์แล้ว คีย์จะปรากฏภายใต้ **คีย์ผลิตภัณฑ์ที่เปิดใช้งาน**
    
    ![หน้าจอการเปิดใช้งาน Tableau Server พร้อมฟิลด์สำหรับป้อนคีย์ผลิตภัณฑ์ใบอนุญาตที่มีอักขระ 20 ตัว](/tableau/current/th-th/server/th-th/Img/install_01_activate.png)
4. ในการเปิดการใช้งานคีย์ผลิตภัณฑ์อื่น ให้พิมพ์คีย์ที่คุณเพิ่งป้อนเพื่อเพิ่มคีย์ผลิตภัณฑ์ใหม่ จากนั้นให้คลิก เปิดใช้งานคีย์ผลิตภัณฑ์ หลังจากเปิดใช้งานคีย์ผลิตภัณฑ์แล้ว คีย์จะปรากฏภายใต้ คีย์ผลิตภัณฑ์ที่เปิดใช้งาน เพิ่มคีย์ผลิตภัณฑ์เช่นนี้ไปเรื่อยๆ จนกระทั่งเสร็จสิ้น
5. เมื่อคุณเปิดใช้งานคีย์ผลิตภัณฑ์เสร็จแล้ว ให้คลิกถัดไป
    
    **หมายเหตุ:** หากคีย์ผลิตภัณฑ์ที่คุณเปิดใช้งานไม่มีความจุที่จำเป็นต้องใช้ เช่น คอร์ไม่เพียงพอหรือเป็นเพียงคีย์ผลิตภัณฑ์ที่มีบทบาทเป็น Viewer โดย Tableau Services Manager แสดงกล่องโต้ตอบใช้ใบอนุญาตที่ไม่เพียงพอ คลิกเปิดใช้งานคีย์ผลิตภัณฑ์อื่นเพื่อเพิ่มคีย์ผลิตภัณฑ์อื่นและเพิ่มความจุในการติดตั้ง Tableau Server ของคุณ
    
    ![การแจ้งเตือนว่าการเปิดใช้งานคีย์ผลิตภัณฑ์สำหรับการปรับใช้ Tableau Server ไม่เพียงพอ](/tableau/current/th-th/server/th-th/Img/install_01_insufficient_product_keys.png)
6. ในหน้าลงทะเบียน ให้ป้อนข้อมูลลงในฟิลด์ต่างๆ และคลิกลงทะเบียน
    
    ![ขั้นตอนการลงทะเบียนของตัวช่วยเปิดใช้งาน Tableau Server โดยมีฟิลด์ที่ต้องกรอกข้อมูลติดต่อ ข้อมูลบริษัท และรายละเอียดภูมิภาค](/tableau/current/th-th/server/th-th/Img/install_02_register.png)

### การกำหนดค่าเพื่อพร็อกซีส่งต่อ

หากคอมพิวเตอร์ที่คุณกำลังติดตั้ง Tableau Server ได้รับการกำหนดค่าให้เชื่อมต่ออินเทอร์เน็ตผ่านพร็อกซีส่งต่อ ให้ทำตามขั้นตอนในหัวข้อ [การกำหนดค่าการดำเนินการคีย์ผลิตภัณฑ์ด้วยพร็อกซีส่งต่อ](https://help.tableau.com/current/server/th-th/activate_proxy.htm) ก่อนดำเนินการต่อ

### การเปิดใช้งาน Tableau Server

คุณต้องมีคีย์ผลิตภัณฑ์เพื่อเปิดใช้งาน Tableau เพื่อการใช้ในการผลิต

ในการเปิดใช้งานคีย์ผลิตภัณฑ์ ให้เรียกใช้คำสั่งดังต่อไปนี้:

```
tsm licenses activate -k <product key>
```

ในการเปิดใช้งานการทดลองใช้เป็นเวลาสองสัปดาห์ ให้เรียกใช้คำสั่งดังต่อไปนี้:

```
tsm licenses activate -t
```

หากไม่สามารถเปิดใช้งาน Tableau ได้ ตัวอย่างเช่น หากคุณได้รับข้อผิดพลาดเช่นนี้

License Server not available

โปรดดู [เปิดใช้งาน Tableau Server แบบออฟไลน์](https://help.tableau.com/current/server/th-th/activate_off.htm).

**จะเกิดอะไรขึ้นหากฉันได้รับข้อผิดพลาดการปฏิเสธการเข้าถึงเมื่อพยายามเรียกใช้คำสั่ง TSM**

ตรวจสอบว่าบัญชีที่คุณใช้เป็นสมาชิกของกลุ่มผู้ดูแลภายในเครื่องคอมพิวเตอร์นี้บนคอมพิวเตอร์ Windows ที่คุณกำลังติดตั้ง Tableau Server

### การลงทะเบียน Tableau Server

หลังจากเปิดใช้งาน คุณต้องลงทะเบียน Tableau Server หากต้องการลงทะเบียน ให้สร้างไฟล์การลงทะเบียน แล้วส่งผ่านไฟล์เป็นตัวเลือกด้วยคำสั่ง `tsm register`

1. สร้างเทมเพลตที่คุณสามารถแก้ไขได้โดยเรียกใช้คำสั่งต่อไปนี้
    
    `tsm register --template > /path/to/<registration_file>.json`
2. แก้ไขไฟล์เทมเพลตเพื่อสร้างไฟล์การลงทะเบียนที่เสร็จสมบูรณ์
    
    ตัวอย่างไฟล์การลงทะเบียนในรูปแบบที่กำหนดมีดังนี้
    
    ```
    {
        "first_name" : "Andrew",
        "last_name" : "Smith",
        "phone" : "311-555-2368",
        "email" : "andrew.smith@mycompany.com",
        "company" : "My Company",
        "industry" : "Finance",
        "company_employees" : "500",			
        "department" : "Engineering",
        "title" : "Senior Manager",
        "city" : "Kirkland",
        "state" : "WA",
        "zip" : "98034",
        "country" : "United States",
        "opt_in" : "false",
        "eula" : "accept"
    }
    ```
    
    **หมายเหตุ:**
    
    - ฟิลด์ `opt_in` ระบุการตั้งค่าของคุณเพื่อรับการแจ้งข้อมูลทางการตลาดจาก Tableau ค่าเริ่มต้นจะเป็น `false` ในหลายประเทศ กฎหมายของแต่ละประเทศอาจส่งผลต่อค่าเริ่มต้นของฟิลด์นี้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[ข้อมูลความเป็นส่วนตัว](https://www.salesforce.com/ap/company/privacy/)บนเว็บไซต์ Salesforce
    - ฟิลด์ `eula` ยืนยันว่าคุณยอมรับข้อตกลงสิทธิ์การใช้งานของผู้ใช้ (EULA) ค่าเริ่มต้นคือ `accept` คุณต้องยอมรับ EULA เพื่อใช้ Tableau Server หากคุณไม่ยอมรับ คุณจะไม่สามารถเรียกใช้ Tableau Server ได้
3. หลังจากบันทึกการเปลี่ยนแปลงไปยังไฟล์แล้ว ให้ส่งผ่านไฟล์ด้วยตัวเลือก `--file` เพื่อลงทะเบียน Tableau Server:
    
    `tsm register --file /path/to/<registration_file>.json`
    
    ตัวอย่าง:
    
    `tsm register --file C:\Users\mwatson\Documents\tableau-reg-file.json`

หากคุณมีการจัดการข้อมูลสำหรับ “การจัดการข้อมูล” หรือ “Advanced Management” คุณต้องเปิดใช้งานคีย์นั้นเพื่อใช้งานเพิ่มเติม คีย์ผลิตภัณฑ์สำหรับใบอนุญาตเหล่านี้ควรเปิดใช้งานหลังจากมีคีย์ผลิตภัณฑ์ความจุอย่างน้อยหนึ่งคีย์ได้เปิดใช้งานบนเซิร์ฟเวอร์แล้วเท่านั้น

- โปรดดูข้อมูลใบอนุญาตเพิ่มเติมเกี่ยวกับ Tableau Data Management ที่ [สิทธิ์อนุญาต Data Management](https://help.tableau.com/current/server/th-th/dm_license.htm)
- โปรดดูข้อมูลใบอนุญาตเพิ่มเติมเกี่ยวกับ Tableau Advanced Management [เกี่ยวกับ Tableau Advanced Management ใน Tableau Server](https://help.tableau.com/current/server/th-th/itm_intro.htm)

## ขั้นตอนถัดไป

- [กำหนดการตั้งค่าโหนดเริ่มต้น](https://help.tableau.com/current/server/th-th/config_general.htm)

## บทความอื่นๆ ในส่วนนี้