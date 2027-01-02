---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6ab76ea1200badfcc9488298aefb36ac828d092fd21ed64fcc20a1ab843ec65
title: รีเฟรชพารามิเตอร์ในเรื่องราวข้อมูลใน Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/data_stories_parameter_refresh.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/data_stories_parameter_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c6c9c27103fd409b3e8260b9bcf4a0b250d4a69c0557a9bb0ae95653f81c47ce
description: Feature retired.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# รีเฟรชพารามิเตอร์ในเรื่องราวข้อมูลใน Tableau

**การเปลี่ยนแปลงที่สำคัญสำหรับเรื่องราวของข้อมูล Tableau**

เรื่องราวของข้อมูล Tableau ถูกเลิกใช้ใน Tableau Desktop, Tableau Cloud, และ Tableau Server ภายในเดือนมกราคม 2025 (2025.1) ด้วยความก้าวหน้าของเทคโนโลยีภาษาธรรมชาติ เรากำลังพัฒนาอินเทอร์เฟซที่ได้รับการปรับปรุง ซึ่งจะช่วยให้ถามคำถามเกี่ยวกับข้อมูลของคุณได้ง่ายขึ้น และติดตามการเปลี่ยนแปลงอยู่เสมอ หากต้องการข้อมูลเพิ่มเติม โปรดดู [Tableau Pulse ซึ่งขับเคลื่อนโดย Tableau AI จะพลิกโฉมประสบการณ์ด้านข้อมูลอย่างไร](https://www.tableau.com/th-th/blog/tableau-pulse-and-tableau-ai)

หากคุณได้เพิ่มพารามิเตอร์ลงในแดชบอร์ดและกำลังใช้เรื่องราวของข้อมูล คุณจะเห็นว่าการคลิกพารามิเตอร์จะรีเฟรชการแสดงเป็นภาพ แต่ไม่รีเฟรชเรื่องราว โดยเป็นเพราะพารามิเตอร์จะไม่รีเฟรชข้อมูลเบื้องหลังเหมือนอย่างตัวกรอง

หากต้องการรีเฟรชเรื่องราวข้อมูลใน Tableau ด้วยข้อมูลพารามิเตอร์ ให้เพิ่มปุ่ม “รีเฟรช” ลงในแดชบอร์ดที่อัปเดตเรื่องราวของคุณให้สอดคล้องกับพารามิเตอร์

1. สร้างชีตใหม่ในเวิร์กบุ๊ก
2. สร้างฟิลด์ที่คำนวณในชีตใหม่ด้วยข้อมูลต่อไปนี้

> > ชื่อ: Refresh
> > 
> > เนื้อหา: "refresh"

![ฟิลด์ที่คำนวณที่ชื่อ "Refresh" และมีคำว่า “refresh”](/tableau/current/th-th/public/desktop/th-th/Img/data_stories_parameter_calcfield.png)

1. คลิกตกลงแล้วลากฟิลด์ที่คำนวณใหม่ (Refresh) ไปไว้ในชีตใหม่
2. คลิกขวาที่ฟิลด์แล้วคลิกแสดงส่วนหัวเพื่อซ่อนส่วนหัว

![เมนูสำหรับ Refresh ที่เปิดอยู่ซึ่งมีการเลือก “แสดงส่วนหัว”](/tableau/current/th-th/public/desktop/th-th/Img/data_stories_parameter_showheader.png)

1. เลือกรูปทรงของปุ่ม

![เมนูสำหรับ “เครื่องหมาย” ที่เปิดอยู่ซึ่งมีการเลือก “สี่เหลี่ยม”](/tableau/current/th-th/public/desktop/th-th/Img/data_stories_parameter_shape.png)

1. กลับไปที่แดชบอร์ด แล้วลากชีตที่มีปุ่มรีเฟรชไปไว้ในแดชบอร์ดข้างพารามิเตอร์
2. วางเมาส์เหนือปุ่ม เลือกตัวเลือกเพิ่มเติมและคลิกชื่อเพื่อซ่อนชื่อ
3. วางเมาส์เหนือปุ่มและคลิกใช้เป็นตัวกรอง

![มีการเลือกออบเจ็กต์ คลิกไอคอนตัวกรอง และเลือก “ใช้เป็นตัวกรอง”](/tableau/current/th-th/public/desktop/th-th/Img/data_stories_parameter_refreshfilter.png)

1. ปรับพารามิเตอร์แล้วคลิกปุ่มรีเฟรชใหม่ ปุ่มอัปเดตเรื่องราวของคุณให้สอดคล้องกับพารามิเตอร์