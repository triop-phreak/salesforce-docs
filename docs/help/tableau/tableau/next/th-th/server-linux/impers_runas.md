---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f32192eb3c4f000286e0bae4e66e7462f3525d24cdc513bf93facc1a64837eb
title: แอบอ้างเป็นบุคคลอื่นด้วยบัญชีบริการเรียกใช้งานในฐานะ
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/impers_runas.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/impers_runas.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7fa609575bd5957e4bad60e67b3805fbadf266598b1f5630a728dcf16d32abac
description: Configure SQL Server impersonation using a Run As service account.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แอบอ้างเป็นบุคคลอื่นด้วยบัญชีบริการเรียกใช้งานในฐานะ

การแอบอ้างเป็นบุคคลอื่นโดยใช้บัญชีบริการ “เรียกใช้งานในฐานะ” คือวิธีที่แนะนำในการดำเนินการแอบอ้างเป็นบุคคลอื่น บัญชีบริการ “เรียกใช้งานในฐานะ” คือผู้ใช้ Active Directory ที่บริการของ Tableau Server สามารถทำงานภายใต้เครื่องที่โฮสต์ Tableau Server ได้ . บัญชีเดียวกันนี้ต้องมีสิทธิ์ “IMPERSONATE (แอบอ้างเป็นบุคคลอื่น)” สำหรับบัญชีผู้ใช้ฐานข้อมูล SQL Server จากมุมมองด้านความปลอดภัยของข้อมูล การใช้บัญชีบริการ “เรียกใช้งานในฐานะ” ของ Tableau Server สำหรับการแอบอ้างเป็นบุคคลอื่นจะทำให้ผู้ดูแลระบบสามารถมีอำนาจในด้านต่างๆ มากที่สุด

หากต้องการตั้งค่าการแอบอ้างเป็นบุคคลอื่นด้วยบัญชี “เรียกใช้งานในฐานะผู้ใช้” ให้ดำเนินการดังต่อไปนี้

1. [เปิดใช้งานการเข้าถึงบัญชีบริการ Kerberos](https://help.tableau.com/v0.0/server-linux/th-th/kerberos_runas_linux.htm)
2. สร้างเวิร์กบุ๊กใน Tableau Desktop เมื่อคุณสร้างการเชื่อมต่อข้อมูล ให้เลือกใช้ความปลอดภัยแบบผสานรวมสำหรับ Windows NT สำหรับการเชื่อมต่อแบบสดของเวิร์กบุ๊กกับฐานข้อมูล SQL Server:
    
    ![หน้าต่างการกำหนดค่าการเชื่อมต่อ SQL Server พร้อมตัวเลือกในการเข้าสู่ระบบเซิร์ฟเวอร์โดยใช้การรักษาความปลอดภัยแบบผสานรวมของ Windows NT ที่ถูกเลือก](/tableau/next/th-th/server-linux/th-th/Img/impers_runas_nt.png)
3. เผยแพร่เวิร์กบุ๊กไปยัง Tableau Server ใน Tableau Desktop (เซิร์ฟเวอร์ > เผยแพร่เวิร์กบุ๊ก)
4. คลิก “การตรวจสอบสิทธิ์” ในกล่องโต้ตอบ “เผยแพร่” จากนั้นให้เลือกแอบอ้างเป็นบุคคลอื่นโดยใช้บัญชีบริการเรียกใช้งานในฐานะจากรายการดรอปดาวน์ในกล่องโต้ตอบ “การตรวจสอบสิทธิ์”:
    
    ![กล่องโต้ตอบการตรวจสอบสิทธิ์พร้อมวงกลมตัวเลือก “สวมบทบาทผ่านเซิร์ฟเวอร์ที่เรียกใช้เป็นบัญชี”](/tableau/next/th-th/server-linux/th-th/Img/impers_runas_publish.png)
5. คลิกตกลง
6. ทดสอบการเชื่อมต่อโดยลงชื่อเข้าใช้ Tableau Server ในฐานะผู้ใช้ เมื่อคุณคลิกมุมมอง คุณไม่ควรได้รับการแจ้งเตือนสำหรับข้อมูลเข้าสู่ระบบฐานข้อมูล และคุณควรจะเห็นเฉพาะข้อมูลที่ผู้ใช้ได้รับอนุญาตให้ดูเท่านั้น