---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f352943d393d488c5f012b03c52a921ba78e45b462e85001b3d655c1de5e2b3c
title: วันที่แบบกำหนดเอง
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/public/desktop/dates_custom.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/th-th/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2cbb68aa4f0b69b6593bf6da72a794fda78bc798592a0dc9d09c528dc82f9701
description: Create custom dates using DATEPART or DATETRUNC to work at a specific date level.
products:
  - Tableau Desktop
  - Tableau Public
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# วันที่แบบกำหนดเอง

วันที่แบบกำหนดเองจะเป็นประโยชน์หากใช้วันที่ในระดับเฉพาะเป็นประจำ หรือหากต้องการสร้างการคำนวณที่ใช้วันที่แบบแบ่งข้อมูลหรือแบบตัดทอน

คุณสามารถสร้างวันที่แบบกำหนดเองในแผงข้อมูลหรือเขียนการคำนวณด้วยฟังก์ชัน `DATEPART` หรือ `DATETRUNC`

1. คลิกขวา (กดปุ่ม Control แล้วคลิกบน Mac) ที่ฟิลด์วันที่ในแผงข้อมูล และเลือกสร้าง > สร้างวันที่แบบกำหนดเอง
2. จากรายการรายละเอียด ให้เลือกระดับที่คุณต้องการ
3. ระบุว่าต้องการให้วันที่แบบกำหนดเองเป็นค่าแยกกัน (ส่วนวันที่) หรือต่อเนื่องกัน (ค่าวันที่)
    
    ![อินเทอร์เฟซสำหรับการสร้างตัวกรองวันที่กำหนดเองพร้อมตัวเลือกสำหรับการลงรายละเอียดตามไตรมาส](/tableau/next/th-th/public/desktop/th-th/Img/customdate1.png)
4. ทางเลือก: ป้อนชื่อของคุณเองสำหรับฟิลด์
5. เมื่อเสร็จสิ้นแล้ว ให้คลิกตกลง

วันที่แบบกำหนดเองที่สร้างขึ้นด้วยวิธีนี้จะปรากฏเป็นฟิลด์ใหม่ในแผงข้อมูล

## ตัวอย่าง - รูปแบบส่วนหัวของคอลัมน์แบบเดือน วัน ปี

ตัวอย่างนี้ใช้แหล่งข้อมูล “ตัวอย่าง - Superstore”

1. ลาก \[Order Date (วันที่สั่งซื้อ)\] ไปยังคอลัมน์
2. ลาก Sales (ยอดขาย) ไปที่แถว
3. คลิกขวา \[Order Date\] บนแถบคอลัมน์ แล้วเลือกเพิ่มเติม > กำหนดเอง
4. ในกล่องโต้ตอบวันที่แบบกำหนดเอง ให้เลือกเดือน / วัน / ปีจากรายการดรอปดาวน์รายละเอียด

ตอนนี้มุมมองจะมีส่วนหัวของคอลัมน์ในรูปแบบที่ถูกต้อง ดังนี้

![แผนภูมิเส้นแสดงแนวโน้มยอดขายตั้งแต่วันที่ 4 มกราคม 2011 ถึงวันที่ 2 กุมภาพันธ์ 2011](/tableau/next/th-th/public/desktop/th-th/Img/month_day_year.png)