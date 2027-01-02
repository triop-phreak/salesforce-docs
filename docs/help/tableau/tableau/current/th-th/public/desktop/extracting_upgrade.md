---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb7ae432dbc36ebaa972f1a9583fb4e793b5ea5a802166c2eb6a2ff3926b60c5
title: เกี่ยวกับการอัปเกรดการแยกข้อมูลจาก .tde เป็น .hyper
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/extracting_upgrade.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/extracting_upgrade.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce26a817d13693f841e946780394c035f20f939a4ed1b96624113fa2f3033041
description: Upgrade extracts from the legacy .tde format to the .hyper format.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรดการแยกข้อมูลเป็นรูปแบบ .hyper

ใน Tableau เวอร์ชัน 2018 เราได้เปิดตัวรูปแบบ `.hyper` สำหรับการแยกข้อมูลของ Tableau เพื่อแทนที่รูปแบบ `.tde` เก่า รูปแบบ `.hyper` เป็นรูปแบบมาตรฐานที่ Tableau ใช้ในการสร้างการแยกข้อมูลตั้งแต่ปี 2018 และการแยกข้อมูลส่วนใหญ่ในปัจจุบันใช้รูปแบบไฟล์ `.hyper` ตั้งแต่ต้นปี 2023 Tableau จะยุติการสนับสนุนสำหรับรูปแบบ`.tde` บน Tableau Cloud และ Tableau Public หากต้องการรายละเอียดเพิ่มเติมเกี่ยวกับการเลิกใช้งานนี้ โปรดดู[โพสต์ในชุมชน Tableau](https://community.tableau.com/s/feed/0D54T00001BHiGwSAL)

## การยุติการรองรับไฟล์ .tde

ตั้งแต่ปี 2023 เป็นต้นไป รูปแบบ `.tde` สำหรับการแยกข้อมูลของ Tableau เลิกใช้งานแล้ว รูปแบบนี้ถูกแทนที่ด้วยรูปแบบ `.hyper` ในปี 2018 แต่ยังคงใช้ได้กับไฟล์ที่อัปโหลดจนถึงเดือนมีนาคม 2023

- การเปลี่ยนแปลงนี้เกิดขึ้นกับ Tableau Cloud และ Tableau Public ตั้งแต่เดือนมีนาคม 2023
- ตั้งแต่เวอร์ชัน 2023.1.0 ของ Tableau Server เป็นต้นไป การอัปโหลดไฟล์รูปแบบ `.tde` ถูกปิดใช้งานตามค่าเริ่มต้น
- 2024.2 เป็นเวอร์ชันล่าสุดของ Tableau Desktop ที่รองรับเวิร์กบุ๊ก แหล่งข้อมูล หรือบุ๊กมาร์กที่ใช้ .tde เวอร์ชัน 2024.3 ขึ้นไปรองรับเฉพาะรูปแบบ .hyper เท่านั้น

## อัปเกรดการแยกข้อมูล .tde ของคุณด้วยตนเองโดยใช้ Tableau Desktop

หากคุณจัดการการแยกข้อมูลในเครื่อง คุณสามารถอัปเกรดการแยกข้อมูล `.tde` เป็นการแยกข้อมูล `.hyper` ได้ด้วยตัวเองโดยใช้ Tableau Desktop

**หมายเหตุ**: ตัวเลือกนี้สามารถใช้ได้ใน Tableau Desktop เวอร์ชัน 2024.2 หรือเก่ากว่า

1. ใน Tableau Desktop ให้เปิดเวิร์กบุ๊กที่ใช้การแยกข้อมูล `.tde`
2. เลือกแหล่งข้อมูลการแยกจากเมนูข้อมูล แล้วเลือกแยกข้อมูล > อัปเกรด
3. เลือกไฟล์ > บันทึก ซึ่งจะบันทึกเวิร์กบุ๊กและทำการอัปเกรดการแยกข้อมูลจนเสร็จสิ้นด้วย