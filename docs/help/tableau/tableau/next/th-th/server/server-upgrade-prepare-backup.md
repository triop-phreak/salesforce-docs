---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a2c3cb1d70dbe7d1e931ab1b541c3d550567daf5e509085f9d77874d8995e4cd
title: อัปเกรดเซิร์ฟเวอร์ - สำรองข้อมูล Tableau Server
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/server-upgrade-prepare-backup.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/server-upgrade-prepare-backup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1df32bd48a5c852fbb635710d5218f879ca0fd32b27ef61706ec1690bba9b908
description: Back up Tableau Server before beginning an upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อัปเกรดเซิร์ฟเวอร์ - สำรองข้อมูล Tableau Server

เราขอแนะนำ_เป็นอย่างยิ่ง_ให้คุณสำรองข้อมูลการติดตั้ง Tableau Server ก่อนที่จะเริ่มกระบวนการอัปเกรด การสำรองข้อมูลที่ทำขึ้นก่อนที่คุณจะเริ่มการอัปเกรดจะให้ข้อมูลที่จำเป็นสำหรับการตั้งค่าเวอร์ชันทดสอบของสภาพแวดล้อมที่อัปเกรดแล้ว และยังทำให้คุณสามารถกู้คืนได้หากกระบวนการอัปเกรดล้มเหลว การสำรองข้อมูลไม่ใช่ขั้นตอนที่รวมอยู่ในระหว่างการอัปเกรด ยกเว้นเมื่อการอัปเกรดมีการอัปเกรดเวอร์ชันย่อยเป็น PostGRES จากนั้นจะมีการสร้างการอัปเกรด pg-only สำหรับใช้ภายในระหว่างการอัปเกรด

**หมายเหตุ:** 

- เราขอแนะนำให้คุณปิดใช้งานการสมัครรับข้อมูลและการกำหนดเวลาในสภาพแวดล้อมที่ใช้งานจริงของคุณทันทีก่อนที่จะสำรองข้อมูล และเปิดใช้งานอีกครั้งหลังจากที่สำรองข้อมูลเสร็จสมบูรณ์ การทำเช่นนี้จะช่วยหลีกเลี่ยงไม่ให้ผู้ใช้ของคุณได้รับการสมัครรับข้อมูลและข้อความอีเมลที่ซ้ำกันเมื่อคุณคืนค่าข้อมูลสำรองในสภาพแวดล้อมการทดสอบ
- การสำรองข้อมูลทั้งระบบอาจใช้เวลาสักครู่ หากคุณมีการติดตั้งขนาดใหญ่หรือมีการแยกข้อมูลจำนวนมาก
- การเปลี่ยนแปลงใดๆ ที่เกิดขึ้นระหว่างที่คุณสำรองข้อมูลและเวลาที่คุณทำการอัปเกรดจะสูญหายไป เนื่องจากการเปลี่ยนแปลงเหล่านั้นไม่รวมอยู่ในข้อมูลสำรอง
- [ลบไฟล์ที่ไม่จำเป็น](https://help.tableau.com/v0.0/server/th-th/maintenance_cleanup.htm)

หากต้องการสำรองข้อมูลการกำหนดค่าเซิร์ฟเวอร์ ให้ใช้คำสั่ง `tsm settings`

เมื่อคุณใช้คำสั่ง `tsm maintenance backup` วันที่ปัจจุบันจะผนวกเข้ากับไฟล์การสำรองข้อมูล:

tsm maintenance backup -f <backup\_file> -d

หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm maintenance backup](https://help.tableau.com/v0.0/server/th-th/cli_maintenance_tsm.htm#tsm)

ดำเนินการต่อไปที่[อัปเกรดเซิร์ฟเวอร์ - ขั้นตอนการดาวน์โหลด](https://help.tableau.com/v0.0/server/th-th/server-upgrade-prepare-download-setup.htm)