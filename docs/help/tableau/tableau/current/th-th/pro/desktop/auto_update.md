---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0804957fe48e9c45757b8492edfebafe61a3c611f7f1d9639ef37de1ea726a3
title: ปิดหรือเปิดการอัปเดตผลิตภัณฑ์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/auto_update.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/auto_update.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 31e7a26db2fdd54a0aac3706e6c8d786e3f8a4bd83fc978d3999191547bcd507
description: Turn Tableau Desktop product updates off or on, or control maintenance updates as an administrator.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปิดหรือเปิดการอัปเดตผลิตภัณฑ์

เพื่อให้แน่ใจว่าคุณจะมีฟีเจอร์ล่าสุด วิธีแก้ไขปัญหาด้านความปลอดภัย และได้รับการแก้ไขปัญหาอยู่เสมอ Tableau Desktop จึงมาพร้อมกับฟีเจอร์การอัปเดตผลิตภัณฑ์ เมื่อคุณเริ่ม Tableau Desktop การอัปเดตผลิตภัณฑ์จะแจ้งให้คุณดาวน์โหลด Tableau Desktop เวอร์ชันบำรุงรักษาที่ได้รับการอัปเดตแล้ว ถ้ามี การอัปเดตจะดาวน์โหลดทันทีและเริ่มติดตั้งเมื่อคุณออกจาก Tableau

คุณยังสามารถเลือกที่จะเลื่อนหรือข้ามการอัปเดตไปได้ ซึ่งหากคุณทำเช่นนั้น คุณยังสามารถตรวจสอบการอัปเดตผลิตภัณฑ์ได้ทุกเมื่อโดยเลือกความช่วยเหลือ > ตรวจสอบการอัปเดตผลิตภัณฑ์ Tableau

สำหรับข้อมูลเพิ่มเติมเกี่ยวกับวิธีการปิดหรือเปิดการอัปเดตผลิตภัณฑ์ โปรดดูบทความ [ควบคุมรายการอัปเดตผลิตภัณฑ์](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_product_updates_admin.htm) ในคู่มือการนำไปใช้งานของ Tableau Desktop และ Tableau Prep

โปรดทราบข้อต่อไปนี้:

- ตัวติดตั้งการอัปเดตผลิตภัณฑ์จะดาวน์โหลดไปยังโฟลเดอร์ Downloads/TableauAutoUpdate หากไม่มีโฟลเดอร์ Downloads ตัวติดตั้งจะดาวน์โหลดไปยังโฟลเดอร์ TEMP/TableauAutoUpdate
- การอัปเดตจะไม่ดาวน์โหลดและติดตั้งในคอมพิวเตอร์ของคุณหากการบำรุงรักษาผลิตภัณฑ์ของคุณหมดอายุ สำหรับข้อมูลเพิ่มเติม โปรดดูที่ [การต่ออายุใบอนุญาตของคุณกับ Tableau](https://www.tableau.com/th-th/support/product-renewal-faqs)
- คุณอาจไม่ได้รับแจ้งให้อัปเดตผลิตภัณฑ์ สาเหตุอาจเป็นไปได้หลายประการ สามารถดูรายละเอียดได้ที่ส่วน **แก้ไขปัญหาการอัปเดตเพื่อการบำรุงรักษา** ในบทความ [แก้ไขปัญหาการติดตั้ง Tableau Desktop](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_troubleshoot.htm) ในคู่มือการนำไปใช้งานของ Tableau Desktop และ Tableau Prep

## เปิดการอัปเดตผลิตภัณฑ์

การอัปเดตผลิตภัณฑ์เปิดอยู่ตามค่าเริ่มต้น คุณสามารถปิดการอัปเดตผลิตภัณฑ์ได้จากเมนูความช่วยเหลือหรือบน Windows โดยการเรียกใช้ตัวติดตั้ง

### ใช้เมนูความช่วยเหลือ

เลือก ความช่วยเหลือ\> การตั้งค่าและประสิทธิภาพ > เปิดใช้งานการอัปเดตผลิตภัณฑ์อัตโนมัติ แล้วล้างช่องทำเครื่องหมาย

### เรียกใช้ตัวติดตั้ง (Windows เท่านั้น)

หากต้องการปิดการอัปเดตผลิตภัณฑ์ใน Windows ให้เรียกใช้ตัวติดตั้ง Tableau Desktop จากนั้นคลิก ปรับแต่ง ในกล่องโต้ตอบการตั้งค่าที่กำหนดเอง

1. ล้างช่องทำเครื่องหมาย ตรวจสอบการอัปเดตผลิตภัณฑ์ Tableau
2. คลิกติดตั้ง

หากต้องการเปิดการอัปเดตผลิตภัณฑ์อีกครั้ง ให้เรียกใช้ตัวติดตั้ง คลิก ปรับแต่ง แล้วเลือกช่องทำเครื่องหมาย

## ผู้ดูแลระบบควบคุมการอัปเดตผลิตภัณฑ์

ในฐานะผู้ดูแลระบบ คุณสามารถปิดหรือเปิดการอัปเดตผลิตภัณฑ์ให้ผู้ใช้ของคุณ และยังสามารถกำหนดเวอร์ชัน Tableau Desktop ที่ผู้ใช้ของคุณจะต้องอัปเดตได้อีกด้วย แทนที่จะให้ผู้ใช้อัปเดตเป็นเวอร์ชันที่ต้องการ (หรือเลือกที่จะไม่อัปเดต) คุณสามารถตรวจสอบให้แน่ใจว่าผู้ใช้ของคุณอัปเดตเป็นเวอร์ชันที่คุณเลือกได้ สำหรับข้อมูลเพิ่มเติม โปรดดูบทความ [ควบคุมรายการอัปเดตผลิตภัณฑ์](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_product_updates_admin.htm) ในคู่มือการนำไปใช้งานของ Tableau Desktop และ Tableau Prep