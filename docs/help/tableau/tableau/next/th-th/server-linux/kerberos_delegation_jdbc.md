---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 131682997b794f2b3ed0b90a00ce721582912be3fe09a1b83a5585141f2a66d9
title: เปิดใช้งานการมอบหมาย Kerberos สำหรับตัวเชื่อมต่อ JDBC
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 616b227e593b91ea478eb47b64a7f882245bd07eba6272b74965a3b9a599e486
description: Enable Kerberos delegation for JDBC connectors in Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เปิดใช้งานการมอบหมาย Kerberos สำหรับตัวเชื่อมต่อ JDBC

จนถึงเวอร์ชัน 2020.2 นั้น Tableau Server รองรับการมอบหมาย Kerberos สำหรับตัวเชื่อมต่อ JDBC

การมอบหมาย Kerberos ช่วยให้ Tableau Server สามารถใช้ข้อมูลเข้าสู่ระบบ Kerberos ของผู้ดูเวิร์กบุ๊กหรือมุมมองเพื่อดำเนินการสืบค้นในนามของผู้ดูได้ ซึ่งจะเป็นประโยชน์ในสถานการณ์ต่อไปนี้:

- คุณจำเป็นต้องรู้ว่าใครกำลังเข้าถึงข้อมูล (ชื่อของผู้ดูจะปรากฏในบันทึกการเข้าถึงสำหรับแหล่งข้อมูล)
- แหล่งข้อมูลของคุณมีการรักษาความปลอดภัยในระดับแถว ซึ่งผู้ใช้แต่ละคนจะมีสิทธิ์เข้าถึงแถวที่ต่างกัน

## แหล่งข้อมูลที่รองรับ

Tableau รองรับการตรวจสอบสิทธิ์ JDBC Kerberos RunAs กับแหล่งข้อมูลต่อไปนี้

- Oracle
- PostgreSQL

ตัวเชื่อมต่อทั้งแบบในตัวและแบบ JDBC ใช้การกำหนดค่าเดียวกันบน Tableau Server บน Linux ดู[เปิดใช้งานการมอบหมาย Kerberos](https://help.tableau.com/v0.0/server-linux/th-th/kerberos_delegation.htm)