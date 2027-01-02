---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5e3e38f1829691d8ca77016b905717c0f20e4c5272ec353a91087e97047d373a
title: การเลียนแบบทำงานอย่างไร
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/impers_how.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6da87e2068869405af66061fd24169b31769ed04c6f17a8775a99fa0ccca1204
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเลียนแบบทำงานอย่างไร

นี่คือภาพประกอบวิธีการทำงานของการเลียนแบบผู้ใช้ฐานข้อมูล

![แผนภาพที่แสดงให้เห็นว่า Tableau Server และ SQL Server โต้ตอบกันอย่างไรเพื่อทำหน้าที่เป็น Viewer สำหรับเวิร์กบุ๊ก](/tableau/next/th-th/server/th-th/Img/impersonate.png)

ในภาพประกอบข้างต้น Jane Smith (MyCo\\jsmith) เป้นพนักงานขายในชายฝั่งด้านตะวันตก และ Henry Wilson (MyCo\\hwilson) ดูแลฝั่งตะวันออก ในฐานข้อมูล SQL Server สิทธิ์ของบัญชีสำหรับบัญชีของ Jane (MyCo\\jsmith) จะให้สิทธิ์เข้าถึงข้อมูลชายฝั่งด้านตะวันตกเท่านั้น บัญชีของ Henry (MyCo\\hwilson) จะเข้าถึงได้เฉพาะข้อมูลชายฝั่งด้านตะวันออกเท่านั้น

ระบบจะสร้างมุมมองที่แสดงข้อมูลสำหรับทั้งประเทศ โดยมีการเชื่อมต่อแบบสดกับฐานข้อมูล SQL Server ผู้ใช้ทั้งสองเข้าสู่ระบบ Tableau Server และคลิกที่มุมมอง Tableau Server เชื่อมต่อกับ SQL Server โดยใช้บัญชีฐานข้อมูลที่มีสิทธิ์ IMPERSONATE สำหรับบัญชีฐานข้อมูลของผู้ใช้แต่ละราย บัญชีนี้ดำเนินการในนามของบัญชีฐานข้อมูลของผู้ใช้แต่ละราย

มุมมองที่แสดงจะจำกัดตามสิทธิ์ในฐานข้อมูลของผู้ใช้แต่ละรายคือ Jane จะเห็นแต่ข้อมูลยอดขายในชายฝั่งด้านตะวันตก และ Henry จะเห็นแต่ข้อมูลของชายฝั่งด้านตะวันออก

**หมายเหตุ:**Tableau Bridge ไม่รองรับการเลียนแบบ SQL โดยใช้ SQL เริ่มต้น