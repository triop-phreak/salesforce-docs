---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 894151320808c1c21ba37a362bed4419d6e5155c7593c9aee00b2df84a333ac0
title: เหตุการณ์การพักข้อมูล Hyper
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server/th-th/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99ec35d0c7e653ae1145b056bebb9dc509bee400a77370026e78eecdb8a00da5
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เหตุการณ์การพักข้อมูล Hyper

เหตุการณ์_การพักข้อมูล Hyper_ จะถูกบันทึกเป็นคำเตือนเมื่อการค้นหา Hyper ถูกพักไฟล์ไปยังดิสก์ โดยทั่วไป จะขึ้นเมื่อมีหน่วยความจำไม่เพียงพอ และกระบวนการเครื่องมือสำหรับข้อมูล Tableau Server เปลี่ยนเป็นการพักไฟล์ด้วยการเขียนไปยังดิสก์ชั่วคราว หัวข้อ [เครื่องมือสำหรับข้อมูล Tableau Server](https://help.tableau.com/current/server/th-th/data_engine2_intro.htm) จะอธิบายเรื่องนี้อย่างละเอียดในส่วนการใช้หน่วยความจำ

## ใครสามารถดำเนินการนี้ได้บ้าง

ผู้ดูแลระบบ Resource Monitoring Tool หรือผู้ใช้ Resource Monitoring Tool ที่มีบทบาท **การจัดการเซิร์ฟเวอร์/สภาพแวดล้อม**