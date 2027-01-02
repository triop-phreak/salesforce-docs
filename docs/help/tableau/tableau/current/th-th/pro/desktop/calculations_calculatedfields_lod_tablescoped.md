---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ba7e3cc05dcdd2177c08eca294529efc2d2dbae33ccbffd2e5caed734c03fca
title: นิพจน์ระดับของรายละเอียดระดับตาราง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/calculations_calculatedfields_lod_tablescoped.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/calculations_calculatedfields_lod_tablescoped.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f44b6d66da77ca409bc2f15425d52692c86197ee32ebed40e85bcacfbdb693ec
description: Understand table-scoped LOD expressions that compute across the whole table without scoping keywords.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# นิพจน์ระดับของรายละเอียดระดับตาราง

เราสามารถกำหนดนิพจน์ระดับรายละเอียดที่ระดับตารางได้โดยไม่ต้องใช้คีย์เวิร์ดที่กำหนดขอบเขตใดๆ ตัวอย่างเช่น นิพจน์ต่อไปนี้จะส่งกลับค่าวันที่สั่งซื้อขั้นต่ำ (เร็วที่สุด) สำหรับทั้งตาราง:

`{MIN([Order Date])}`

ซึ่งเทียบเท่ากับนิพจน์ระดับรายละเอียด FIXED ที่ไม่มีการประกาศมิติข้อมูล:

`{FIXED : MIN([Order Date])}`