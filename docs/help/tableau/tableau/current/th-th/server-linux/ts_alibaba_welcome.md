---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 941bf4f10070cd5b4072a5ce7773be96d56b65caf1dea282abbcc99b90bb9f2d
title: ติดตั้ง Tableau Server บน Alibaba Cloud
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_alibaba_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_alibaba_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aff33175144f92d8be967ba56a3246b5fa0798fac3a0558dba045e298af6b039
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ติดตั้ง Tableau Server บน Alibaba Cloud

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

เมื่อคุณติดตั้ง Tableau Server บนอินสแตนซ์บริการประมวลผลแบบยืดหยุ่น (ECS) ของ Alibaba Cloud คุณยังคงมีความสามารถของ Tableau Server ขั้นสูงในสภาพแวดล้อมในเครื่อง การเรียกใช้ Tableau Server บนอินสแตนซ์ ECS คือตัวเลือกที่ยอดเยี่ยมหากคุณต้องการความยืดหยุ่นในการปรับขึ้นและขยายโดยไม่ต้องซื้อและเสียค่าบำรุงรักษาการรับส่งข้อมูลของเซิร์ฟเวอร์ในราคาแพง ตัวอย่างเช่น คุณสามารถกำหนดค่า Tableau Server ให้มีความพร้อมใช้งานสูงได้ และผสานรวมกับแอปพลิเคชันองค์กรทั่วไปทั้งหมด (เช่น Active Directory) ที่หลายๆ องค์กรใช้งาน

กำลังมองหา Tableau Server สำหรับ Windows อยู่ใช่ไหม ดูที่ [การติดตั้ง Tableau Server ใน Alibaba Cloud](https://help.tableau.com/current/server/th-th/ts_alibaba_welcome.htm "เปิดหัวข้อในแท็บเบราว์เซอร์ใหม่")

คุณสามารถจัดเก็บข้อมูลที่คุณใช้กับ Tableau Server ในฐานข้อมูล Alibaba ต่อไปนี้:

- [Apsara DB RDS สำหรับ Microsoft SQL Server](https://www.alibabacloud.com/product/apsaradb-for-rds-sql-server): บริการโฮสต์ฐานข้อมูลแบบออนดีมานด์สำหรับ Microsoft SQL Server
- [Apsara DB RDS สำหรับ MySQL](https://www.alibabacloud.com/product/apsaradb-for-rds-mysql): บริการโฮสต์ฐานข้อมูลแบบออนดีมานด์สำหรับ MySQL
- [Apsara DB RDS สำหรับ PostgreSQL](https://www.alibabacloud.com/product/apsaradb-for-rds-postgresql): บริการโฮสต์ฐานข้อมูลแบบออนดีมานด์สำหรับ PostgreSQL

คุณสามารถใช้[ตัวเชื่อมต่อ](https://help.tableau.com/current/pro/desktop/th-th/help.htm#exampleconnections_overview.htm)ข้อมูลเนทีฟต่อไปนี้เพื่อเชื่อมต่อกับข้อมูลของคุณใน Alibaba Cloud:

- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/th-th/examples_sqlserver.htm): เชื่อมต่อกับฐานข้อมูล Microsoft SQL Server
- [MySQL](https://help.tableau.com/current/pro/desktop/th-th/examples_mysql.htm): เชื่อมต่อกับฐานข้อมูล MySQL
- [PostgreSQL](https://help.tableau.com/current/pro/desktop/th-th/examples_postgresql.htm): เชื่อมต่อกับฐานข้อมูล PostgreSQL
- [ฐานข้อมูลอื่นๆ (JDBC)](https://help.tableau.com/current/pro/desktop/th-th/examples_otherdatabases_jdbc.htm): เชื่อมต่อกับฐานข้อมูลโดยใช้มาตรฐาน Java Database Connectivity (JDBC)
- [ฐานข้อมูลอื่นๆ (ODBC)](https://help.tableau.com/current/pro/desktop/th-th/examples_otherdatabases.htm): เชื่อมต่อกับฐานข้อมูลโดยใช้มาตรฐานการเชื่อมต่อฐานข้อมูลแบบเปิด Open Database Connectivity (ODBC)

## บทความอื่นๆ ในส่วนนี้