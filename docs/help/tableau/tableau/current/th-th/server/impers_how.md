---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c874184a1802f16b69e71ad5f3d3da546ed8375b095914e31a060a05540e1542
title: การเลียนแบบทำงานอย่างไร
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/impers_how.md
canonical_url: https://help.tableau.com/current/server/th-th/impers_how.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6af53eca532abefd41e2beaffd71dab595121b25cd2b66c926359ea4cb99716
description: Understand how SQL Server database user impersonation works in Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเลียนแบบทำงานอย่างไร

นี่คือภาพประกอบวิธีการทำงานของการเลียนแบบผู้ใช้ฐานข้อมูล

![แผนภาพที่แสดงให้เห็นว่า Tableau Server และ SQL Server โต้ตอบกันอย่างไรเพื่อทำหน้าที่เป็น Viewer สำหรับเวิร์กบุ๊ก](/tableau/current/th-th/server/th-th/Img/impersonate.png)

ในภาพประกอบข้างต้น Jane Smith (MyCo\\jsmith) เป้นพนักงานขายในชายฝั่งด้านตะวันตก และ Henry Wilson (MyCo\\hwilson) ดูแลฝั่งตะวันออก ในฐานข้อมูล SQL Server สิทธิ์ของบัญชีสำหรับบัญชีของ Jane (MyCo\\jsmith) จะให้สิทธิ์เข้าถึงข้อมูลชายฝั่งด้านตะวันตกเท่านั้น บัญชีของ Henry (MyCo\\hwilson) จะเข้าถึงได้เฉพาะข้อมูลชายฝั่งด้านตะวันออกเท่านั้น

ระบบจะสร้างมุมมองที่แสดงข้อมูลสำหรับทั้งประเทศ โดยมีการเชื่อมต่อแบบสดกับฐานข้อมูล SQL Server ผู้ใช้ทั้งสองเข้าสู่ระบบ Tableau Server และคลิกที่มุมมอง Tableau Server เชื่อมต่อกับ SQL Server โดยใช้บัญชีฐานข้อมูลที่มีสิทธิ์ IMPERSONATE สำหรับบัญชีฐานข้อมูลของผู้ใช้แต่ละราย บัญชีนี้ดำเนินการในนามของบัญชีฐานข้อมูลของผู้ใช้แต่ละราย

มุมมองที่แสดงจะจำกัดตามสิทธิ์ในฐานข้อมูลของผู้ใช้แต่ละรายคือ Jane จะเห็นแต่ข้อมูลยอดขายในชายฝั่งด้านตะวันตก และ Henry จะเห็นแต่ข้อมูลของชายฝั่งด้านตะวันออก

**หมายเหตุ:**Tableau Bridge ไม่รองรับการเลียนแบบ SQL โดยใช้ SQL เริ่มต้น