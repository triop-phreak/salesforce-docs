---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 04ff1f5020bba7a376c912ebe5c0456e8bdfad8611a7e2ed3fd9c8d4611e3251
title: สร้างการบันทึกประสิทธิภาพ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/perf_record_create_server.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/perf_record_create_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff648b46d65142f429f7094ff29ff22f8bf602c630128de99fcf241490de6dcd
description: Enable and create a performance recording for a view on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างการบันทึกประสิทธิภาพ

ฟีเจอร์การบันทึกประสิทธิภาพบน Tableau จะบันทึกข้อมูลประสิทธิภาพเกี่ยวกับเหตุการณ์หลักเมื่อคุณมีปฏิสัมพันธ์กับเวิร์กบุ๊ก คุณสามารถดูเกณฑ์ประสิทธิภาพในเวิร์กบุ๊กที่ Tableau สร้างเพื่อวิเคราะห์และแก้ไขปัญหาเหตุการณ์ต่างๆ ที่มีผลกระทบต่อประสิทธิภาพได้:

- การดำเนินการสืบค้น
- การค้นหาที่คอมไพล์
- การแปลงที่อยู่เป็นพิกัดทางภูมิศาสตร์
- การกำลังเชื่อมต่อกับแหล่งข้อมูล
- การคำนวณรูปแบบ
- การสร้างการแยกข้อมูล
- ข้อมูลที่ผสาน
- การแสดงผลเซิร์ฟเวอร์ (Tableau Server เท่านั้น)

ฝ่ายสนับสนุนของ Tableau อาจถามว่าคุณจะสร้างเวิร์กบุ๊กประสิทธิภาพหรือไม่ในขณะที่พวกเขาร่วมกับคุณในการวินิจฉัยปัญหาด้านประสิทธิภาพ

กำลังมองหา Tableau Server สำหรับ Windows อยู่ใช่ไหม ดูที่[สร้างการบันทึกประสิทธิภาพ](https://help.tableau.com/current/server/th-th/perf_record_create_server.htm "เปิดหัวข้อในแท็บเบราว์เซอร์ใหม่")

## เปิดใช้งานการบันทึกประสิทธิภาพสำหรับไซต์

การบันทึกประสิทธิภาพจะไม่เปิดใช้งานสำหรับไซต์ตามค่าเริ่มต้น ผู้ดูแลระบบเซิร์ฟเวอร์สามารถเปิดใช้งานการบันทึกประสิทธิภาพทีละไซต์ได้

1. นำทางไปยังไซต์ที่คุณต้องการเปิดใช้งานการบันทึกประสิทธิภาพ
2. เลือกการตั้งค่า
    
    ![หน้าเมตริกประสิทธิภาพของเวิร์กบุ๊ก](/tableau/current/th-th/server-linux/th-th/Img/server-workbook-perf-metrics-settings.png)
3. ในส่วน “เมตริกประสิทธิภาพการทำงานของเวิร์กบุ๊ก” ให้เลือกบันทึกข้อมูลเมตริกประสิทธิภาพการทำงานของเวิร์กบุ๊ก
4. เลือกบันทึก

## เริ่มการบันทึกประสิทธิภาพสำหรับมุมมอง

1. เปิดมุมมองที่คุณต้องการบันทึกประสิทธิภาพ
    
    เมื่อคุณเปิดมุมมอง Tableau Server จะผนวก ":iid=<_n_\>" หลัง URL นี่คือ ID เซสชัน ตัวอย่าง:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:iid=1
2. พิมพ์ `:record_performance=yes&` ที่ส่วนท้ายของ URL มุมมองก่อน ID เซสชัน ตัวอย่าง:
    
    http://10.32.139.22/#/views/Coffee\_Sales2013/USSalesMarginsByAreaCode?:record\_performance=yes&:iid=1
3. เลือกปุ่ม**รีเฟรช**ในแถบเครื่องมือ
4. โหลดมุมมอง

## ดูการบันทึกประสิทธิภาพ

ในขณะที่มีการบันทึกประสิทธิภาพ ไอคอนใหม่จะแสดงบนแถบเมนู:

![](/tableau/current/th-th/server-linux/th-th/Img/server_perf_recording.png)

ใช้ไอคอนนี้เพื่อดูการบันทึกประสิทธิภาพ:

1. คลิกไอคอนดูข้อมูลการบันทึกประสิทธิภาพเพื่อเปิดเวิร์กบุ๊กประสิทธิภาพ นี่คือภาพรวมข้อมูลประสิทธิภาพล่าสุด คุณสามารถถ่ายภาพรวมเพิ่มเติมต่อไปได้ขณะที่คุณทำงานกับมุมมองต่อไป ข้อมูลประสิทธิภาพเป็นแบบสะสม
2. ย้ายไปยังหน้าอื่นหรือลบ `:record_performance=yes` จาก URL เพื่อหยุดการบันทึก

## การใช้การบันทึกประสิทธิภาพ

หากต้องการข้อมูลเกี่ยวกับวิธีการตีความการบันทึกประสิทธิภาพ โปรดดู[ตีความการบันทึกประสิทธิภาพ](https://help.tableau.com/current/server-linux/th-th/perf_record_interpret_server.htm)