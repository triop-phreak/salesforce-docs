---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 621e7fa0175ba8d1faf0a8ca7b43cd99ce2ee111fd5e1307cb509ad66fc441fe
title: วันที่แบบกำหนดเอง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/dates_custom.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/dates_custom.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 721641f8a8c67b51f05a382ced78b7d07a22aa1c39942cd56b181d6d906e7f7a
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
    
    ![อินเทอร์เฟซสำหรับการสร้างตัวกรองวันที่กำหนดเองพร้อมตัวเลือกสำหรับการลงรายละเอียดตามไตรมาส](/tableau/current/th-th/public/desktop/th-th/Img/customdate1.png)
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

![แผนภูมิเส้นแสดงแนวโน้มยอดขายตั้งแต่วันที่ 4 มกราคม 2011 ถึงวันที่ 2 กุมภาพันธ์ 2011](/tableau/current/th-th/public/desktop/th-th/Img/month_day_year.png)