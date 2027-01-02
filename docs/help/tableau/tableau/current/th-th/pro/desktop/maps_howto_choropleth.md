---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9e4820bb9f02fb9d6922cde116b47719e89a888b438da7ce282f401be2a2edfd
title: สร้างแผนที่ที่แสดงอัตราส่วนหรือข้อมูลที่รวมใน Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/maps_howto_choropleth.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/maps_howto_choropleth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5effc1854164a2ef2568479faad76676f771e57e1f03da4985d73b4f97e7a5cb
description: Create choropleth (filled) maps that show ratio or aggregated data in Tableau.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างแผนที่ที่แสดงอัตราส่วนหรือข้อมูลที่รวมใน Tableau

คุณสามารถสร้างแผนที่ใน Tableau Desktop ที่แสดงอัตราส่วนหรือข้อมูลที่รวมได้ ซึ่งคล้ายกับตัวอย่างด้านล่าง แผนที่ชนิดนี้เรียกว่าแผนที่โคโรเพลท หรือแผนที่แถบสี

แผนที่โคโรเพลทจะดีที่สุดเมื่อแสดงอัตราส่วนหรือข้อมูลที่รวมสำหรับรูปหลายเหลี่ยม รูปหลายเหลี่ยมเหล่านี้อาจเป็นประเทศ ภูมิภาค หรือพื้นที่หรือภูมิภาคอื่นใดที่สามารถเข้ารหัสภูมิศาสตร์ใน Tableau ได้ หรือจะเป็นเขตที่กำหนดเองที่สร้างใน Tableau ก็ได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู [สร้างเขตแดนในแผนที่](https://help.tableau.com/current/pro/desktop/th-th/maps_custom_territories.htm)

![แผนที่โคโรเพลท](/tableau/current/th-th/pro/desktop/th-th/Img/choropleth_maps1.png)

หมายเหตุ: เมื่อใช้ข้อมูลแบบรวม โปรดมีความระมัดระวังในการใช้จำนวนตัวเลข จำนวนตัวเลขมักเกี่ยวข้องกับขนาดหรือจำนวนประชากรสำหรับภูมิภาคต่างๆ ตัวอย่างเช่น คุณมีแนวโน้มที่จะมีจำนวนของยอดขายที่สูงขึ้นในภูมิภาคที่มีจำนวนคนมากขึ้น

หัวข้อนี้จะแสดงให้เห็นถึงวิธีสร้างแผนที่โคโรเพลทโดยใช้ตัวอย่าง ปฏิบัติตามตัวอย่างในหัวข้อนี้เพื่อเรียนรู้วิธีการกำหนดค่าแหล่งข้อมูลของคุณ และสร้างมุมมองสำหรับแผนที่โคโรเพลท

## แหล่งข้อมูลของคุณ

ในการสร้างแผนที่โคโรเพลท แหล่งข้อมูลของคุณจะต้องมีข้อมูลประเภทต่อไปนี้:

- ค่าเชิงปริมาณหรือเชิงคุณภาพ
- ชื่อสถานที่ (หาก Tableau รู้จัก) หรือรูปหลายเหลี่ยมแบบกำหนดเอง หากต้องการข้อมูลเพิ่มเติม โปรดดู [สร้าง Tableau Maps จากไฟล์เชิงพื้นที่](https://help.tableau.com/current/pro/desktop/th-th/maps_shapefiles.htm)

ตารางต่อไปนี้เป็นส่วนย่อยของแหล่งข้อมูล countyObesity + (Obesity\_State\_County) ซึ่งรวมอยู่ใน [เวิร์กบุ๊กตัวอย่างการสร้างแผนที่โคโรเพลทใน Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) บน Tableau Public โดยจะมีคอลัมน์สำหรับรัฐ ประเทศ และเปอร์เซ็นต์การเป็นโรคอ้วน - 2012

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>สถานะ</b></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>เคาน์ตี้</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>เปอร์เซ็นต์การเป็นโรคอ้วน - 2012</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">แอละบามา</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ออทากาเคาน์ตี้</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">30.9000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">แอละบามา</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">บอดวินเคาน์ตี้</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">26.7000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">แอละบามา</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">บาร์เบอร์เคาน์ตี้</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40.8000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">แอละบามา</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">บิบบ์เคาน์ตี้</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">40.1000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">แอละบามา</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">เบลาท์เคาน์ตี้</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">32.4000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">แอละบามา</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">บัลล็อคเคาน์ตี้</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">44.5000</td></tr></tbody></table>

## บล็อกการสร้างแผนที่พื้นฐาน:

<table style="margin-left: 0;margin-right: auto; background-color: #ebebeb"><colgroup><col><col></colgroup><tbody><tr><td><b>แถบคอลัมน์</b>:</td><td><i>ลองจิจูด</i> (การวัดผลแบบต่อเนื่อง ที่กำหนดบทบาททางภูมิศาสตร์ของลองจิจูด)</td></tr><tr><td><b>แผงแถว</b>:</td><td><i>ละติจูด</i> (การวัดผลแบบต่อเนื่อง ที่กำหนดบทบาททางภูมิศาสตร์ของละติจูด)</td></tr><tr><td><b>รายละเอียด</b>:</td><td><i>หน่วยทางภูมิศาสตร์</i> อย่างน้อยหนึ่งหน่วย (มิติข้อมูลที่กำหนดบทบาททางภูมิศาสตร์)</td></tr><tr><td><b>สี</b>:</td><td><i>การวัดผล</i>หรือ<i>มิติข้อมูล</i></td></tr><tr><td><b>ประเภทของเครื่องหมาย</b>:</td><td><i>อัตโนมัติ</i>หรือ<i>แผนที่</i></td></tr></tbody></table>

## สร้างมุมมองแผนที่

หากต้องการปฏิบัติตามตัวอย่างนี้ ให้ดาวน์โหลด[เวิร์กบุ๊กตัวอย่างการสร้างแผนที่โคโรเพลทใน Tableau](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/CreateChoroplethMapsinTableauExampleWorkbook/County_Obesity_Map) จาก Tableau Public แล้วเปิดใน Tableau Desktop

1. เปิดเวิร์กชีตใหม่
2. ในแผง**ข้อมูล** ใต้โฟลเดอร์รัฐ ประเทศ ให้ดับเบิลคลิก**รัฐ**
    
    รัฐจะถูกเพิ่มไปยังรายละเอียดบนการ์ดเครื่องหมาย และลองจิจูดกับละติจูดจะถูกเพิ่มไปยังแผงคอลัมน์และแถว มุมมองแผนที่จะถูกสร้างด้วยจุดข้อมูลสำหรับแต่ละรัฐในแหล่งข้อมูลของคุณ
3. ในมุมมองแผนที่ ให้เลือกจุดข้อมูล**อะแลสกา**กับ**ฮาวาย** แล้วคลิกยกเว้นบนเคล็ดลับเครื่องมือที่แสดงขึ้น  
      
    ![ภาพระยะใกล้ของจุดข้อมูลบนแผนที่โคโรเพลธของสหรัฐอเมริกาสำหรับรัฐอลาสก้า โดยแสดงตัวเลือกที่เก็บไว้เท่านั้นหรือไม่รวม](/tableau/current/th-th/pro/desktop/th-th/Img/choropleth_maps2.png)
4. บนการ์ดเครื่องหมาย ให้กดไอคอนบนบนฟิลด์**รัฐ**เพื่อดูรายละเอียดเจาะลึกในความละเอียดที่ระดับเคาน์ตี้
    
    ตอนนี้มีจุดข้อมูลใหม่สำหรับทุกเคาน์ตี้ในแหล่งข้อมูลของคุณแล้ว
5. จากแผงข้อมูล ใต้โฟลเดอร์ countyObesity$ ให้ลาก **Percent-2012** ไปที่สีบนการ์ดเครื่องหมาย
    
    มุมมองแผนที่จะเปลี่ยนไปเป็นประเภทเครื่องหมายแผนที่แถบสี และรูปหลายเหลี่ยมจะถูกทำสีเขียว โปรดสังเกตว่าค่าเริ่มต้นของการรวมสำหรับการวัดผลเปอร์เซ็นต์-2012 จะกลายเป็นผลรวมตามค่าเริ่ม้น  
      
    ![แผนที่โคโรเพลธของสหรัฐอเมริกา พร้อมระบุเขตต่างๆ ที่แรเงาตามเปอร์เซ็นต์ของค่าผลรวม](/tableau/current/th-th/pro/desktop/th-th/Img/choropleth_maps3.png)
6. ในการ์ดเครื่องหมาย ให้คลิกขวาที่ฟิลด์**เปอร์เซ็นต์-2012** แล้วเลือกแอตทริบิวต์
    
    เนื่องจากข้อมูลในฟิลด์นี้มีรูปแบบเป็นเปอร์เซ็นต์ จึงไม่เหมาะที่จะนำไปรวมกันเป็นผลรวม
7. บนการ์ดเครื่องหมาย ให้คลิก สี จากนั้นเลือก แก้ไขสี  
      
    ![การ์ดเครื่องหมายพร้อมการตั้งค่าสำหรับสี ขนาด ป้ายกำกับ และเอฟเฟกต์สำหรับเครื่องหมาย](/tableau/current/th-th/pro/desktop/th-th/Img/choropleth_maps4.png)
8. ในกล่องโต้ตอบแก้ไขสีที่เปิดขึ้น ให้คลิกเมนูดรอปดาวน์สี แล้วเลือกสีส้ม จากนั้นคลิกตกลง
9. บนการ์ดเครื่องหมาย ให้คลิก สี แล้วคลิกดรอปดาวน์**ขอบ**ใต้เอฟเฟกต์ จากนั้นเลือกไม่มี  
      
    ![การ์ดเครื่องหมายพร้อมตัวเลือกสีขอบดังที่แสดง](/tableau/current/th-th/pro/desktop/th-th/Img/choropleth_maps5.png)

แผนที่โคโรเพลทของคุณเสร็จสมบูรณ์แล้ว มีเปอร์เซ็นต์การเป็นโรคอ้วนแสดงสำหรับรูปหลายเหลี่ยม (เคาน์ตี้) แต่ละรูปในมุมมองแผนที่  
![แผนที่โคโรเพลธของสหรัฐอเมริกาพร้อมเขตต่างๆ ที่แรเงาตามเปอร์เซ็นต์ของค่าแอตทริบิวต์](/tableau/current/th-th/pro/desktop/th-th/Img/choropleth_maps6.png)

### เพิ่มบริบทเชิงพื้นที่เพิ่มเติม

คุณสามารถเพิ่มบริบทเชิงพื้นที่เพิ่มเติม เช่น ขอบเขตของรัฐ โดยเพิ่มเลเยอร์อื่นลงในแผนที่ของคุณ

1. จาก “แผงข้อมูล” ให้ลากรัฐไปยังเวิร์กชีตแล้ววางลงในเพิ่มเลเยอร์เครื่องหมาย  
      
    ![มิติข้อมูลของรัฐลดลงไปที่ "เพิ่มเลเยอร์เครื่องหมาย”](/tableau/current/th-th/pro/desktop/th-th/Img/maps_choropleth_layer.png)  
    ตอนนี้คุณสามารถเห็นเลเยอร์ทั้งสองบนการ์ด “เครื่องหมาย” ของคุณได้แล้ว: “รัฐ” และ “ประเทศ”
2. จากเลเยอร์ “รัฐ” บนการ์ด “เครื่องหมาย” ของคุณ ให้ตั้งค่าประเภทเครื่องหมายเป็นแผนที่
3. คลิกสีแล้วลากเปอร์เซ็นต์ความทึบจาก 80% เป็น 0%  
      
    ![แผนที่โคโรเพลธของสหรัฐอเมริกา](/tableau/current/th-th/pro/desktop/th-th/Img/maps_choropleth_layer_color.png)

แผนที่ของคุณอัปเดตเพื่อแสดงขอบเขตของรัฐสำหรับบริบทเพิ่มเติมเกี่ยวกับข้อมูลเคาน์ตี้

### ข้อควรทราบเกี่ยวกับการกระจายสี

การกระจายที่คุณระบุสำหรับสีของรูปหลายเหลี่ยมจะส่งผลอย่างยิ่งต่อวิธีที่ผู้อื่นแปลความข้อมูลของคุณ ตัวอย่างเช่น แผนที่ที่คุณสร้างในส่วน[สร้างมุมมองแผนที่](#Build)ใช้ค่าเริ่มต้นของการกระจายสีของ Tableau สีจึงกระจายอย่างเท่ากันทั่วทุกค่า มุมมองแผนที่จึงมีลักษณะดังนี้:  
  
![แผนที่โคโรเพลธของสหรัฐอเมริกา](/tableau/current/th-th/pro/desktop/th-th/Img/choropleth_maps8.png)  

อย่างไรก็ตาม หากคุณเลือกที่จะกระจายค่าผ่านห้าสี (สีแบบขั้นบันไดใน Tableau) มุมมองแผนที่อาจมีลักษณะดังนี้:  
  
![แผนที่โคโรเพลธของสหรัฐอเมริกา](/tableau/current/th-th/pro/desktop/th-th/Img/choropleth_maps8.png)  

หรือถ้าคุณอยากตั้งให้แสดงเป็นควอร์ไทล์ หากคุณใช้เปอร์เซ็นไทล์ในข้อมูลของคุณ แล้วใช้สีแบบขั้นบันไดทั้งหมดสี่ขั้น ในแต่ละขั้นจะมีข้อมูล 25% และอาจมีลักษณะดังนี้:  
  
![แผนที่โคโรเพลธของสหรัฐอเมริกา](/tableau/current/th-th/pro/desktop/th-th/Img/choropleth_maps9.png)  

สังเกตได้ว่าอัตราการเป็นโรคอ้วนในภาคใต้อาจชัดกว่าส่วนอื่นๆ เมื่อคุณใช้ควอร์ไทล์

การกระจายสีที่คุณเลือกจะขึ้นอยู่กับข้อมูลที่คุณพยายามแสดง

ตัวอย่างเช่น หากคุณต้องการแสดงว่าภาคใต้มีอัตราการเป็นโรคอ้วนที่สูงกว่า คุณอาจเลือกตัวอย่างควอร์ไทล์ข้างต้น แต่ถ้าคุณต้องการแสดงว่าโดยทั่วไปแล้ว สหรัฐอเมริกามีอัตราการเป็นโรคอ้วนที่สูง คุณอาจเลือกตัวอย่างแรกซึ่งก็คือการกระจายสีอย่างเท่ากัน ไม่มีแผนที่ใดในตัวอย่างที่ผิด แค่ว่าทั้งสองบอกเล่าในแบบที่ต่างกัน

### ข้อความทราบเกี่ยวกับระดับของรายละเอียด

ระดับของรายละเอียดที่คุณระบุในแผนที่โคโรเพลทจะเป็นปัจจัยที่กำหนดรูปแบบที่คุณจะเห็นในข้อมูล หากคุณต้องการเห็นรูปแบบที่เรียบง่าย แนะนำให้ขยับเพิ่มการรวมไปยังรายละเอียดในระดับที่สูง หากคุณต้องการเจาะลึกเพื่อดูแนวโน้มที่เล็กลง แนะนำให้ขยับลดการรวมไปยังรายละเอียดในระดับที่ต่ำลง

ตัวอย่างเช่น มุมมองแผนที่ที่คุณสร้างในส่วน[สร้างมุมมองแผนที่](#Build)ผ่านการรวมที่รายละเอียดในระดับเคาน์ตี้ รายละเอียดในระดับเคาน์ตี้เป็นระดับของรายละเอียดที่ต่ำที่สุดในแหล่งข้อมูล หากเหมาะสมกับชุดข้อมูลของคุณ คุณจะสามารถรวมรายละเอียดในระดับที่สูงขึ้นได้ เช่น รัฐ

## ดูเพิ่มเติม:

[แนวคิดการแมปใน Tableau](https://help.tableau.com/current/pro/desktop/th-th/maps_build.htm)

[กำหนดบทบาททางภูมิศาสตร์](https://help.tableau.com/current/pro/desktop/th-th/maps_geographicroles.htm)

[สร้างแผนที่ที่แสดงค่าเชิงปริมาณใน Tableau](https://help.tableau.com/current/pro/desktop/th-th/maps_howto_symbol.htm)

[สร้างเขตแดนในแผนที่](https://help.tableau.com/current/pro/desktop/th-th/maps_custom_territories.htm)