---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5bbd5371ce81c8d61109a5df4ce71703d00c69355bb8255eb10f35bb2a8a1f6d
title: การให้สิทธิ์อนุญาตแบบไม่มีเวลาหยุดทำงาน
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/license_zero_downtime.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/license_zero_downtime.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd7c1527344b95c950becd919cabe7fbffc93122a9195cd71ef7255d1fb3625d
description: Apply most Tableau Server licensing changes without restarting using zero downtime licensing.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การให้สิทธิ์อนุญาตแบบไม่มีเวลาหยุดทำงาน

เมื่อใช้การให้สิทธิ์อนุญาตแบบไม่มีเวลาหยุดทำงานซึ่งเปิดตัวใน Tableau Server เวอร์ชัน 2021.1 คุณสามารถปรับใช้การเปลี่ยนแปลงการให้สิทธิ์อนุญาตส่วนใหญ่กับ Tableau Server ได้โดยไม่ต้องรีสตาร์ทเมื่อวันที่สิ้นสุด ความจุ หรือฟีเจอร์ที่ติดตั้งของใบอนุญาตมีการเปลี่ยนแปลง

## ควรรีสตาร์ท Tableau Server เมื่อใด

เมื่อคุณปรับใช้การอัปเดตใบอนุญาตที่ไม่ต้องรีสตาร์ท Tableau Server จะแสดงข้อความว่ารายละเอียดการให้สิทธิ์อนุญาตที่อัปเดตจะถูกปรับใช้ทั้งเซิร์ฟเวอร์ แต่มีบางกรณีที่การปรับใช้การอัปเดตใบอนุญาตต้องกำหนดให้คุณรีสตาร์ท Tableau Server ตัวอย่างเช่น หากคุณเปิดใช้งานหรือปิดใช้งานคีย์ผลิตภัณฑ์ที่ลดฟีเจอร์หรือการเปลี่ยนแปลงการเชื่อมต่อแหล่งข้อมูลที่อนุญาต คุณจะต้องรีสตาร์ท Tableau Server หลังจากทำการเปลี่ยนแปลงแล้ว เมื่อต้องรีสตาร์ท Tableau Server จะแสดงข้อความว่ารีสตาร์ทเซิร์ฟเวอร์เพื่อปรับใช้รายละเอียดการให้สิทธิ์อนุญาตที่อัปเดต ตารางต่อไปนี้แสดงกรณีที่ต้องรีสตาร์ท Tableau Server เมื่อมีการเปลี่ยนแปลงใบอนุญาต

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>การเปลี่ยนแปลงใบอนุญาต</th><th>จำเป็นต้องรีสตาร์ทหรือไม่</th></tr><tr><td>การขยายระยะเวลาใบอนุญาต</td><td>ไม่</td></tr><tr><td>การเพิ่มหรือลดความจุใบอนุญาตของผู้ใช้</td><td>ไม่</td></tr><tr><td>การเพิ่มความจุใบอนุญาตหลัก</td><td>ไม่</td></tr><tr><td>การลดความจุใบอนุญาตหลัก</td><td>ใช่</td></tr><tr><td>การเพิ่มใบอนุญาต <span class="mc-variable Variables.DM_sku variable">Data Management</span> หรือ <span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>ไม่</td></tr><tr><td>การลบใบอนุญาต <span class="mc-variable Variables.DM_sku variable">Data Management</span> หรือ <span class="mc-variable Variables.ITM_name variable">Advanced Management</span></td><td>ใช่</td></tr><tr><td>การเปลี่ยนแหล่งข้อมูลที่อนุญาต</td><td>ใช่</td></tr><tr><td>คีย์ผลิตภัณฑ์หมดอายุ</td><td>ใช่</td></tr></tbody></table>