---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 010986f3c70c07c42a5c99e841b28082280f2065ef4664bf9a2878d62087b4a5
title: ดูแอตทริบิวต์แหล่งข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/datasource_view_attributes.md
canonical_url: https://help.tableau.com/current/server/th-th/datasource_view_attributes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3ec63992e4fb6ddc1248becbdb30e20ef8b51faa06f777c0118b28533739080d
description: Filter and view data source attributes and connections in the Tableau Server web environment.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ดูแอตทริบิวต์แหล่งข้อมูล

ในพื้นที่เนื้อหาของสภาพแวดล้อมการเขียนเว็บบน Tableau Server คุณสามารถกรองมุมมองให้แสดงเฉพาะแหล่งข้อมูลหรือการเชื่อมต่อและแอตทริบิวต์ได้

## ดูแหล่งข้อมูลตามชื่อ

หากต้องการกรองตามชื่อแหล่งข้อมูล ในสำรวจ ให้เลือกแหล่งข้อมูล

![](/tableau/current/th-th/server/th-th/Img/ds_connect1.png)

แอตทริบิวต์ในรายชื่อแหล่งข้อมูลมีส่วนประกอบดังนี้

- **ประเภท**เป็นไอคอนถัดจากชื่อแหล่งข้อมูลที่บ่งบอกว่าแหล่งข้อมูลได้มีการเผยแพร่เป็นการเชื่อมต่อแบบสด (![](/tableau/current/th-th/server/th-th/Img/datasource_icon_published.png)), การเชื่อมต่อแบบแยกข้อมูล (![](/tableau/current/th-th/server/th-th/Img/datasource_icon_extract.png)) หรือฝังอยู่ในเวิร์กบุ๊ก (![](/tableau/current/th-th/server/th-th/Img/datasource_icon_embedded.png))
    
    - เลือกชื่อแหล่งข้อมูลที่เผยแพร่เพื่อเปิดหน้าแหล่งข้อมูล พร้อมแท็บสำหรับดูการเชื่อมต่อและเวิร์กบุ๊กที่เชื่อมต่อกัน
    - เลือกชื่อแหล่งข้อมูลแบบฝังเพื่อเปิดเวิร์กบุ๊กที่เกี่ยวข้อง รวมถึงแท็บสำหรับดูข้อมูลอื่นที่เชื่อมต่อกัน
- เชื่อมต่อกับบ่งบอกชื่อของเซิร์ฟเวอร์ฐานข้อมูลหรือไฟล์ข้อมูล ซึ่งอาจเป็นฐานข้อมูลภายนอก Tableau Server, การแยกข้อมูล หรือแหล่งข้อมูลที่เผยแพร่ก็ได้
- แบบสดหรือแบบแยกข้อมูลล่าสุด คอลัมน์นี้จะบอกว่าการเชื่อมต่อกับข้อมูลเป็นแบบสด หรือเป็นการเชื่อมต่อกับการแยกข้อมูล รวมถึงเวลาที่อัปเดตการแยกข้อมูลครั้งล่าสุด

## ดูรายการการเชื่อมต่อ

หากต้องการกรองประเภทการเชื่อมต่อ ในรายการมุมมอง ให้เลือกการเชื่อมต่อ

![เมนูดรอปดาวน์ “แสดงเป็น” พร้อมตัวเลือกสำหรับแสดงเป็นแหล่งข้อมูลหรือการเชื่อมต่อ](/tableau/current/th-th/server/th-th/Img/ds_connect2.png)

แอตทริบิวต์การเชื่อมต่อมีดังนี้

- เชื่อมต่อกับบ่งบอกชื่อของเซิร์ฟเวอร์ฐานข้อมูลหรือไฟล์ข้อมูล ซึ่งอาจเป็นฐานข้อมูลภายนอก Tableau Server, การแยกข้อมูล หรือแหล่งข้อมูลที่เผยแพร่ก็ได้
- ประเภทการเชื่อมต่อแสดงประเภทของข้อมูล **Tableau Server** บ่งบอกว่าเป็นการเชื่อมต่อกับแหล่งข้อมูลที่เผยแพร่บนเว็บไซต์ เครื่องมือสำหรับข้อมูลของ Tableau หมายความว่าแหล่งข้อมูลมีการแยกข้อมูลที่จัดเก็บไว้บนเซิร์ฟเวอร์ข้อมูลของ Tableau