---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 196f1e4a167a70230fd859ef3916e4f0b9306917b3657e8a55d36ace96effdca
title: tsm pending-changes
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/cli_pending-changes.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2238cd69ae8812d7831055d870fba22a0d63edc33db397db6a7e9b2c00e65ceb
description: Reference for tsm pending-changes commands to apply, discard, or list pending Tableau Server changes.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# tsm pending-changes

ใช้คำสั่ง `tsm pending-changes` เพื่อใช้ ละทิ้ง หรือดูการเปลี่ยนแปลงการกำหนดค่าและโทโพโลยีที่รอดำเนินการใน Tableau Server

รหัสผ่านและข้อมูลลับที่คุณป้อนระหว่างการกำหนดค่า TSM จะได้รับการเข้ารหัสหลังจากที่คุณบันทึกแล้ว โดยข้อมูลลับจะยังคงเข้ารหัสจนกว่า ในระหว่าง และหลังจากที่คุณใช้การเปลี่ยนแปลงที่รอดำเนินการแล้ว หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับพื้นที่เก็บข้อมูลลับ โปรดดู [จัดการข้อมูลลับของเซิร์ฟเวอร์](https://help.tableau.com/current/server-linux/th-th/security_secret_storage.htm#Understa)

- [tsm pending-changes apply](#pending-changes-apply)
- [tsm pending-changes discard](#pending-changes-discard)
- [tsm pending-changes list](#pending-changes-view)

## tsm pending-changes apply

ใช้คำสั่ง `tsm pending-changes apply` เพื่อใช้การเปลี่ยนแปลงการกำหนดค่าและโทโพโลยีที่รอดำเนินการใน Tableau Server

หากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์ คำสั่ง `pending-changes apply` จะแสดงข้อความแจ้งเพื่อแจ้งให้คุณทราบว่าจะรีสตาร์ท โดยข้อความแจ้งนี้จะปรากฏขึ้นแม้ว่าเซิร์ฟเวอร์จะหยุดทำงาน แต่ในกรณีนี้จะไม่มีการรีสตาร์ท คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่การดำเนินการนี้จะไม่เปลี่ยนลักษณะการรีสตาร์ท หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง

### สรุป

`tsm pending-changes apply [global options]`

### ตัวเลือก

\-iw, --ignore-warnings

ไม่บังคับ

ละเว้นข้อจำกัดระดับการเตือน

\--ignore-prompt

ไม่บังคับ

ระงับข้อความแจ้งสำหรับการรีสตาร์ท การดำเนินการนี้ระงับเฉพาะข้อความแจ้งเท่านั้น โดยลักษณะการทำงานของการรีสตาร์ทจะไม่เปลี่ยนแปลง

\--request-timeout <timeout in seconds>

ไม่บังคับ

รอตามระยะเวลาที่กำหนดเพื่อให้คำสั่งเสร็จสิ้น ค่าเริ่มต้นคือ 1800 (30 นาที)

## tsm pending-changes discard

ใช้คำสั่ง `tsm pending-changes discard` เพื่อละทิ้งการเปลี่ยนแปลงการกำหนดค่าและโทโพโลยีที่รอดำเนินการใน Tableau Server

### สรุป

`tsm pending-changes discard [options] [global options]`

### ตัวเลือก

\--config-only

ไม่บังคับ

ละทิ้งเฉพาะการเปลี่ยนแปลงการกำหนดค่าที่รอดำเนินการเท่านั้น

\--topology-only

ไม่บังคับ

ละทิ้งเฉพาะการเปลี่ยนแปลงโทโพโลยีที่รอดำเนินการเท่านั้น

## tsm pending-changes list

แสดงการเปลี่ยนแปลงการกำหนดค่าและโทโพโลยีที่รอดำเนินการใน Tableau Server ระบบจะแสดงการเปลี่ยนแปลงที่ไม่จำเป็นต้องมีการรีสตาร์ทเซิร์ฟเวอร์เป็นไม่จำเป็นต้องมีการรีสตาร์ท หากการเปลี่ยนแปลงที่รอดำเนินการทุกรายการไม่จำเป็นต้องมีการรีสตาร์ท ข้อความจะแสดงว่าการเปลี่ยนแปลงไม่จำเป็นต้องมีการรีสตาร์ทเซิร์ฟเวอร์ หากการเปลี่ยนแปลงในรายการต้องมีการรีสตาร์ท รายการการเปลี่ยนแปลงที่รอดำเนินการทั้งหมดจะส่งผลให้เกิดการรีสตาร์ท หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการกำหนดค่าแบบไดนามิกหรือการเปลี่ยนแปลงโทโพโลยี โปรดดู[การเปลี่ยนโทโพโลยีแบบไดนามิกของ Tableau Server](https://help.tableau.com/current/server-linux/th-th/server_process_hot_topo.htm)

### สรุป

`tsm pending-changes list [options] [global options]`

### ตัวเลือก

\--config-only

ไม่บังคับ

แสดงรายการเฉพาะการเปลี่ยนแปลงการกำหนดค่าที่รอดำเนินการเท่านั้น

\--topology-only

ไม่บังคับ

แสดงรายการเฉพาะการเปลี่ยนแปลงโทโพโลยีที่รอดำเนินการเท่านั้น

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