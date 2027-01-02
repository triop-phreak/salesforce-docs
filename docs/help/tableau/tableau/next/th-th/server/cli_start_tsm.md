---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b1cbd616e481fb2432a1d017944fa44498c7f4c2f02865b46d8b8931c03ea1c
title: tsm start
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/cli_start_tsm.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/cli_start_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c21250816c3e961f5f774ff17e68f0eb5e7583674f642913ff6c4e1d434d879
description: Reference for the tsm start command to start Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# tsm start

คุณสามารถใช้คำสั่ง `tsm start` เพื่อเริ่ม Tableau Server ได้ หากเซิร์ฟเวอร์ใช้งานคำสั่งนี้อยู่แล้วจะไม่มีผลใดๆ

### สรุป

`tsm start [option][global options]`

### ตัวเลือก

\--request-timeout <การหมดเวลาในหน่วยวินาที>

ไม่บังคับ

รอตามระยะเวลาที่กำหนดเพื่อให้คำสั่งเสร็จสิ้น ค่าเริ่มต้นคือ 1800 (30 นาที)

## ตัวเลือกที่ใช้ได้ทุกส่วน

\-h, --help

ไม่บังคับ

แสดงความช่วยเหลือสำหรับคำสั่ง

\-p, --password <รหัสผ่าน>

จำเป็นต้องใช้ พร้อมด้วย `-u` หรือ `--username` หากไม่มีเซสชันที่ใช้งานอยู่

ระบุรหัสผ่านสำหรับผู้ใช้ที่ระบุใน `-u` หรือ `--username`

หากรหัสผ่านมีช่องว่างหรืออักขระพิเศษ ให้ใส่เครื่องหมายคำพูด:

`--password "my password"`

\-s, --server https://<ชื่อโฮสต์>:8850

ไม่บังคับ

ใช้ที่อยู่ที่ระบุสำหรับ Tableau Services Manager URL ต้องขึ้นต้นด้วย `https` ได้แก่พอร์ต 8850 และใช้ชื่อเซิร์ฟเวอร์ไม่ใช่ที่อยู่ IP ตัวอย่างเช่น `https://<tsm_hostname>:8850` หากไม่มีการระบุเซิร์ฟเวอร์ จะถือว่าเป็น `https://<localhost | dnsname>:8850`

\--trust-admin-controller-cert

ไม่บังคับ

ใช้การตั้งค่าสถานะนี้เพื่อเชื่อถือใบรับรองที่ลงนามเองบนตัวควบคุม TSM สำหรับข้อมูลเพิ่มเติมเกี่ยวกับความเชื่อถือของใบรับรองและการเชื่อมต่อ CLI โปรดดูที่[เชื่อมต่อไคลเอ็นต์ TSM](https://help.tableau.com/v0.0/server/th-th/tsm_overview.htm#Connecti)

\-u, --username <ชื่อผู้ใช้>

จำเป็นต้องใช้หากไม่มีเซสชันใดใช้งานอยู่ ร่วมกับ `-p` หรือ `--password`

ระบุบัญชีผู้ใช้ หากคุณไม่ได้รวมตัวเลือกนี้ คำสั่งจะเรียกใช้โดยใช้ข้อมูลเข้าสู่ระบบที่คุณเข้าสู่ระบบ