---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28b615e391fa55a3f6c39660d8f3e899ea1dd4d9f8c72c270230ffa7c4438776
title: เหตุการณ์การพักข้อมูล Hyper
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8ca8b4697f764701d13cc5b750aaef8ae4f5deb9cf76ad3f0890e7e57c6440e0
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เหตุการณ์การพักข้อมูล Hyper

เหตุการณ์_การพักข้อมูล Hyper_ จะถูกบันทึกเป็นคำเตือนเมื่อการค้นหา Hyper ถูกพักไฟล์ไปยังดิสก์ โดยทั่วไป จะขึ้นเมื่อมีหน่วยความจำไม่เพียงพอ และกระบวนการเครื่องมือสำหรับข้อมูล Tableau Server เปลี่ยนเป็นการพักไฟล์ด้วยการเขียนไปยังดิสก์ชั่วคราว หัวข้อ [เครื่องมือสำหรับข้อมูล Tableau Server](https://help.tableau.com/current/server-linux/th-th/data_engine2_intro.htm) จะอธิบายเรื่องนี้อย่างละเอียดในส่วนการใช้หน่วยความจำ

## ใครสามารถดำเนินการนี้ได้บ้าง

ผู้ดูแลระบบ Resource Monitoring Tool หรือผู้ใช้ Resource Monitoring Tool ที่มีบทบาท **การจัดการเซิร์ฟเวอร์/สภาพแวดล้อม**