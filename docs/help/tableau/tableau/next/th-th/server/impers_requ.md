---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26c166a6293e8c55f888e68653a1ea3e8b4462cfdf8cbd47e74882fc7ab675b2
title: ข้อกำหนดการเลียนแบบ
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/impers_requ.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/impers_requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96bc9495ed337d57efe37c878c27933401c47e4e1b0b1f0aab02d984455b496d
description: Understand the requirements for using SQL Server impersonation in Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ข้อกำหนดการเลียนแบบ

นี่คือสิ่งที่คุณต้องมีเพื่อใช้งานฟีเจอร์

- **การเชื่อมต่อแบบสดกับ SQL Server เท่านั้น:** สามารถใช้การแอบอ้างสำหรับมุมมองที่มีการเชื่อมต่อฐานข้อมูล SQL Server แบบสด เวอร์ชัน 2005 หรือใหม่กว่า
- **บัญชีฐานข้อมูลแต่ละบัญชี:** บุคคลแต่ละคนที่จะเข้าถึงมุมมองต้องมีบัญชีต่างหากที่ชัดเจนในฐานข้อมูล SQL Server ที่มุมมองจะทำการเชื่อมต่อ สมาชิกของกลุ่ม Active Directory (AD) ไม่สามารถถูกแอบอ้างได้ ตัวอย่างเช่น หากสมศรี สุขเสมอเป็นสมาชิกของกลุ่ม AD “ยอดขาย” และผู้ดูแลระบบฐานข้อมูลของเธอเพิ่มกลุ่ม AD ยอดขายไปยังฐานข้อมูล SQL Server สมศรีจึงไม่สามารถถูกแอบอ้างได้
- **การจับคู่ข้อมูลเข้าสู่ระบบและประเภทการตรวจสอบสิทธิ์:** ข้อมูลเข้าสู่ระบบของบัญชีผู้ใช้ Tableau แต่ละรายการและประเภทการตรวจสอบสิทธิ์ผู้ใช้ Tableau ของบัญชีต้องตรงกับข้อมูลเข้าสู่ระบบและประเภทการตรวจสอบสิทธิ์ในฐานข้อมูล SQL Server ตัวอย่างเช่น หากบัญชีผู้ใช้ Tableau Server ของสมศรี สุขเสมอคือ `MyCo\jsmith` ชื่อผู้ใช้ในฐานข้อมูล SQL Server จะต้องเป็น `MyCo\jsmith` ด้วยเช่นกัน SQL Server ต้องใช้การตรวจสอบสิทธิ์แบบรวมของ Windows
- **ข้อกำหนดเบื้องต้นของ SQL Server:** ใน SQL Server คุณควรมีตารางความปลอดภัยของข้อมูล มุมมองที่บังคับใช้ความปลอดภัยของข้อมูล และผู้ใช้ฐานข้อมูลของคุณต้องใช้มุมมองดังกล่าว
- **บัญชี SQL IMPERSONATE:** คุณต้องมีบัญชีฐานข้อมูล SQL Server ที่มีสิทธิ์ IMPERSONATE สำหรับผู้ใช้ฐานข้อมูลข้างต้น ซึ่งเป็นบัญชีที่มีบทบาท sysadmin หรือบัญชีที่ได้รับการมอบสิทธิ์ IMPERSONATE สำหรับบัญชีผู้ใช้แต่ละบัญชี (โปรดดู[บทความ MSDN เกี่ยวกับการดำเนินการในฐานะ)](http://msdn.microsoft.com/th-th/library/ms181362.aspx) บัญชี SQL Server ต้องมีหนึ่งในรายการต่อไปนี้:
    
    - Tableau Server เรียกใช้งานในฐานะบัญชีบริการ โปรดดู [แอบอ้างเป็นบุคคลอื่นด้วยบัญชีบริการเรียกใช้งานในฐานะ](https://help.tableau.com/v0.0/server/th-th/impers_runas.htm)
    - บัญชีของผู้เผยแพร่เวิร์กบุ๊ก โปรดดู [แอบอ้างเป็นบุคคลอื่นด้วยข้อมูลเข้าสู่ระบบ SQL แบบฝัง](https://help.tableau.com/v0.0/server/th-th/impers_SQL.htm)