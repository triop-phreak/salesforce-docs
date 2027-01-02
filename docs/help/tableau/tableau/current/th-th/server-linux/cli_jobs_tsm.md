---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 73bb26577f8a94a0f5049be41588ff609a157d85768bab87603103f36baec059
title: tsm jobs
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/cli_jobs_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/cli_jobs_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea4c328b523fe91f60c1fcbc6d38a1c0cb260c929d2b042e8adac6449ebc3c27
description: Reference for tsm jobs commands to list, reconnect to, and cancel Tableau Server jobs.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# tsm jobs

คุณสามารถใช้คำสั่ง `tsm jobs` เพื่อแสดงรายการ เชื่อมต่อใหม่ และยกเลิกงาน

- [ยกเลิก](#tsm)
- [list](#tsm2)
- [เชื่อมต่อใหม่](#tsm3)

## ยกเลิกงาน TSM

ยกเลิกงานบนเซิร์ฟเวอร์ งานใดๆ สามารถยกเลิกได้ก่อนที่จะเริ่มทำงาน (เมื่ออยู่ในคิว) เฉพาะบางงานเท่านั้นที่สามารถยกเลิกได้เมื่อกำลังดำเนินงานอยู่แล้ว: ล้างข้อมูล, เลิกใช้ที่เก็บไฟล์, สร้างการสำรองข้อมูล, รีสตาร์ทเซิร์ฟเวอร์, เปิดใช้เซิร์ฟเวอร์ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการยกเลิกงาน โปรดดู [ยกเลิกงาน TSM](https://help.tableau.com/current/server-linux/th-th/tsm-jobs-cancel.htm)

### สรุป

`tsm jobs cancel --id <jobID> [global options]`

### ตัวเลือก

\-i,--id <IDงาน>

จำเป็น

ID ของงานที่จะยกเลิก

## รายการงาน TSM

แสดงรายการงานแบบอะซิงโครนัสบนเซิร์ฟเวอร์

### สรุป

`tsm jobs list [--status <status>] [global options]`

### ตัวเลือก

\-t,--status <สถานะ>

ไม่บังคับ

กรองงานที่ตรงกับสถานะที่กำหนด

## งานการเชื่อมต่อใหม่ TSM

เชื่อมต่อกับงานแบบอะซิงโครนัสอีกครั้งเพื่อแสดงความคืบหน้า หากไม่ได้ระบุ ID งาน ระบบจะเชื่อมต่อกับงานล่าสุดอีกครั้ง

### สรุป

`tsm jobs reconnect[--id <jobID>] [global options]`

### ตัวเลือก

\-i,--id <IDงาน>

ไม่บังคับ

ระบุ ID ของงานที่จะเชื่อมต่ออีกครั้ง

## ตัวเลือกที่ใช้ได้ทุกส่วน

\-h, --help

ไม่บังคับ

แสดงความช่วยเหลือสำหรับคำสั่ง

\-p, --password <รหัสผ่าน>

จำเป็นต้องใช้ พร้อมด้วย `-u` หรือ `--username` หากไม่มีเซสชันที่ใช้งานอยู่

ระบุรหัสผ่านสำหรับผู้ใช้ที่ระบุใน `-u` หรือ `--username`

หากรหัสผ่านมีช่องว่างหรืออักขระพิเศษ ให้ใส่เครื่องหมายคำพูด:

`--password 'my password'`

\-s, --server https://<ชื่อโฮสต์>:8850

ไม่บังคับ

ใช้ที่อยู่ที่ระบุสำหรับ Tableau Services Manager URL ต้องขึ้นต้นด้วย `https` ได้แก่พอร์ต 8850 และใช้ชื่อเซิร์ฟเวอร์ไม่ใช่ที่อยู่ IP ตัวอย่างเช่น `https://<tsm_hostname>:8850` หากไม่มีการระบุเซิร์ฟเวอร์ จะถือว่าเป็น `https://<localhost | dnsname>:8850`

\--trust-admin-controller-cert

ไม่บังคับ

ใช้การตั้งค่าสถานะนี้เพื่อเชื่อถือใบรับรองที่ลงนามเองบนตัวควบคุม TSM สำหรับข้อมูลเพิ่มเติมเกี่ยวกับความเชื่อถือของใบรับรองและการเชื่อมต่อ CLI โปรดดูที่[เชื่อมต่อไคลเอ็นต์ TSM](https://help.tableau.com/current/server-linux/th-th/tsm_overview.htm#Connecti)

\-u, --username <ชื่อผู้ใช้>

จำเป็นต้องใช้หากไม่มีเซสชันใดใช้งานอยู่ ร่วมกับ `-p` หรือ `--password`

ระบุบัญชีผู้ใช้ หากคุณไม่ได้รวมตัวเลือกนี้ คำสั่งจะเรียกใช้โดยใช้ข้อมูลเข้าสู่ระบบที่คุณเข้าสู่ระบบ