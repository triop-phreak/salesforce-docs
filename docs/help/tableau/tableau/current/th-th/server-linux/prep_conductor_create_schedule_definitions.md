---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c700a91dcc289ce549d90c560cd182f568051c3b0c860e7ce6feed617a4b572d
title: "ขั้นตอนที่ 3: สร้างกำหนดการสำหรับงานในลำดับงาน"
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/prep_conductor_create_schedule_definitions.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/prep_conductor_create_schedule_definitions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee73e44fbbdc2dbcc24b3ad469a3b829870011e7471935a5c9c91c5846cc1f5f
description: Create schedules for flow tasks on Tableau Server.
products:
  - Tableau Prep
  - Tableau Data Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ขั้นตอนที่ 3: สร้างกำหนดการสำหรับงานในลำดับงาน

## สร้างกำหนดการใหม่:

1. บนแท็บ**กำหนดการ** ให้คลิก**กำหนดการใหม่**
    
    ![แท็บตารางเวลาใน Tableau Server หรือ Tableau Cloud แสดงปุ่มตารางเวลาใหม่](/tableau/current/th-th/server-linux/th-th/Img/prep_conductor_schedules.png)
2. ป้อนข้อมูลต่อไปนี้ในกล่องโต้ตอบ**กำหนดการใหม่** แล้วคลิก**สร้าง**
    
    - **ชื่อ:** ป้อนชื่ออธิบายสำหรับกำหนดการ ซึ่งโดยทั่วไปแล้วมักรวมถึงคำอธิบายความถี่ของกำหนดการด้วย
    - **ประเภท:** เลือกลำดับงานเป็นประเภทงาน
    - **ระดับความสำคัญ:** คุณสามารถกำหนดระดับความสำคัญเริ่มต้นได้ตั้งแต่ 1 ถึง 100 โดยที่ 1 คือระดับความสำคัญสูงสุด โดยค่านี้จะกำหนดไว้ให้กับงานตามค่าเริ่มต้น หากในคิวมี 2 งานที่อยู่ระหว่างรอดำเนินการ งานที่มีระดับความสำคัญสูงกว่าจะทำงานก่อน หากไม่ได้กำหนดลำดับความสำคัญของงาน ค่าเริ่มต้นจะเป็น 0 ซึ่งเป็นลำดับความสำคัญสูงสุด เฉพาะผู้ดูแลระบบเท่านั้นที่สามารถเปลี่ยนลําดับความสําคัญของงานได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู [วิธีจัดลำดับความสำคัญของงานเซิร์ฟเวอร์ตามกำหนดการ](https://help.tableau.com/current/server/th-th/task_prioritization.htm)
    - **การดำเนินการ:** เลือกว่ากำหนดการจะทำงานแบบพร้อมกันหรือตามลำดับ กำหนดการที่เรียกใช้แบบขนานในกระบวนการแบ็กกราวเดอร์ที่มีอยู่ทั้งหมด เพื่อให้สามารถเสร็จสิ้นได้เร็วขึ้น
    - งานที่ลิงก์ (เวอร์ชัน 2021.3 ขึ้นไป): เลือกกล่องทำเครื่องหมายหากกำหนดการสามารถใช้เพื่อกำหนดเวลาให้ลำดับงานทำงานทีละรายการ งานที่ลิงก์ต้องใช้วิธีการดำเนินการแบบพร้อมกัน
        
        ตั้งแต่ในเวอร์ชัน 2022.1 ตัวเลือกนี้จะเปิดใช้งานตามค่าเริ่มต้น ในเวอร์ชันก่อนหน้า ผู้ดูแลระบบเซิร์ฟเวอร์ต้องเปิดใช้งานงานที่ลิงก์สำหรับเซิร์ฟเวอร์ก่อน คุณจึงจะสามารถกำหนดค่ากำหนดการเพื่อรองรับงานที่ลิงก์ได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู [ขั้นตอนที่ 2: กำหนดค่าการตั้งค่าลำดับงานสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/prep_conductor_configure_server_site_settings.htm)
    - **ความถี่:** คุณสามารถกำหนดกำหนดการแบบรายชั่วโมง รายวัน รายสัปดาห์ หรือรายเดือนได้
        
        ![กล่องโต้ตอบสร้างกำหนดการบน Tableau Server](/tableau/current/th-th/server-linux/th-th/Img/prep_conductor_new_schedule.png)

## ขั้นตอนถัดไป

[ขั้นตอนที่ 4: ตำแหน่งอินพุตและเอาต์พุตของรายการที่อนุญาต](https://help.tableau.com/current/server-linux/th-th/prep_conductor_configure_network_shares.htm)

### ใครสามารถดำเนินการนี้ได้บ้าง

ผู้ดูแลระบบ Tableau Server สามารถสร้างและแก้ไขกำหนดการได้ กำหนดการจะสร้างขึ้นที่ระดับเซิร์ฟเวอร์และนำไปใช้กับไซต์ทั้งหมดบนเซิร์ฟเวอร์