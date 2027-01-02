---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a3fabd7042881fd1a4b8beb848d34f17ddd7a417f02c19129bc063b97f942d24
title: งานของ Tableau Service Manager
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/tsm-jobs.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/tsm-jobs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 819f0c1eda2a3b387ad73fe415f797549ce6c2f7e3187ecb23843207a2f92201
description: Understand TSM jobs that configure and maintain Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# งานของ Tableau Service Manager

งานของ TSM เป็นงานการดูแลระบบที่ช่วยกำหนดค่าและบำรุงรักษา Tableau Server งานเหล่านี้ทำงานด้วย Tableau Services Manager

ตัวอย่างงาน TSM ที่สำคัญ ได้แก่

- **การล้าง**: งานนี้จะสร้างขึ้นเมื่อมีการออกคำสั่งล้างไปยัง Tableau Server คำสั่งล้างจะลบไฟล์บันทึกเก่าและไฟล์ชั่วคราว หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับคำสั่งการล้าง TSM CLI โปรดดู[tsm maintenance](https://help.tableau.com/v0.0/server-linux/th-th/cli_maintenance_tsm.htm#tsm-maintenance-cleanup)
- **การปรับใช้**: งานนี้สร้างขึ้นเพื่อปรับใช้การอัปเดตการกำหนดค่าใดๆ ที่คุณดำเนินการกับ Tableau Server ซึ่งจะเริ่มต้นทำงานได้ผ่านอินเทอร์เฟซเว็บ TSM หรือ CLI ของ TSM ก็ได้ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับคำสั่ง TSM CLI โปรดดู [tsm pending-changes](https://help.tableau.com/v0.0/server-linux/th-th/cli_pending-changes.htm) ต่อไปนี้เป็นตัวอย่างการอัปเดตการกำหนดค่า: การเปิดใช้งาน SSL, การเปิดใช้งาน “เรียกใช้งานในฐานะผู้ใช้” และการเปลี่ยนโทโพโลยีเซิร์ฟเวอร์
    
    งานนี้อาจใช้เวลานานกว่าช่วงเวลาก่อนหน้านี้ที่เคยทำงานสำเร็จ ทั้งนี้ขึ้นอยู่กับจำนวนการเปลี่ยนโทโพโลยีที่ดำเนินการและความซับซ้อน ตัวอย่างเช่น หากการเปลี่ยนแปลงก่อนหน้าเป็นการเปลี่ยนโทโพโลยีแบบ Hot และการเปลี่ยนแปลงปัจจุบันไม่ได้เป็นแบบเดียวกัน งานปัจจุบันอาจใช้เวลานานกว่างานก่อนหน้าเพื่อดำเนินการให้เสร็จสิ้น
- **การสร้างการสำรองข้อมูล**: งานนี้จะสร้างขึ้นเมื่อมีการออกคำสั่งสำรองข้อมูลไปยัง Tableau Server คำสั่งสำรองข้อมูลจะสร้างไฟล์สำรองข้อมูล Tableau (ข้อมูลในที่เก็บไฟล์และที่เก็บ) หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับคำสั่งสำรองข้อมูล TSM CLI โปรดดู [tsm maintenance backup](https://help.tableau.com/v0.0/server-linux/th-th/cli_maintenance_tsm.htm#tsm)
    
    เวลาที่ใช้ในงานสำรองข้อมูลจนเสร็จสิ้นจะขึ้นอยู่กับปริมาณข้อมูลที่ต้องสำรอง หากปริมาณข้อมูลที่ต้องสำรองเพิ่มขึ้นจากครั้งล่าสุดที่เรียกใช้งานนี้ งานจะใช้เวลาดำเนินการจนเสร็จสิ้นนานกว่างานครั้งก่อนหน้านี้
- **เริ่มต้น Tableau Server**: งานนี้เริ่มขึ้นเพื่อเริ่มต้น Tableau Server ในระหว่างกระบวนการติดตั้ง หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับคำสั่ง TSM CLI โปรดดู[tsm initialize](https://help.tableau.com/v0.0/server-linux/th-th/cli_initialize_tsm.htm)
- **การกู้คืน**: งานนี้จะสร้างขึ้นเมื่อมีการออกคำสั่งกู้คืนไปยัง Tableau Server คำสั่งกู้คืนจะกู้คืนไฟล์การสำรองข้อมูล Tableau Server หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับคำสั่งการกู้คืน TSM CLI โปรดดู[tsm maintenance](https://help.tableau.com/v0.0/server-linux/th-th/cli_maintenance_tsm.htm#tsm-maintenance-restore) เวลาที่ใช้ในการดำเนินงานกู้คืนจะขึ้นอยู่กับขนาดของไฟล์การสำรองข้อมูล หากไฟล์การสำรองข้อมูลมีขนาดใหญ่กว่าครั้งก่อนหน้า งานกู้คืนจะใช้เวลาดำเนินการนานขึ้น
- **เริ่มต้นเซิร์ฟเวอร์**: งานนี้สร้างขึ้นเพื่อเริ่มต้นกระบวนการของ Tableau Server ที่หยุดอยู่ทั้งหมด ซึ่งจะเริ่มต้นทำงานได้ผ่านอินเทอร์เฟซเว็บ TSM หรือ CLI ของ TSM ก็ได้ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับคำสั่ง TSM CLI โปรดดู[tsm start](https://help.tableau.com/v0.0/server-linux/th-th/cli_start_tsm.htm)
- **หยุดเซิร์ฟเวอร์**: งานนี้สร้างขึ้นเพื่อหยุดกระบวนการของ Tableau Server ที่กำลังทำงานอยู่ทั้งหมด ซึ่งจะเริ่มต้นทำงานได้ผ่านอินเทอร์เฟซเว็บ TSM หรือ CLI ของ TSM ก็ได้ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับคำสั่ง TSM CLI โปรดดู[tsm stop](https://help.tableau.com/v0.0/server-linux/th-th/cli_stop_tsm.htm)

## การยกเลิกงาน tsm

คุณสามารถยกเลิกงานได้ผ่านอินเทอร์เฟซเว็บ TSM หรือใช้ TSM CLI หากต้องการข้อมูลเพิ่มเติม โปรดดู[ยกเลิกงาน TSM](https://help.tableau.com/v0.0/server-linux/th-th/tsm-jobs-cancel.htm)

## บทความอื่นๆ ในส่วนนี้