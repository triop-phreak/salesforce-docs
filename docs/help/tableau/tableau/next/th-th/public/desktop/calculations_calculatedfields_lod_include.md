---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8d7357939f69cbbdd16ebc9eec8ffee24c3450d6f8a89bd602b6413ca75ff02f
title: นิพจน์ระดับของรายละเอียด INCLUDE
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/public/desktop/calculations_calculatedfields_lod_include.md
canonical_url: https://help.tableau.com/v0.0/public/desktop/th-th/calculations_calculatedfields_lod_include.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3a947c6d22b4389d76ebc9662a969ae2e00494111da7c3d1bad6609d9cf576b9
description: Use INCLUDE LOD expressions to compute at a finer level and re-aggregate in the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# นิพจน์ระดับของรายละเอียด INCLUDE

นิพจน์ระดับรายละเอียด INCLUDE จะคำนวณค่าต่างๆ โดยใช้มิติข้อมูลที่ระบุนอกเหนือจากมิติข้อมูลใดก็ตามที่อยู่ในมุมมองด้วย

นิพจน์ระดับรายละเอียด INCLUDE อาจมีประโยชน์เมื่อคุณต้องการคำนวณในระดับรายละเอียดที่ละเอียดในฐานข้อมูล จากนั้นจึงรวมผลลัพธ์ใหม่อีกครั้งและแสดงข้อมูลที่ระดับรายละเอียดที่หยาบกว่าในมุมมองของคุณ ฟิลด์ที่แสดงตามนิพจน์ระดับรายละเอียด INCLUDE จะเปลี่ยนไปเมื่อคุณเพิ่มหรือลบมิติข้อมูลออกจากมุมมอง

## ตัวอย่างที่ 1

นิพจน์ระดับรายละเอียด INCLUDE ต่อไปนี้จะคำนวณยอดขายทั้งหมดต่อลูกค้าหนึ่งราย

`{ INCLUDE [Customer Name] : SUM([Sales]) }`

เมื่อมีการวางการคำนวณไว้ในแผงแถว โดยรวมเป็น AVG และมีการวางมิติข้อมูล \[ภูมิภาค\] ในแถบคอลัมน์ มุมมองจะแสดงยอดขายของลูกค้าหนึ่งรายโดยเฉลี่ยต่อภูมิภาค:

![แผนภูมิแท่งแสดงยอดขายเฉลี่ยต่อลูกค้าหนึ่งรายตามภูมิภาค](/tableau/next/th-th/public/desktop/th-th/Img/calculations_lod_include_ex1.png)

หากลากการวัดผล \[การขาย\] ไปยังแผงแถว ผลลัพธ์จะแสดงความแตกต่างระหว่างผลรวมยอดขาย (ในจำนวนระหว่าง $390K ถึง $700K ต่อภูมิภาค) และยอดขายเฉลี่ยต่อลูกค้าหนึ่งราย (ระหว่าง $750 ถึง $1100 ต่อภูมิภาค):

![แผนภูมิแท่งแสดงยอดขายเฉลี่ยต่อลูกค้าหนึ่งรายและยอดขายรวมตามภูมิภาค](/tableau/next/th-th/public/desktop/th-th/Img/calculations_lod_include_ex1part2.png)

## ตัวอย่างที่ 2

นิพจน์ระดับรายละเอียด INCLUDE ต่อไปนี้จะคำนวณผลรวมของยอดขายเป็นรายรัฐ:

`{ INCLUDE [State] : SUM(Sales)}`

พิมพ์การคำนวณโดยตรงบนแผงแถว แล้วเปลี่ยนการรวมเป็น AVG โดยใช้เมนูบริบทของฟิลด์ มุมมองที่เป็นผลลัพธ์จะเฉลี่ยผลรวมของยอดขายตามรัฐในหมวดหมู่ต่างๆ

![แผนภูมิแท่งแสดงยอดขายเฉลี่ยตามหมวดหมู่](/tableau/next/th-th/public/desktop/th-th/Img/calculations_lod_include_ex2a.png)

มุมมองสามารถปรับปรุงเพิ่มเติมได้โดยการเพิ่ม \[เซกเมนต์\] ลงในคอลัมน์ จากนั้นคัดลอกการคำนวณเฉพาะกิจจากแถวไปยังป้ายกำกับ (โดยใช้ Ctrl+ลาก) ในภาพด้านล่าง เราสามารถลากเซกเมนต์ไปที่สีแล้วแก้ไขสีเพื่อเอฟเฟกต์ที่สวยงาม ตอนนี้เราสามารถดูวิธีการว่าผลรวมของยอดขายเฉลี่ยต่อรัฐแตกต่างกันอย่างไรในหมวดหมู่และกลุ่มต่างๆ ได้

![แผนภูมิแท่งแสดงยอดขายเฉลี่ยตามกลุ่มลูกค้าและหมวดหมู่](/tableau/next/th-th/public/desktop/th-th/Img/calculations_lod_include_ex2.png)