---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7322b7b8a4de5d3f56acc7c8a45b3ab6c27ffddb9ad2a757df046cbedb0e21ab
title: เหตุการณ์การพักข้อมูล Hyper
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/rmt-incidents-hyper-spooling.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/rmt-incidents-hyper-spooling.htm
source_site: help.tableau.com
content_type: documentation
content_hash: afe90751510fae7ac25e778ec38e6d06a780cb8ad9e9f9323d7e5824b1ac3d5e
description: Understand Hyper spooling incidents triggered by low memory in RMT.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เหตุการณ์การพักข้อมูล Hyper

เหตุการณ์_การพักข้อมูล Hyper_ จะถูกบันทึกเป็นคำเตือนเมื่อการค้นหา Hyper ถูกพักไฟล์ไปยังดิสก์ โดยทั่วไป จะขึ้นเมื่อมีหน่วยความจำไม่เพียงพอ และกระบวนการเครื่องมือสำหรับข้อมูล Tableau Server เปลี่ยนเป็นการพักไฟล์ด้วยการเขียนไปยังดิสก์ชั่วคราว หัวข้อ [เครื่องมือสำหรับข้อมูล Tableau Server](https://help.tableau.com/v0.0/server-linux/th-th/data_engine2_intro.htm) จะอธิบายเรื่องนี้อย่างละเอียดในส่วนการใช้หน่วยความจำ

## ใครสามารถดำเนินการนี้ได้บ้าง

ผู้ดูแลระบบ Resource Monitoring Tool หรือผู้ใช้ Resource Monitoring Tool ที่มีบทบาท **การจัดการเซิร์ฟเวอร์/สภาพแวดล้อม**