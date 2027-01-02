---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 31a2b3ce7b07ed6c25293096846ae29f45e57c467d102438f632c6e5643148bc
title: tsm register
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/cli_register_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/cli_register_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b87b60d6ec705f625a30f12f5dd2e99a505a248533994a16a885c8508cb49663
description: Reference for the tsm register command to register Tableau Server using a registration file.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# tsm register

คุณสามารถใช้คำสั่ง `tsm register` เพื่อลงทะเบียน Tableau Server คำสั่งนี้ให้คุณแสดงเทมเพลตไฟล์การลงทะเบียน (โดยใช้ตัวเลือก `--template`) หรือระบุพาธไปยังไฟล์การลงทะเบียนที่เสร็จสมบูรณ์ (โดยใช้ตัวเลือก `--file`) คุณต้องใช้หนึ่งในสองตัวเลือกนี้เมื่อเรียกใช้คำสั่ง `tsm register`

### สรุป

`tsm register --template | --file <registration-filename> [global options]`

### ตัวเลือก

\--file <registration-filename>

จำเป็น

พาธไปยังไฟล์ที่มีข้อมูลการลงทะเบียน

\--template

จำเป็น

แสดงเทมเพลตไฟล์การลงทะเบียน

### ฟิลด์การลงทะเบียน

ไฟล์การลงทะเบียนมีฟิลด์เหล่านี้

`first_name`

ชื่อของบุคคลที่ลงทะเบียน Tableau Server

`last_name`

นามสกุลของบุคคลที่ลงทะเบียน Tableau Server

`phone`

หมายเลขโทรศัพท์ของผู้ติดต่อสำหรับการลงทะเบียนนี้

`email`

ที่อยู่อีเมลของผู้ติดต่อสำหรับการลงทะเบียนนี้

`company`

ชื่อขององค์กรที่ลงทะเบียน Tableau Server

`industry`

อุตสาหกรรมขององค์กร

`company_employees`

จำนวนพนักงานในองค์กร

`department`

แผนกของบุคคลที่ลงทะเบียน Tableau Server ภายในองค์กร

`title`

ตำแหน่งงานของบุคคลที่ลงทะเบียน Tableau Server

`city`

เมืองที่อยู่ขององค์กรหรือบุคคลที่ลงทะเบียน

`state`

รัฐหรือจังหวัดที่อยู่ขององค์กรหรือบุคคลที่ลงทะเบียน

`zip`

รหัสไปรษณีย์ที่อยู่ขององค์กรหรือบุคคลที่ลงทะเบียน

`country`

ประเทศที่อยู่ขององค์กรหรือบุคคลที่ลงทะเบียน

`opt_in`

ระบุการตั้งค่าของคุณเพื่อรับการแจ้งข้อมูลทางการตลาดจาก Tableau ค่าเริ่มต้นจะเป็น `false` ในหลายประเทศ กฎหมายของแต่ละประเทศอาจส่งผลต่อค่าเริ่มต้นของฟิลด์นี้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[ข้อมูลความเป็นส่วนตัว](https://www.salesforce.com/ap/company/privacy/)บนเว็บไซต์ Salesforce

`eula`

ยืนยันว่าคุณยอมรับข้อตกลงสิทธิ์การใช้งานของผู้ใช้ (EULA) ค่าเริ่มต้นคือ `accept` คุณต้องยอมรับ EULA เพื่อใช้ Tableau Server หากคุณไม่ยอมรับ คุณจะไม่สามารถเรียกใช้ Tableau Server ได้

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