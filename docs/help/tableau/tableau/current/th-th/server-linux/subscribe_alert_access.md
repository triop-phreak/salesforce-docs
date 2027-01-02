---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 26119c1e07641d3bd725111b521aed2c30fef1544c5ae18eedaaf388758e9f29
title: เพื่อให้แน่ใจถึงการเข้าถึงการสมัครใช้งานและการแจ้งเตือนตามข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/subscribe_alert_access.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/subscribe_alert_access.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a4622b6fa47e628ac774854665b8be9c9a185723e4504bbfdfc6114c2efd60e3
description: Ensure users can access subscriptions and data-driven alerts.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เพื่อให้แน่ใจถึงการเข้าถึงการสมัครใช้งานและการแจ้งเตือนตามข้อมูล

หากต้องการแน่ใจว่าผู้ใช้เห็นปุ่มการสมัครใช้งานและการแจ้งเตือนในแถบเครื่องมือ Tableau Server และสามารถรับอีเมลที่เกี่ยวข้องได้ ให้ทำดังนี้

- **กำหนดค่า SMTP และการแจ้งเตือนเหตุการณ์บน Tableau Server**: ดู [ตั้งค่าไซต์สำหรับการสมัครใช้งาน](https://help.tableau.com/current/server-linux/th-th/subscribe.htm)
- **ตรวจสอบว่าผู้ใช้มีที่อยู่อีเมลใน Tableau Server**: ผู้ใช้สามารถอัปเดตที่อยู่อีเมลได้ใน[หน้าการตั้งค่าบัญชี](http://onlinehelp.tableau.com/current/pro/desktop/th-th/useracct.htm)
- **ฝังข้อมูลเข้าสู่ระบบฐานข้อมูลหรือไม่ต้องการ**: หากต้องการข้อมูลอีเมลในมุมมอง Tableau Server จำเป็นต้องเข้าถึงข้อมูลโดยที่ผู้ใช้ไม่มีส่วนเกี่ยวข้อง ซึ่งสามารถทำได้โดยใช้เวิร์กบุ๊กที่มีข้อมูลเข้าสู่ระบบฐานข้อมูลที่ฝังเอาไว้ แหล่งข้อมูล Tableau Server หรือข้อมูลที่ไม่ต้องการข้อมูลเข้าสู่ระบบ (เช่น ไฟล์ที่รวมอยู่ในเวิร์กบุ๊ก ณ เวลาที่เผยแพร่)
- **ตรวจสอบให้แน่ใจว่าผู้ใช้สามารถเข้าถึงเวิร์กบุ๊กและมุมมองที่จำเป็น**: การเข้าถึงเวิร์กบุ๊กและมุมมองบนเซิร์ฟเวอร์ได้รับการควบคุมโดยสิทธิ์ในการดู หากต้องการรับรูปภาพของเนื้อหาในข้อความอีเมล ผู้ใช้ต้องมีสิทธิ์ในการดาวน์โหลดรูปภาพ/PDF หากต้องการข้อมูลเพิ่มเติม โปรดดู [สิทธิ์](https://help.tableau.com/current/server-linux/th-th/permissions.htm#permissioncapabilities)
- **หลีกเลี่ยงการตรวจสอบสิทธิ์ที่เชื่อถือได้สำหรับมุมมองที่ฝังเอาไว้**: หากคุณใช้ทิกเก็ตที่จำกัด (ค่าเริ่มต้น) เพื่อแสดงมุมมองที่ฝังเอาไว้ ปุ่มการสมัครใช้งานและการแจ้งเตือนจะไม่ปรากฏขึ้น
    
    (การแจ้งเตือนเท่านั้น) ตรวจสอบให้แน่ใจว่าผู้ใช้สามารถเข้าถึงแหล่งข้อมูลที่เผยแพร่ด้วยความสามารถในการดูและเชื่อมต่อ