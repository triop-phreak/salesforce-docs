---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5b55242a3b4ad9179d806c4ff1c878f1f3704c61d6e1cf49194e9811f2e5f09d
title: การเลียนแบบ SQL Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/impers.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/impers.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3b7258bff63f56f7b4f474b8ed5db71595b32d70ef80a48fb355deb070def884
description: Understand SQL Server impersonation, letting Tableau query on behalf of database users.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเลียนแบบ SQL Server

การเลียนแบบในบริบทของ Tableau Server หมายถึงการอนุญาตให้บัญชีผู้ใช้หนึ่งรายดำเนินการในนามของบัญชีผู้ใช้รายอื่น คุณสามารถกำหนดค่า Tableau และ Microsoft SQL Server ให้ทำการเลียนแบบผู้ใช้ฐานข้อมูล เพื่อให้บัญชีฐานข้อมูล SQL Server ที่ใช้โดย Tableau Server ทำการค้นหาในนามของผู้ใช้ฐานข้อมูล SQL Server ซึ่งก็เป็นผู้ใช้ Tableau ด้วยเช่นกัน

ประโยชน์สำคัญของฟีเจอร์นี้คือ ผู้ดูแลระบบจะสามารถปรับใช้และควบคุมนโยบายการรักษาความปลอดภัยของข้อมูลของตนได้ในที่เดียว นั่นก็คือฐานข้อมูลของตนเอง เมื่อผู้ใช้ Tableau เข้าถึงมุมมองด้วยการเชื่อมต่อแบบสดกับฐานข้อมูล SQL Server มุมมองจะแสดงเฉพาะข้อมูลที่สิทธิ์ฐานข้อมูลของผู้ใช้อนุญาตให้เห็น ประโยชน์อีกข้อคือ ผู้ใช้ไม่ต้องตอบรับข้อความแจ้งให้เข้าสู่ระบบของฐานข้อมูลเมื่อเปิดมุมมอง นอกจากนี้ ผู้เผยแพร่เวิร์กบุ๊กยังไม่ต้องพึ่งพาตัวกรองเฉพาะผู้ใช้เพื่อจำกัดบุคคลที่จะเห็นในมุมมอง

## บทความอื่นๆ ในส่วนนี้