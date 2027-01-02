---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f2d6c914d98bacb34f155c5e33450622b0049e07509ed690362bb3be540d9c26
title: ข้อมูลตำแหน่งที่ตั้งที่ Tableau สนับสนุนสำหรับการสร้างมุมมองแผนที่
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/maps_data.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/maps_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 569be7101488929f0e0fc9a0534aa545cc1e37b999b48433584336f386d717ee
description: Understand the location data Tableau supports for building map views.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ข้อมูลตำแหน่งที่ตั้งที่ Tableau สนับสนุนสำหรับการสร้างมุมมองแผนที่

Tableau สนับสนุนรหัสสนามบิน เมือง ประเทศ ภูมิภาค เขต รัฐ จังหวัดทั่วโลก และรหัสไปรษณีย์และเขตบริหารระดับสอง (เทียบเท่าเทศมณฑล) บางรายการ Tableau สนับสนุนรหัสพื้นที่ของสหรัฐฯ, พื้นที่ทางสถิติที่ยึดตามแกนกลาง (CBSA), พื้นที่ทางสถิติของเมือง (MSA), เขตรัฐสภา และรหัสไปรษณีย์ด้วยเช่นกัน นอกจากนี้ยังมีการสนับสนุนพิกัดละติจูดและลองจิจูด ตราบใดที่เป็นค่าตัวเลขทศนิยม

**หมายเหตุ:** โปรดดู[เกี่ยวกับแผนที่ของ Tableau](https://www.tableau.com/th-th/mapdata#data) บนเว็บไซต์ Tableau เพื่อดูรายการทั้งหมดของข้อมูลตำแหน่งที่ตั้งตามประเทศที่ Tableau สนับสนุน

  

## ทำอย่างไรหาก Tableau ไม่สามารถรับรู้ข้อมูลตำแหน่งที่ตั้งของคุณ

- **หาก Tableau จดจำข้อมูลตำแหน่งที่ตั้งของคุณและกำหนดบทบาททางภูมิศาสตร์โดยอัตโนมัติไปยังฟิลด์ของคุณ** (คุณจะทราบว่าสิ่งนี้เกิดขึ้นเนื่องจากจะมีไอคอนลูกโลก ![ไอคอนรูปโลกที่ระบุว่าบทบาททางภูมิศาสตร์ถูกนำไปใช้กับฟิลด์แล้ว](/tableau/current/th-th/pro/desktop/th-th/Img/geoicon.png) ถัดจากฟิลด์ในแผง**ข้อมูล**) คุณก็พร้อมที่จะสร้างมุมมองแผนที่ เพียงดับเบิลคลิกฟิลด์ทางภูมิศาสตร์เหล่านั้น คุณก็จะได้แผนที่แล้ว
- **หาก Tableau ไม่จดจำข้อมูลตำแหน่งที่ตั้งของคุณทันที** และคุณไม่สามารถสร้างมุมมองแผนที คุณจะต้องกำหนดบทบาททางภูมิศาสตร์ไปยังฟิลด์ของคุณ โปรดดูส่วน[กำหนดบทบาททางภูมิศาสตร์ให้กับฟิลด์](https://help.tableau.com/current/pro/desktop/th-th/maps_geographicroles.htm#AssignRole)เพื่อเรียนรู้วิธี
    
    **หมายเหตุ**: กระบวนการนี้จะใช้งานได้หาก Tableau สนับสนุนข้อมูลตำแหน่งที่ตั้งของคุณเท่านั้น หาก Tableau ไม่สนับสนุนข้อมูลของคุณ มีสิ่งที่คุณสามารถทำได้ในระหว่างนี้เพื่อสร้างแผนที่ข้อมูลใน Tableau
    
    - [แก้ไขชื่อตำแหน่งที่ตั้งในแหล่งข้อมูลของคุณให้ตรงกับชื่อตำแหน่งที่ตั้งของ Tableau](https://help.tableau.com/current/pro/desktop/th-th/maps_editlocation.htm)
    - [กำหนดข้อมูลการระบุพิกัดทางภูมิศาสตร์ของคุณ](https://help.tableau.com/current/pro/desktop/th-th/custom_geocoding.htm)
    - [ผสมผสานข้อมูลทางภูมิศาสตร์](https://help.tableau.com/current/pro/desktop/th-th/maps_customgeocode_ex_datablend.htm)
    - [ใช้ข้อมูลเชิงแผนที่เพื่อสร้างมุมมองแผนที่](https://help.tableau.com/current/pro/desktop/th-th/maps_shapefiles.htm)
    
    **หมายเหตุ**: การเชื่อมต่อกับข้อมูลเชิงพื้นที่มีการสนับสนุนเฉพาะบน Tableau Desktop เวอร์ชัน 10.2 และใหม่กว่าเท่านั้น

## ดูเพิ่มเติม

[เกี่ยวกับข้อมูลแผนที่ของ Tableau](https://www.tableau.com/th-th/mapdata#data)

[เกี่ยวกับพาร์ทเนอร์แผนที่ของ Tableau](https://www.tableau.com/th-th/mapdata#vendors)

## บทความอื่นๆ ในส่วนนี้