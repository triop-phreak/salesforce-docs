---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6f3620bbbeb6bd9fb957f5d45411c22ac5f2523d3bd6b42e95e463a3fd52ad78
title: ตัวกรองและนิพจน์ระดับของรายละเอียด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/calculations_calculatedfields_lod_filters.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/calculations_calculatedfields_lod_filters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e93a423368e29975718f4f81af723b1cb81a7f0311d7d7b23866af3e047b6d76
description: Understand where Level of Detail expressions are evaluated in Tableau's order of filters.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตัวกรองและนิพจน์ระดับของรายละเอียด

มีตัวกรองหลายประเภทใน Tableau โดยจะได้รับการดำเนินการตามลำดับต่อไปนี้จากบนลงล่าง

![รายชื่อประเภทตัวกรองประกอบไปด้วยตัวกรองยกเว้น แหล่งข้อมูล บริบท มิติข้อมูล การวัดผล และการคำนวณตาราง ](/tableau/current/th-th/pro/desktop/th-th/Img/calculations_lod_filters.png)

ข้อความทางด้านขวาจะแสดงว่านิพจน์ระดับของรายละเอียดได้รับการประเมินในลำดับนี้ที่จุดใด

ตัวกรองการแยกข้อมูล (สีส้ม) จะมีความเกี่ยวข้องเฉพาะเมื่อคุณสร้างการแยกข้อมูล Tableau จากแหล่งข้อมูล ตัวกรองการคำนวณตาราง (สีน้ำเงินเข้ม) จะถูกนำไปใช้หลังจากดำเนินการคำนวณแล้ว จึงมีการซ่อนเครื่องหมายโดยไม่กรองข้อมูลเบื้องหลังที่ใช้ในการคำนวณออก

หากคุณคุ้นเคยกับ SQL คุณสามารถมองว่าตัวกรองการวัดผลเท่ากับคำสั่ง HAVING ในการค้นหาได้ ส่วนตัวกรองมิติข้อมูลจะเทียบเท่ากับคำสั่ง WHERE

การคำนวณ FIXED จะถูกนำไปใช้ก่อนตัวกรองมิติข้อมูล หากคุณไม่เลื่อนระดับฟิลด์บนแผงตัวกรองของคุณเป็น[ใช้ตัวกรองบริบท](https://help.tableau.com/current/pro/desktop/th-th/filtering_context.htm) ฟิลด์เหล่านั้นก็จะถูกละเว้น ตัวอย่างเช่น พิจารณาว่าคุณมีการคำนวณต่อไปนี้ในแถบหรือแผงหนึ่งในมุมมอง และมี \[รัฐ\] ในแถบหรือแผงอื่น:

`SUM([Sales]) / ATTR({FIXED : SUM([Sales])})`

การคำนวณนี้จะให้ค่าอัตราส่วนยอดขายของรัฐต่อยอดขายทั้งหมด

จากนั้น หากคุณใส่ \[รัฐ\] บนแผงตัวกรองเพื่อซ่อนรัฐบางส่วน ตัวกรองจะมีผลกับตัวเศษในการคำนวณเท่านั้น เนื่องจากตัวส่วนเป็นนิพจน์ระดับของรายละเอียด FIXED ตัวส่วนจึงจะหารยอดขายสำหรับรัฐที่ยังคงอยู่ในมุมมองกับยอดขายรวมของทุกรัฐ รวมถึงยอดขายที่ถูกกรองออกจากมุมมองด้วย

จะมีการพิจารณาใช้นิพจน์ระดับของรายละเอียด INCLUDE และ EXCLUDE หลังตัวกรองมิติข้อมูล ดังนั้น หากคุณต้องการให้มีการนำตัวกรองไปใช้กับนิพจน์ระดับของรายละเอียด FIXED แต่ไม่ต้องการใช้ตัวกรองบริบท ให้ลองเขียนใหม่เป็นนิพจน์ INCLUDE หรือ EXCLUDE