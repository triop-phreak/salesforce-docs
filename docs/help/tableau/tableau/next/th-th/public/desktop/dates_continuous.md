---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 155227d75e674330fe1a5687176507fa1413ef12f00dc629bee437649d5ac291
title: วันที่ต่อเนื่อง
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/public/desktop/dates_continuous.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/th-th/dates_continuous.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a57d0c3c8f7c22f936f9a0a895761edf6042fc60afbcfa6480801a41da454d5
description: Understand continuous dates that create an axis, versus discrete date parts that create labels.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# วันที่ต่อเนื่อง

ตามค่าเริ่มต้น วันที่ในมุมมองจะแสดงเป็นฟิลด์แบบแยกกัน ส่วนวันที่ (เช่น ปีหรือเดือน) สามารถใช้เหมือนกับฟิลด์แบบแยกกันอื่นๆ และสร้างป้ายกำกับในมุมมอง

อย่างไรก็ตาม คุณสามารถเปลี่ยนวันที่เป็นต่อเนื่องหากเลือก เลือกหนึ่งในตัวเลือกวันที่ต่อเนื่องในเมนูบริบทของฟิลด์เพื่อใช้การตัดทอนวันที่ (เช่น มีนาคม 2020 หรือ 25/03/2022) แทนส่วนวันที่ วันที่ต่อเนื่องสร้างแกนในมุมมอง

<table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td>ส่วนวันที่แบบแยกกัน</td><td>การตัดทอนวันที่ต่อเนื่อง</td></tr><tr><td><img src="https://help.tableau.com/v0.0/public/desktop/th-th/Img/date_level_date_part.png" alt="เมนูดรอปดาวน์ที่มีตัวเลือกวันที่ไฮไลต์ต่อไปนี้ ได้แก่ ปี ไตรมาส เดือน วัน และอื่นๆ"></td><td><img src="https://help.tableau.com/v0.0/public/desktop/th-th/Img/date_level_date_value.png" alt="เมนูดรอปดาวน์พร้อมไฮไลท์ค่าวันที่ต่อไปนี้ ได้แก่ ปี ไตรมาส เดือน หมายเลขสัปดาห์ วัน และอื่นๆ"></td></tr></tbody></table>

## เปลี่ยนค่าเริ่มต้น

เพื่อให้ฟิลด์วันที่กำหนดเป็นแบบต่อเนื่องตามค่าเริ่มต้น คลิกขวา (กด Control แล้วคลิกบน Mac) ที่ฟิลด์ในแผงข้อมูล แล้วเลือกเปลี่ยนเป็นแบบต่อเนื่อง ฟิลด์จะเปลี่ยนเป็นสีเขียวและค่าเริ่มต้นเป็นวันที่ต่อเนื่องกันเมื่อใช้ในมุมมอง หากต้องการเปลี่ยนกลับเป็นแบบแยกกันอีกครั้ง คลิกขวา (กด Control แล้วคลิกบน Mac) ที่ฟิลด์ในแผงข้อมูล แล้วเลือกเปลี่ยนเป็นแบบแยกกัน

## ดูเพิ่มเติม

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับผลกระทบจากการใช้ฟิลด์แบบต่อเนื่องและแบบแยกกัน โปรดดู[มิติข้อมูลและการวัดผล สีฟ้าและสีเขียว](https://help.tableau.com/v0.0/public/desktop/th-th/datafields_typesandroles.htm)