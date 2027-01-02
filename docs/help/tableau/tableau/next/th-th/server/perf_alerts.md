---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 923d7cb9684f19fec864798050de89b128c2572d7c9743e9c2cafa5221efb815
title: การแจ้งเตือนของ Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/perf_alerts.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4b5c47d367205022d9813cc486ca6cc285cafa86e7bc1e1564d71e99d82b54f2
description: Set up email notifications for disk space and process events on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การแจ้งเตือนของ Tableau Server

คุณสามารถตั้งค่าการแจ้งเตือนทางอีเมลเมื่อเซิร์ฟเวอร์มีพื้นที่ดิสก์ไม่เพียงพอ และเมื่อกระบวนการของเซิร์ฟเวอร์หยุดหรือเริ่มทำงาน เงื่อนไขเหล่านี้มักจะหมายความว่ามีปัญหาเร่งด่วนเกิดขึ้น

หากต้องการส่งการแจ้งเตือน Tableau Server จะต้องสามารถเชื่อมต่อกับเซิร์ฟเวอร์เมล หรือที่เรียกว่าเซิร์ฟเวอร์ Simple Mail Transfer Protocol (SMTP) เซิร์ฟเวอร์ SMTP เป็นบริการที่คุณสามารถส่งข้อความอีเมลขาออกได้ (ไม่รองรับอีเมลขาเข้า) ก่อนที่คุณจะกำหนดค่าการแจ้งเตือน คุณต้องกำหนดค่า Tableau Server ให้สื่อสารกับเซิร์ฟเวอร์อีเมล SMTP ของคุณก่อน หากต้องการข้อมูลเพิ่มเติม โปรดดู [กำหนดค่าการตั้งค่า SMTP](https://help.tableau.com/v0.0/server/th-th/config_smtp.htm)

เมื่อคุณกำหนดค่าเซิร์ฟเวอร์เมล SMTP แล้ว คุณสามารถตั้งค่าการแจ้งเตือนสำหรับการตรวจสอบเหตุการณ์การทำงานของเซิร์ฟเวอร์ได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[กำหนดค่าการแจ้งเตือนเหตุการณ์ของเซิร์ฟเวอร์](https://help.tableau.com/v0.0/server/th-th/email.htm)