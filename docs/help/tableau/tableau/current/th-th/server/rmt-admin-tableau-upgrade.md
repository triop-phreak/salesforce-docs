---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b938ab335019e446bf4b4196a156b883a4afbc1d2c96ea6b817be492d5cf36de
title: การอัปเกรด Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/rmt-admin-tableau-upgrade.md
canonical_url: https://help.tableau.com/current/server/th-th/rmt-admin-tableau-upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e0dfdb0b9b70bcd1be697630c06316939d096e9de5f77025dc99c05bd1602a94
description: Steps to follow when upgrading Tableau Server monitored by RMT.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรด Tableau

เมื่อจะอัปเกรดการติดตั้ง Tableau Server ที่ตรวจสอบโดย Resource Monitoring Tool ของ Tableau ต้องดำเนินการตามขั้นตอน ดังนี้

## ตรวจสอบให้มั่นใจว่า Resource Monitoring Tool รองรับ Tableau เวอร์ชันใหม่

ก่อนที่จะอัปเกรด Tableau คุณต้องมั่นใจว่าเวอร์ชันของ Resource Monitoring Tool ที่คุณติดตั้งไว้รองรับ Tableau เวอร์ชันที่คุณกำลังจะอัปเกรด

วิธีการตรวจสอบที่เร็วทีสุดคือการเข้าสู่ระบบอินเทอร์เฟซเว็บ Resource Monitoring Tool และไปที่หน้าจอ _Admin_ | _Environments_ แก้ไขสภาพแวดล้อมที่คุณกำลังจะอัปเกรดและตรวจสอบเมนูดรอปดาวน์ _Tableau Version_ สำหรับเวอร์ชันที่คุณกำลังจะอัปเกรด

## หยุดการทำงานของเอเจนต์

เอเจนต์ Resource Monitoring Tool ควรจะหยุดทำงานขณะที่คุณอัปเกรด Tableau Server ทำตามขั้นตอนเหล่านี้ในแต่ละเครื่องของคลัสเตอร์ Tableau Server ของคุณ

1. คลิก _เริ่มทำงาน_ แล้วคลิกในกล่องค้นหา จากนั้นป้อน `services.msc` แล้วกด ENTER
2. ค้นหาบริการเอเจนต์ Resource Monitoring Tool ของ Tableau แล้วคลิกขวา
3. คลิก_หยุดทำงาน_ ในเมนูบริบท

## อัปเกรด Tableau

ดำเนินการตามกระบวนการปกติสำหรับการอัปเกรด Tableau Server กระบวนการนี้อธิบายไว้ใน [เอกสารของ Tableau Server](https://help.tableau.com/current/server/th-th/upgrade.htm)

## อัปเดตเวอร์ชัน Tableau ใน Resource Monitoring Tool

1. เข้าสู่ระบบอินเทอร์เฟซเว็บ Resource Monitoring Tool
2. ไปที่ _Admin_ | _Environments_
3. แก้ไขสภาพแวดล้อมที่คุณอัปเกรดแล้ว
4. เปลี่ยนแปลง _Tableau Version_ เพื่อให้ตรงกัน

## รีสตาร์ทเอเจนต์

เมื่อการอัปเกรดเสร็จสิ้น คุณก็พร้อมที่จะรีสตาร์ทเอเจนต์ Resource Monitoring Tool แล้ว ทำตามขั้นตอนเหล่านี้ในแต่ละเครื่องของคลัสเตอร์ Tableau Server ของคุณ

1. คลิก _เริ่มทำงาน_ แล้วคลิกในกล่องค้นหา จากนั้นป้อน `services.msc` แล้วกด ENTER
2. ค้นหาบริการเอเจนต์ Resource Monitoring Tool ของ Tableau แล้วคลิกขวา
3. คลิก_เริ่มทำงาน_ ในเมนูบริบท

## ใครสามารถดำเนินการนี้ได้บ้าง

ในการอัปเกรด Resource Monitoring Tool คุณจะต้องมีทุกสิ่งดังต่อไปนี้

- สิทธิ์ของผู้ดูแลในเครื่องที่คุณกำลังติดตั้ง Resource Monitoring Tool
- บทบาทในไซต์เป็นผู้ดูแลระบบ Tableau Server
- บัญชีผู้ดูแลระบบ Resource Monitoring Tool