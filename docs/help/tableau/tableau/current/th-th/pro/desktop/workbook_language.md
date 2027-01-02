---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e734eaa5b64ab629a626f668718f833efff00ac25f45da5f4e7e85244b01270c
title: ภาษาและตำแหน่ง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/workbook_language.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/workbook_language.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c282ace304571f4c63b792f5bb457969ceb165822d8df3fe0b1f179fc0e9e40d
description: Set the language and locale for Tableau Desktop and workbooks.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ภาษาและตำแหน่ง

Tableau Desktop ได้รับการแปลเป็นหลายภาษา

เมื่อคุณใช้งาน Tableau เป็นครั้งแรก แอปพลิเคชันจะจดจำตำแหน่งของคอมพิวเตอร์ และใช้ภาษาที่เหมาะสมหากแอปพลิเคชันรองรับ หากคุณใช้ภาษาที่ไม่รองรับ แอปพลิเคชันจะใช้ภาษาอังกฤษเป็นค่าเริ่มต้น

## ตั้งค่าภาษา

คุณสามารถกำหนดค่าให้ Tableau แสดงอินเทอร์เฟซผู้ใช้ (เมนู ข้อความ ฯลฯ) โดยเลือกความช่วยเหลือ > เลือกภาษาจากเมนูด้านบน หลังจากเปลี่ยนการตั้งค่านี้ คุณจะต้องรีสตาร์ทแอปพลิเคชันเพื่อให้การเปลี่ยนแปลงมีผล คุณไม่จำเป็นต้องเปลี่ยนการตั้งค่านี้กับทุกเวิร์กบุ๊ก

![เมนูช่วยเหลือในการเลือกการตั้งค่าภาษา](/tableau/current/th-th/pro/desktop/th-th/Img/desktop_help_language_menu.png)

## กำหนดภาษา

หากต้องการกำหนดค่าวันที่และรูปแบบตัวเลข ให้เลือกไฟล์ > ตำแหน่งเวิร์กบุ๊ก ตามค่าเริ่มต้น ภาษาจะถูกกำหนดโดยอัตโนมัติ ซึ่งหมายความว่าภาษานั้นจะตรงกับตำแหน่งของเวิร์กบุ๊กที่เปิด ซึ่งเป็นประโยชน์หากคุณกำลังเขียนเวิร์กบุ๊กที่จะแสดงในภาษาต่างๆ และคุณต้องการให้วันที่และตัวเลขอัปเดตตามนั้น เมื่อคุณเลือกภาษาที่เฉพาะเจาะจง เวิร์กบุ๊กจะไม่เปลี่ยนแปลงไม่ว่าผู้ใดเปิดก็ตาม

Tableau ตรวจสอรายการต่อไปนี้ เพื่อกำหนดตำแหน่งเวิร์กบุ๊ก:

1. ตำแหน่งเวิร์กบุ๊ก (การตั้งค่าที่เฉพาะเจาะจง)
2. ภาษา Windows หรือภาษา Mac
3. ภาษา Tableau

หากไม่มีการตั้งค่าใดๆ ข้างต้น ภาษาของเวิร์กบุ๊กจะใช้ภาษาอังกฤษเป็นค่าเริ่มต้น

## การเรียงลำดับวันในสัปดาห์

คุณควรตั้งค่าภาษาของเวิร์กบุ๊กเพื่อให้ Tableau สามารถจัดเรียงวันในสัปดาห์ตามลำดับเวลาที่ถูกต้อง มิฉะนั้นแล้ว Tableau จะจัดเรียงชื่อวันตามลำดับตัวอักษร หากมีภาษาที่เหมาะสม คุณจะสามารถจัดเรียงวันในสัปดาห์ได้ด้วยตนเอง โปรดดู[จัดเรียงข้อมูลในการแสดงเป็นภาพ](https://help.tableau.com/current/pro/desktop/th-th/sortgroup_sorting_computed_howto.htm)