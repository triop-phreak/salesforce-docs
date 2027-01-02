---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c98f89f498a1b771e338348162e4004cd5c0718d4b19d1fdd99ba8a57d07ff17
title: Oracle Netsuite
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/examples_oraclenetsuite.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/examples_oraclenetsuite.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a6e849440ce81e8ad0627ad909183e7ec3cf7576c764393f6184363aad6865c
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

- [ตั้งค่าแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/datasource_prepare.htm) เพิ่มข้อมูลเพิ่มเติมลงในแหล่งข้อมูลนี้หรือเตรียมข้อมูลของคุณก่อนที่คุณจะวิเคราะห์
- [สร้างแผนภูมิและวิเคราะห์ข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/design_and_analyze.htm) – เริ่มการวิเคราะห์ข้อมูลของคุณ