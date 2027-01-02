---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 56636b2885fe6b786b32a799dcc972bd872ba169cdb053c80a3f2dbaf0dad199
title: การคำนวณตารางแบบด่วน
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/calculations_tablecalculations_quick.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/calculations_tablecalculations_quick.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 575aed1f44498300470cec8960331d82568db56c769fec3520846fd922054da9
description: Apply quick table calculations to a visualization using common default settings.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การคำนวณตารางแบบด่วน

การคำนวณตารางแบบด่วนช่วยให้คุณสามารถใช้การคำนวณตารางทั่วไปกับการแสดงเป็นภาพของคุณได้อย่างรวดเร็วโดยใช้การตั้งค่าที่ทั่วไปที่สุดสำหรับประเภทการคำนวณนั้น บทความนี้สาธิตวิธีใช้การคำนวณตารางแบบด่วนกับการแสดงเป็นภาพโดยการยกตัวอย่าง

การคำนวณตารางแบบด่วนต่อไปนี้พร้อมให้คุณใช้งานแล้วใน Tableau:

- จำนวนสะสม
- ความแตกต่าง
- ความแตกต่างของเปอร์เซ็นต์
- เปอร์เซ็นต์ของทั้งหมด
- อันดับ
- เปอร์เซ็นต์ไทล์
- ค่าเฉลี่ยเคลื่อนที่
- YTD รวม
- อัตราการเจริญเติบโตรวม
- การเติบโตปีต่อปี
- การเติบโตของ YTD

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับเนื้อหาเหล่านี้ โปรดดู [ประเภทการคำนวณตาราง](https://help.tableau.com/current/pro/desktop/th-th/calculations_tablecalculations_definebasic_runningtotal.htm)

## การคำนวณตารางแบบด่วนแตกต่างจากการคำนวณตารางอย่างไร

การคำนวณตารางแบบด่วนเป็นการคำนวณตารางที่คุณสามารถใช้ได้อย่างรวดเร็วกับการแสดงเป็นภาพของคุณใน Tableau การคำนวณจะถูกใช้กับการแสดงเป็นภาพโดยมีการตั้งค่าที่ทั่วไปที่สุดสำหรับประเภทการคำนวณที่คุณเลือก เพื่อให้คุณดำเนินการกับการวิเคราะห์ของคุณต่อได้ ด้วยการคำนวณตารางแบบดั้งเดิม คุณสามารถใช้การตั้งค่าเดียวกันได้ แต่คุณต้องใช้การตั้งค่าเหล่านั้นด้วยตนเอง

## ใช้การคำนวณตารางแบบด่วนกับการแสดงเป็นภาพ

ปฏิบัติตามขั้นตอนด้านล่างเพื่อเรียนรู้วิธีการใช้การคำนวณตารางแบบด่วนกับการแสดงเป็นภาพ

### ตั้งค่าการแสดงเป็นภาพ

1. เปิด Tableau Desktop และเชื่อมต่อแหล่งข้อมูล**ตัวอย่าง - Superstore** ซึ่งมาพร้อมกับ Tableau และไปยังเวิร์กบุ๊กใหม่
2. จากแผง**ข้อมูล** ให้ลากวันที่สั่งซื้อไปยังแถบคอลัมน์
3. ลากสถานะไปยังแผงแถว
4. ลากยอดขายไปยังข้อความบนการ์ดเครื่องหมาย
5. ลากกำไรไปยังสีบนการ์ดเครื่องหมาย
6. บนการ์ดเครื่องหมาย ให้คลิกเมนูดรอปดาวน์ประเภทของเครื่องหมายแล้วเลือกสี่เหลี่ยม
    
    ![ดรอปดาวน์การ์ดเครื่องหมาย](/tableau/current/th-th/pro/desktop/th-th/Img/quicktablecalc1.png)

การแสดงเป็นภาพจะอัปเดตให้มีลักษณะดังนี้:

![ฮีตแมปที่มีข้อมูลการขายตามรัฐและปี](/tableau/current/th-th/pro/desktop/th-th/Img/quicktablecalc2.png)

### ใช้การคำนวณตารางแบบด่วน

1. บน “การ์ดเครื่องหมาย” ให้คลิกขวาที่ผลรวม(กำไร) แล้วเลือกการคำนวณตารางแบบด่วน > ค่าเฉลี่ยเคลื่อนที่
    
    **หมายเหตุ**: คุณสามารถทำการคำนวณตารางแบบด่วนในส่วน “การวัดผล” ที่อยู่ในส่วน “มุมมอง” ได้เท่านั้น
    
    สัญลักษณ์เดลต้าปรากฎในฟิลด์เพื่อบ่งชี้ว่ามีการใช้การคำนวณตารางแบบด่วนกับฟิลด์ สีต่างๆ ในการแสดงเป็นภาพจะอัปเดตเพื่อแสดงค่าเฉลี่ยเคลื่อนที่ของกำไรตลอดหลายปี

![การคำนวณตารางแบบด่วน](/tableau/current/th-th/pro/desktop/th-th/Img/quicktablecalc3.gif)

### (ไม่บังคับ) ปรับแต่งการคำนวณตารางแบบด่วน

1. บน “การ์ดเครื่องหมาย” ให้คลิกขวาที่ผลรวม(กำไร) แล้วเลือกแก้ไขการคำนวณตาราง
2. ในกล่องโต้ตอบที่เปิดขึ้น คุณสามารถกำหนดค่าตัวเลือกต่อไปนี้ได้:

- ประเภทการคำนวณ
- วิธีรวมค่า
- วิธีประมวลผลการคำนวณ (วิธีการกำหนดและการแบ่งขอบเขตการคำนวณ)

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับตัวเลือกเหล่านี้ โปรดดู [ประเภทการคำนวณตาราง](https://help.tableau.com/current/pro/desktop/th-th/calculations_tablecalculations_definebasic_runningtotal.htm)และ[ข้อมูลพื้นฐาน: กำหนดทิศทางและการกำหนดพาร์ทิชัน](https://help.tableau.com/current/pro/desktop/th-th/calculations_tablecalculations.htm#Basics)

การแสดงเป็นภาพจะอัปเดตเมื่อคุณทำการเปลี่ยนแปลงการคำนวณ การไฮไลต์และนับหมายเลขจะถูกใช้เพื่อสาธิตวิธีประมวลผลการคำนวณ ตัวอย่างเช่น ในรูปภาพต่อไปนี้มีการประมวลผลการคำนวณทั่วตารางสำหรับแต่ละรัฐ

![กล่องโต้ตอบการคำนวณตาราง](/tableau/current/th-th/pro/desktop/th-th/Img/quicktablecalc4.png)

หากมีการเปลี่ยนแปลงการตั้งค่านี้ การแสดงเป็นภาพและการไฮไลต์จะอัปเดตเพื่อบ่งชี้การเปลี่ยนแปลง

![กล่องโต้ตอบการคำนวณตาราง](/tableau/current/th-th/pro/desktop/th-th/Img/quicktablecalc5.png)

## ดูเพิ่มเติม

[ทำความเข้าใจการคำนวณ: การคำนวณตาราง](https://help.tableau.com/current/pro/desktop/th-th/calculations_calculatedfields_understand_types.htm#Table)

[เปลี่ยนค่าต่างๆ ด้วยการคำนวณตาราง](https://help.tableau.com/current/pro/desktop/th-th/calculations_tablecalculations.htm)

[ปรับแต่งการคำนวณตาราง](https://help.tableau.com/current/pro/desktop/th-th/calculations_tablecalculations_custom.htm)