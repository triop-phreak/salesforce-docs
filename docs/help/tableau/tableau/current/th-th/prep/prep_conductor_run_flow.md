---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1aca5b47df4795eb4a9e919bac239d27194caec27bc552607926b796578704a8
title: เรียกใช้ลำดับงานของคุณ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/prep/prep_conductor_run_flow.md
canonical_url: https://help.tableau.com/current/prep/th-th/prep_conductor_run_flow.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce2c72079c841e28cb84546e4df632cd095ee660a6d20085e1e23c89af789574
description: Run a Tableau Prep flow manually to generate its output.
products:
  - Tableau Prep
  - Tableau Data Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เรียกใช้ลำดับงานของคุณ

> [!IMPORTANT]
> 
> **สำคัญ**: ตั้งแต่เวอร์ชัน 2020.4.1 เป็นต้นไป Data Management จะไม่จำเป็นสำหรับการเรียกใช้ลำดับงานด้วยตนเองบนเว็บอีกต่อไป จำเป็นเฉพาะเมื่อ (ที่เปิดใช้งาน Tableau Prep Conductor) คุณวางแผนที่จะเรียกใช้โฟลว์ของคุณตามกำหนดเวลาเท่านั้น

เพื่อสร้างเอาต์พุตจากลำดับงานคุณต้องเรียกใช้ลำดับงานของคุณ เมื่อคุณเรียกใช้ลำดับงานของคุณ จะมีการเรียกใช้งานข้อมูลทั้งหมดของคุณ (ไม่ใช่เพียงแค่ตัวอย่างข้อมูลที่คุณอาจใช้อยู่) ผ่านขั้นตอนลำดับงานของคุณ การทำความสะอาดทั้งหมดของคุณจะใช้กับชุดข้อมูลทั้งชุดของคุณ ทำให้ได้ผลลัพธ์เป็นชุดข้อมูลที่สะอาดและเป็นระเบียบที่คุณสามารถใช้วิเคราะห์ข้อมูลของคุณได้

**หมายเหตุ** ตั้งแต่เวอร์ชัน 2021.4.1 เป็นต้นไป เมื่อคุณเรียกใช้ลำดับงานที่มีพารามิเตอร์ ระบบจะแจ้งให้คุณป้อนค่าพารามิเตอร์ คุณต้องป้อนค่าพารามิเตอร์ที่จำเป็น คุณสามารถป้อนพารามิเตอร์ที่ไม่บังคับใดๆ หรือยอมรับค่าปัจจุบัน (ตั้งต้น) ของพารามิเตอร์นั้นได้เช่นกัน หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการใช้พารามิเตอร์ในลำดับงาน โปรดดู [เรียกใช้ลำดับงานที่มีพารามิเตอร์](https://help.tableau.com/current/prep/th-th/prep_parameters.htm#run_flows)

## ตัวเลือกการเรียกใช้ลำดับงาน

เรียกใช้ลำดับงานของคุณด้วยตนเองจากบรรทัดคำสั่งโดยใช้เมธอดของลำดับงาน REST API ของ Tableau Server หรือใช้กำหนดการ

- **ด้วยตนเอง** หมายถึง เรียกใช้ลำดับงานของคุณด้วยตนเองได้ทุกเมื่อใน Tableau Prep Builder และบนเว็บ ไม่จำเป็นต้องมี Data Management ลำดับงานบนเว็บต้องได้รับการเผยแพร่ก่อนจึงสามารถเรียกใช้งานได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู **เผยแพร่ลำดับงาน**ที่ [Tableau Server](https://help.tableau.com/current/server/th-th/prep_web_auth.htm#publishing-flows) หรือความช่วยเหลือของ [Tableau Cloud](https://help.tableau.com/current/online/th-th/prep_web_auth.htm#publishing-flows)
- **อินเทอร์เฟซบรรทัดคำสั่ง** หมายถึง หากคุณไม่มี Data Management คุณจะสามารถเรียกใช้งานลำดับงานได้ครั้งละหนึ่งลำดับโดยใช้อินเทอร์เฟซบรรทัดคำสั่ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [รีเฟรชไฟล์เอาต์พุตลำดับงานจากบรรทัดคำสั่ง](https://help.tableau.com/current/prep/th-th/prep_run_commandline.htm)
- **REST API** หมายถึง ใช้ลำดับงานและ Flow Task (งานในลำดับงาน) ของเมธอดของ REST API ใน Tableau Server เพื่อเรียกใช้ลำดับงาน จำเป็นต้องมี Data Management หากต้องการข้อมูลเพิ่มเติม โปรดดู [เมธอดของลำดับงาน](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api_ref_flow.htm)ในความช่วยเหลือของ REST API ของ Tableau
- **การใช้กำหนดการ** หมายถึง ใน Tableau Server และ Tableau Cloud คุณสามารถวางกำหนดการการการเรียกใช้งานลำดับงานเดี่ยวๆ หรือเรียกใช้งานลำดับงานหลายลำดับงานตามลำดับโดยใช้ “งานที่ลิงก์” เซิร์ฟเวอร์ของคุณต้องมี Data Management ที่เปิดใช้งาน Tableau Prep Conductor
    
    หากต้องการข้อมูลเพิ่มเติม โปรดดู **Tableau Prep Conductor** ที่ [Tableau Server](https://help.tableau.com/current/server/th-th/prep_publishserver_overview.htm) หรือความช่วยเหลือของ [Tableau Cloud](https://help.tableau.com/current/online/th-th/prep_conductor_online_intro.htm) หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการวางกำหนดการให้มีการเรียกใช้งานลำดับงานของคุณโดยอัตโนมัติ โปรดดู [กำหนดเวลางานในลำดับงาน](https://help.tableau.com/current/server/th-th/prep_conductor_online_schedule_flow_task.htm)ในความช่วยเหลือของ Tableau Server

## เรียกใช้ลำดับงานด้วยตนเอง

เมื่อคุณเรียกใช้ลำดับงานด้วยตนเอง คุณจะสามารถเรียกใช้ลำดับงานได้ทีละหนึ่งลำดับ คุณสามารถเรียกใช้ลำดับงานทั้งหมดหรือเรียกใช้ลำดับงานเพื่อเอาต์พุตที่เลือกก็ได้

หากเรียกใช้งานลำดับงานในการเขียนเว็บ (เวอร์ชัน 2020.4 เป็นต้นไป) ต้องมีการเผยแพร่ลำดับงานไปยังเซิร์ฟเวอร์ก่อนจึงจะเรียกใช้งานได้และคุณจะไม่สามารถเรียกใช้ลำดับงานอื่นได้อีกแม้ว่าจะเปิดจากแท็บอื่นจนกว่าลำดับงานแรกจะเสร็จสิ้น หากต้องการข้อมูลเพิ่มเติม โปรดดู [เผยแพร่โฟลว์ไปยัง Tableau Server หรือ Tableau Cloud](https://help.tableau.com/current/prep/th-th/prep_conductor_publish_flow.htm)

ใน Tableau Cloud จำนวนการเรียกใช้งานลำดับงานในหนึ่งวันของคุณยังถูกจำกัดโดยผู้ดูแลไซต์ด้วย หากต้องการข้อมูลเพิ่มเติม โปรดดู [ความจุของไซต์ของ Tableau Cloud](https://help.tableau.com/current/online/th-th/to_site_capacity.htm)ในความช่วยเหลือสำหรับ Tableau Cloud

1. ใน Tableau Prep Builder หรือบนเซิร์ฟเวอร์ของคุณ เปิดลำดับงานของคุณ
2. ทำอย่างใดอย่างหนึ่งต่อไปนี้:
    - จากเมนูด้านบน คลิก “Run (เรียกใช้งาน)” ![ปุ่ม "เรียกใช้โฟลว์” จะแสดงเป็นลูกศรที่หันไปทางขวา](/tableau/current/th-th/prep/th-th/Img/prep_run_flow.png) เพื่อเรียกใช้งานลำดับงานทั้งหมด หรือคลิกที่ลูกศรดรอปดาวน์เพื่อเลือกเอาต์พุตของลำดับงานในรายการ
        
        ![เมนูที่มีตัวเลือกในการสร้าง 'ผลการดำเนินงานประจำปีระดับภูมิภาค...' และสร้าง 'ยอดขาย Superstore.hyper'](/tableau/current/th-th/prep/th-th/Img/prep_run_flow2.png)
    - บนเซิร์ฟเวอร์ จากหน้า Explore (สำรวจ)ให้คลิกขวาหรือคลิก Cmd (MacOS) ![เมนูตัวเลือกเพิ่มเติมจะแสดงด้วยจุด 3 จุด](/tableau/current/th-th/prep/th-th/Img/prep_moreoptions_icon.png)More actions (การดำเนินการอื่นๆ) และเลือก Run Now (เรียกใช้ตอนนี้) จากเมนู นี่จะเป็นการเรียกใช้งานลำดับงานทั้งหมดของคุณ
        
        ![เมนูดรอปดาวน์จากภาพขนาดย่อของโฟลว์ที่แสดงตัวเลือกเรียกใช้ทันทีเพื่อเรียกใช้โฟลว์](/tableau/current/th-th/prep/th-th/Img/prep_pwa_explore_runflow.png)
    - คลิกที่ขั้นตอน “Output (เอาต์พุต)” บนลำดับงานของคุณ จากนั้นในหน้าต่าง “Output (เอาต์พุต)” ให้คลิก Run Flow (เรียกใช้ลำดับงาน)
        
        หากลำดับงานไม่เปิดขึ้นบนเว็บ คุณจะต้องคลิก Edit Flow (แก้ไขลำดับงาน) เพื่อเปิดลำดับงานของคุณในโหมดการแก้ไข จากนั้นคลิก Publish (เผยแพร่) เพื่อเผยแพร่ลำดับงานหรือยอมรับการแจ้งจากระบบให้เผยแพร่ลำดับงาน จากนั้นคลิก Run Flow (เรียกใช้ลำดับงาน)
        
        ![ปุ่มสำหรับเรียกใช้งานโฟลว์](/tableau/current/th-th/prep/th-th/Img/prep_run_flow3.png)