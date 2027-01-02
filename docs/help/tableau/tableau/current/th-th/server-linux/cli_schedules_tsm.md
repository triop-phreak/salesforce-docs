---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f6eb9f72f7fa0ad3321d08ad0ce5aec119fa9e3dcecd5952588da463329193c5
title: tsm schedules
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/cli_schedules_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/cli_schedules_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c775c606d72ba459dc488be8b7b4d4947d2016b5653e6626fd19a83e8dae3379
description: Reference for tsm schedules commands to manage scheduled tsm maintenance backup jobs.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# tsm schedules

**หมายเหตุ:** คำสั่งเหล่านี้ใช้กับงานสำรองข้อมูลที่กำหนดเวลาไว้โดยใช้คำสั่งสำรองข้อมูลการบำรุงรักษา tsm เท่านั้น สิ่งเหล่านี้ใช้ไม่ได้กับงานที่ดำเนินการโดยแบ็กกราวเดอร์ (เช่น การรีเฟรชการแยกข้อมูล โฟลว์ การสมัครใช้บริการ)

คุณสามารถใช้คำสั่ง `tsm schedules` เพื่อจัดการงานสำรองข้อมูลที่กำหนดเวลาได้ หากต้องการสร้างงานสำรองตามกำหนดการ ให้ใช้คำสั่ง `tsm maintenance backup` โปรดดูรายละเอียดที่[tsm maintenance backup](https://help.tableau.com/current/server-linux/th-th/cli_maintenance_tsm.htm#tsm) หากต้องการรายละเอียดเพิ่มเติมเกี่ยวกับการจัดการข้อมูลสำรองตามกำหนดเวลา โปรดดู [การกำหนดเวลาและการจัดการการสำรองข้อมูล](https://help.tableau.com/current/server-linux/th-th/db_backup.htm#ScheduleBackups)

- [tsm schedules delete](#sched_delete)
- [tsm schedules list](#sched_list)
- [tsm schedules resume](#sched_resume)
- [tsm schedules suspend](#sched_suspend)
- [tsm schedules update](#sched_update)

## tsm schedules delete

ลบกำหนดการที่ระบุ

### สรุป

`tsm schedules delete [-si <scheduleID> | -sn <scheduleName>] [global options]`

### ตัวเลือก

\-si,--schedule-id <scheduleID>

จำเป็นหากไม่มีการใช้ --schedule-name

ID ของกำหนดการที่จะลบ

\-sn,--schedule-name <scheduleName>

จำเป็นหากไม่มีการใช้ --schedule-id

ชื่อของกำหนดการที่จะลบ

## tsm schedules list

แสดงรายการกำหนดการบนเซิร์ฟเวอร์

### สรุป

`tsm schedules list [--next-run | --schedule-id <scheduleID> | --schedule-name <scheduleName>] [global options]`

### ตัวเลือก

\-nr,--next-run

ไม่บังคับ

จัดเรียงกำหนดการตามเวลาที่ “เรียกใช้ครั้งถัดไป” จากเร็วสุดถึงช้าสุด

\-si,--schedule-id <scheduleID>

ไม่บังคับ

ID ของกำหนดการที่จะแสดงรายละเอียด

\-sn,--schedule-name <scheduleName>

ไม่บังคับ

จัดเรียงกำหนดการด้วยชื่อตามลำดับตัวอักษร

## tsm schedules resume

ดำเนินการกำหนดการที่ถูกระงับที่ระบุต่อ

### สรุป

`tsm schedules resume [-si <scheduleID> | -sn <scheduleName>] [global options]`

### ตัวเลือก

\-si,--schedule-id <scheduleID>

จำเป็นหากไม่มีการใช้ --schedule-name

ID ของกำหนดการที่จะดำเนินการต่อ

\-sn,--schedule-name <scheduleName>

จำเป็นหากไม่มีการใช้ --schedule-id

ชื่อของกำหนดการที่จะดำเนินการต่อ

## tsm schedules suspend

ระงับกำหนดการที่ระบุ

### สรุป

`tsm schedules suspend [-si <scheduleID> | -sn <scheduleName>] [global options]`

### ตัวเลือก

\-si,--schedule-id <scheduleID>

จำเป็นหากไม่มีการใช้ --schedule-name

ID ของกำหนดการที่จะระงับ

\-sn,--schedule-name <scheduleName>

จำเป็นหากไม่มีการใช้ --schedule-id

ชื่อของกำหนดการที่จะระงับ

## tsm schedules update

อัปเดตกำหนดการที่ระบุ

### สรุป

`tsm schedules update[-si <scheduleID> -st <time_to_run> -sr <recurrence_frequency> -sd <day-or-days>] [global options]`

### ตัวเลือก

\-si,--schedule-id <scheduleID>

จำเป็น

ID ของกำหนดการที่จะอัปเดต

\-sr,--schedule-recurrence <frequency>

จำเป็น

ความถี่การเกิดซ้ำของกำหนดการ ตัวเลือกที่ใช้ได้คือ "daily" "weekly" หรือ "monthly"

\-st,--schedule-time <HH:MM>

จำเป็น

เวลาที่ควรมีการดำเนินการตามกำหนดเวลาในรูปแบบ 24 ชั่วโมง HH:MM

\-sd,--schedule-days <day\[,day\]>

ไม่บังคับ

วันที่จะเรียกใช้กำหนดการ สำหรับกำหนดการรายสัปดาห์ ให้ใช้ 1-7 โดย 1 คือวันจันทร์และ 7 คือวันอาทิตย์ สำหรับกำหนดการรายเดือน ให้ใช้ 1-31 หากในเดือนนั้นๆ ไม่มีวันที่ระบุ (เช่น 30 ในเดือนกุมภาพันธ์) ระบบจะใช้วันสุดท้ายของเดือนที่ถูกต้อง คั่นหลายค่าด้วยเครื่องหมายจุลภาค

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