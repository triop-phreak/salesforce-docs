---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fbd373f435206cdb4c9a849ed1d1e93f4d7f57b731b7a6f30c66f85e2cda1210
title: สร้างความสัมพันธ์ของการวัดผลแบบกำหนดเองในเรื่องราวข้อมูลใน Tableau ของคุณ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/data_stories_relationship_story.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/data_stories_relationship_story.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 918f17907157f52917e3af53c23452425ddfc7c0117f5381beba1ba329466c01
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างความสัมพันธ์ของการวัดผลแบบกำหนดเองในเรื่องราวข้อมูลใน Tableau ของคุณ

**การเปลี่ยนแปลงที่สำคัญสำหรับเรื่องราวของข้อมูล Tableau**

เรื่องราวของข้อมูล Tableau ถูกเลิกใช้ใน Tableau Desktop, Tableau Cloud, และ Tableau Server ภายในเดือนมกราคม 2025 (2025.1) ด้วยความก้าวหน้าของเทคโนโลยีภาษาธรรมชาติ เรากำลังพัฒนาอินเทอร์เฟซที่ได้รับการปรับปรุง ซึ่งจะช่วยให้ถามคำถามเกี่ยวกับข้อมูลของคุณได้ง่ายขึ้น และติดตามการเปลี่ยนแปลงอยู่เสมอ หากต้องการข้อมูลเพิ่มเติม โปรดดู [Tableau Pulse ซึ่งขับเคลื่อนโดย Tableau AI จะพลิกโฉมประสบการณ์ด้านข้อมูลอย่างไร](https://www.tableau.com/th-th/blog/tableau-pulse-and-tableau-ai)

คุณสามารถสร้างเรื่องราวความสัมพันธ์ในเรื่องราวข้อมูลใน Tableau ของคุณเพื่อดูการเปรียบเทียบระหว่างเซตของข้อมูลได้ คุณต้องมีการวัดผลอย่างน้อยสองอย่างและมีมิติข้อมูลอย่างน้อยหนึ่งมิติเพื่อสร้างเรื่องราวความสัมพันธ์ ข้อมูลที่คุณต้องการเปรียบเทียบมักจัดกลุ่มอยู่ในคอลัมน์หนึ่งคอลัมน์ด้วยชื่อเป็นต้นว่า “ปี” หรือ “เดือน” โดยมีค่าเช่น “2022” หรือ “มีนาคม”

คุณสามารถ [สร้างฟิลด์ที่คำนวณง่ายๆ](https://help.tableau.com/current/pro/desktop/th-th/calculations_calculatedfields_formulas.htm) เพื่อแยก “2022” จาก “2021” (หรือมีนาคมจากกุมภาพันธ์) เพื่อที่คุณจะได้สามารถเปรียบเทียบช่วงเวลาทั้งสองในเรื่องราวความสัมพันธ์ได้  
  

1. เริ่มจากชีตที่คุณต้องการใช้ในเรื่องราวข้อมูลของคุณ
2. คลิก การวิเคราะห์ และเลือก สร้างฟิลด์ที่คำนวณ
3. สร้างฟิลด์ที่คำนวณ เช่น “ช่วงปัจจุบัน”  
      
    ![ฟิลด์ที่คำนวณที่อ่านว่า If DATETRUNC (‘year’, \[Year\])= {MAX(DATETRUNC(‘year’, \[Year\]))} THEN \[Number of Records\] END](Img/data_stories_calcfield_current.png)

> [!TIP]
> 
> **เคล็ดลับ** พิมพ์ตามโครงสร้างของฟิลด์ที่คำนวณที่แสดงไว้ แต่แทนที่ด้วยมิติข้อมูลหรือชื่อการวัดผลของคุณเอง (ข้อความสีส้ม)  

1. สร้างฟิลด์ที่คำนวณ เช่น “ช่วงก่อนหน้า”  
      
    ![ฟิลด์ที่คำนวณที่อ่านว่า If DATETRUNC (‘year’, \[Year\])= DATEADD(‘year’, -1, {MAX(DATETRUNC(‘year’, \[Year\]))}) THEN \[Number of Records\] END](Img/data_stories_calcfield_previous.png)

1. ลากการวัดผลใหม่ไปบนเครื่องหมาย Detail (รายละเอียด)
2. จากแดชบอร์ด ให้คลิกที่เรื่องราวและเพิ่มการวัดผลใหม่ทั้งสองอันเข้าไปในเรื่องราวข้อมูล  
      
    ![กล่องโต้ตอบเรื่องราวข้อมูลจะเปิดไปที่แท็บ “ฟิลด์” พร้อมกับมิติข้อมูลและการวัดผลที่มีอยู่](/tableau/current/th-th/public/desktop/th-th/Img/data_stories_calcfield_addnew.png)

1. จากแดชบอร์ด ให้คลิกไอคอนการตั้งค่าที่มุมซ้ายบนของออบเจ็กต์เรื่องราวข้อมูล
2. ในกล่องโต้ตอบ “เรื่องราวข้อมูล” ให้คลิกแท็บความสัมพันธ์
3. ตั้งค่าเรื่องราวความสัมพันธ์ด้วยการวัดผลแบบกำหนดเองทั้งสอง  
      
    ![กล่องโต้ตอบการตั้งค่า “เรื่องราวข้อมูล” จะเปิดไปที่แท็บ “ความสัมพันธ์” ช่อง “ปัจจุบัน/ล่าสุด” เทียบกับ “ช่วงก่อนหน้า” จะมีเครื่องหมายอยู่ การวัดผลที่เกี่ยวข้อง ได้แก่ ผลรวม(ช่วงก่อนหน้า) และผลรวม(ช่วงปัจจุบัน)](/tableau/current/th-th/public/desktop/th-th/Img/data_stories_set_relationship.png)

1. คลิกบันทึก

เรื่องราวของคุณตอนนี้จะเขียนประโยคที่เปรียบเทียบการวัดผลแบบกำหนดเอง