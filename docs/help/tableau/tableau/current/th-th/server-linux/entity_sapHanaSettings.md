---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e7a69419945f01aa8c751ccba1eae321f77ad65cfe215fac599810f135bfe5eb
title: เอนทิตี sapHanaSettings
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/entity_sapHanaSettings.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/entity_sapHanaSettings.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 19ac74693921e681133fe410e3fc19cce60e400df059c416dc67b021881e966e
description: Reference for the sapHanaSettings entity to configure SAP HANA SAML delegation.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เอนทิตี sapHanaSettings

ใช้เอนทิตี sapHanaSettings เพื่อกำหนดค่าการมอบหมาย SAML สำหรับ SAP HANA

ดู[กำหนดค่า SSO ของ SAP HANA](https://help.tableau.com/current/server-linux/th-th/config_sap_hana_sso.htm) ก่อนดำเนินการต่อ

ใช้เทมเพลตไฟล์การกำหนดค่าด้านล่างเพื่อสร้างไฟล์ json หลังจากคุณกรอกตัวเลือกด้วยค่าที่เหมาะสมแล้ว ให้ส่งผ่านไฟล์ json และปรับใช้การตั้งค่าด้วยคำสั่งดังต่อไปนี้:

`tsm settings import -f path-to-file.json`

`tsm pending-changes apply`

หากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์ คำสั่ง `pending-changes apply` จะแสดงข้อความแจ้งเพื่อแจ้งให้คุณทราบว่าจะรีสตาร์ท โดยข้อความแจ้งนี้จะปรากฏขึ้นแม้ว่าเซิร์ฟเวอร์จะหยุดทำงาน แต่ในกรณีนี้จะไม่มีการรีสตาร์ท คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่การดำเนินการนี้จะไม่เปลี่ยนลักษณะการรีสตาร์ท หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm pending-changes apply](https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm#pending-changes-apply)

### การตั้งค่า SAML สำหรับ SAP HANA

การตั้งค่าในเทมเพลตด้านล่างระบุการตั้งค่าสำหรับ Tableau Server ในสถานการณ์การมอบหมาย SAML ด้วย SAP HANA

### เทมเพลตการกำหนดค่า

ใช้เทมเพลตนี้เพื่อกำหนดค่าการตั้งค่าการตรวจสอบสิทธิ์ที่เชื่อถือได้

ไฟล์ทั้งหมดที่อ้างถึงใน ConfigEntities จะต้องอยู่ในคอมพิวเตอร์ภายในเท่านั้น อย่าระบุพาธ UNC

**สำคัญ:** ตัวเลือกเอนทิตีทั้งหมดคำนึงถึงตัวอักษรพิมพ์ใหญ่และพิมพ์เล็ก

หากต้องการคำอธิบายเพิ่มเติมเกี่ยวกับไฟล์การกำหนดค่า เอนทิตี และคีย์ โปรดดู [ตัวอย่างไฟล์การกำหนดค่า](https://help.tableau.com/current/server-linux/th-th/config_file_example.htm)

{
  "configEntities": {
	"sapHanaSettings": {
	"\_type": "sapHanaSettingsType",
	"enabled": "true",
	"usernameFormat": "username",
	"usernameCase": "preserve",
	"certFile": "path-to-cert\_file",
	"keyFile": "path-to-key\_file"
	 }
	}
}		

### การอ้างอิงไฟล์การกำหนดค่า

ตารางนี้รวมตัวเลือกทั้งหมดที่สามารถรวมอยู่ในชุดเอนทิตี `"gatewaySettings"` ได้

เปิดใช้งาน

จำเป็น

ค่า: `true` หรือ `false`

usernameFormat

ค่า: `username`, `domain_and_username` หรือ `email`

ระบุรูปแบบข้อมูลเข้าสู่ระบบของชื่อผู้ใช้

usernameCase

ค่า: `lower`, `upper` หรือ `preserve`

ระบุตัวพิมพ์ใหญ่และพิมพ์เล็กของชื่อผู้ใช้ที่ป้อน

certFile

ระบุเส้นทางไฟล์และชื่อไฟล์ใบรับรองที่อยู่ในคอมพิวเตอร์

ตัวอย่างเช่น `"/var/opt/tableau/tableau_server/data/saml/saml_cert.crt"`

keyFile

ระบุเส้นทางไฟล์และชื่อคีย์การรับรองที่อยู่ในคอมพิวเตอร์

ตัวอย่างเช่น `"/var/opt/tableau/tableau_server/data/saml/saml_key.der"`