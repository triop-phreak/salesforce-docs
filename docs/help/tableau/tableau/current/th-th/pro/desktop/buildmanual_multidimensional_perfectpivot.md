---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67355a6021c724071c14f06c0972ff6fc5ee1f3eb50820b5a5e61556b63bcb66
title: การเปลี่ยนรูปแบบข้อมูลให้สมบูรณ์แบบ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/buildmanual_multidimensional_perfectpivot.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/buildmanual_multidimensional_perfectpivot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57842f9a835d985e024763a65c2656f33b2ad9e8af340da55ef12471c7211fd5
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

![แผนภูมิแสดงกำไรตามรัฐและผลิตภัณฑ์โดยแบ่งตามตลาด](/tableau/current/th-th/pro/desktop/th-th/Img/pivot1.png)