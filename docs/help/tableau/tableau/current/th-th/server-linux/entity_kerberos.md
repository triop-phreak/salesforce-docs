---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13c66da7d2a0330b82b8d576409101b1e16e7904b4fc4ea46ea3b25689650d04
title: เอนทิตี kerberosSettings
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/entity_kerberos.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/entity_kerberos.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 724d03ad9e0ead02f07e4b4717ff02d46a4524b1e69ebe7f38d4df4bb497c04f
description: Reference for the kerberosSettings entity to configure Kerberos authentication via JSON.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เอนทิตี kerberosSettings

โปรดดู[ข้อกำหนด Kerberos](https://help.tableau.com/current/server-linux/th-th/kerberos_requ.htm) ก่อนกำหนดค่าการตรวจสอบสิทธิ์ Kerberos

ใช้เทมเพลตไฟล์การกำหนดค่าด้านล่างเพื่อสร้างไฟล์ json หลังจากคุณกรอกตัวเลือกด้วยค่าที่เหมาะสมแล้ว ให้ส่งผ่านไฟล์ json และปรับใช้การตั้งค่าด้วยคำสั่งดังต่อไปนี้:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

หากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์ คำสั่ง `pending-changes apply` จะแสดงข้อความแจ้งเพื่อแจ้งให้คุณทราบว่าจะรีสตาร์ท โดยข้อความแจ้งนี้จะปรากฏขึ้นแม้ว่าเซิร์ฟเวอร์จะหยุดทำงาน แต่ในกรณีนี้จะไม่มีการรีสตาร์ท คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่การดำเนินการนี้จะไม่เปลี่ยนลักษณะการรีสตาร์ท หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm pending-changes apply](https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm#pending-changes-apply)

## เทมเพลตการกำหนดค่า

ใช้เทมเพลตนี้เพื่อกำหนดค่าการตั้งค่า Kerberos

**สำคัญ:** ตัวเลือกเอนทิตีทั้งหมดคำนึงถึงตัวอักษรพิมพ์ใหญ่และพิมพ์เล็ก

หากต้องการคำอธิบายเพิ่มเติมเกี่ยวกับไฟล์การกำหนดค่า เอนทิตี และคีย์ โปรดดู [ตัวอย่างไฟล์การกำหนดค่า](https://help.tableau.com/current/server-linux/th-th/config_file_example.htm)

หลังจากกำหนดค่าเริ่มต้นของการตรวจสอบสิทธิ์ Kerberos เสร็จเรียบร้อย ให้ใช้หมวดหมู่ย่อย [tsm authentication kerberos <คำสั่ง>](https://help.tableau.com/current/server-linux/th-th/cli_authentication_tsm.htm#TSMKerb) เพื่อตั้งค่าเพิ่มเติม

{
  "configEntities": {
	"kerberosSettings": {
		"\_type": "kerberosSettingsType",
		"enabled": "true",
		"keytabFile": "/path/to/keytab\_file"
        }
     }			
 }

## การอ้างอิงไฟล์การกำหนดค่า

รายการต่อไปนี้รวมตัวเลือกทั้งหมดที่สามารถรวมอยู่ในชุดเอนทิตี `"kerberosSettings"` ได้

ตัวเลือก

ค่า

เปิดใช้งาน

ตัวเลือก: `true` หรือ `false`

เปิดใช้งานการตรวจสอบสิทธิ์ Kerberos

keytabFile

จำเป็น

เส้นทางไปยังไฟล์คีย์แท็บ Kerberos ที่ถูกต้อง

dBClasses

รายการที่คั่นด้วยจุลภาคของคลาสฐานข้อมูลสำหรับข้อมูลเข้าสู่ระบบที่ใช้ได้ทุกส่วน อาจต้องดำเนินการสำหรับการเชื่อมต่อกับแหล่งข้อมูล Cloudera