---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2bf8d4ed6dfdb3202db0b69b3ea29e349b5970abd686ec4ac151d2bd5994b221
title: รักษาสภาพแวดล้อมแบบกระจาย
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/distrib_maint.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e1956cec2d6d731992cd932320f50febe86968def3c2b1be6e3d9a0f096c247d
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# รักษาสภาพแวดล้อมแบบกระจาย

หลังจากตั้งค่าโหนดเริ่มต้นและโหนดเพิ่มเติมหนึ่งรายการสำหรับการติดตั้งในหลายโหนด คุณสามาถทำการกำหนดค่าและอัปเดตทั้งหมดในภายหลังจากโหนดเริ่มต้นโดยใช้ TSM CLI หรือจากคอมพิวเตอร์เครื่องอื่นโดยใช้เบราว์เซอร์และอินเทอร์เฟซของเว็บ TSM

เมื่อติดตั้งโหนดเพิ่มเติม โหนดจะถูกเพิ่มตามชื่อคอมพิวเตอร์ หากชื่อคอมพิวเตอร์ของโหนดเปลี่ยนไป คุณจะต้องนำโหนดออกแล้วติดตั้งใหม่อีกครั้ง ดูรายละเอียดการนำโหนดออกได้ที่[นำโหนดออก](https://help.tableau.com/v0.0/server/th-th/distrib_worker_remove.htm)

คุณสามารถตรวจสอบสถานะของคลัสเตอร์ Tableau Server ได้ในหน้าสถานะ TSM ดูรายละเอียดได้ใน[ดูสถานะกระบวนการของเซิร์ฟเวอร์](https://help.tableau.com/v0.0/server/th-th/service_viewstatus.htm)

การดำเนินการเพิ่มเติมที่อาจจำเป็นสำหรับการบำรุงรักษาสภาพแวดล้อมแบบกระจายมีดังนี้

## บทความอื่นๆ ในส่วนนี้