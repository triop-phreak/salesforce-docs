---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fce593042f37c5197aef4c14bf916413b742f39e85db7d14d17a1aa47cf27916
title: การจัดเก็บแผนที่
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/pro/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/th-th/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 576eedebc044e0f355cf76f7f1ddd74643f5173f9e2662718bce3b0d923e1a5e
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การจัดเก็บแผนที่

เมื่อคุณสร้างมุมมองแผนที่โดยใช้ผู้ให้บริการแผนที่ออนไลน์ Tableau จะจัดเก็บภาพที่ประกอบเป็นแผนที่ในแคช วิธีนี้จะช่วยให้คุณไม่ต้องรอดึงข้อมูลแผนที่เมื่อทำการวิเคราะห์ต่อไป นอกจากนั้น การจัดเก็บแผนที่จะช่วยให้คุณสามารถทำงานได้ส่วนหนึ่งเมื่อออฟไลน์ หากต้องการข้อมูลเพิ่มเติม โปรดดู[เลือกแผนที่พื้นหลัง](https://help.tableau.com/v0.0/pro/desktop/th-th/maps_mapsources.htm)

แคชแผนที่จะจัดเก็บไว้กับไฟล์อินเทอร์เน็ตชั่วคราว และสามารถล้างได้ทุกเมื่อโดยลบไฟล์ชั่วคราวออกจากเบราว์เซอร์ของคุณ

ภาพและคำอธิบายแผนที่ที่จัดเก็บไว้จะใช้งานได้ราวสามสิบวัน หลังจากนั้น Tableau จะไม่ใช้ภาพที่จัดเก็บไว้ แต่จะกำหนดให้คุณเชื่อมต่อและดึงข้อมูลแผนที่ที่อัปเดตอีกครั้ง ซึ่งจะป้องกันไม่ให้ภาพแผนที่เป็นข้อมูลเก่า