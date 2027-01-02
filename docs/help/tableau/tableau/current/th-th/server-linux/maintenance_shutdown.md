---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 44b71cc1f1747d787934b59b6d13a57ba8a1187b020b7c7487ffc24c76956a7b
title: หยุดหรือรีสตาร์ทคอมพิวเตอร์ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/maintenance_shutdown.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/maintenance_shutdown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7496c7fb8b64092ede88abf5abbea609d2b8e5e7824b6991e5a20a3db090c75c
description: Stop or restart the computer running Tableau Server safely.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# หยุดหรือรีสตาร์ทคอมพิวเตอร์ Tableau Server

ตามแนวทางปฏิบัติที่ดีที่สุด คุณควรหยุด Tableau Server ก่อนหยุดหรือรีสตาร์ทคอมพิวเตอร์ที่เรียกใช้งานอยู่_เสมอ_ ซึ่งจะมีผลไม่ว่าคุณจะใช้ Tableau บนเครื่องเสมือน (VM) หรือบนฮาร์ดแวร์ที่กำหนดโดยเฉพาะ คุณไม่ควรปิดคอมพิวเตอร์โดยไม่หยุดการใช้งาน Tableau Server เสียก่อน การปิดคอมพิวเตอร์ของคุณขณะที่ Tableau กำลังทำงานอาจก่อให้เกิดปัญหาในการรีสตาร์ท Tableau Server และอาจทำให้เกิดผลลัพธ์ที่ไม่คาดคิด

ทำตามขั้นตอนเหล่านี้เพื่อความปลอดภัย ไม่ว่าคุณจะมีกระบวนการที่เขียนให้ปิดระบบของคุณ หรือปิดคอมพิวเตอร์ของคุณด้วยตนเอง

1. หยุดการทำงาน Tableau Server
    
    คุณสามารถทำการดำเนินการนี้ได้จากบรรทัดคำสั่งโดยใช้คำสั่ง `[tsm stop](https://help.tableau.com/current/server-linux/th-th/cli_stop_tsm.htm)` หรือจาก UI เว็บ TSM โดยการคลิก Tableau Server กำลังทำงาน และเลือกหยุด Tableau Server
    
    **หมายเหตุ:** กระบวนการ TSM บางรายการจะทำงานต่อแม้คุณจะหยุด Tableau Server ไปแล้ว ซึ่งเป็นเรื่องปกติ และคุณสามารถหยุดคอมพิวเตอร์ของคุณได้ บริการที่ทำงานถูกออกแบบมาให้ปิดตัวเองเมื่อหยุดคอมพิวเตอร์
2. เมื่อ Tableau หยุดลง ให้หยุดคอมพิวเตอร์ของคุณ
3. เมื่อคุณพร้อม ให้รีสตาร์ทคอมพิวเตอร์ของคุณ ซึ่งอาจเป็นหลังจากที่คุณได้ทำการบำรุงรักษาตามที่วางแผนไว้ หรือหลังจากไม่ได้ใช้งานคอมพิวเตอร์เป็นเวลานาน
4. เริ่มต้น Tableau Server
    
    คุณสามารถทำการดำเนินการนี้ได้จากบรรทัดคำสั่งโดยใช้คำสั่ง `[tsm start](https://help.tableau.com/current/server-linux/th-th/cli_start_tsm.htm)` หรือจาก UI เว็บ TSM โดยการคลิก Tableau Server หยุดลง และเลือกเริ่ม Tableau Server
    
    TSM จะเริ่มโดยอัตโนมัติเมื่อคอมพิวเตอร์เริ่มทำงาน คุณจึงสามารถเรียกใช้คำสั่ง tsm แม้ Tableau Server จะหยุดลง