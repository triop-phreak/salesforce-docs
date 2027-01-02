---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2018841b5f00dd6f0b59999864ebbe13877aafc9fa205b9b4096994da853cfcf
title: ประเภทข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/datafields_typesandroles_datatypes.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/datafields_typesandroles_datatypes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0ad3f2e3995e077a0ff63263e7a82361ae17b503abbbd19aa6786b2a8f8fe3dc
description: Understand and change field data types like integer, date, and string in Tableau.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ประเภทข้อมูล

ฟิลด์ทั้งหมดในแหล่งข้อมูลนั้นมีประเภทของข้อมูล ประเภทของข้อมูลจะสะท้อนถึงประเภทของข้อมูลที่จัดเก็บไว้ในฟิลด์นั้น เช่น จำนวนเต็ม (410) วันที่ (1/23/2025) และสตริง (“เบลเยียม”) ประเภทข้อมูลของฟิลด์นั้นจะระบุอยู่ที่แผง**ข้อมูล**ด้วยหนึ่งในไอคอนที่แสดงอยู่ด้านล่างนี้

## ไอคอนประเภทข้อมูลใน Tableau

<table style="mc-table-style: url('Resources/TableStyles/Basic-Border.css');border-left-style: solid;border-left-width: 1px;border-left-color: #000000;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-top-style: solid;border-top-width: 1px;border-top-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: auto;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">ไอคอน</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">ประเภทข้อมูล</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/th-th/Img/symbol_text.png" style="text-align: center;" alt="ค่าข้อความหรือสตริง"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ค่าข้อความ (สตริง)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/th-th/Img/symbol_date.png" style="text-align: center;" alt="ไอคอนค่าวันที่"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ค่าวันที่</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/th-th/Img/symbol_datetime.png" alt="ค่าวันที่และเวลา"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ค่าวันที่และเวลา</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/th-th/Img/symbol_number.png" style="text-align: center;" alt="ค่าตัวเลข"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ค่าที่เป็นตัวเลข (จำนวนเต็มหรือทศนิยม)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/th-th/Img/symbol_bool.png" style="text-align: center;" alt="ไอคอนบูลีนเป็นจริง"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ค่าบูลีน (ที่สัมพันธ์กันเท่านั้น)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/th-th/Img/geoicon.png" style="text-align: center;" alt="ไอคอนรูปโลกที่ระบุว่าบทบาททางภูมิศาสตร์ถูกนำไปใช้กับฟิลด์แล้ว"></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ค่าทางภูมิศาสตร์ (ใช้กับแผนที่)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/th-th/Img/symbol_imagerole.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">บทบาทภาพ (ใช้กับ URL ลิงก์รูปภาพ)</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><img src="https://help.tableau.com/current/public/desktop/th-th/Img/Schema_Viewer_Group_Cluster_Discrete_25x20.png" style="width: 25;height: 20;" alt="ไอคอนคลัสเตอร์กลุ่ม Viewer สำหรับสคีมา"></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">กลุ่มคลัสเตอร์ (ใช้กับ <a href="https://help.tableau.com/current/public/desktop/th-th/clustering.htm" target="_blank" class="xref">ค้นหาคลัสเตอร์ในข้อมูล</a>)</td></tr></tbody></table>

คุณสามารถเปลี่ยนประเภทข้อมูลของฟิลด์ ไม่ว่าจะบนหน้า **แหล่งข้อมูล** หรือในแผง **ข้อมูล** ก็ได้

## เปลี่ยนประเภทของข้อมูลสำหรับฟิลด์ในหน้าแหล่งข้อมูล

บางครั้ง Tableau ก็ตีความประเภทข้อมูลของฟิลด์ได้ไม่ถูกต้อง ตัวอย่างเช่น Tableau อาจตีความฟิลด์ที่มีวันที่ว่าเป็นข้อมูลประเภทจำนวนเต็ม แทนที่จะเป็นข้อมูลประเภทวันที่

คุณสามารถเปลี่ยนประเภทข้อมูลของฟิลด์ที่เป็นส่วนหนึ่งของแหล่งข้อมูลเดิมได้ (ตรงกันข้ามกับฟิลด์การคำนวณที่สร้างใน Tableau) ที่หน้า **แหล่งข้อมูล**

1. คลิกที่ไอคอนประเภทข้อมูลของฟิลด์ (ตามที่แสดงในตารางข้างต้น)
2. เลือกประเภทข้อมูลใหม่จากรายการดรอปดาวน์ ดังนี้
    
    ![ดรอปดาวน์ประเภทข้อมูลที่มีสตริงและตัวเลือกเริ่มต้นที่ถูกเลือก](/tableau/current/th-th/public/desktop/th-th/Img/datatype0.png)

**เคล็ดลับ**: โปรดแน่ใจว่าได้เปลี่ยนประเภทข้อมูลก่อนที่จะสร้างการแยกแล้ว มิเช่นนั้น ข้อมูลของคุณอาจจะไม่ถูกต้อง ตัวอย่างเช่น ฟิลด์จุดลอยตัวในแหล่งข้อมูลตั้งต้นนั้นถูก Tableau ตีความว่าเป็นจำนวนเต็ม และคุณได้สร้างการแยกข้อมูลก่อนที่จะแก้ไขประเภทข้อมูลของฟิลด์นั้น ผลลัพธ์ของฟิลด์จุดลอยตัวที่ได้ใน Tableau จะมีความแม่นยำน้อยลง

สำหรับข้อมูลเกี่ยวกับการเปลี่ยนประเภทข้อมูลที่หน้า แหล่งข้อมูล โปรดดูที่ [หน้าแหล่งข้อมูล](https://help.tableau.com/current/public/desktop/th-th/environment_datasource_page.htm)

## เปลี่ยนประเภทของข้อมูลสำหรับฟิลด์ในแผงข้อมูล

ในการเปลี่ยนประเภทข้อมูลในฟิลด์ในแผงข้อมูล ให้คลิกที่ไอคอนที่ด้านซ้ายของชื่อฟิลด์ และเลือกประเภทข้อมูลใหม่จากรายการดรอปดาวน์

![เมนูดรอปดาวน์แสดงประเภทข้อมูลสำหรับฟิลด์โดยเลือกสตริงไว้](/tableau/current/th-th/public/desktop/th-th/Img/datatype2.png)

## เปลี่ยนประเภทของข้อมูลสำหรับฟิลด์ในมุมมอง

ในการเปลี่ยนประเภทข้อมูลของฟิลด์ในมุมมอง ให้คลิกขวา (Control แล้วคลิกบน Mac) ที่ฟิลด์ในแผงข้อมูล เลือก เปลี่ยนประเภทข้อมูล และเลือกประเภทข้อมูลที่ถูกต้องจากรายการดรอปดาวน์

![เมนูดรอปดาวน์ที่มีการเลือกเปลี่ยนประเภทข้อมูล และเลือกสตริงและตัวเลือกย่อยเริ่มต้น](/tableau/current/th-th/public/desktop/th-th/Img/datatype1.png)

**หมายเหตุ:** บางครั้งข้อมูลในฐานข้อมูลของคุณก็มีความแม่นยำมากกว่าที่ Tableau กำหนดได้ เมื่อคุณเพิ่มค่าเหล่านี้ไปยังมุมมอง คำเตือนความถูกต้องจะปรากฏขึ้นที่มุมขวาของแถบสถานะ ดูที่ [ข้อมูลแถบสถานะ](https://help.tableau.com/current/public/desktop/th-th/environment_workspace.htm#StatusBar)

## ประเภทข้อมูลแบบผสมในข้อมูลจากไฟล์

คอลัมน์ส่วนใหญ่ในไฟล์ Microsoft Excel, Microsoft Access, หรือ CSV (ค่าที่คั่นด้วยจุลภาค) มักมีค่ามีมีประเภทข้อมูลเหมือนกันทั้งหมด (บูลีน วันที่ ตัวเลข หรือข้อความ) เมื่อคุณเชื่อมต่อกับไฟล์ Tableau จะสร้างฟิลด์ในพื้นที่ที่เหมาะสมของแผงข้อมูลให้กับแต่ละคอลัมน์ ค่าวันที่และข้อความนั้นเป็นมิติข้อมูล และตัวเลขคือการวัดผล

อย่างไรก็ตาม ไฟล์ที่คุณเชื่อมต่ออาจประกอบไปด้วยคอลัมน์ที่มีประเภทข้อมูลแบบผสม เช่น ตัวเลขและข้อมูล หรือตัวเลขและวันที่ เมื่อคุณเชื่อมต่อกับไฟล์เหล่านั้น คอลัมน์ที่มีค่าแบบผสมนั้นจะแมปไปยังฟิลด์ที่มีประเภทข้อมูลแบบเดียวใน Tableau ดังนั้น คอลัมน์ที่ประกอบไปด้วยตัวเลขและวันที่อาจถูกแมปเป็นข้อมูลประเภทตัวเลข (ทำให้กลายเป็นการวัดผล) หรืออาจถูกแมปเป็นข้อมูลประเภทวันที่ (ซึ่งในกรณีนี้ Tableau จะนับว่าเป็นมิติข้อมูล)

Tableau จะกำหนดว่าจะแมปคอลัมน์ที่มีค่าแบบผสมไปยังประเภทข้อมูลอย่างไรตามประเภทข้อมูลของ 10,000 แถวแรกในแหล่งข้อมูล Excel และ 1,024 แถวแรกในแหล่งข้อมูลไฟล์ CSV ตัวอย่างเช่น หากส่วนใหญ่ของ 10,000 แถวแรกนั้นเป็นค่าข้อความ คอลัมน์ทั้งจะถูกแมปให้ใช้ข้อมูลประเภทข้อความ

**หมายเหตุ:** เซลล์ที่ว่างเปล่าอาจทำให้เกิดคอลัมน์ที่มีค่าแบบผสมได้ เนื่องจากรูปแบบของเซลล์นั้นแตกต่างไปจากข้อความ วันที่ หรือตัวเลข

เมื่อ Tableau ระบุประเภทข้อมูลให้แก่แต่ละฟิลด์ หากค่าในฟิลด์ไม่ตรงกับประเภทข้อมูล Tableau จะจัดการกับฟิลด์นั้นด้วยหนึ่งในวิธีการที่มีมากมาย ทั้งนี้ขึ้นอยู่กับประเภทข้อมูล ตัวอย่างเช่น บางครั้ง Tableau ก็จะสร้างฟิลด์เหล่านั้นให้มีค่า Null ตามที่แสดงอยู่ในตารางต่อไปนี้

| ประเภทข้อมูลที่แมป | วิธีการจัดการข้อมูลประเภทอื่นในฟิลด์ |
| --- | --- |
| ข้อความ | วันที่และตัวเลขถูกนับว่าเป็นข้อความ ไม่ได้สร้าง Null |
| วันที่ | จะถือว่าข้อความเป็นค่า Null ตัวเลขถูกนับว่าเป็นวันที่โดยมีลำดับตัวเลขเป็น 1/1/1900 |
| ตัวเลข | จะถือว่าข้อความเป็นค่า Null วันที่ถูกนับว่าเป็นจำนวนวันตั้งแต่ 1/1/1900 |
| บูลีน | ข้อความ วันที่ และตัวเลขถูกนับว่าเป็นค่า Null |

หากการใช้ฟิลด์ที่มีคอลัมน์ที่มีค่าแบบผสมนั้นทำให้เกิดความยุ่งยากเมื่อวิเคราะห์ข้อมูล โปรดดำเนินการดังต่อไปนี้

- จัดรูปแบบเซลล์ว่างในแหล่งข้อมูลเบื้องหลังเพื่อให้ตรงกับประเภทข้อมูลของคอลัมน์
- สร้างคอลัมน์ใหม่ที่ไม่มีค่าที่ผสมกัน