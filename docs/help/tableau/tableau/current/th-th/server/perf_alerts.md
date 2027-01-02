---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53d4cff065055fe3bb95236183c08a9cbdfeac45563a31e8bf0193ed7504a32a
title: การแจ้งเตือนของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/perf_alerts.md
canonical_url: https://help.tableau.com/current/server/th-th/perf_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 226b717ca6d8bb4662188f045a505a28ac734b749122a8c35ef5b84828f81576
description: Set up email notifications for disk space and process events on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การแจ้งเตือนของ Tableau Server

คุณสามารถตั้งค่าการแจ้งเตือนทางอีเมลเมื่อเซิร์ฟเวอร์มีพื้นที่ดิสก์ไม่เพียงพอ และเมื่อกระบวนการของเซิร์ฟเวอร์หยุดหรือเริ่มทำงาน เงื่อนไขเหล่านี้มักจะหมายความว่ามีปัญหาเร่งด่วนเกิดขึ้น

หากต้องการส่งการแจ้งเตือน Tableau Server จะต้องสามารถเชื่อมต่อกับเซิร์ฟเวอร์เมล หรือที่เรียกว่าเซิร์ฟเวอร์ Simple Mail Transfer Protocol (SMTP) เซิร์ฟเวอร์ SMTP เป็นบริการที่คุณสามารถส่งข้อความอีเมลขาออกได้ (ไม่รองรับอีเมลขาเข้า) ก่อนที่คุณจะกำหนดค่าการแจ้งเตือน คุณต้องกำหนดค่า Tableau Server ให้สื่อสารกับเซิร์ฟเวอร์อีเมล SMTP ของคุณก่อน หากต้องการข้อมูลเพิ่มเติม โปรดดู [กำหนดค่าการตั้งค่า SMTP](https://help.tableau.com/current/server/th-th/config_smtp.htm)

เมื่อคุณกำหนดค่าเซิร์ฟเวอร์เมล SMTP แล้ว คุณสามารถตั้งค่าการแจ้งเตือนสำหรับการตรวจสอบเหตุการณ์การทำงานของเซิร์ฟเวอร์ได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[กำหนดค่าการแจ้งเตือนเหตุการณ์ของเซิร์ฟเวอร์](https://help.tableau.com/current/server/th-th/email.htm)