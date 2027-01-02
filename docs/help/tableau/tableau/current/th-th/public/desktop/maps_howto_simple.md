---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cf9296a85f63b52ff0433a43344eaf0e154bb5f00282a905b11ddcab45f21144
title: สร้างแผนที่อย่างง่าย
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/maps_howto_simple.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/maps_howto_simple.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c448ef6f5900b388d15e9670613cd3e4eb389625ea91bfd239589b3019c0d882
description: Build a simple point, filled, or density map for geographic analysis.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างแผนที่อย่างง่าย

คุณสามารถสร้างแผนที่สำหรับการวิเคราะห์ทางภูมิศาสตร์ใน Tableau ได้หลายประเภท หากคุณเพิ่งเริ่มใช้แผนที่ หรือเพียงแค่ต้องการใช้ประโยชน์จากความสามารถในการแมปที่ Tableau มีมาให้ คุณสามารถสร้างแผนที่แบบจุดหรือแบบระบายเต็มพื้นที่ (รูปหลายเหลี่ยม) อย่างง่ายซึ่งคล้ายกับตัวอย่างด้านล่างได้

**ข้อกำหนดเบื้องต้น**: หากต้องการสร้างแผนที่อย่างง่าย แหล่งข้อมูลจะต้องมีข้อมูลตำแหน่ง (เช่น ชื่อตำแหน่ง หรือพิกัดละติจูดและลองจิจูด) หากแหล่งข้อมูลของคุณไม่มีข้อมูลตำแหน่ง โปรดดูส่วน[ข้อมูลแผนที่](https://help.tableau.com/current/public/desktop/th-th/maps_data.htm)เพื่อจะได้ทราบวิธีการเชื่อมต่อข้อมูลตำแหน่ง

<table><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/th-th/Img/maps_simple6.png" alt="แผนที่จุดของสหรัฐอเมริกาพร้อมข้อมูลการขายแยกตามรัฐที่เข้ารหัสในขนาดเครื่องหมาย"></td><td><img src="https://help.tableau.com/current/public/desktop/th-th/Img/maps_simple5.png" alt="แผนที่สหรัฐอเมริกาแบบเรียบง่าย"></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td></tr></tbody></table>

หัวข้อนี้จะแสดงวิธีสร้างแผนที่ง่ายๆ โดยใช้ตัวอย่าง ในการปฏิบัติตามตัวอย่างด้านล่าง ให้เปิด Tableau Desktop และเชื่อมต่อแหล่งข้อมูล**ตัวอย่าง - Superstore** ที่มาพร้อมกับ Tableau

## สร้างแผนที่แบบจุดอย่างง่าย

1. ไปยังเวิร์กชีต
2. ในแผง**ข้อมูล** ให้เปิดโฟลเดอร์ "ตำแหน่ง" และดับเบิลคลิกที่รัฐ
    
    มุมมองแผนที่จะถูกสร้างขึ้นโดยอัตโนมัติเนื่องจากฟิลด์ "รัฐ" เป็นฟิลด์ข้อมูลทางภูมิศาสตร์ หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับฟิลด์ข้อมูลทางภูมิศาสตร์และวิธีการสร้าง โปรดดู[กำหนดบทบาททางภูมิศาสตร์ให้กับฟิลด์](https://help.tableau.com/current/public/desktop/th-th/maps_geographicroles.htm#AssignRole)
    
    ![แผนที่แบบจุดอย่างง่าย](/tableau/current/th-th/public/desktop/th-th/Img/maps_simple1.png)
3. จากตารางคำสั่งในแผงข้อมูล ให้ลาก**ยอดขาย**ไปยัง**ขนาด**บนการ์ดเครื่องหมาย
    
    จุดข้อมูลบนแผนที่จะเกิดการอัปเดตเพื่อแสดงยอดขายอย่างเป็นสัดส่วน
    
    ![แผนที่จุดของสหรัฐอเมริกาพร้อมข้อมูลการขายแยกตามรัฐที่เข้ารหัสในขนาดเครื่องหมาย](/tableau/current/th-th/public/desktop/th-th/Img/maps_simple2.png)
4. เลือก**แผนที่** > **เลเยอร์พื้นหลัง**
5. ในแผง "พื้นหลัง" ให้คลิกรายการดรอปดาวน์สไตล์แล้วเลือกปกติ
6. ด้านใต้เลเยอร์แผนที่พื้นหลัง ให้ลบชื่อประเทศ/ภูมิภาค แผนที่พื้นหลังจะอัปเดตด้วยการตั้งค่าใหม่  
    ![แผนที่จุดของสหรัฐอเมริกาพร้อมข้อมูลการขายแยกตามรัฐที่เข้ารหัสในขนาดเครื่องหมายและแสดงแผงเลเยอร์พื้นหลัง](/tableau/current/th-th/public/desktop/th-th/Img/maps_simple7.png)

## สร้างแผนที่แบบระบายเต็มพื้นที่ (รูปหลายเหลี่ยม) อย่างง่าย

1. ไปที่เวิร์กชีตใหม่
2. ในแผง**ข้อมูล** ให้เปิดโฟลเดอร์ "ตำแหน่ง" และดับเบิลคลิกที่**รัฐ**
    
    มุมมองแผนที่จะถูกสร้างขึ้นโดยอัตโนมัติ
    
    ![แผนที่แบบจุดอย่างง่าย](/tableau/current/th-th/public/desktop/th-th/Img/maps_simple1.png)
3. บนการ์ดเครื่องหมาย ให้คลิกดรอปดาวน์ประเภทของเครื่องหมาย แล้วเลือก**แผนที่**
    
    ![เมนูดรอปดาวน์ประเภทเครื่องหมาย](/tableau/current/th-th/public/desktop/th-th/Img/maps_simple3.png)
    
    แผนที่จะอัปเดตเป็นแผนที่แบบระบายเต็มพื้นที่ (รูปหลายเหลี่ยม)
    
    ![แผนที่สหรัฐอเมริกาแสดงเขตแดนของแต่ละรัฐ](/tableau/current/th-th/public/desktop/th-th/Img/maps_simple4.png)
4. จากตารางคำสั่งในแผงข้อมูล ให้ลาก**ยอดขาย**ไปยัง**สี**บนการ์ดเครื่องหมาย
    
    รูปหลายเหลี่ยมบนแผนที่จะเกิดการอัปเดตเพื่อแสดงยอดขายโดยใช้สี
    
    ![แผนที่สหรัฐอเมริกาแบบเรียบง่าย](/tableau/current/th-th/public/desktop/th-th/Img/maps_simple5.png)

## สร้างฮีตแมป (แผนที่ความหนาแน่น)

ฮีตแมปซึ่งเป็นที่รู้จักกันในชื่อ แผนที่ความหนาแน่น ช่วยให้คุณระบุตำแหน่งที่มีจุดข้อมูลจำนวนมากหรือน้อย ฮีตแมปจะมีประสิทธิภาพสูงสุด เมื่อทำงานกับชุดข้อมูลที่มีจุดข้อมูลจำนวนมากซึ่งมีการทับซ้อนกันหลายครั้งระหว่างเครื่องหมายบนแผนที่

หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับฮีตแมปและทราบวิธีสร้างและปรับแต่งแผนที่ โปรดดู[สร้างฮีตแมปที่แสดงแนวโน้มหรือความหนาแน่นใน Tableau](https://help.tableau.com/current/public/desktop/th-th/maps_howto_heatmap.htm)

ในการปฏิบัติตามตัวอย่างนี้ ให้ดาวน์โหลด [เวิร์กบุ๊กตัวอย่าง heatmap\_taxi\_howto](https://www.google.com/url?q=https://help.tableau.com/current/pro/desktop/th-th/maps_howto_heatmap.htm&sa=D&source=docs&ust=1657929968647155&usg=AOvVaw0qszl8KpilOoxnzWI1M3Ag) (คลิกดาวน์โหลดที่มุมบนขวา) แล้วเปิดใน Tableau Desktop

1. ไปที่เวิร์กชีตใหม่
2. จากแผงข้อมูล ให้ลากทั้ง Pickup Latitude (ละติจูดของจุดขึ้นรถ) และ Pickup Longitude (ลองติจูดของจุดขึ้นรถ) ไปบนแคนวาส

มุมมองแผนที่จะถูกสร้างขึ้นโดยอัตโนมัติ  
![แผนที่เมืองนิวยอร์กพร้อมจุดสีน้ำเงินจุดเดียวแสดงจุดรับรถแท็กซี่](/tableau/current/th-th/public/desktop/th-th/Img/maps_simple10.png)

หมายเหตุ: เนื่องจาก Tableau กำลังหาค่าเฉลี่ยละติจูดและลองจิจูดของข้อมูล บนแคนวาสจึงมีเพียงเครื่องหมายเดียว โดยจะอัปเดตเมื่อคุณเพิ่มการวัดผล

1. ลากฟิลด์การวัดผล เช่น ID ไปยังรายละเอียดบนการ์ดเครื่องหมาย
2. บนการ์ด “เครื่องหมาย” ให้คลิกดรอปดาวน์ "ประเภทของเครื่องหมาย" แล้วเลือกความหนาแน่น  
    ![เมนูดรอปดาวน์ประเภทเครื่องหมาย](/tableau/current/th-th/public/desktop/th-th/Img/maps_simple3.png)

เครื่องหมายจะอัปเดตบนแผนที่เพื่อแสดงความเข้มข้นของจุดขึ้นรถแท็กซี่ต่อตำแหน่ง .

สีที่เข้มกว่าแสดงถึงตำแหน่งที่มีจุดขึ้นรถมากกว่า และสีที่อ่อนกว่าหมายถึงตำแหน่งที่มีจุดขึ้นรถน้อยกว่า  
![แผนที่ความหนาแน่นของจุดรับรถแท็กซี่ในนิวยอร์กซิตี้](/tableau/current/th-th/public/desktop/th-th/Img/maps_simple9.png)

## ดูเพิ่มเติม:

[แนวคิดการแมปใน Tableau](https://help.tableau.com/current/public/desktop/th-th/maps_build.htm)

[สร้างแผนที่ใน Tableau](https://help.tableau.com/current/public/desktop/th-th/maps_build2.htm)

[ปรับแต่งรูปลักษณ์ของแผนที่ของคุณ](https://help.tableau.com/current/public/desktop/th-th/maps_options.htm)