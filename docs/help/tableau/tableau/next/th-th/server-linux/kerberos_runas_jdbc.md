---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 18386a866c8bca8fca76420c8a385e41b57408dc3d0cf11359a9d67b1dc78efd
title: เปิดใช้งานการตรวจสอบสิทธิ์เรียกใช้งานในฐานะของ Kerberos สำหรับตัวเชื่อมต่อ JDBC
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/kerberos_runas_jdbc.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/kerberos_runas_jdbc.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d28f934ec3575bdec8b856a5a31611a09546a665b891980e9944e5d4ffda405c
description: Enable Kerberos Run As authentication for JDBC connectors in Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เปิดใช้งานการตรวจสอบสิทธิ์เรียกใช้งานในฐานะของ Kerberos สำหรับตัวเชื่อมต่อ JDBC

ในเวอร์ชัน 2020.2 Tableau Server รองรับการตรวจสอบสิทธิ์ Kerberos สำหรับตัวเชื่อมต่อ JDBC

คุณสามารถกำหนดค่า Tableau Server เพื่อใช้บัญชีบริการ Kerberos ในการเข้าถึงฐานข้อมูลได้ ในสถานการณ์สมมตินี้ Tableau Server จะเชื่อมต่อกับฐานข้อมูลด้วยบัญชีบริการ หรือที่เรียกว่า “บัญชีบริการเรียกใช้งานในฐานะ” สถานการณ์สมมตินี้เรียกว่า “การตรวจสอบสิทธิ์การเรียกใช้งานในฐานะ”

หากต้องการใช้ “การตรวจสอบสิทธิ์การเรียกใช้งานในฐานะ” บน Tableau Server คุณจะต้องสร้างเวิร์กบุ๊กหรือแหล่งข้อมูลใน Tableau Desktop ที่ใช้การตรวจสอบสิทธิ์แบบรวมก่อน เมื่อคุณเผยแพร่ไปยัง Tableau Server คุณจะได้รับตัวเลือกให้ใช้ “การตรวจสอบสิทธิ์การเรียกใช้งานในฐานะ” เมื่อสร้างแหล่งข้อมูลด้วย “การเขียนเว็บ” “การตรวจสอบสิทธิ์การเรียกใช้งานในฐานะ” จะเป็นการดำเนินการเริ่มต้นหากคุณเลือกการตรวจสอบสิทธิ์แบบรวมเอาไว้

## แหล่งข้อมูลที่รองรับ

Tableau รองรับการมอบหมาย JDBC ของ Kerberos ด้วยแหล่งข้อมูลดังต่อไปนี้

- Oracle
- PostgreSQL

ตัวเชื่อมต่อทั้งแบบในตัวและแบบ JDBC ใช้การกำหนดค่าเดียวกันบน Tableau Server บน Linux หากต้องการกำหนดค่า “การตรวจสอบสิทธิ์การเรียกใช้งานในฐานะ” โปรดดู[เปิดใช้งานการเข้าถึงบัญชีบริการ Kerberos](https://help.tableau.com/v0.0/server-linux/th-th/kerberos_runas_linux.htm)