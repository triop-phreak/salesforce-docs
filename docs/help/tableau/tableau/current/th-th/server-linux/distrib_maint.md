---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f0d725bdf8b677cf821463742212e78b49bf4c77d2dce740f70a32d5b550d42
title: รักษาสภาพแวดล้อมแบบกระจาย
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/distrib_maint.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/distrib_maint.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 926000c4fde103305a6df71b4adba87e1771720c742ec4394a8fea5e8d794018
description: Maintain a distributed Tableau Server environment from the initial node or TSM.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# รักษาสภาพแวดล้อมแบบกระจาย

หลังจากตั้งค่าโหนดเริ่มต้นและโหนดเพิ่มเติมหนึ่งรายการสำหรับการติดตั้งในหลายโหนด คุณสามาถทำการกำหนดค่าและอัปเดตทั้งหมดในภายหลังจากโหนดเริ่มต้นโดยใช้ TSM CLI หรือจากคอมพิวเตอร์เครื่องอื่นโดยใช้เบราว์เซอร์และอินเทอร์เฟซของเว็บ TSM

เมื่อติดตั้งโหนดเพิ่มเติม โหนดจะถูกเพิ่มตามชื่อคอมพิวเตอร์ หากชื่อคอมพิวเตอร์ของโหนดเปลี่ยนไป คุณจะต้องนำโหนดออกแล้วติดตั้งใหม่อีกครั้ง ดูรายละเอียดการนำโหนดออกได้ที่[นำโหนดออก](https://help.tableau.com/current/server-linux/th-th/distrib_worker_remove.htm)

คุณสามารถตรวจสอบสถานะของคลัสเตอร์ Tableau Server ได้ในหน้าสถานะ TSM ดูรายละเอียดได้ใน[ดูสถานะกระบวนการของเซิร์ฟเวอร์](https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm)

การดำเนินการเพิ่มเติมที่อาจจำเป็นสำหรับการบำรุงรักษาสภาพแวดล้อมแบบกระจายมีดังนี้

## บทความอื่นๆ ในส่วนนี้