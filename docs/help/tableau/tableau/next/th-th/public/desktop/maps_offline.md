---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 500a7ddc2e4d9f7b58e2a7c8b7c562de2ec7e3269fd01edf8f2217ad509ee9fd
title: การจัดเก็บแผนที่
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/public/desktop/maps_offline.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/th-th/maps_offline.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aae9e3e39f6b4b0e97271edc89da6dc38d811d9cffff9eef7eede70b2cabd9a9
description: Understand how Tableau caches map images for performance and offline work.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การจัดเก็บแผนที่

เมื่อคุณสร้างมุมมองแผนที่โดยใช้ผู้ให้บริการแผนที่ออนไลน์ Tableau จะจัดเก็บภาพที่ประกอบเป็นแผนที่ในแคช วิธีนี้จะช่วยให้คุณไม่ต้องรอดึงข้อมูลแผนที่เมื่อทำการวิเคราะห์ต่อไป นอกจากนั้น การจัดเก็บแผนที่จะช่วยให้คุณสามารถทำงานได้ส่วนหนึ่งเมื่อออฟไลน์ หากต้องการข้อมูลเพิ่มเติม โปรดดู[เลือกแผนที่พื้นหลัง](https://help.tableau.com/v0.0/public/desktop/th-th/maps_mapsources.htm)

แคชแผนที่จะจัดเก็บไว้กับไฟล์อินเทอร์เน็ตชั่วคราว และสามารถล้างได้ทุกเมื่อโดยลบไฟล์ชั่วคราวออกจากเบราว์เซอร์ของคุณ

ภาพและคำอธิบายแผนที่ที่จัดเก็บไว้จะใช้งานได้ราวสามสิบวัน หลังจากนั้น Tableau จะไม่ใช้ภาพที่จัดเก็บไว้ แต่จะกำหนดให้คุณเชื่อมต่อและดึงข้อมูลแผนที่ที่อัปเดตอีกครั้ง ซึ่งจะป้องกันไม่ให้ภาพแผนที่เป็นข้อมูลเก่า