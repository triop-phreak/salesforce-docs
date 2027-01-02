---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6ddd6232c4a660eb2cbc3f45349aebeafce981652654f29fada891ded424337b
title: เกี่ยวกับพจนานุกรมข้อมูล Tableau Server (ฐานข้อมูลกลุ่มงาน)
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/data_dictionary.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/data_dictionary.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 11676f0602ad08a376d9de70f155619286b65e09b619f0da0c412538a81f31ee
description: Understand the Tableau Server Data Dictionary describing the workgroup PostgreSQL repository database.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เกี่ยวกับพจนานุกรมข้อมูล Tableau Server

พจนานุกรมข้อมูล Tableau Server มีข้อมูลเกี่ยวกับตารางและมุมมองในฐานข้อมูล PostgreSQL "กลุ่มงาน" ของที่เก็บของ Tableau Server ฐานข้อมูลนี้มีที่เก็บข้อมูลถาวรสำหรับ Tableau Server และมีวัตถุประสงค์หลักเพื่อสนับสนุนแอปพลิเคชันนั้น พจนานุกรมข้อมูลไม่ใช่คำอธิบายที่สมบูรณ์ของตารางและฟิลด์ทั้งหมดในฐานข้อมูล และจัดทำขึ้นสำหรับลูกค้าที่ต้องการสอบถามฐานข้อมูลเกี่ยวกับการใช้งานบน Tableau Server เนื่องจากฐานข้อมูลและเนื้อหามีจุดมุ่งหมายเพื่อรองรับ Tableau Server โครงสร้างและเนื้อหาอาจเปลี่ยนแปลงโดยไม่มีการแจ้งเตือน ซึ่งหมายความว่ามุมมองที่กำหนดเองใดๆ ที่คุณสร้างจากการค้นหาฐานข้อมูลโดยตรงอาจเสียหายได้

> [!IMPORTANT]
> 
> **สำคัญ**: พจนานุกรมข้อมูลมาพร้อมกับระดับการสนับสนุน**อย่างที่เป็น** หากต้องการความช่วยเหลือในการสร้างการรายงานตามพจนานุกรม รวมถึงการเขียนการค้นหาไปยังฐานข้อมูลหรือการอัปเดตเวิร์กบุ๊กที่ใช้งานไม่ได้ โปรดมีส่วนร่วมกับฟอรัมชุมชน Tableau

[เปิดพจนานุกรมข้อมูล](https://tableau.github.io/tableau-data-dictionary/2026.3/data_dictionary.htm "พจนานุกรมข้อมูล")