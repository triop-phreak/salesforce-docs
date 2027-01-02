---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3e75ca5c081ecf289075f32e577c62441d65162889452b8dc36db9a11966c5a6
title: Oracle Netsuite
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/th-th/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fd98a11752055e8163aed4aa347450b52d3f66ec6d89b93387bbc989538b5104
description: Connect Tableau to Oracle NetSuite and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Oracle NetSuite

บทความนี้อธิบายวิธีการเชื่อมต่อ Tableau กับ Oracle NetSuite และตั้งค่าแหล่งข้อมูล

## ก่อนที่คุณจะเริ่มต้น

ก่อนที่คุณจะเริ่มต้น ให้รวบรวมข้อมูลการเชื่อมต่อนี้

- ID บัญชีสภาพแวดล้อม
- ข้อมูลการตรวจสอบสิทธิ์

### ต้องมีไดรเวอร์

ตัวเชื่อมต่อนี้ต้องการไดรเวอร์เพื่อติดต่อกับฐานข้อมูล หากไม่ได้มีการติดตั้งไดรเวอร์ในคอมพิวเตอร์ของคุณ Tableau จะแสดงข้อความในกล่องโต้ตอบการเชื่อมต่อพร้อมลิงก์ไปยังหน้า[ดาวน์โหลดไดรเวอร์](https://www.tableau.com/th-th/support/drivers) ซึ่งคุณจะพบลิงก์ของไดรเวอร์และคำแนะนำในการติดตั้ง

## ทำการเชื่อมต่อและตั้งค่าแหล่งข้อมูล

1. เปิด Tableau แล้วไปที่ส่วนเชื่อมต่อและเลือก Oracle NetSuite หากต้องการดูรายการการเชื่อมต่อข้อมูลทั้งหมด โปรดเลือกเพิ่มเติมในส่วนไปยังเซิร์ฟเวอร์ จากนั้นทำตามขั้นตอนต่อไปนี้

1. ป้อน ID แอปพลิเคชัน
2. ป้อนข้อมูลการตรวจสอบสิทธิ์
3. เลือกเข้าสู่ระบบ
**หมายเหตุ**: หาก Tableau ไม่สามารถทำการเชื่อมต่อได้ ให้ตรวจสอบว่าข้อมูลเข้าสู่ระบบนั้นถูกต้อง หากคุณยังคงไม่สามารถเชื่อมต่อได้ โปรดติดต่อผู้ดูแลระบบฐานข้อมูลหรือเครือข่ายของคุณ

3. บนหน้าแหล่งข้อมูล ให้ทำขั้นตอนดังต่อไปนี้

ก. (ไม่บังคับ) เลือกชื่อแหล่งข้อมูลที่ด้านบนของหน้า แล้วป้อนชื่อแหล่งข้อมูลที่ไม่ซ้ำกัน

ข. เลือกฐานข้อมูลจากรายการดรอปดาวน์ฐานข้อมูล

ค. ในส่วนตาราง ให้เลือกตารางหรือใช้ฟิลด์ค้นหาเพื่อค้นหาตารางตามชื่อ

ง. ลากตารางไปยังแคนวาส แล้วเลือกแท็บชีตเพื่อเริ่มต้นการวิเคราะห์

## ดูเพิ่มเติม

- [ตั้งค่าแหล่งข้อมูล](https://help.tableau.com/v0.0/pro/desktop/th-th/datasource_prepare.htm) เพิ่มข้อมูลเพิ่มเติมลงในแหล่งข้อมูลนี้หรือเตรียมข้อมูลของคุณก่อนที่คุณจะวิเคราะห์
- [สร้างแผนภูมิและวิเคราะห์ข้อมูล](https://help.tableau.com/v0.0/pro/desktop/th-th/design_and_analyze.htm) – เริ่มการวิเคราะห์ข้อมูลของคุณ