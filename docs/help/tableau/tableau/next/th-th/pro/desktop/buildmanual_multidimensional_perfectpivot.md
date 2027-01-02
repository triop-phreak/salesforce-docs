---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 77180e50058eb662e92260dd6f7a63eb0c550de4ebacbf6e43f6643e9e572d6b
title: การเปลี่ยนรูปแบบข้อมูลให้สมบูรณ์แบบ
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/th-th/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d22ca950fc406dbe36fcb49f8f768bb884ca37c4b39c2a182a3915d34e815668
description: Understand perfect pivoting to work with cube hierarchy levels across worksheet shelves.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเปลี่ยนรูปแบบข้อมูลให้สมบูรณ์แบบ

**หมายเหตุ**: ข้อมูลต่อไปนี้ใช้กับแหล่งข้อมูลหลายมิติบางรายการเท่านั้น

ใน Tableau การทำ Pivot ที่สมบูรณ์แบบหมายถึงการทำงานกับลำดับชั้นด้วยวิธีต่อไปนี้

- ใช้รายละเอียดระดับต่างๆ รวมถึงการข้ามระดับ (เช่น ประเทศและเมือง แต่ไม่ใช่รัฐ)
- การใช้ระดับของรายละเอียดต่างๆ บนชั้นวางเวิร์กชีตต่างๆ พร้อมกัน (เช่น ตระกูลผลิตภัณฑ์บนแถบคอลัมน์และสีบนแผนกผลิตภัณฑ์)
- ใช้ระดับของรายละเอียดต่างๆ ที่ไม่เป็นระเบียบ (เช่น ไตรมาสก่อนปี)

ตัวอย่างเช่น ในมุมมองต่อไปนี้ ลำดับชั้นของตลาดจะถูกแยกย่อยเพื่อแสดงระดับรัฐเป็นแถวและระดับภูมิภาคเป็นสี

![แผนภูมิแสดงกำไรตามรัฐและผลิตภัณฑ์โดยแบ่งตามตลาด](/tableau/next/th-th/pro/desktop/th-th/Img/pivot1.png)