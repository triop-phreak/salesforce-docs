---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d935d434e7239ec58f5f84376b9eef5d395588b53a3af463ad3415dedf44fa7a
title: รักษาสภาพแวดล้อมแบบกระจาย
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/distrib_maint.md
canonical_url: https://help.tableau.com/current/server/th-th/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 928b3ffd76e5523bc4eb5f54ca6d2bb2c754e43d0c643eb0669b32d73b97920a
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# รักษาสภาพแวดล้อมแบบกระจาย

หลังจากตั้งค่าโหนดเริ่มต้นและโหนดเพิ่มเติมหนึ่งรายการสำหรับการติดตั้งในหลายโหนด คุณสามาถทำการกำหนดค่าและอัปเดตทั้งหมดในภายหลังจากโหนดเริ่มต้นโดยใช้ TSM CLI หรือจากคอมพิวเตอร์เครื่องอื่นโดยใช้เบราว์เซอร์และอินเทอร์เฟซของเว็บ TSM

เมื่อติดตั้งโหนดเพิ่มเติม โหนดจะถูกเพิ่มตามชื่อคอมพิวเตอร์ หากชื่อคอมพิวเตอร์ของโหนดเปลี่ยนไป คุณจะต้องนำโหนดออกแล้วติดตั้งใหม่อีกครั้ง ดูรายละเอียดการนำโหนดออกได้ที่[นำโหนดออก](https://help.tableau.com/current/server/th-th/distrib_worker_remove.htm)

คุณสามารถตรวจสอบสถานะของคลัสเตอร์ Tableau Server ได้ในหน้าสถานะ TSM ดูรายละเอียดได้ใน[ดูสถานะกระบวนการของเซิร์ฟเวอร์](https://help.tableau.com/current/server/th-th/service_viewstatus.htm)

การดำเนินการเพิ่มเติมที่อาจจำเป็นสำหรับการบำรุงรักษาสภาพแวดล้อมแบบกระจายมีดังนี้

## บทความอื่นๆ ในส่วนนี้