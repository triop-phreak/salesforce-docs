---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e96416e27c8fa4480be1916f5757caacdb5caa58acc294129a991c4bb2a319d6
title: นิพจน์ระดับรายละเอียด FIXED
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/calculations_calculatedfields_lod_fixed.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/calculations_calculatedfields_lod_fixed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1c2032f3e973733f3394be31f5ce053da974c94f60d453f2157f8cee5c348b95
description: Use FIXED LOD expressions to compute values from specified dimensions, ignoring the view.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
  - Tableau Public
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# นิพจน์ระดับรายละเอียด FIXED

นิพจน์ระดับรายละเอียด FIXED จะคำนวณค่าโดยใช้มิติข้อมูลที่ระบุโดยไม่ต้องอ้างอิงถึงมิติข้อมูลในมุมมอง

ตัวอย่างต่อไปนี้จะสร้างขึ้นโดยใช้แหล่งข้อมูลตัวอย่าง - Superstore

## ตัวอย่างที่ 1

มุมมองต่อไปนี้จะแสดงช่วงเวลาระหว่างวันที่ซื้อครั้งแรกและการซื้อครั้งต่อมาของลูกค้า

![แผนภูมิเส้นแสดงยอดขายเฉลี่ยเมื่อเวลาผ่านไป ที่มีกล่องข้อความที่ชี้ไปยังจุดที่ชัดเจนในแผนภูมิเส้นซึ่งระบุว่า “ลูกค้ารายแรกมักจะซื้อสินค้าจำนวนมากขึ้นในช่วงแรกและจะซื้อมากขึ้นเรื่อยๆ”](/tableau/current/th-th/public/desktop/th-th/Img/calculations_lod_fixed_ex1_758x524.png)

### การดำเนินการทีละขั้นตอน

นี้คือวิธีสร้างมุมมองทางด้านบนโดยใช้แหล่งข้อมูลตัวอย่าง - Superstore ที่มาพร้อมกับ Tableau Desktop

1. สร้างฟิลด์ที่คำนวณสองฟิลด์ ได้แก่ ระดับนิพจน์ของรายละเอียด FIXED และการหักวันที่ออก
    
    <table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ชื่อ</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>สูตร</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><span class="uicontrol">วันที่ซื้อครั้งแรก</span></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">{FIXED [ชื่อลูกค้า] : MIN([วันที่สั่งซื้อ])}</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><span class="uicontrol">จำนวนวันหลังจากการซื้อครั้งแรก</span></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">DATETRUNC('วัน', [วันที่สั่งซื้อ])-DATETRUNC('วัน', [วันที่ซื้อครั้งแรก])</td></tr></tbody></table>
2. ลาก Days Since First Purchase (จำนวนวันหลังจากการซื้อครั้งแรก) จากพื้นที่การวัดผลของแผงข้อมูลไปที่พื้นที่มิติข้อมูล
    
    เพราะฟิลด์ที่คำนวณนี้ประกอบด้วยการหักออก ผลลัพธ์จึงเป็นจำนวน ดังนั้น Tableau จะกำหนดเป็นหมวดหมู่การวัดผล แต่คุณจะต้องใช้เป็นมิติข้อมูล
3. ลาก Days Since First Purchase (จำนวนวันหลังจากการซื้อครั้งแรก) ไปที่คอลัมน์
4. คลิก Days Since First Purchase (จำนวนวันหลังจากการซื้อครั้งแรก) บนคอลัมน์แล้วเลือกต่อเนื่อง
5. ลาก Sales (ยอดขาย) ไปที่แถว
6. เปลี่ยนการรวมของ Sales (ยอดขาย) บนแถวจาก SUM (ผลรวม) เป็น AVG (เฉลี่ย)
7. เพิ่มการคำนวณตารางอย่างรวดเร็วไปที่ Sales (ยอดขาย) บนแถว: Running Total (เรียกใช้ทั้งหมด)
8. ลาก First Purchase Date (วันที่ซื้อครั้งแรก) ไปที่สี
9. คลิก “+” ในฟิลด์ YEAR(First Purchase Date) (ปี(วันที่ซื้อครั้งแรก)) บนสีเพื่อเพิ่มระดับถัดไปใต้ลำดับชั้นวันที่: QUARTER(First Purchase Date) (ไตรมาส(วันที่ซื้อครั้งแรก))
    
    ![มีการวางเมาส์หนือฟิลด์ในการ์ดเครื่องหมาย ซึ่งจะมีเคล็ดลับเครื่องมือแสดงว่า “ปีที่ซื้อครั้งแรก”](/tableau/current/th-th/public/desktop/th-th/Img/calculations_lod_fixed_ex1b.png)
10. Tableau จะไม่วางทั้งสองฟิลด์ลงบนสีโดยอัตโนมัติ แต่คุณสามารถทำได้โดยการคลิกที่ไอคอนทางด้านซ้ายของฟิลด์ QUARTER(First Purchase Date) (ไตรมาส(วันที่ซื้อครั้งแรก)) แล้วเลือกสี
    
    ![เมนูแบบดรอปดาวน์ถัดจากฟิลด์ในการ์ดเครื่องหมายจะขยายออก เผยให้เห็นตัวเลือกต่างๆ จากนั้นจึงเลือก “สี”](/tableau/current/th-th/public/desktop/th-th/Img/calculations_lod_fixed_ex1c.png)
11. ลากคำอธิบายสีไว้เหนือบริเวณด้านซ้ายของมุมมอง ใต้การ์ดเครื่องหมาย
    
    ตอนนี้มุมมองของคุณควรมีลักษณะเช่นนี้
    
    ![แผนภูมิเส้นแสดงยอดขายเฉลี่ยสะสมต่อไตรมาสตั้งแต่ปี 2013 ถึง 2016](/tableau/current/th-th/public/desktop/th-th/Img/calculations_lod_fixed_ex1d.png)

การแสดงเป็นภาพจะให้ข้อมูลเชิงลึกเมื่อคุณโต้ตอบ เลือกแต่ละไตรมาสในคำอธิบายสีทางด้านซ้ายเพื่อดูว่าลูกค้าที่ซื้อในแต่ละไตรมาสที่กำหนดยังคงใช้จ่ายในไตรมาสต่อๆ ไปอย่างไร สังเกตว่าลูกค้าที่ซื้อในช่วงต้นๆ (2013) มีแนวโน้มที่จะใช้จ่ายในอัตราที่สูงขึ้น แม้จะเป็นข้อเท็จจริงที่ว่าพวกเขามีเวลามากกว่าที่จะใช้จ่ายมากขึ้น ดังนั้นเส้นสีน้ำเงิน (สำหรับปี 2013) จึงสูงกว่าบนแกน x กว่าเส้นอื่นๆ หากคุณใช้ค่าวันที่มาตรฐานบนแกน y จะทำให้สร้างมุมมองได้ง่ายกว่า แต่เส้นทั้งหมดจะไม่ได้เริ่มต้นที่พิกัดเดียวกัน ดังนั้นการเปรียบเทียบอัตราการซื้อจึงยากกว่า

คุณสามารถลาก YEAR(First Purchase Date) (ปี(การซื้อครั้งแรก)) หรือ QUARTER(First Purchase Date) (ไตรมาส(การซื้อครั้งแรก)) ออกจากสีเพื่อดูแนวโน้มรายฤดูกาลหรือรายปีได้ชัดเจนขึ้น

## ตัวอย่างที่ 2

นิพจน์ระดับรายละเอียด FIXED ต่อไปนี้จะคำนวณผลรวมของยอดขายต่อภูมิภาค:

`{FIXED [Region] : SUM([Sales])}`

ระดับของนิพจน์รายละเอียดที่มีตั้งชื่อว่า \[Sales by Region\] (ยอดขายตามภูมิภาค) นี้จะวางลงบนข้อความเพื่อแสดงยอดขายทั้งหมดต่อภูมิภาค

![ตารางแสดงผลรวมยอดขายตามรัฐในอเมริกาโดยจำแนกตามภูมิภาค](/tableau/current/th-th/public/desktop/th-th/Img/calculations_lod_fixed_states.png)

ระดับมุมมองของรายละเอียดคือ \[**Region**\] (ภูมิภาค) รวมกับ \[**State**\] (รัฐ) แต่เพราะนิพจน์ระดับรายละเอียด FIXED จะไม่พิจารณามุมมองระดับรายละเอียด การคำนวณจะใช้เฉพาะมิติข้อมูล \[**Region**\] (ภูมิภาค) เท่านั้น และดังนั้นค่าของแต่ละรัฐในแต่ละภูมิภาคจึงเหมือนกัน ดูคำอธิบายว่าทำไมจึงเป็นเช่นนั้นที่ [นิพจน์ระดับของรายละเอียดและการรวม](https://help.tableau.com/current/public/desktop/th-th/calculations_calculatedfields_lod_replication.htm)

หากมีการใช้คีย์เวิร์ด “INCLUDE” ในระดับนิพจน์รายละเอียด FIXED ค่าจะแตกต่างกันในแต่ละรัฐ เพราะ Tableau จะเพิ่มมิติข้อมูลในนิพจน์ (\[Region\]) โดยใช้มิติข้อมูลที่มีในมุมมอง (\[State\]) เพื่อกำหนดค่าสำหรับนิพจน์ ผลลัพธ์จะเป็นดังนี้

![ตารางแสดงจำนวนประชากรในแต่ละรัฐตามภูมิภาค](/tableau/current/th-th/public/desktop/th-th/Img/calculations_fixed_states_include.png)