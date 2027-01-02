---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 220624230dd886c90bb0fb2cd442ce8a08c7a0a8fb207b7c9d0a49f7e3d62bab
title: การอัปเกรดเซิร์ฟเวอร์ - การยืนยันสถานะสิทธิ์อนุญาต
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server-upgrade-prepare-verify-licensing.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server-upgrade-prepare-verify-licensing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6c18206b85048bd8207a1a242f8f361975d759d4eeb25046030c212cdfad5199
description: Verify licensing status and product keys before a Tableau Server upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรดเซิร์ฟเวอร์ - การยืนยันสถานะสิทธิ์อนุญาต

ก่อนอัปเกรด Tableau Server ให้ตรวจสอบคีย์ผลิตภัณฑ์ที่ติดตั้งอยู่ในปัจจุบัน และเปรียบเทียบกับคีย์ผลิตภัณฑ์ การหมดอายุของการบำรุงรักษา และวันที่สิ้นสุดการหมดอายุของใบอนุญาตที่ระบุในพอร์ทัลลูกค้า Tableau

วันหมดอายุและวันที่สิ้นสุดทั้งหมดที่เกี่ยวข้องกับคีย์ผลิตภัณฑ์จะต้องเป็นข้อมูลล่าสุดก่อนที่คุณจะอัปเกรด

**ขั้นตอนที่ 1: ดูข้อมูลการหมดอายุของสิทธิ์อนุญาต**

เรียกใช้คำสั่งต่อไปนี้เพื่อดูสิทธิ์อนุญาตทั้งหมดที่ติดตั้งในการติดตั้ง Tableau Server:

tsm licenses list

คำสั่ง [รายการ tsm licenses](https://help.tableau.com/current/server-linux/th-th/cli_licenses_tsm.htm#TSMLicenseList) จะแสดงใบอนุญาตทั้งหมด โดยแต่ละรายการจะมีฟิลด์จำนวนหนึ่ง สำหรับการอัปเกรด คุณต้องจดบันทึกสองฟิลด์:

- สำหรับสิทธิ์อนุญาตการสมัครรับข้อมูลแต่ละรายการ ให้จดวันที่ในฟิลด์ LIC EXP LIC EXP จะแสดงวันที่สิทธิ์อนุญาตหมดอายุและ Tableau Server จะหยุดทำงาน
- สำหรับคีย์ไม่จำกัดเวลาแบบดั้งเดิมแต่ละคีย์ ให้จดฟิลด์ MAINT EXP MAINT EXP จะแสดงวันที่สัญญาการบำรุงรักษาสำหรับการปรับใช้ Tableau Server หมดอายุ

ขั้นตอนที่ 2: เปรียบเทียบวันหมดอายุสิทธิ์อนุญาตจาก TSM กับสิทธิ์อนุญาตของคุณใน[พอร์ทัลลูกค้า Tableau](http://customer.tableausoftware.com/)

**ขั้นตอนที่ 3: อัปเดตสิทธิ์อนุญาต หากจำเป็น**

หากวันที่บำรุงรักษา TSM ของคุณไม่เป็นข้อมูลปัจจุบัน หรือใกล้จะถึงวันหมดอายุในไม่ช้า หรือวันที่ไม่ตรงกับที่ระบุในพอร์ทัลลูกค้า Tableau ให้รีเฟรชสิทธิ์อนุญาต

วิธีรีเฟรชสิทธิ์อนุญาตมีดังนี้

1. เปิด TSM ในเบราว์เซอร์:
    
    http://<tsm-computer-name>:8850
2. คลิก**การกำหนดค่า** และการอนุญาต และคลิกรีเฟรชทั้งหมด:
    
    ![หน้าการกำหนดค่าการให้สิทธิ์อนุญาตแสดงรายการใบอนุญาต Tableau Server และวันที่หมดอายุ](/tableau/current/th-th/server-linux/th-th/Img/licensing.png)

หากขั้นตอนนี้ไม่อัปเดตวันที่สิ้นสุดการบำรุงรักษาหรือวันหมดอายุ แต่พอร์ทัลลูกค้า Tableau แสดงวันที่สิ้นสุดที่ใกล้กับวันที่ในปัจจุบัน โปรดติดต่อ[ฝ่ายสนับสนุนด้านเทคนิคของ Tableau](http://www.tableau.com/th-th/support/request)

การเปิดใช้งานคีย์ผลิตภัณฑ์อีกครั้งจะเป็นส่วนหนึ่งของกระบวนการอัปเกรด

ดำเนินการต่อไปที่[อัปเกรดเซิร์ฟเวอร์ - ยืนยันบัญชี](https://help.tableau.com/current/server-linux/th-th/server-upgrade-prepare-verify-accounts.htm)