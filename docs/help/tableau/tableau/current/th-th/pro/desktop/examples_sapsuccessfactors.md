---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10b3e071f72c889cb4cc485f992fa7635e01b6ec1d8cc6b0f81b4923f680bc3c
title: SAP SuccessFactors
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/examples_sapsuccessfactors.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/examples_sapsuccessfactors.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fde1d5c4333d92653feb37706c38c351b8dc0d14d555383aab55542b4ab445a4
description: Connect Tableau to the SAP SuccessFactors application and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# SAP SuccessFactors

บทความนี้อธิบายวิธีการเชื่อมต่อ Tableau กับแอปพลิเคชัน SAP SuccessFactors และตั้งค่าแหล่งข้อมูล

## ก่อนที่คุณจะเริ่มต้น

ก่อนที่คุณจะเริ่มต้น ให้รวบรวมข้อมูลการเชื่อมต่อดังนี้

- ID บัญชีสภาพแวดล้อม
- ข้อมูลการตรวจสอบสิทธิ์

### ต้องมีไดรเวอร์

ตัวเชื่อมต่อนี้ต้องการไดรเวอร์เพื่อติดต่อกับฐานข้อมูล หากไม่ได้มีการติดตั้งไดรเวอร์ในคอมพิวเตอร์ของคุณ Tableau จะแสดงข้อความในกล่องโต้ตอบการเชื่อมต่อพร้อมลิงก์ไปยังหน้า[ดาวน์โหลดไดรเวอร์](https://www.tableau.com/th-th/support/drivers) ซึ่งคุณจะพบลิงก์ของไดรเวอร์และคำแนะนำในการติดตั้ง

## ทำการเชื่อมต่อและตั้งค่าแหล่งข้อมูล

1. เปิด Tableau และเลือก SuccessFactors ในส่วนเชื่อมต่อ หากต้องการดูรายการการเชื่อมต่อข้อมูลทั้งหมด โปรดเลือกเพิ่มเติมในส่วนไปยังเซิร์ฟเวอร์ จากนั้นทำตามขั้นตอนต่อไปนี้
    
    1. ป้อน ID แอปพลิเคชัน
    2. ป้อนข้อมูลการตรวจสอบสิทธิ์
    3. เลือก**เข้าสู่ระบบ**
    
    **หมายเหตุ:** หาก Tableau ไม่สามารถทำการเชื่อมต่อได้ ให้ตรวจสอบว่าข้อมูลเข้าสู่ระบบนั้นถูกต้อง หากยังคงเชื่อมต่อไม่ได้ โปรดติดต่อผู้ดูแลเครือข่ายหรือผู้ดูแลระบบฐานข้อมูลของคุณ
2. บนหน้าแหล่งข้อมูล ให้ทำดังนี้
    
    1. (ไม่บังคับ) เลือกชื่อแหล่งข้อมูลเริ่มต้นที่ด้านบนของหน้า แล้วป้อนชื่อแหล่งข้อมูลที่ไม่ซ้ำกันสำหรับใช้ใน Tableau ตัวอย่างเช่น ใช้แบบแผนการตั้งชื่อแหล่งข้อมูลที่ช่วยให้ผู้ใช้รายอื่นๆ ทราบว่าต้องเชื่อมต่อกับแหล่งข้อมูลใด
    2. เลือกฐานข้อมูลจากรายการดรอปดาวน์**ฐานข้อมูล**
    3. ในส่วน**ตาราง** ให้เลือกตารางหรือใช้กล่องค้นหาเพื่อค้นหาตารางตามชื่อ
    
    ## ดูเพิ่มเติม
    
    - [ตั้งค่าแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/datasource_prepare.htm) เพิ่มข้อมูลเพิ่มเติมลงในแหล่งข้อมูลนี้หรือเตรียมข้อมูลของคุณก่อนที่คุณจะวิเคราะห์
    - [สร้างแผนภูมิและวิเคราะห์ข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/design_and_analyze.htm) – เริ่มการวิเคราะห์ข้อมูลของคุณ