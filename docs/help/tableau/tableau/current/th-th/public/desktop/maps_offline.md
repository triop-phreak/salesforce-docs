---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff8d0f9e395875777b50066ebd136ec98addd5e5193bb8ce7193bf71f796edc0
title: การจัดเก็บแผนที่
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 594199b32c772caa79c8dac44fa7193ddeaf9ca212e35f1912fc13f265495bf0
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การจัดเก็บแผนที่

เมื่อคุณสร้างมุมมองแผนที่โดยใช้ผู้ให้บริการแผนที่ออนไลน์ Tableau จะจัดเก็บภาพที่ประกอบเป็นแผนที่ในแคช วิธีนี้จะช่วยให้คุณไม่ต้องรอดึงข้อมูลแผนที่เมื่อทำการวิเคราะห์ต่อไป นอกจากนั้น การจัดเก็บแผนที่จะช่วยให้คุณสามารถทำงานได้ส่วนหนึ่งเมื่อออฟไลน์ หากต้องการข้อมูลเพิ่มเติม โปรดดู[เลือกแผนที่พื้นหลัง](https://help.tableau.com/current/public/desktop/th-th/maps_mapsources.htm)

แคชแผนที่จะจัดเก็บไว้กับไฟล์อินเทอร์เน็ตชั่วคราว และสามารถล้างได้ทุกเมื่อโดยลบไฟล์ชั่วคราวออกจากเบราว์เซอร์ของคุณ

ภาพและคำอธิบายแผนที่ที่จัดเก็บไว้จะใช้งานได้ราวสามสิบวัน หลังจากนั้น Tableau จะไม่ใช้ภาพที่จัดเก็บไว้ แต่จะกำหนดให้คุณเชื่อมต่อและดึงข้อมูลแผนที่ที่อัปเดตอีกครั้ง ซึ่งจะป้องกันไม่ให้ภาพแผนที่เป็นข้อมูลเก่า