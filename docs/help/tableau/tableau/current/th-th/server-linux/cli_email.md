---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a1699c0576f0ba96467c538ee6182b3afe6a0c9ca11fb26ae20475949afd2e66
title: อีเมล TSM
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/cli_email.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/cli_email.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e6f0d155a3eb74eb59ec282fe84e4e32678bd230efa954b95c56b45a546f5bf1
description: Reference for the tsm email command to view and test the Tableau Server SMTP configuration.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อีเมล TSM

ใช้คำสั่ง `tsm email` เพื่อดูและทดสอบการกำหนดค่า SMTP ของคุณ

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการกำหนดค่า SMTP โปรดดู [กำหนดค่าการตั้งค่า SMTP](https://help.tableau.com/current/server-linux/th-th/config_smtp.htm)

## tsm email test-smtp-connection

เรียกใช้คำสั่งนี้เพื่อทดสอบการเชื่อมต่อ SMTP เมื่อเรียกใช้ TSM จะพยายามสร้างการเชื่อมต่อกับเซิร์ฟเวอร์ SMTP ที่คุณกำหนดค่าไว้สำหรับ Tableau Server TSM จะส่งคืนสถานะการเชื่อมต่อและรายละเอียดของการกำหนดค่า SMTP ด้วย

ในบางกรณี คำสั่งจะคืนค่าสถานะเป็นการตรวจจับผิดพลาด ตัวอย่างเช่น หากตั้งค่าเซิร์ฟเวอร์ Postfix SMTP ให้ต้องใช้ TLS แต่ไม่มีการกำหนดค่า Tableau Server สำหรับ TLS การเชื่อมต่อจะถูกสร้างขึ้นและ TSM จะรายงานการเชื่อมต่อที่สำเร็จ อย่างไรก็ตาม ในสถานการณ์นี้ Postfix จะปฏิเสธข้อความอีเมลหลังจากที่เชื่อมต่อ TSM แล้ว

### สรุป

`tsm email test-smtp-connection [global options]`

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