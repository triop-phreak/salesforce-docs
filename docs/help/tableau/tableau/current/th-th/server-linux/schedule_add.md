---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 305a54a0506baa9f640b2d7711ca8c4e40e4cbf9c2446000f8b833099b0ee0a1
title: รีเฟรชข้อมูลตามกำหนดการ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/schedule_add.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/schedule_add.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c91be346c123aa0953a42f34064ea0762479e335a686341020b44461a506fded
description: Schedule extract refresh tasks for cloud-hosted data on Tableau Cloud.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# รีเฟรชข้อมูลตามกำหนดการ

คุณสามารถกำหนดเวลางานการรีเฟรชสำหรับแหล่งข้อมูลการแยกข้อมูลที่เผยแพร่และเวิร์กบุ๊กที่เผยแพร่ที่เชื่อมต่อกับการแยกข้อมูล ผู้ดูแลระบบ Tableau Server สามารถกำหนดเวลาใหม่ได้ในหน้า กำหนดการ หากต้องการข้อมูลเพิ่มเติม โปรดดู [สร้างหรือแก้ไขกำหนดเวลา](https://help.tableau.com/current/server-linux/th-th/schedule_manage_create.htm)

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีรีเฟรชผลลัพธ์ของโฟลว์ โปรดดู[](https://help.tableau.com/current/prep/th-th/prep_conductor_schedule_flow_task.htm)[กำหนดเวลาของโฟลว์](https://help.tableau.com/current/server-linux/th-th/prep_conductor_schedule_flow_task.htm)

เพื่อหลีกเลี่ยงการรีเฟรชตามที่กําหนดเวลาไว้โดยไม่จําเป็น ควรพิจารณาให้สิทธิ์ผู้ใช้ในการรีเฟรชการแยกข้อมูลแบบออนดีมานด์ หากต้องการข้อมูลเพิ่มเติม โปรดดู[รีเฟรชการแยกข้อมูล](https://help.tableau.com/current/server/th-th/permissions_capabilities.htm)สําหรับเวิร์กบุ๊กหรือแหล่งข้อมูล

1. เมื่อคุณเข้าสู่ระบบ Tableau Server ให้เลือก สำรวจ จากแผงปุ่มนำทางด้านซ้าย จากนั้น ขึ้นอยู่กับประเภทของเนื้อหาที่คุณต้องการรีเฟรช ให้เลือก เวิร์กบุ๊กทั้งหมด หรือ แหล่งข้อมูลทั้งหมด จากเมนูดรอปดาวน์
2. เลือกกล่องทำเครื่องหมายสำหรับเวิร์กบุ๊กหรือแหล่งข้อมูลที่คุณต้องการรีเฟรช จากนั้นเลือก การดำเนินการ > รีเฟรชการแยกข้อมูล
3. ในกล่องโต้ตอบ “สร้างการแยกข้อมูล” ให้เลือกแท็บแนะนำ และทำตามขั้นตอนต่อไปนี้
    
    1. เลือกกำหนดการที่คุณต้องการ
    2. หากมี ให้ระบุว่าคุณต้องการรีเฟรชแบบเต็มรูปแบบหรือแบบเพิ่มหน่วย
        
        ระบบจะดำเนินการรีเฟรชแบบเต็มรูปแบบโดยค่าเริ่มต้น การรีเฟรชแบบเพิ่มหน่วยจะใช้งานได้เฉพาะเมื่อคุณกำหนดค่าไว้ใน Tableau Desktop หรือการเขียนเว็บใน Tableau Server ก่อนเผยแพร่การแยกข้อมูล หากต้องการข้อมูลเพิ่มเติม โปรดดู[การรีเฟรชการแยกข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/extracting_refresh.htm)ในความช่วยเหลือของ Tableau
    3. คลิกปุ่มกำหนดเวลารีเฟรช
        
        ![กล่องโต้ตอบสำหรับกำหนดเวลาการรีเฟรชการแยกข้อมูล](/tableau/current/th-th/server-linux/th-th/Img/schedule_add1.png)