---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4914f54a80c4903f617a74cbe778a80e0a323c7810f26b9065fcc992c7b329dd
title: IBM Netezza Performance Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/examples_netezza.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/examples_netezza.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30f4d3f59de4e916e833f5f22f9464deb7ce22ea457f5ccffffde0b6a63f19b2
description: Connect Tableau to an IBM Netezza Performance Server database and set up the data source.
products:
  - Tableau Desktop
  - Tableau Prep
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# IBM Netezza Performance Server

บทความนี้อธิบายวิธีการเชื่อมต่อ Tableau กับฐานข้อมูล IBM Netezza Performance Server และตั้งค่าแหล่งข้อมูล

## ก่อนที่คุณจะเริ่มต้น

ก่อนที่คุณจะเริ่มต้น ให้รวบรวมข้อมูลการเชื่อมต่อนี้

- ชื่อของเซิร์ฟเวอร์ที่โฮสต์ฐานข้อมูลที่คุณต้องการเชื่อมต่อ
- ชื่อฐานข้อมูล
- ชื่อผู้ใช้และรหัสผ่าน
- คุณกำลังเชื่อมต่อกับเซิร์ฟเวอร์ SSL อยู่ใช่ไหม
- (ไม่บังคับ) คำสั่ง SQL เริ่มต้นที่จะทำงานทุกครั้งที่ Tableau เชื่อมต่อ

ใช้ตัวเชื่อมต่อนี้กับ Tableau Desktop บนคอมพิวเตอร์ Windows

### ต้องมีไดรเวอร์

ตัวเชื่อมต่อนี้ต้องการไดรเวอร์เพื่อติดต่อกับฐานข้อมูล หากไม่ได้มีการติดตั้งไดรเวอร์ในคอมพิวเตอร์ของคุณ Tableau จะแสดงข้อความในกล่องโต้ตอบการเชื่อมต่อพร้อมลิงก์ไปยังหน้า[ดาวน์โหลดไดรเวอร์](https://www.tableau.com/th-th/support/drivers) ซึ่งคุณจะพบลิงก์ของไดรเวอร์และคำแนะนำในการติดตั้ง

## ทำการเชื่อมต่อและตั้งค่าแหล่งข้อมูล

1. เปิดใช้งาน Tableau และในส่วนเชื่อมต่อ ให้เลือก IBM Netezza Performance Server หากต้องการดูรายการการเชื่อมต่อข้อมูลทั้งหมด โปรดเลือกเพิ่มเติมในส่วนไปยังเซิร์ฟเวอร์ จากนั้นทำตามขั้นตอนต่อไปนี้
    
    1. ป้อนชื่อเซิร์ฟเวอร์ที่โฮสต์ฐานข้อมูล
    2. ป้อนชื่อฐานข้อมูลที่คุณต้องการเชื่อมต่อ
    3. ป้อนชื่อผู้ใช้และรหัสผ่าน
        
        เลือกตัวเลือกต้องใช้ SSL เมื่อเชื่อมต่อกับเซิร์ฟเวอร์ SSL
    4. (ไม่บังคับ) เลือก เริ่มต้น SQL เพื่อระบุคำสั่ง SQL ที่จะเรียกใช้เมื่อเริ่มต้นทุกการเชื่อมต่อ เช่น เมื่อคุณเปิดเวิร์กบุ๊ก รีเฟรชการแยกข้อมูล เข้าสู่ระบบ Tableau Server หรือเผยแพร่ไปยัง Tableau Server หากต้องการข้อมูลเพิ่มเติม โปรดดู[เรียกใช้ SQL เริ่มต้น](https://help.tableau.com/current/pro/desktop/th-th/connect_basic_initialsql.htm)
    5. เลือกเข้าสู่ระบบ
2. บนหน้าแหล่งข้อมูล ให้ทำดังนี้
    
    1. (ไม่บังคับ) เลือกชื่อแหล่งข้อมูลเริ่มต้นที่ด้านบนของหน้า แล้วป้อนชื่อแหล่งข้อมูลที่ไม่ซ้ำกันสำหรับใช้ใน Tableau ตัวอย่างเช่น ใช้แบบแผนการตั้งชื่อแหล่งข้อมูลที่ช่วยให้ผู้ใช้รายอื่นๆ ของแหล่งข้อมูลทราบแหล่งข้อมูลที่จะเชื่อมต่อได้
    2. ในส่วนตาราง ให้เลือกตารางหรือใช้กล่องข้อความเพื่อค้นหาตารางตามชื่อ
    3. ลากตารางไปยังแคนวาส แล้วเลือกแท็บชีตเพื่อเริ่มต้นการวิเคราะห์
        
        ใช้ SQL แบบปรับแต่งเองเพื่อเชื่อมต่อกับการค้นหาเฉพาะแทนที่จะเป็นแหล่งข้อมูลทั้งหมด หากต้องการข้อมูลเพิ่มเติม โปรดดู [เชื่อมต่อกับการค้นหา SQL แบบปรับแต่งเอง](https://help.tableau.com/current/pro/desktop/th-th/customsql.htm)

## ดูเพิ่มเติม

- [ตั้งค่าแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/datasource_prepare.htm) เพิ่มข้อมูลเพิ่มเติมลงในแหล่งข้อมูลนี้หรือเตรียมข้อมูลของคุณก่อนที่คุณจะวิเคราะห์
- [สร้างแผนภูมิและวิเคราะห์ข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/design_and_analyze.htm) – เริ่มการวิเคราะห์ข้อมูลของคุณ