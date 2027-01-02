---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4691f3f1d9213d4116d314c80a76bd231d28c559e95dc7bf690f5a2b2da65663
title: เปิดใช้งานการมอบหมาย Kerberos สำหรับตัวเชื่อมต่อ JDBC
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/kerberos_delegation_jdbc.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/kerberos_delegation_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a883569a338f2ede2b0a794bdc5e71b67e336e0ee8f6c7b622e82cda8ee9b1e7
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

ตัวเชื่อมต่อทั้งแบบในตัวและแบบ JDBC ใช้การกำหนดค่าเดียวกันบน Tableau Server บน Linux ดู[เปิดใช้งานการมอบหมาย Kerberos](https://help.tableau.com/current/server-linux/th-th/kerberos_delegation.htm)