---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6edd665a895f84d272bdd617c90179092dc2e317b0170a30a36ed8f200b32372
title: แอบอ้างเป็นบุคคลอื่นด้วยข้อมูลเข้าสู่ระบบ SQL แบบฝัง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/impers_SQL.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/impers_SQL.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2915c0328c5438255d1270c2885a36436712e5f2a7048eb2847f32b5cb5749b0
description: Configure SQL Server impersonation using embedded SQL credentials.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แอบอ้างเป็นบุคคลอื่นด้วยข้อมูลเข้าสู่ระบบ SQL แบบฝัง

นอกจากนี้คุณยังสามารถดำเนินการแอบอ้างเป็นบุคคลอื่นโดยให้บุคคลที่เผยแพร่มุมมองฝังข้อมูลเข้าสู่ระบบของบัญชี SQL Server ของตนในมุมมองได้อีกด้วย Tableau Server สามารถทำงานภายใต้บัญชีประเภทใดก็ได้ แต่จะใช้ข้อมูลเข้าสู่ระบบที่จัดทำโดยผู้เผยแพร่เหล่านี้เพื่อเชื่อมต่อกับฐานข้อมูล

วิธีนี้อาจเป็นทางเลือกที่เหมาะสมสำหรับไซต์ของคุณ หากบัญชีที่จัดการกับการแอบอ้างเป็นบุคคลอื่นไม่สามารถเป็นบัญชี Active Directory (AD) ได้ และหากคุณสะดวกใจที่จะให้บัญชีกับผู้เผยแพร่เวิร์กบุ๊กที่อาจมีสิทธิ์ระดับสูงใน SQL Server

**หมายเหตุ:**

หากต้องการใช้แนวทางนี้ คุณจะต้องเปิดใช้งาน[ข้อมูลเข้าสู่ระบบแบบฝัง](https://help.tableau.com/current/server-linux/th-th/maintenance_set.htm)บนหน้า “การตั้งค่า” เซิร์ฟเวอร์ใน Tableau Server:

![ช่องทำเครื่องหมายเพื่อเปิดใช้งานข้อมูลเข้าสู่ระบบแบบฝัง](/tableau/current/th-th/server-linux/th-th/Img/embedded.png)

หากต้องการแอบอ้างเป็นบุคคลอื่นด้วยบัญชี SQL ของผู้เผยแพร่เวิร์กบุ๊ก ให้ดำเนินการดังต่อไปนี้

1. สร้างเวิร์กบุ๊กใน Tableau Desktop เมื่อคุณสร้างการเชื่อมต่อข้อมูล ให้เลือก “ใช้ชื่อผู้ใช้และรหัสผ่าน” เฉพาะสำหรับการเชื่อมต่อแบบสดของเวิร์กบุ๊กกับฐานข้อมูล SQL Server:
    
    ![หน้าต่างการกำหนดค่าการเชื่อมต่อ SQL Server พร้อมตัวเลือกในการเข้าสู่ระบบเซิร์ฟเวอร์โดยใช้ชื่อผู้ใช้และรหัสผ่านเฉพาะที่เลือก](/tableau/current/th-th/server-linux/th-th/Img/impers_SQL_sql.png)
2. เผยแพร่เวิร์กบุ๊กไปยัง Tableau Server (เซิร์ฟเวอร์ > เผยแพร่เวิร์กบุ๊ก)
3. คลิก “การตรวจสอบสิทธิ์” ในกล่องโต้ตอบ “เผยแพร่” จากนั้นให้เลือกแอบอ้างเป็นบุคคลอื่นโดยใช้รหัสผ่านแบบฝังจากรายการดรอปดาวน์ในกล่องโต้ตอบ “การตรวจสอบสิทธิ์”:
    
    ![กล่องโต้ตอบการตรวจสอบสิทธิ์พร้อมวงกลมตัวเลือก “สวมบทบาทผ่านรหัสผ่านแบบฝัง”](/tableau/current/th-th/server-linux/th-th/Img/impers_sql_publish.png)
4. คลิกตกลง
5. ทดสอบการเชื่อมต่อโดยลงชื่อเข้าใช้ Tableau Server ในฐานะผู้ใช้ เมื่อคุณคลิกมุมมอง คุณไม่ควรได้รับการแจ้งเตือนสำหรับข้อมูลเข้าสู่ระบบฐานข้อมูล และคุณควรจะเห็นเฉพาะข้อมูลที่ผู้ใช้ได้รับอนุญาตให้ดูเท่านั้น