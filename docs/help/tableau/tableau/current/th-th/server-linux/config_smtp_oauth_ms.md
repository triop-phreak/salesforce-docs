---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc384e6c6785636604be018a5ebd7edfd9806434d9a23c4210bdd5499103f7d8
title: กำหนดค่า SMTP OAuth สำหรับกล่องจดหมาย Microsoft ที่แชร์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/config_smtp_oauth_ms.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/config_smtp_oauth_ms.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cc66d64dcc3f4746a915d8d4398149d8dba12a1a4feaad6fde0bc706a56b5eac
description: Configure the SMTP server so Tableau Server can email admins and users about alerts and subscriptions.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่า SMTP OAuth สำหรับกล่องจดหมาย Microsoft ที่แชร์

ตั้งแต่ Tableau Server เวอร์ชัน 2025.1.11 เป็นต้นไป คุณสามารถใช้ SMTP ร่วมกับ OAuth เพื่อส่งอีเมลไปยังผู้ดูแลเซิร์ฟเวอร์เกี่ยวกับข้อผิดพลาดของระบบ และส่งอีเมลไปยังผู้ใช้เซิร์ฟเวอร์เกี่ยวกับมุมมองที่สมัครใช้งานและการแจ้งเตือนตามข้อมูลหลังจากที่กำหนดค่า SMTP ด้วย OAuth แล้ว ให้ดำเนินการตามขั้นตอนต่อไปนี้เพื่อกำหนดค่าการแจ้งเตือน ([กำหนดค่าการแจ้งเตือนเหตุการณ์ของเซิร์ฟเวอร์](https://help.tableau.com/current/server-linux/th-th/email.htm)) และเมื่อคุณเริ่มต้นหรือรีสตาร์ทเซิร์ฟเวอร์ ระบบจะส่งการแจ้งเตือนทางอีเมลเพื่อยืนยันว่าคุณได้ตั้งค่าการแจ้งเตือนอย่างถูกต้องแล้ว

คุณจะต้องรีสตาร์ทบริการ Tableau Server หลังจากกำหนดค่า SMTP ด้วย OAuth

## SMTP ที่มี OAuth

ตัวอย่างนี้อธิบายวิธีกำหนดค่า Tableau Server เพื่อส่งอีเมลโดยใช้ SMTP ที่กำหนดค่าด้วย OAuth (ข้อมูลเข้าสู่ระบบไคลเอ็นต์) ในนามของกล่องจดหมายที่ใช้ร่วมกันของ Microsoft 365

ข้อความสงวนสิทธิ์: เอกสารนี้อธิบายภาพรวมโดยย่อของขั้นตอนการกำหนดค่าภายนอกที่จำเป็น แต่เน้นที่การกำหนดค่าใน Tableau Serverคุณมีหน้าที่รับผิดชอบในการกำหนดค่ากล่องจดหมายภายนอกที่ใช้ร่วมกันอย่างถูกต้องคุณสามารถดูคำแนะนำโดยละเอียดได้ใน[เอกสารของ Microsoft](https://learn.microsoft.com/en-us/exchange/client-developer/legacy-protocols/how-to-authenticate-an-imap-pop-smtp-application-by-using-oauth#add-the-pop-imap-or-smtp-permissions-to-your-microsoft-entra-application "ตรวจสอบสิทธิ์แอปพลิเคชัน IMAP, POP, SMTP โดยใช้ OAuth")

### ขั้นตอนภายนอกใน Microsoft เพื่อกำหนดค่า SMTP ด้วย OAuth

ขั้นตอนการกำหนดค่าภายนอกที่คุณต้องดำเนินการอาจมีขั้นตอนบางส่วนหรือทั้งหมดต่อไปนี้

1. การลงทะเบียนแอปใน Microsoft Entraขั้นตอนประกอบด้วยการสร้างการลงทะเบียนแอป การเพิ่มสิทธิ์ API และการสร้างข้อมูลลับของไคลเอ็นต์ ดังนี้
2. การติดตั้งโมดูล PowerShell ที่จำเป็นและการเชื่อมต่อ
3. การรับบริการหลักของแอป Entra
4. การสร้างบริการหลักของ Exchange Online
5. การสร้างกล่องจดหมายที่ใช้ร่วมกัน (หากยังไม่มี)
6. การกำหนดสิทธิ์ให้แอป: สิทธิ์เข้าถึงแบบเต็ม (ไม่บังคับ) และส่งเป็น (จำเป็น)
7. การเปิดใช้งานการตรวจสอบสิทธิ์ SMTP

### กำหนดค่า Tableau Server สำหรับ SMTP OAuth ด้วย Microsoft Office 365

1. เปิดใช้งาน OAuth บน Tableau Server ดังนี้
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.enabled -v true
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.oauth\_feature\_enabled -v true
2. กำหนดค่า SMTP ดังนี้
    
    tsm configuration set -k svcmonitor.notification.smtp.server -v smtp.office365.com
    tsm configuration set -k svcmonitor.notification.smtp.ssl\_enabled -v true
3. กำหนดค่าข้อมูลเข้าสู่ระบบไคลเอนต์ดังนี้
    
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_host -v login.microsoftonline.com
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.api\_endpoint -v /oauth2/v2.0/token
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.scope -v https://outlook.office365.com/.default
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.tenant\_id -v \[TENANT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_id -v \[CLIENT\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.microsoftoauth.client\_secret -v \[CLIENT\_SECRET\]
    tsm configuration set -k svcmonitor.notification.smtp.from\_address -v \[SHARED\_MAILBOX\_ID\]
    tsm configuration set -k svcmonitor.notification.smtp.send\_account -v \[SHARED\_MAILBOX\_ID\]
4. เรียกใช้คำสั่ง `tsm pending-changes apply` เพื่อปรับใช้การเปลี่ยนแปลงดู [tsm pending-changes apply](https://help.tableau.com/current/server-linux/th-th/cli_pending-changes.htm#pending-changes-apply)
5. เรียกใช้ `tsm email test-smtp-connection` เพื่อดูและตรวจสอบการกำหนดค่าการเชื่อมต่อดู [tsm email test-smtp-connection](https://help.tableau.com/current/server-linux/th-th/cli_email.htm#tsm)