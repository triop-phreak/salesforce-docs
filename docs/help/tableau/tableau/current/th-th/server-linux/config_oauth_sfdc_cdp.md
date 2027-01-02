---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: abd5e398cfb0731cae2c8f8e9cdb8e221fb592d40ff6b8b0fcb498b1cc7a1485
title: เชื่อมต่อ Tableau Server กับ Salesforce Data Cloud
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/config_oauth_sfdc_cdp.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/config_oauth_sfdc_cdp.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b89eb275024a79c5dca6df567a6dd2ff2be919bba7afbc37cc918f7af733f8c2
description: Connect Tableau Server to Salesforce Data Cloud (Data 360) using OAuth and the JDBC driver.
products:
  - Data Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เชื่อมต่อ Tableau Server กับ Salesforce Data Cloud

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

ตัวเชื่อมต่อ Salesforce Data Cloud เปิดตัวสำหรับ Tableau Desktop และ Tableau Prep ในเวอร์ชัน 2023.2 สำหรับ Tableau Cloud ในเดือนมิถุนายน 2023 และสำหรับ Tableau Server ในเวอร์ชัน 2023.3 ตัวเชื่อมต่อนี้เชื่อมต่อ Tableau กับ Data Cloud ได้อย่างราบรื่น และพร้อมใช้งานสำหรับ Tableau Desktop, Tableau Cloud, Tableau Server และ Tableau Prep เมื่อเปรียบเทียบกับตัวเชื่อมต่อ CDP รุ่นเก่า ตัวเชื่อมต่อ Salesforce Data Cloud เชื่อมต่อได้ง่ายกว่า แสดงป้ายกำกับออบเจ็กต์แทนชื่อ API และขับเคลื่อนด้วยการค้นหาแบบด่วน

**หมายเหตุ:** Data Cloud เดิมเรียกว่า Customer Data Platform (CDP) ตัวเชื่อมต่อ CDP ถูกเลิกใช้งานใน Tableau Server 2023.3 ไม่สามารถใช้งานได้ใน Tableau Server 2024.2 และถูกนำออกทั้งหมดจาก Tableau Server 2025.1 และเวอร์ชันที่ใหม่กว่า จะต้องสร้างแอสเซทที่มีอยู่ใหม่ซึ่งใช้ตัวเชื่อมต่อ CDP ด้วยตัวเชื่อมต่อ Salesforce Data Cloud

หากคุณใช้ Tableau Server 2023.1 หรือก่อนหน้า โปรดดู [Tableau Server (เวอร์ชัน 2023.1 และก่อนหน้า)](#Tableau)

## Tableau Server (เวอร์ชัน 2023.3 ขึ้นไป)

### ขั้นตอนที่ 1: เปิดใช้งานการผสานรวมแอปใน Salesforce

หากต้องการเปิดใช้งานการผสานรวม Tableau กับ Salesforce คุณก่อนอื่นคุณจะต้องกำหนดค่าการผสานรวมแอปพลิเคชันใน Salesforce เราขอแนะนำอย่างยิ่งให้ใช้แอปไคลเอ็นต์ภายนอก หากพร้อมใช้งาน คุณสามารถใช้แอปที่เชื่อมต่อของ Salesforce ได้

#### สร้างแอปไคลเอ็นต์ภายนอก (แนะนำ)

ตั้งแต่ฤดูใบไม้ผลิปี 2026 เป็นต้นไป แอปของ Salesforce และแอปไคลเอยต์ภายนอกจะเป็นแอปที่เชื่อมต่อรุ่นถัดไป และขอแนะนำให้เปิดใช้การผสานรวม Tableau กับ Salesforce

1. เข้าสู่ระบบบัญชีนักพัฒนา Salesforce.com และคลิกชื่อผู้ใช้ที่ด้านขวาบนของหน้า จากนั้นเลือกตั้งค่า
2. ในบานหน้าต่างนำทางด้านซ้าย ใต้แอป ให้เลือกตัวจัดการแอป
3. ในส่วนตัวจัดการแอป Lightning Experience ให้คลิกแอปไคลเอ็นต์ภายนอกใหม่
4. ในตัวจัดการแอปไคลเอ็นต์ภายนอก ให้กำหนดค่าคีย์ลูกค้าที่จำเป็น ข้อมูลลับของลูกค้า และ URL การเรียกกลับที่จำเป็นในขั้นตอนที่ 2
5. คลิกสร้าง
6. หลังจากที่คุณสร้างแอปแล้ว ให้เลือกแท็บการตั้งค่า
7. ตรวจสอบคีย์ผู้บริโภค และข้อมูลลับในการตั้งค่า OAuth

เมื่อเสร็จสิ้นแล้ว ให้ไปที่**ขั้นตอนที่ 2: กำหนดค่า Tableau Server สำหรับ Salesforce.com OAuth**

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการสร้างแอปไคลเอ็นต์ภายนอก โปรดดู [สร้างแอปไคลเอ็นต์ภายนอก](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) ในความช่วยเหลือของ Salesforce

#### สร้างแอปที่เชื่อมต่อกับ Salesforce (เลิกใช้งานแล้ว)

> [!WARNING]
> 
> **สำคัญ:** ตั้งแต่ Salesforce รุ่นฤดูใบไม้ผลิปี 26 เป็นต้นไป การสร้างแอปที่เชื่อมต่อจะถูกจํากัด คุณสามารถใช้แอปที่เชื่อมต่อที่มีอยู่ต่อไปได้ในระหว่างและหลังฤดูใบไม้ผลิ '26 แต่ขอแนะนําให้ใช้แอปไคลเอ็นต์ภายนอก หากต้องการข้อมูลเพิ่มเติม โปรดดูข้อมูลต่อไปนี้ในความช่วยเหลือของ Salesforce: [ไม่สามารถสร้างแอปที่เชื่อมต่อใหม่ได้อีกต่อไปในฤดูใบไม้ผลิปี '26](https://help.salesforce.com/s/articleView?id=005228017), [สร้างแอปไคลเอ็นต์ภายนอก](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) และ[แอปที่เชื่อมต่อไปยังการย้ายแอปสำหรับไคลเอ็นต์ภายนอก](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

ตัวเชื่อมต่อ Salesforce Data Cloud กำหนดให้คุณสร้างแอปที่เชื่อมต่อใน Salesforce

ทั้งตัวเชื่อมต่อ Salesforce Data Cloud และตัวเชื่อมต่อ Salesforce สามารถใช้แอปที่เชื่อมต่อเดียวกัน ดังนั้นหากคุณใช้ตัวเชื่อมต่อ Salesforce อยู่แล้ว คุณจะต้องเพิ่มขอบเขต Customer Data Platform สามขอบเขตที่ระบุไว้ในขั้นตอนที่ 7 ลงในแอปที่เชื่อมต่อที่มีอยู่ของคุณเท่านั้น

หากต้องการดูขั้นตอนทั่วไป โปรดดู[กําหนดค่าการตั้งค่าแอปที่เชื่อมต่อพื้นฐาน](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5)ในความช่วยเหลือของ Salesforce หรือทําตามขั้นตอนที่อธิบายด้านล่าง

1. เข้าสู่ระบบบัญชีนักพัฒนา Salesforce.com และคลิกชื่อผู้ใช้ที่ด้านขวาบน จากนั้นเลือกตั้งค่า
2. ในแผงนําทางด้านซ้าย ภายใต้แอป ให้ค้นหา “แอปไคลเอ็นต์ภายนอก” แล้วเลือกการตั้งค่าแอปไคลเอ็นต์ภายนอก
3. คลิกแอปที่เชื่อมต่อใหม่
4. ในข้อมูลพื้นฐาน ตั้งชื่อแอป แตะ APIfield เพื่อให้ระบบป้อนข้อมูลโดยอัตโนมัติในรูปแบบที่ถูกต้อง และป้อนอีเมลติดต่อสำหรับแอป
5. ในส่วน API \[เปิดใช้งานการตั้งค่า OAuth\] ให้เลือกเปิดใช้งานการตั้งค่า OAuth
6. ในการตั้งค่า OAuth ใหม่ที่ปรากฏขึ้น สำหรับ Callback URL ให้ป้อนชื่อโดเมนที่มีคุณสมบัติครบถ้วนของเซิร์ฟเวอร์คุณ โดยใช้โปรโตคอล `https` และผนวกข้อความต่อไปนี้กับ URL: `auth/add_oauth_token`  
    ตัวอย่าง:  
    `https://www.your_tableau_server.com/auth/add_oauth_token`
7. ย้ายรายการต่อไปนี้จากขอบเขต OAuth ที่ใช้ได้ไปยังขอบเขต OAuth ที่เลือก:
    - เข้าถึงบริการ URL สำหรับข้อมูลประจำตัว (ID, โปรไฟล์, อีเมล, ที่อยู่, โทรศัพท์)
    - จัดการข้อมูลผู้ใช้ผ่าน API (api)
    - ดำเนินการตามคำขอได้ตลอดเวลา (refresh\_token, การเข้าถึงแบบออฟไลน์)
    - ทำการค้นหา ANSI SQL บนข้อมูล Customer Data Platform (cdp\_query\_api)
    - จัดการข้อมูลโปรไฟล์ Customer Data Platform (cdp\_profile\_api)
    - จัดการข้อมูล API การนำเข้า Customer Data Platform (cdp\_ingest\_api)
8. คลิกบันทึก

หลังจากที่คุณบันทึกแอป Salesforce จะเติมข้อมูลลงในส่วน API ด้วย ID ต่อไปนี้ที่คุณจะใช้ในการกำหนดค่า Tableau Server ได้แก่

- คีย์ผู้บริโภค
- ข้อมูลลับผู้บริโภค
- Callback URL

### ขั้นตอนที่ 2: กำหนดค่า Tableau Server สำหรับ Salesforce.com OAuth

เมื่อแอปที่เชื่อมต่อของคุณสร้างขึ้นใน Salesforce รวมถึงว่าคุณมีคีย์ลูกค้า ข้อมูลลับของลูกค้า และ Callback URL คุณจะสามารถกำหนดค่า Tableau Server เพื่อใช้ในการเชื่อมต่อข้อมูลและเอาต์พุตของ Salesforce และ Einstein Discovery ได้

1. ในคอมพิวเตอร์ Tableau Server ที่ข้อความแจ้งคำสั่ง ให้เรียกใช้คำสั่งต่อไปนี้  
    `tsm configuration set -k oauth.salesforce.client_id -v <your_customer_key>`  
    `tsm configuration set -k oauth.salesforce.client_secret -v <your_customer_secret>`  
    `tsm configuration set -k oauth.salesforce.redirect_uri -v <your_redirect_URL>`
2. (ไม่บังคับ) หากต้องการเปลี่ยนเซิร์ฟเวอร์เริ่มต้นสำหรับเข้าสู่ระบบ ให้ป้อนคำสั่งต่อไปนี้  
    `tsm configuration set -k oauth.salesforce.server_base_url -v <URL>`
3. ป้อนคำสั่งต่อไปนี้เพื่อนำการเปลี่ยนแปลงไปปรับใช้  
    `tsm pending-changes apply`  
    หากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์ คำสั่งใช้การเปลี่ยนแปลงที่รอดำเนินการจะแสดงข้อความแจ้งเพื่อแจ้งให้คุณทราบว่าจะรีสตาร์ท โดยข้อความแจ้งนี้จะปรากฏขึ้นแม้ว่าเซิร์ฟเวอร์จะหยุดทำงาน แต่ในกรณีนี้จะไม่มีการรีสตาร์ท คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่การดำเนินการนี้จะไม่เปลี่ยนลักษณะการรีสตาร์ท หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู tsm pending-changes apply

## กำหนดค่า OAuth แบบกำหนดเองสำหรับไซต์

หากต้องการคำแนะนำในการตั้งค่า โปรดดูหัวข้อ[การเชื่อมต่อ OAuth](https://help.tableau.com/current/server-linux/th-th/protected_auth.htm#configure-custom-oauth-for-a-site)

## Tableau Server (เวอร์ชัน 2023.1 และก่อนหน้า)

> [!WARNING]
> 
> **สำคัญ:** Customer Data Platform ถูกเลิกใช้งานในเดือนตุลาคม 2023 และไม่สามารถใช้งานใน Tableau Server 2024.2, และจะถูกนำออกทั้งหมดจาก Tableau Server 2025.1 เป็นต้นไป หากคุณกำลังใช้แอสเซทที่ใช้ตัวเชื่อมต่อ CDP ทาง Tableau ขอแนะนำอย่างยิ่งให้คุณอัปเกรดและใช้ตัวเชื่อมต่อ Salesforce Data Cloud แทน

ส่วนนี้จะอธิบายวิธีเชื่อมต่อจาก Tableau Server ไปยัง Salesforce Customer Data Platform ผ่านการตรวจสอบสิทธิ์แบบ OAuth

ขั้นตอนที่อธิบายในส่วนนี้จำเป็นต้องใช้ข้อมูล Salesforce Customer Data Platform ใน Tableau Server

### ขั้นตอนที่ 1: ตั้งค่าตัวเชื่อมต่อ

1. ดาวน์โหลดตัวเชื่อมต่อ Salesforce Customer Data Platform ล่าสุด (ไฟล์ Salesforce\_CDP.taco) จากไซต์[ตัวเชื่อมต่อ Tableau Exchange](https://extensiongallery.tableau.com/products/270)
2. ย้ายไฟล์ .taco ไปยังโฟลเดอร์ตัวเชื่อมต่อ Tableau

- Windows: `C:\Users[Windows User]\Documents\My Tableau Repository\Connectors`
- Linux: `/opt/tableau/connectors` หรือ `/var/opt/tableau_server/data/tabsvc/vizqlserver/Connectors/`

1. รีสตาร์ท Tableau Server

### ขั้นตอนที่ 2: ติดตั้งไดรเวอร์ JDBC ของ Customer Data Platform

**หมายเหตุ:** Tableau เวอร์ชัน 2023.1 สำหรับ Server เข้ากันได้กับไดรเวอร์ JDBC เวอร์ชัน 18 ขึ้นไปเท่านั้น

1. ดาวน์โหลดไดรเวอร์ JDBC ล่าสุด (ไฟล์ Salesforce-CDP-jdbc-\[version\].jar) จากไซต์ GitHub ของ Salesforce CDP: [https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases)
2. ย้ายไฟล์ Salesforce-CDP-jdbc-\[version\].jar ที่ดาวน์โหลดไปยังตำแหน่งต่อไปนี้

- Windows: `C:\Program Files\Tableau\Drivers`
- Linux: `/opt/tableau/tableau_driver/jdbc`

### ขั้นตอนที่ 3: สร้างแอปที่เชื่อมต่อกับ Salesforce

> [!WARNING]
> 
> **สำคัญ:** ตั้งแต่ Salesforce รุ่นฤดูใบไม้ผลิปี 26 เป็นต้นไป การสร้างแอปที่เชื่อมต่อจะถูกจํากัด คุณสามารถใช้แอปที่เชื่อมต่อที่มีอยู่ต่อไปได้ในระหว่างและหลังฤดูใบไม้ผลิ '26 แต่ขอแนะนําให้ใช้แอปไคลเอ็นต์ภายนอก หากต้องการข้อมูลเพิ่มเติม โปรดดูข้อมูลต่อไปนี้ในความช่วยเหลือของ Salesforce: [ไม่สามารถสร้างแอปที่เชื่อมต่อใหม่ได้อีกต่อไปในฤดูใบไม้ผลิปี '26](https://help.salesforce.com/s/articleView?id=005228017), [สร้างแอปไคลเอ็นต์ภายนอก](https://help.salesforce.com/s/articleView?id=xcloud.create_a_local_external_client_app.htm&type=5) และ[แอปที่เชื่อมต่อไปยังการย้ายแอปสำหรับไคลเอ็นต์ภายนอก](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_to_external_client_app_migration.htm&type=5)

หลังจากที่สร้างขอบเขต API แล้ว ให้สร้างแอปที่เชื่อมต่อ หากต้องการดูขั้นตอนทั่วไป โปรดดู[กําหนดค่าการตั้งค่าแอปที่เชื่อมต่อพื้นฐาน](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_create_basics.htm&type=5)ในความช่วยเหลือของ Salesforce หรือทําตามขั้นตอนที่อธิบายไว้ด้านล่างเพื่อจัดการการมอบหมาย OAuth จาก Tableau Server

1. เข้าสู่ระบบบัญชี Salesforce Customer Data Platform ในฐานะผู้ดูแล คลิกชื่อผู้ใช้ของคุณที่มุมขวาบน จากนั้นเลือกตั้งค่า
2. ในแผงนําทางด้านซ้าย ภายใต้แอป ให้ค้นหา “แอปไคลเอ็นต์ภายนอก” แล้วเลือกการตั้งค่าแอปไคลเอ็นต์ภายนอก
3. คลิกแอปที่เชื่อมต่อใหม่
4. ในส่วน ข้อมูลทั่วไป ให้ตั้งชื่อแอปที่เชื่อมต่อ (ตัวอย่างเช่น Example.com) แตะที่ฟิลด์ API เพื่อให้ฟิลด์สร้างรูปแบบที่ถูกต้องเอง และกรอกที่อยู่อีเมลสำหรับติดต่อของแอป
5. ในส่วน API \[เปิดใช้งานการตั้งค่า OAuth\] ให้เลือก เปิดใช้งานการตั้งค่า OAuth และดำเนินการต่อไปนี้:
    
    1. ในการตั้งค่า OAuth ใหม่ที่ปรากฏขึ้น สำหรับ Callback URL ให้พิมพ์ชื่อโดเมนที่มีคุณสมบัติครบถ้วน (FQDN) ของ Tableau Server ของคุณโดยใช้โปรโตคอล `https` และเพิ่มข้อความต่อไปนี้ต่อท้าย URL: `/auth/add_oauth_token`
        
        ตัวอย่าง: `https://example.com/auth/add_oauth_token`
    2. ย้ายรายการต่อไปนี้จากขอบเขต OAuth ที่ใช้ได้ไปยังขอบเขต OAuth ที่เลือก:
        
        - จัดการข้อมูลผู้ใช้ผ่าน API (api)
        - ดำเนินคำขอในนามของคุณได้ทุกเวลา (refresh\_token, offline\_access)
        - จัดการข้อมูลโปรไฟล์ Customer Data Cloud (cdp\_profile\_api)
        - ทำการค้นหา ANSI SQL บนข้อมูล Customer Data Platform (cdp\_query\_api)
6. เมื่อเสร็จแล้ว ให้คลิกบันทึก
7. ไปที่รายการ ตัวจัดการแอป และไปที่แอปที่เชื่อมต่อของคุณ คลิกที่ลูกศรเมนูดรอปดาวน์และเลือก จัดการ

หลังจากที่บันทึกแอปแล้ว จะมีการป้อนข้อมูล ID ต่อไปนี้ในส่วน API (เปิดใช้งานการตั้งค่า OAuth) ซึ่งคุณจะใช้ในการกำหนดค่า Tableau Server

- คีย์ผู้บริโภค
- ข้อมูลลับผู้บริโภค
- Callback URL
    
    **หมายเหตุ:** บันทึกคีย์ผู้บริโภค ข้อมูลลับ และ URL การเรียกกลับของคุณเพื่อใช้ในภายหลัง

## ใช้ OAuth กับ Customer Data Platform

โปรดพิจารณาการกำหนดค่าไคลเอ็นต์ OAuth แบบกำหนดเองให้เป็น 1) เขียนทับไคลเอนต์ OAuth หากกำหนดค่าให้กับเซิร์ฟเวอร์ หรือ 2) เปิดใช้งานการสนับสนุนเพื่อการเชื่อมต่อกับข้อมูลที่จำเป็นต้องมีไคลเอ็นต์ OAuth ที่ไม่ซ้ำกันอย่างปลอดภัย

หลังจากที่สร้างแอปที่เชื่อมต่อแล้วใน Salesforce และคุณมีคีย์ผู้บริโภค ข้อมูลลับผู้บริโภค และ URL การเรียกกลับแล้ว คุณสามารถกำหนดค่า Tableau Server สำหรับการเชื่อมต่อ OAuth ของ Customer Data Platform ได้ ในการเริ่มต้น ให้รวบรวมข้อมูลต่อไปนี้

- **คีย์ผู้บริโภค:** คีย์ผู้บริโภค หรือที่รู้จักกันในชื่อ ID ลูกค้าใน Tableau นั้นสร้างจากขั้นตอนสุดท้ายของขั้นตอนที่ 4 ใช้ค่านี้สำหรับ `[your_consumer_key]` ในคำสั่ง tsm ต่อไปนี้
- **ข้อมูลลับผู้บริโภค:** ข้อมูลลับผู้บริโภค หรือที่รู้จักกันในชื่อข้อมูลลับของลูกค้าใน Tableau นั้นสร้างจากขั้นตอนสุดท้ายของขั้นตอนที่ 4 ใช้ค่านี้สำหรับ `[your_consumer_secret]` ในคำสั่ง tsm ต่อไปนี้
- **Callback URL:** Callback URL หรือที่รู้จักกันในชื่อ URL ที่เปลี่ยนเส้นทางใน Tableau คือ URL ของ Tableau Server ของคุณ `https://example.com` และต่อท้ายด้วย "`/auth/add_oauth_token`" ใช้ค่านี้สำหรับ `[your_callback_url]` ในคำสั่ง tsm ต่อไปนี้
- **ID การกำหนดค่า:** ค่าของพารามิเตอร์ `oauth.config.id` ที่คุณใช้ใน tsm ต่อไปนี้: `customer_360_audience`

##### ใช้คำสั่ง TSM สำหรับการตั้งค่า OAuth

เรียกใช้คำสั่ง tsm ต่อไปนี้เพื่อกำหนดค่า OAuth

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"customer_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}]" --force-keys`

`tsm pending-changes apply`

##### การตั้งค่าตัวเชื่อมต่อหลายตัว

หากมีตัวเชื่อมต่อหลายตัวที่จะตั้งค่า คุณต้องรวมตัวเชื่อมต่อทั้งหมดไว้ในคำสั่งเดียว ตัวอย่าง: 

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"custom_360_audience\", \"oauth.config.client_id\":\"[your_consumer_key]\", \"oauth.config.client_secret\":\"[your_consumer_secret]\", \"oauth.config.redirect_uri\":\"[your_callback_url]\"}, {\"oauth.config.id\":\"dremio\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sqldb\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

### ขั้นตอนที่ 1: ลงทะเบียน ID ไคลเอ็นต์ OAuth และข้อมูลลับของไคลเอ็นต์

ดำเนินการตามขั้นตอนต่อไปนี้ให้เสร็จสิ้นเพื่อลงทะเบียนไคลเอ็นต์ OAuth ที่กำหนดเองไปยังไซต์ของคุณ

1. เข้าสู่ระบบ Tableau Server โดยใช้ข้อมูลเข้าสู่ระบบของผู้ดูแลไซต์และไปที่หน้า**การตั้งค่า**
2. ภายใต้**รีจิสทรีไคลเอ็นต์ OAuth** ให้เลือกปุ่ม**เพิ่มไคลเอ็นต์ OAuth**
3. สำหรับ**ประเภทการเชื่อมต่อ** ให้เลือก Customer Data Platform
4. สำหรับผู้ให้บริการ OAuth ให้เลือก **IDP ที่กำหนดเอง**
5. ป้อน **ID ไคลเอ็นต์**
6. ป้อน**ข้อมูลลับไคลเอ็นต์**
7. ป้อน **URL การเปลี่ยนเส้นทาง**
8. สำหรับ “เลือกไฟล์กำหนดค่า OAuth” ให้เลือกปุ่ม**เลือกไฟล์**เพื่ออัปโหลดไฟล์การกำหนดค่า
9. เลือกปุ่ม**เพิ่มไคลเอ็นต์ OAuth** เพื่อดำเนินการตามขั้นตอนการลงทะเบียนให้เสร็จสิ้น
10. เลือกปุ่ม “บันทึก” ที่ด้านล่างหรือด้านบนของหน้า “การตั้งค่า” เพื่อบันทึกการเปลี่ยนแปลง

### ขั้นตอนที่ 2: ยืนยันความถูกต้องและอัปเดตข้อมูลเข้าสู่ระบบที่บันทึกไว้

เพื่อให้แน่ใจว่าการเข้าถึงข้อมูลจะไม่ถูกรบกวน คุณ (และผู้ใช้ไซต์ของคุณ) จะต้องลบข้อมูลเข้าสู่ระบบที่บันทึกไว้ก่อนหน้าและเพิ่มข้อมูลเข้าสู่ระบบดังกล่าวอีกครั้ง

1. ไปยังหน้า “การตั้งค่าบัญชีของฉัน”
2. ภายใต้**ข้อมูลเข้าสู่ระบบที่บันทึกไว้สำหรับแหล่งข้อมูล** เลือก**ลบ**ถัดจากข้อมูลเข้าสู่ระบบที่บันทึกไว้ที่มีอยู่
3. ถัดจากตัวเชื่อมต่อเดียวกัน ให้เลือก**เพิ่ม**
4. ปฏิบัติตามข้อความแจ้งเพื่อเชื่อมต่อกับตัวเชื่อมต่อ Customer Data Platform
5. เลือก**บันทึก**

### ขั้นตอนที่ 3: แจ้งเตือนผู้ใช้เพื่ออัปเดตข้อมูลเข้าสู่ระบบที่บันทึกไว้

ตรวจสอบว่าคุณแจ้งให้ผู้ใช้ไซต์ของคุณอัปเดตข้อมูลเข้าสู่ระบบที่บันทึกไว้สำหรับตัวเชื่อมต่อ Customer Data Platform ผู้ใช้ไซต์สามารถใช้ขั้นตอนที่อธิบายไว้ใน “จัดการข้อมูลเข้าสู่ระบบที่บันทึกไว้สำหรับการเชื่อมต่อข้อมูล” เพื่ออัปเดตข้อมูลเข้าสู่ระบบที่บันทึกไว้

##### ดูเพิ่มเติม

- ความช่วยเหลือของ Salesforce: [ตั้งค่า Tableau ใน Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US)
- ความช่วยเหลือของ Salesforce: [เปิดใช้งาน Customer Data Platform ใน Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_enable_tableau_connector.htm&type=5&language=en_US)
- ความช่วยเหลือของ Salesforce: [การใช้ข้อมูลของ Customer Data Platform ใน Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US)