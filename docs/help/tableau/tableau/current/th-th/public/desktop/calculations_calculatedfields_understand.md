---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dc060dba30935ea7ce701be4c6561dafd56c5d6dcd1fa68435e43b0697adc16d
title: การทำความเข้าใจการคำนวณใน Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/calculations_calculatedfields_understand.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/calculations_calculatedfields_understand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d053fb8b8db726ec9f9e4a51f83eb41124194dea5d2ff75817527cca4276712b
description: Understand why and when to use calculations to create new data in Tableau.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การทำความเข้าใจการคำนวณใน Tableau

เนื้อหาชุดนี้จะแนะนำพื้นฐานความเข้าใจเกี่ยวกับการคำนวณใน Tableau ในหัวข้อนี้ คุณจะได้เรียนรู้เหตุผลและกรณีที่ควรใช้การคำนวณ

## เหตุใดจึงต้องใช้การคำนวณ

การคำนวณช่วยให้คุณสร้างข้อมูลใหม่จากข้อมูลที่มีอยู่ในแหล่งข้อมูลของคุณได้ รวมถึงทำการคำนวณกับข้อมูล ซึ่งช่วยให้คุณทำวิเคราะห์ที่ซับซ้อนและเพิ่มฟิลด์ลงในแหล่งข้อมูลได้เองอย่างรวดเร็ว

## เมื่อใดควรใช้การคำนวณ

ด่านแรกในการเรียนรู้เกี่ยวกับการคำนวณใน Tableau คือคุณต้องรู้ว่าควรใช้การคำนวณเมื่อใด คุณใช้การคำนวณได้ในหลายๆ กรณี ตัวอย่างบางส่วนอาจรวมถึง

- เพื่อแยกข้อมูลเป็นเซกเมนต์
- เพื่อแปลงชนิดข้อมูลของฟิลด์ เช่น การแปลงสตริงเป็นวันที่
- เพื่อรวมข้อมูล
- เพื่อกรองผลลัพธ์
- เพื่อคำนวณอัตราส่วน

สถานการณ์ที่พบได้ทั่วไปอาจมีดังนี้

- ข้อมูลที่คุณต้องการใช้ในการวิเคราะห์ไม่อยู่ในแหล่งข้อมูล
    
    ตัวอย่างเช่น คุณมีฟิลด์ Sales (ยอดขาย) และ Profit (กำไร) ในแหล่งข้อมูล แต่คุณต้องการคำนวณต้นทุน คุณก็สามารถ_สร้าง_ฟิลด์ Cost (ต้นทุน) ได้โดยใช้สูตรที่คล้ายกับด้านล่าง
    
    `[Sales] - [Profit]`
    
    ![สร้างฟิลด์ต้นทุนโดยใช้สูตร](/tableau/current/th-th/public/desktop/th-th/Img/calcs_understand_when2.gif)
- คุณต้องการเปลี่ยนค่าต่างๆ ในการแสดงเป็นภาพ
    
    ตัวอย่างเช่น คุณอาจต้องการคำนวณส่วนต่างกำไรของปีหนึ่งกับปีอื่น คุณก็ใช้การคำนวณตารางแบบด่วนเพื่อแสดงส่วนต่างของกำไรในการแสดงเป็นภาพได้
    
    ![สร้างการคำนวณตารางแบบด่วน](/tableau/current/th-th/public/desktop/th-th/Img/calcs_understand_when3.gif)
- คุณต้องการแบ่งหมวดหมู่ข้อมูลอย่างรวดเร็ว
    
    ตัวอย่างเช่น คุณอาจต้องการใส่สีข้อมูลในการแสดงเป็นภาพเพื่อให้เห็นว่าทำกำไรได้หรือทำกำไรไม่ได้ คุณก็สามารถสร้างฟิลด์ที่คำนวณโดยใช้การคำนวณที่คล้ายกับด้านล่าง แล้วเพิ่มไปยัง “สี” ในการ์ดเครื่องหมายได้
    
    `IF SUM([Profit]) > 0   THEN "Profitable"   ELSE "Nonprofitable"   END`
    
    ![สร้างฟิลด์ที่คำนวณใน Tableau](/tableau/current/th-th/public/desktop/th-th/Img/calcs_understand_when1.gif)

  

## บทความอื่นๆ ในส่วนนี้