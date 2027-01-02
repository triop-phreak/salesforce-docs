---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b2ca90521124a5d75e3147859c99a4a0d892bf66c25fc198f5a19fb5bfde872
title: การทำความเข้าใจการคำนวณใน Tableau
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/public/desktop/calculations_calculatedfields_understand.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/th-th/calculations_calculatedfields_understand.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a8505a03d1ef2165662315f596c3fa00b0de87b08e2f7c9535bd025aff29199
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
    
    ![สร้างฟิลด์ต้นทุนโดยใช้สูตร](/tableau/next/th-th/public/desktop/th-th/Img/calcs_understand_when2.gif)
- คุณต้องการเปลี่ยนค่าต่างๆ ในการแสดงเป็นภาพ
    
    ตัวอย่างเช่น คุณอาจต้องการคำนวณส่วนต่างกำไรของปีหนึ่งกับปีอื่น คุณก็ใช้การคำนวณตารางแบบด่วนเพื่อแสดงส่วนต่างของกำไรในการแสดงเป็นภาพได้
    
    ![สร้างการคำนวณตารางแบบด่วน](/tableau/next/th-th/public/desktop/th-th/Img/calcs_understand_when3.gif)
- คุณต้องการแบ่งหมวดหมู่ข้อมูลอย่างรวดเร็ว
    
    ตัวอย่างเช่น คุณอาจต้องการใส่สีข้อมูลในการแสดงเป็นภาพเพื่อให้เห็นว่าทำกำไรได้หรือทำกำไรไม่ได้ คุณก็สามารถสร้างฟิลด์ที่คำนวณโดยใช้การคำนวณที่คล้ายกับด้านล่าง แล้วเพิ่มไปยัง “สี” ในการ์ดเครื่องหมายได้
    
    `IF SUM([Profit]) > 0   THEN "Profitable"   ELSE "Nonprofitable"   END`
    
    ![สร้างฟิลด์ที่คำนวณใน Tableau](/tableau/next/th-th/public/desktop/th-th/Img/calcs_understand_when1.gif)

  

## บทความอื่นๆ ในส่วนนี้