---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf29030ad75a68fb3537274f7670e07a823de94cd1ff7dc7f201018c423a8a0e
title: เอนทิตี shareProductUsageDataSettings
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/entity_usage.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/entity_usage.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 092babd8fcd985c35ad34649bf7024897f5d94d25ed9d25fd353faebe186891b
description: Reference for the shareProductUsageDataSettings entity to control product usage data sharing.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เอนทิตี shareProductUsageDataSettings

โปรดดู[ข้อมูลการใช้ผลิตภัณฑ์](https://help.tableau.com/current/server-linux/th-th/config_general.htm#product_data)ก่อนกำหนดค่าเอนทิตีนี้ เพื่อทำความเข้าใจข้อมูลด้านพฤติกรรมและการใช้งานที่ Tableau เก็บรวบรวมได้ดียิ่งขึ้น (ค่าฐานข้อมูลที่เป็นความลับของคุณจะไม่รวบอยู่ในข้อมูลที่เก็บรวมรวม)

ใช้เทมเพลตไฟล์การกำหนดค่าด้านล่างเพื่อสร้างไฟล์ json หลังจากคุณกรอกตัวเลือกด้วยค่าที่เหมาะสมแล้ว ให้ส่งผ่านไฟล์ json และปรับใช้การตั้งค่าด้วยคำสั่งดังต่อไปนี้:

`tsm settings import -f /path/to/file.json`

`tsm pending-changes apply`

หากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์ คำสั่ง `pending-changes apply` จะแสดงข้อความแจ้งเพื่อแจ้งให้คุณทราบว่าจะรีสตาร์ท โดยข้อความแจ้งนี้จะปรากฏขึ้นแม้ว่าเซิร์ฟเวอร์จะหยุดทำงาน แต่ในกรณีนี้จะไม่มีการรีสตาร์ท คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่การดำเนินการนี้จะไม่เปลี่ยนลักษณะการรีสตาร์ท หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm pending-changes apply](https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm#pending-changes-apply)

## เทมเพลตการกำหนดค่า

ใช้เทมเพลตนี้เพื่อกำหนดการตั้งค่าการใช้งานผลิตภัณฑ์

**สำคัญ:** ตัวเลือกเอนทิตีทั้งหมดคำนึงถึงตัวอักษรพิมพ์ใหญ่และพิมพ์เล็ก

หากต้องการคำอธิบายเพิ่มเติมเกี่ยวกับไฟล์การกำหนดค่า เอนทิตี และคีย์ โปรดดู [ตัวอย่างไฟล์การกำหนดค่า](https://help.tableau.com/current/server-linux/th-th/config_file_example.htm)

{
  "configEntities": {
	"shareProductUsageDataSettings": {
		"\_type": "shareProductUsageDataSettingsType",
		"enabled": "true"
        }
     }			
 }

## การอ้างอิงไฟล์การกำหนดค่า

รายการต่อไปนี้รวมตัวเลือกทั้งหมดที่สามารถรวมอยู่ในชุดเอนทิตี `"shareProductUsageDataSettings"`:

\_type

ค่าที่จำเป็น: `shareProductUsageDataSettingsType`

เปิดใช้งาน

ตัวเลือก: `true` หรือ `false`

ค่าเริ่มต้น `true` จะแชร์ข้อมูลการใช้งานผลิตภัณฑ์จากเซิร์ฟเวอร์ของคุณกับ Tableau