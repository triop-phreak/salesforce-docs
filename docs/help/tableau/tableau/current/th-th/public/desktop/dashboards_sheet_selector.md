---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 05f4d1eb0c82d6f7fa923224b60964d30a3885d16efe6e7f14d6fb5cfbeaaeb7
title: สร้างเมนูการเลือกชีตสำหรับแดชบอร์ด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/dashboards_sheet_selector.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/dashboards_sheet_selector.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8141ea682ecf6cc8762351c98cb1ec37c50746b7384a8df3a245317d75c9c6c9
description: Create a sheet selection menu using a parameter and calculated field to swap views in a dashboard.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างเมนูการเลือกชีตสำหรับแดชบอร์ด

การใช้พารามิเตอร์และฟิลด์ที่คำนวณร่วมกัน คุณจะสามารถสร้างเมนูดรอปดาวน์ได้ ซึ่งช่วยให้ผู้ใช้เลือกมุมมองแต่ละรายการที่จะขยายโดยอัตโนมัติเพื่อแสดงเต็มแดชบอร์ด

**เคล็ดลับ:** หากต้องการแสดงชีตโดยใช้ปุ่มแบบแยกต่างหากแทนที่จะเป็นเมนูเดียว ให้ใช้[ปุ่มแสดง/ซ่อนแทน](https://help.tableau.com/current/public/desktop/th-th/dashboards_create.htm#Show) นี่เป็นวิธีที่ง่ายกว่ามาก แม้ว่าแต่ละปุ่มจะแสดงออบเจ็กต์ที่แยกจากกันก็ตาม หากต้องการออกจากแดชบอร์ดและเปิดชีตอื่นโดยสมบูรณ์ ให้ใช้[ออบเจ็กต์การนำทาง](https://help.tableau.com/current/public/desktop/th-th/dashboards_create.htm#Add)

![เลือกดรอปดาวน์ “มุมมอง” ที่แสดงตัวเลือกสำหรับ ทั้งหมด แผนที่ แผนภูมิแท่ง และแผนภูมิเส้น](/tableau/current/th-th/public/desktop/th-th/Img/CreatingSheetSelector_Main.png)

1. บนเวิร์กชีตแต่ละรายการ ให้คลิกขวาที่พื้นที่ว่างของแผงข้อมูลทางด้านซ้าย แล้วเลือก**สร้างพารามิเตอร์**
    
    ![สร้างพารามิเตอร์บนเวิร์กชีต](/tableau/current/th-th/public/desktop/th-th/Img/sheet_selector_parameter.png)
2. ในกล่องโต้ตอบ “สร้างพารามิเตอร์” ให้ทำดังต่อไปนี้:
    
    - ป้อนชื่อที่จะปรากฏอยู่เหนือเมนูอย่างเช่น **เลือกมุมมอง**
    - สำหรับประเภทข้อมูล ให้เลือก**สตริง**
    - สำหรับค่าที่อนุญาต ให้เลือกรายการ
    - ด้านใต้รายการค่า ให้ป้อน**ทั้งหมด** สำหรับค่าแรก จากนั้นเพิ่มค่าต่างๆ ด้วยชื่อของแต่ละมุมมองในแดชบอร์ด
        
        ![กล่องโต้ตอบ “แก้ไขพารามิเตอร์” ที่แสดงฟิลด์ชื่อ](/tableau/current/th-th/public/desktop/th-th/Img/CreatingSheetSelector_Parameter.png)
3. คลิก**ตกลง**
4. บนเวิร์กชีตใดก็ได้ ให้คลิกขวาที่พื้นที่ว่างของแผงข้อมูลทางด้านซ้าย แล้วเลือก**สร้างฟิลด์ที่คำนวณ**
5. ตั้งชื่อที่สื่อความหมายให้การคำนวณอย่างเช่น แสดงชีต ในกล่องข้อความสูตร ให้ป้อนชื่อพารามิเตอร์ที่คุณสร้างไว้ข้างต้น แล้วคลิกตกลง
    
    ![กล่องโต้ตอบเพื่อยืนยันความถูกต้องของการคำนวณ](/tableau/current/th-th/public/desktop/th-th/Img/CreatingSheetSelector_CalcParameter.png)
6. เปิดชีตที่คุณวางแผนที่จะเพิ่มลงในแดชบอร์ด แล้วลากการคำนวณใหม่ไปยังแผงตัวกรอง จากนั้นดำเนินการสิ่งต่อไปนี้ในกล่องโต้ตอบสำหรับตัวกรอง:
    
    - เลือก**รายการค่าที่กำหนดเอง**
    - ป้อน**ทั้งหมด**ในกล่องข้อความแล้วคลิกปุ่ม**เพิ่มรายการ**
    - ป้อนชื่อของมุมมองปัจจุบัน (เช่น “แผนที่”) ในกล่องข้อความ แล้วคลิกปุ่ม**เพิ่มรายการ**
    
    เมื่อดำเนินการเสร็จแล้ว ให้คลิกตกลง
    
    ![กล่องโต้ตอบ “ตัวกรอง” แสดงไอคอน “เพิ่มรายการ” เพื่อสร้างรายการค่าที่กำหนดเอง](/tableau/current/th-th/public/desktop/th-th/Img/CreatingSheetSelector_FilterBarChart.png)
7. ดำเนินขั้นตอนที่ 6 เหมือนเดิมกับทุกชีตที่คุณวางแผนจะเพิ่มลงในแดชบอร์ด
8. เลือก**แดชบอร์ด** > **แดชบอร์ดใหม่**
9. จากส่วนออบเจ็กต์ด้านซ้ายล่าง ให้ลากที่เก็บเลย์เอาต์**แนวตั้ง**หรือแนวนอนไปยังแดชบอร์ด
    
    ![ลากออบเจ็กต์ไปที่แดชบอร์ด](/tableau/current/th-th/public/desktop/th-th/Img/sheet_selector_layout_container.png)
10. ทีนี้ให้ลากแต่ละชีตไปยังที่เก็บเลย์เอาต์ซึ่งแสดงด้วยเค้าร่างสีน้ำเงินเข้ม
    
    ![ลากเวิร์กเชีตไปยังแดชบอร์ด](/tableau/current/th-th/public/desktop/th-th/Img/sheet_selector_layout_container_addto.png)
11. วิธีแสดงตัวเลือกชีตคือเลือกพารามิเตอร์ > \[ชื่อพารามิเตอร์ใหม่\] จากเมนูดรอปดาวน์ด้านบนของมุมมอง
    
    ![ใช้พารามิเตอร์กับแดชบอร์ด](/tableau/current/th-th/public/desktop/th-th/Img/sheet_selector_parameter_apply.png)
12. เพื่อให้แน่ใจได้ว่ามุมมองที่เลือกจะแสดงเต็มแดชบอร์ด ให้ดำเนินการดังต่อไปนี้
    
    - จากเมนูดรอปดาวน์ที่ด้านบนของแต่ละมุมมอง ตรวจสอบให้แน่ใจว่าตรึงความกว้าง_ไม่_ถูกเลือกอยู่
    - คลิกขวาที่พื้นที่ชื่อของแต่ละมุมมองในแดชบอร์ดแล้วเลือกซ่อนชื่อ

ตัวเลือกชีตของคุณพร้อมใช้งานแล้ว! ดูตัวอย่างที่คล้ายกันได้ที่ [ใช้พารามิเตอร์เพื่อทำให้มุมมองมีลักษณะโต้ตอบมากขึ้น](https://help.tableau.com/current/public/desktop/th-th/changing-views-using-parameters.htm)