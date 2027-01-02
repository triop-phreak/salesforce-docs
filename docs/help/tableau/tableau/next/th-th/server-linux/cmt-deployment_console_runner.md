---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 067a1e8fe84f88529fd78ea2134aeb58064d4f5f2a8cfa49351d4cd3c96de1a0
title: การใช้โปรแกรมรันคอนโซลของ Content Migration Tool ของ Tableau
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/cmt-deployment_console_runner.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/cmt-deployment_console_runner.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a29accf8d751b30afe3d07cb311ff01b9d578afb945cac4994234ce990bc79b2
description: Reference for the Content Migration Tool tabcmt-runner.exe console runner for running migrations.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การใช้โปรแกรมรันคอนโซลของ Content Migration Tool ของ Tableau

Content Migration Tool ของ Tableau ประกอบด้วยยูทิลิตี้บรรทัดคำสั่งสำหรับการเรียกใช้การย้ายข้อมูล `tabcmt-runner.exe` ที่อยู่ในโฟลเดอร์การติดตั้ง โฟลเดอร์สำหรับการติดตั้งเริ่มต้นคือ `%PROGRAMFILES%\Tableau\Tableau Content Migration Tool`

**หมายเหตุ:** ยูทิลิตี `tabcmt-runner.exe` ไม่เหมือนกันกับยูทิลิตี้บรรทัดคำสั่ง `tabcmt.cmd` ซึ่งใช้ในการกำหนดค่าแอปพลิเคชันแบบกราฟิกของ Content Migration Tool หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ `tabcmt.cmd` โปรดดู [การใช้อินเทอร์เฟซบรรทัดคำสั่งอินเทอร์เฟซบรรทัดคำสั่ง Content Migration Tool ของ Tableau](https://help.tableau.com/v0.0/server-linux/th-th/cmt-command_line.htm)

การใช้งาน:

- tabcmt-runner \[options\] <plan\_file.tcmx>
- tabcmt-runner license --remove
- tabcmt-runner license <new license key>
- tabcmt-runner license <license file path> \[--passphrase=<license file passphrase>\]
- tabcmt-runner encryption --reset
- tabcmt-runner encryption <new\_key>
- tabcmt-runner improvement \[on|off\]
- tabcmt-runner --help
- tabcmt-runner --version
- tabcmt-runner script-warning \[on|off\]

ตัวเลือก:

- \--version
- \--help
- \--quiet
- \--info
- \--logfile=VALUE
- \--src-user=VALUE
- \--src-password=VALUE
- \--dest-user=VALUE
- \--dest-password=VALUE
- \--https=VALUE
- \--allow-scripts

## เรียกใช้งานแผน

ดำเนินการแผนการย้ายข้อมูลทันที

tabcmt-runner \[options\] <plan file>

### ตัวเลือกที่มี:

- `--logfile=<file name>` กำหนดชื่อไฟล์เพื่อบันทึกเอาต์พุต
- `--https=<secure|legacy>` กำหนดโหมด HTTPS
- `--quiet` ปิดใช้งานการเข้าสู่ระบบ Stdout
- `--src-user=<username>` กำหนดชื่อผู้ใช้ของการเชื่อมต่อแหล่งข้อมูล
- `--src-password=<password>` กำหนดรหัสผ่านการเชื่อมต่อแหล่งข้อมูล
- `--dest-user=<username>` กำหนดชื่อผู้ใช้ของการเชื่อมต่อปลายทาง
- `--dest-password=<password>` กำหนดรหัสผ่านของการเชื่อมต่อปลายทาง

### โค้ดการออก:

- 0 แสดงว่าการย้ายข้อมูลสำเร็จแล้ว
- 1 แสดงว่าการย้ายข้อมูลสำเร็จแล้ว แต่ระบบมีการบันทึกข้อความเตือน
- 2 แสดงว่าการย้ายข้อมูลล้มเหลว ข้อผิดพลาดที่เฉพาะเจาะจงต่างๆ จะรวมอยู่ในเอาต์พุตไฟล์บันทึก

## แสดงสรุปแผน

แสดงสรุปของแผนการย้ายข้อมูลแล้วจากนั้นดำเนินการออก

tabcmt-runner --info <plan file>

### ความช่วยเหลือ

แสดงข้อมูลการใช้งานสำหรับยูทิลิตี้บรรทัดคำสั่ง

tabcmt-runner --help

### เวอร์ชัน

แสดงข้อมูลเวอร์ชันแอปพลิเคชันปัจจุบัน

tabcmt-runner --version

### การเข้ารหัส

รีเซ็ตคีย์การเข้ารหัสหรือระบุคีย์ใหม่ คุณต้องระบุคีย์การเข้ารหัสก่อนใช้ยูทิลิตี `tabcmt-runner` ถึงแม้ว่าคุณจะมีการดำเนินการดังกล่าวจาก UI ของ Content Migration Tool แล้วก็ตาม

tabcmt-runner encryption <new\_key> | --reset

### การปรับปรุง

ค่าเริ่มต้น: `on`

เปิดหรือปิดใช้งานคอลเลกชันข้อมูลการใช้งานแบบไม่ระบุชื่อโดยแอปพลิเคชัน ข้อมูลคือข้อมูลแบบไม่ระบุชื่อโดยสมบูรณ์และเป็นข้อมูลที่มีการส่งไปยัง Tableau เป็นระยะๆ เพื่อช่วยให้เราปรับปรุง Content Migration Tool ให้ดียื่งขึ้น

#### ตัวอย่าง

แสดงว่าโปรแกรมการพัฒนาเปิดใช้งานหรือปิดใช้งานอยู่:

tabcmt-runner improvement

เปิดใช้งานหรือปิดใช้งานโปรแกรมการพัฒนา

tabcmt-runner improvement <on|off>

### ใบอนุญาต

เลิกใช้งานในเดือนกรกฎาคม 2022

คำสั่งนี้ใช้ได้กับใบอนุญาตดั้งเดิมเท่านั้น จัดการใบอนุญาตแอปพลิเคชันแบบดั้งเดิมสำหรับผู้ใช้ปัจจุบัน เมื่อใช้คีย์เดิม หากต้องการใช้ยูทิลิตี้ `tabcmt-runner` คุณต้องเปิดใช้งานใบอนุญาตโดยใช้คำสั่งนี้ แม้ว่าคุณจะเปิดใช้งานจาก UI ของ Content Migration Tool แล้วก็ตาม

#### ตัวอย่าง

แสดงข้อมูลใบอนุญาตปัจจุบัน:

tabcmt-runner license

กำหนด/เปิดใช้งานซีเรียลคีย์หรือคีย์ผลิตภัณฑ์แบบออฟไลน์:

tabcmt-runner license <key>

ลบ/ปิดใช้งานใบอนุญาตปัจจุบัน:

tabcmt-runner license --remove

กำหนด/เปิดใช้งานโดยใช้ไฟล์ใบอนุญาต:

tabcmt-runner license <file path> \[--passphrase=<password>\]

### คำเตือนสคริปต์

ค่าเริ่มต้น: `on`

แสดงข้อความเตือนเมื่อเรียกใช้งานแผนการย้ายข้อมูลที่มีสคริปต์การย้ายข้อมูล

**หมายเหตุ:** คำสั่งนี้จะอัปเดตการเลือกของคุณในหน้า “การตั้งค่า” หากต้องการข้อมูลเพิ่มเติม โปรดดู [การตั้งค่า Content Migration Tool ของ Tableau](https://help.tableau.com/v0.0/server-linux/th-th/cmt-settings.htm)

#### ตัวอย่าง

แสดงว่าคำเตือนสคริปต์เปิดใช้งานหรือปิดใช้งานอยู่

tabcmd-runner script-warning

เปิดใช้งานหรือปิดใช้งานคำเตือนสคริปต์

tabcmd-runner script-warning <on|off>

หากเปิดใช้งานอยู่ คุณต้องใส่ตัวเลือก `--allow-scripts` เพื่อดำเนินการแผนการย้ายข้อมูล

tabcmd-runner --allow-scripts <plan file>

## ใครสามารถดำเนินการนี้ได้บ้าง

หากต้องการใช้โปรแกรมรันคอนโซล คุณจะต้องมีทุกสิ่งดังต่อไปนี้

- สิทธิ์ของผู้ดูแลระบบบนเครื่อง Content Migration Tool
- บัญชีผู้ใช้ไซต์ Tableau ที่มีบทบาท Explorer หรือสูงกว่า
- ดูและดาวน์โหลดเวิร์กบุ๊ก/บันทึกสิทธิ์การคัดลอกบนไซต์ต้นทาง
- สิทธิ์การเผยแพร่สำหรับไซต์ปลายทาง

## บทความอื่นๆ ในส่วนนี้