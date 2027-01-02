---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ac62c0982eb42bf814a68609a61bd43ed7e1d5e4f65ad8277a94cb9212cffa45
title: นิพจน์ระดับของรายละเอียด INCLUDE
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/calculations_calculatedfields_lod_include.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/calculations_calculatedfields_lod_include.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6dd4e4e2110dd674a4cb9cc7eb1bb9513a9a70e6917427ca2c185f76bd10f6eb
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

![แผนภูมิแท่งแสดงยอดขายเฉลี่ยต่อลูกค้าหนึ่งรายตามภูมิภาค](/tableau/current/th-th/public/desktop/th-th/Img/calculations_lod_include_ex1.png)

หากลากการวัดผล \[การขาย\] ไปยังแผงแถว ผลลัพธ์จะแสดงความแตกต่างระหว่างผลรวมยอดขาย (ในจำนวนระหว่าง $390K ถึง $700K ต่อภูมิภาค) และยอดขายเฉลี่ยต่อลูกค้าหนึ่งราย (ระหว่าง $750 ถึง $1100 ต่อภูมิภาค):

![แผนภูมิแท่งแสดงยอดขายเฉลี่ยต่อลูกค้าหนึ่งรายและยอดขายรวมตามภูมิภาค](/tableau/current/th-th/public/desktop/th-th/Img/calculations_lod_include_ex1part2.png)

## ตัวอย่างที่ 2

นิพจน์ระดับรายละเอียด INCLUDE ต่อไปนี้จะคำนวณผลรวมของยอดขายเป็นรายรัฐ:

`{ INCLUDE [State] : SUM(Sales)}`

พิมพ์การคำนวณโดยตรงบนแผงแถว แล้วเปลี่ยนการรวมเป็น AVG โดยใช้เมนูบริบทของฟิลด์ มุมมองที่เป็นผลลัพธ์จะเฉลี่ยผลรวมของยอดขายตามรัฐในหมวดหมู่ต่างๆ

![แผนภูมิแท่งแสดงยอดขายเฉลี่ยตามหมวดหมู่](/tableau/current/th-th/public/desktop/th-th/Img/calculations_lod_include_ex2a.png)

มุมมองสามารถปรับปรุงเพิ่มเติมได้โดยการเพิ่ม \[เซกเมนต์\] ลงในคอลัมน์ จากนั้นคัดลอกการคำนวณเฉพาะกิจจากแถวไปยังป้ายกำกับ (โดยใช้ Ctrl+ลาก) ในภาพด้านล่าง เราสามารถลากเซกเมนต์ไปที่สีแล้วแก้ไขสีเพื่อเอฟเฟกต์ที่สวยงาม ตอนนี้เราสามารถดูวิธีการว่าผลรวมของยอดขายเฉลี่ยต่อรัฐแตกต่างกันอย่างไรในหมวดหมู่และกลุ่มต่างๆ ได้

![แผนภูมิแท่งแสดงยอดขายเฉลี่ยตามกลุ่มลูกค้าและหมวดหมู่](/tableau/current/th-th/public/desktop/th-th/Img/calculations_lod_include_ex2.png)