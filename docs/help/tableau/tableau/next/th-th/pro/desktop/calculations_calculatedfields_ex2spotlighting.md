---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5953e0bb1bec0dea390467d878ef1a5cfe79455c1b703748ffd54b651a88a1ac
title: ตัวอย่าง - การสปอตไลท์โดยใช้การคำนวณ
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/pro/desktop/calculations_calculatedfields_ex2spotlighting.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/th-th/calculations_calculatedfields_ex2spotlighting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b782439651df0fcf23f234e1e5be04469ae82bd1027b3f65b3d0cb97a3d01c9e
description: Example of using a calculation to spotlight discrete thresholds, such as color-coding sales.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตัวอย่าง - การสปอตไลท์โดยใช้การคำนวณ

การสปอตไลท์คือเทคนิคสำหรับการแสดงเกณฑ์แบบแยกกันที่อิงตามค่าของการวัดผล ตัวอย่างเช่น คุณอาจต้องไฮไลต์ยอดขายด้วยสีต่างๆ เพื่อให้ยอดขายที่มากกว่า 10,000 ปรากฏเป็นสีเขียวและยอดขายที่ต่ำกว่า 10,000 ปรากฏเป็นสีแดง การคำนวณการสปอตไลท์เป็นเพียงกรณีพิเศษของการคำนวณที่ส่งผลให้เกิดการวัดผลแบบแยกกัน การวัดผลแบบแยกกันคือการคำนวณที่เป็นตัวแปรตาม (และยังเป็นการวัดผล) แต่ส่งผลให้เกิดผลลัพธ์แบบแยกกัน (ตรงข้ามกับผลลัพธ์แบบต่อเนื่อง) จึงได้ชื่อว่าการวัดผลแบบแยกกัน ตัวอย่างมีดังนี้

![กล่องโต้ตอบการคำนวณแสดงสูตรที่ใช้ฟังก์ชัน IIF เพื่อตรวจสอบว่าตรงตามเงื่อนไขหรือไม่ และส่งคืนค่าหนึ่งถ้าเป็นจริง ค่าอื่นถ้าเป็นเท็จ และค่าที่สามที่เป็นทางเลือกหรือ NULL ถ้าไม่ทราบ](/tableau/next/th-th/pro/desktop/th-th/Img/calc_spotlight1.png)

สูตรในตัวอย่างนี้กำหนดการวัดผลแบบแยกกันที่ชื่อว่าสปอตไลท์ยอดขาย การวัดผลแบบแยกกันมักปรากฏพร้อมไอคอน abc สีน้ำเงินในแผงข้อมูลเสมอ สปอตไลท์ยอดขายได้รับการจัดประเภทเป็นการวัดผลใน Tableau เนื่องจากเป็นฟังก์ชันของการวัดผลอื่น จึงเป็นการวัดผลแบบแยกกันเนื่องจากสร้างค่าแบบแยกกัน (“ดี” และ “แย่”) โดยตัวอย่างของการวัดผลที่แบ่งหมวดหมู่ซึ่งใช้งานอยู่นี้มีดังนี้

![ตารางในการแสดงเป็นภาพแสดงยอดขายสำหรับหมวดหมู่และหมวดย่อยต่างๆ ในสามกลุ่มลูกค้า ได้แก่ ผู้บริโภค องค์กร และสำนักงานที่บ้าน](/tableau/next/th-th/pro/desktop/th-th/Img/calc_spotlight2.png)

ในจุดนี้ สปอตไลท์ยอดขายจะอยู่บนสีในการ์ดเครื่องหมาย ซึ่งปรากฏพร้อมคำนำหน้า AGG เนื่องจากเป็นการคำนวณรวม โดยระบบจะกำหนดสีต่างๆ ให้กับค่าที่สูงกว่า 10,000 และต่ำกว่า 10,000