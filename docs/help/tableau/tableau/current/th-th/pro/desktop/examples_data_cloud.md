---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a7285430588d5bbfa1485534f9a194579252f1a14dea7a81c70015562b2a706d
title: Salesforce Data 360
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/examples_data_cloud.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/examples_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45b1c3a315a2785679d4d57183c9d3461b07d634726c89cccbee3cb1c6e5e344
description: Connect Tableau to Salesforce Data 360 (formerly Data Cloud) and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Data Cloud
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Salesforce Data 360

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

ตัวเชื่อมต่อ Salesforce Data Cloud เปิดตัวพร้อมกับ Tableau Desktop 2023.2 ตัวเชื่อมต่อนี้เชื่อมต่อ Tableau กับ Data Cloud ได้อย่างราบรื่น และพร้อมใช้งานสำหรับ Tableau Desktop, Tableau Cloud, Tableau Server และ Tableau Prep เมื่อเปรียบเทียบกับตัวเชื่อมต่อ CDP รุ่นเก่า ตัวเชื่อมต่อ Salesforce Data Cloud เชื่อมต่อได้ง่ายกว่า แสดงป้ายกำกับออบเจ็กต์แทนชื่อ API และขับเคลื่อนด้วยการค้นหาแบบด่วน

**หมายเหตุ:** Data Cloud เดิมเรียกว่า Customer Data Platform (CDP) ตัวเชื่อมต่อ Customer Data Platform ถูกเลิกใช้งานในเดือนตุลาคม 2023 และไม่สามารถใช้กับการเชื่อมต่อใหม่ใน Tableau Desktop 2024.2 และจะถูกลบออกทั้งหมดจาก Tableau Desktop 2024.3 เป็นต้นไป จะต้องสร้างแอสเซทที่มีอยู่ใหม่ซึ่งใช้ตัวเชื่อมต่อ CDP ด้วยตัวเชื่อมต่อ Salesforce Data Cloud

หากคุณใช้ Tableau Desktop 2023.1 หรือก่อนหน้า โปรดดู [Tableau Desktop (เวอร์ชัน 2023.1 และก่อนหน้า)](#Tableau)

## Tableau Desktop (เวอร์ชัน 2023.2 และใหม่กว่า)

ทำตามขั้นตอนต่อไปนี้เพื่อเชื่อมต่อกับ Salesforce Data 360

1. เลือกเมนูข้อมูล จากนั้นเลือกแหล่งข้อมูลใหม่ (หากคุณเพิ่งเปิดใช้งาน Tableau Desktop ไม่ต้องสนใจขั้นตอนนี้)
2. ในแผงเชื่อมต่อ ใต้ส่วนไปยังเซิร์ฟเวอร์ ให้เลือก Salesforce Data Cloud
3. เข้าสู่ระบบและอนุญาตให้เข้าถึงเมื่อได้รับแจ้ง
4. เลือกพื้นที่เก็บข้อมูล พื้นที่เก็บข้อมูลแสดงถึงการแยกทางตรรกะของข้อมูลใน Data Cloud ไม่มีพื้นที่เก็บข้อมูลก่อนการเปิดตัว Salesforce ในวันที่ 23 มิถุนายน
5. หากใช้ Tableau Desktop 2024.1 ขึ้นไป ให้ใช้ออบเจ็กต์เพื่อกรองตามประเภทของออบเจ็กต์ Data Cloud หรือเลือกออบเจ็กต์ทั้งหมด

## Tableau Desktop (เวอร์ชัน 2023.1 และก่อนหน้า)

> [!WARNING]
> 
> **คำเตือน:** Customer Data Platform (CDP) ถูกเลิกใช้งานในเดือนตุลาคม 2023 และไม่สามารถใช้กับการเชื่อมต่อใหม่ใน Tableau Desktop 2024.2 และจะถูกลบออกทั้งหมดจาก Tableau Desktop 2024.3 เป็นต้นไป จะต้องสร้างแอสเซทที่มีอยู่ใหม่ซึ่งใช้ตัวเชื่อมต่อ CDP ด้วยตัวเชื่อมต่อ Salesforce Data Cloud

### ขั้นตอนที่ 1: ติดตั้งไดรเวอร์ JDBC สำหรับ Salesforce Data Cloud

**หมายเหตุ:** เวอร์ชัน 2023.1 สำหรับ Tableau Desktop ใช้งานได้กับไดรเวอร์ JDBC เวอร์ชัน 18 ขึ้นไปเท่านั้น

1. ดาวน์โหลดไดรเวอร์ JDBC ล่าสุด (ไฟล์ Salesforce-CDP-jdbc-\[version\].jar) จากเว็บไซต์ GitHub ของ Salesforce CDP ที่ [Salesforce-CDP-jdbc](https://github.com/forcedotcom/Salesforce-CDP-jdbc/releases)
2. ย้ายไฟล์ Salesforce-CDP-jdbc-\[version\].jar ที่ดาวน์โหลดไปยังตำแหน่งต่อไปนี้

- Windows: `C:\Program Files\Tableau\Drivers`
- macOS ที่ `/Users/[user]/Library/Tableau/Drivers`

**หมายเหตุ:** เลิกซ่อนโฟลเดอร์เพื่อดู

### ขั้นตอนที่ 2: เปิดใช้งานการเข้าถึงจาก Tableau ไปยัง Salesforce

Tableau ใช้ประโยชน์จากฟีเจอร์ “แอปที่เชื่อมต่อ” เมื่อสร้างการเชื่อมต่อกับ Salesforce การเข้าถึงจะจำกัดเฉพาะผู้ใช้ Salesforce ที่กำหนดให้กับชุดสิทธิ์การใช้งานหรือโปรไฟล์เฉพาะเจาะจงเมื่อกำหนดค่า Salesforce ตามที่อธิบายไว้ใน[วิธีควบคุมการเข้าถึงจาก Tableau ใน Salesforce](https://help.salesforce.com/s/articleView?id=004691758&type=1) ในฐานความรู้ Salesforce

### ขั้นตอนที่ 3: เชื่อมต่อกับ Salesforce Data 360 ใน Tableau Desktop

1. เปิดใช้ Tableau Desktop (2021.1 ขึ้นไป)
2. ไปที่ Connect (เชื่อมต่อ) > To a Server (ไปยังเซิร์ฟเวอร์) และเลือก Salesforce CDP
3. ในกล่องข้อความ Salesforce CDP ให้ยืนยันว่าเลือก _OAuth_ ในช่อง Authentication (การตรวจสอบสิทธิ์)แล้ว และเลือก _https://login.salesforce.com_ ในช่อง OAuth instance URL (URL อินสแตนซ์ของ OAuth) แล้ว
4. เลือกเข้าสู่ระบบเพื่อเปิดหน้าต่างใหม่ในเว็บเบราว์เซอร์
5. เข้าสู่ระบบด้วยชื่อผู้ใช้และรหัสผ่านของคุณ
6. เลือกอนุญาต
7. ปิดหน้าต่างเบราว์เซอร์

Tableau Desktop ได้เชื่อมต่อกับ Salesforce Data 360 แล้วและคุณสามารถใช้งาน Tableau ได้

## Tableau Cloud และ Tableau Server

การเชื่อมต่อโดยใช้การเขียนเว็บของ Tableau Cloud นั้นคล้ายกับ Tableau Desktop

- **Tableau Cloud**: [เชื่อมต่อการเขียนเว็บของ Tableau Cloud กับ Data Cloud](https://help.tableau.com/current/online/th-th/config_oauth_sfdc_cdp_online.htm)

Tableau Server กำหนดให้มีการกำหนดค่าเพิ่มเติม ใช้ลิงก์ต่อไปนี้เพื่อดูเพิ่มเติม

- **Tableau Server (Windows)**: [เชื่อมต่อ Tableau Server กับ Data Cloud](https://help.tableau.com/current/server/th-th/config_oauth_sfdc_cdp.htm)
- **Tableau Server (Linux)**:[เชื่อมต่อ Tableau Server กับ Data Cloud](https://help.tableau.com/current/server-linux/th-th/config_oauth_sfdc_cdp.htm)

## ขั้นตอนถัดไป

### ใช้แดชบอร์ดแบบด่วนเพื่อดูข้อมูลเชิงลึกอย่างรวดเร็ว

คุณสามารถแสดงข้อมูลของคุณเป็นภาพได้อย่างรวดเร็วโดยใช้แดชบอร์ดแบบด่วน แดชบอร์ดแบบด่วนของ Tableau เป็นแดชบอร์ดที่สร้างไว้ล่วงหน้าซึ่งออกแบบมาเพื่อช่วยให้คุณเริ่มต้นการวิเคราะห์ข้อมูลได้อย่างรวดเร็ว ซึ่งได้รับการปรับให้เหมาะกับอุตสาหกรรมและการใช้งานระดับองค์กรโดยเฉพาะ แดชบอร์ดแบบด่วนสร้างขึ้นด้วยข้อมูลตัวอย่างซึ่งคุณสามารถสลับไปเป็นข้อมูลของคุณเองได้ จึงช่วยให้คุณค้นพบข้อมูลเชิงลึกได้ด้วยการตั้งค่าเพียงไม่กี่อย่าง คุณสามารถใช้แดชบอร์ดแบบด่วนได้ใน [Tableau Exchange](https://exchange.tableau.com/) หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับแดชบอร์ดแบบด่วน โปรดดูที่[ใช้แดชบอร์ดแบบด่วนเพื่อแสดงข้อมูลเป็นภาพอย่างรวดเร็ว](https://help.tableau.com/current/online/th-th/accelerators.htm) คุณอาจต้องการลองใช้แดชบอร์ดแบบด่วนของ Salesforce Data Cloud ต่อไปนี้

#### แดชบอร์ดแบบด่วนการแก้ปัญหาข้อมูลประจำตัวของ Salesforce Data Cloud

คุณสามารถใช้ Identity Resolution Accelerator เพื่อสำรวจว่าการแก้ปัญหาข้อมูลประจำตัวใน Salesforce Data Cloud ทำงานเป็นอย่างไรบ้างสำหรับธุรกิจของคุณ คุณสามารถดูแหล่งที่มาที่คุณนำเข้า ดูว่าแหล่งที่มาเหล่านั้นมีส่วนเกี่ยวกับกับ Unified Individuals อย่างไร และดูองค์ประกอบของแหล่งที่มาเหล่านั้นได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[การแก้ปัญหาข้อมูลประจำตัวของ Salesforce Data Cloud](https://exchange.tableau.com/products/624)

#### แดชบอร์ดแบบด่วนแคมเปญการตลาดทางอีเมลของ Salesforce Data Cloud

คุณสามารถใช้แดชบอร์ดแบบด่วนสำหรับแคมเปญการตลาดทางอีเมลของ CDP เพื่อตรวจสอบประสิทธิภาพของแคมเปญอีเมลของคุณได้ตั้งแต่ต้นจนจบ โดยสามารถสำรวจแคมเปญที่มีคอนเวอร์ชันสูงสุด แนวโน้มของอีเมลตามช่วงเวลา และอื่นๆ หากต้องการข้อมูลเพิ่มเติม โปรดดู[แคมเปญการตลาดทางอีเมลของ Salesforce Data Cloud](https://exchange.tableau.com/products/688)

#### แดชบอร์ดแบบด่วนการมีส่วนร่วมของลูกค้าของ Salesforce Data Cloud

แดชบอร์ดแบบด่วนนี้เป็นแดชบอร์ดเชิงสำรวจที่ช่วยให้ทีมการตลาดและทีมฝ่ายขายมีมุมมองที่ครอบคลุมเกี่ยวกับระดับการมีส่วนร่วมของลูกค้าในช่องทางต่างๆ ต่อไปนี้

- Sales
- อีเมล
- ข้อความ (SMS)
- เว็บไซต์
- การแจ้งเตือนแบบพุช

แดชบอร์ดแบบด่วนนี้ช่วยให้ทีมเหล่านี้สามารถเลือกช่องทางที่ดีที่สุดในการโต้ตอบกับลูกค้า พัฒนาข้อความที่เกี่ยวข้อง และสร้างประสบการณ์ที่ดีให้แก่ลูกค้าเพื่อเพิ่มความภักดีและการรักษาลูกค้า หากต้องการข้อมูลเพิ่มเติม โปรดดู[การมีส่วนร่วมของลูกค้าของ Salesforce Data Cloud](https://exchange.tableau.com/products/727)

### ดูเพิ่มเติม:

- ความช่วยเหลือของ Salesforce: [ตั้งค่า Tableau ใน Customer Data Platform](https://help.salesforce.com/s/articleView?id=sf.c360_a_set_up_tableau_connected_app.htm&type=5&language=en_US)
- ความช่วยเหลือของ Salesforce: [การใช้ข้อมูลของ Customer Data Platform ใน Tableau](https://help.salesforce.com/s/articleView?id=sf.c360_a_using_customer_360_aud_data_in_tableau.htm&type=5&language=en_US)