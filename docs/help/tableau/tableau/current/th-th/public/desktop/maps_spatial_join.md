---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50aee00650dfa85b803e20afa037440a19e505f817ff306f42365e7c68977c9d
title: รวมไฟล์เชิงพื้นที่ใน Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/maps_spatial_join.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/maps_spatial_join.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee33ff6caf05dbd3d70cff89d1e2a485c8b0d41829d605fff31bd5d58ceabfc6
description: Join spatial files using their geometry or with spatial calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# รวมไฟล์เชิงพื้นที่ใน Tableau

คุณสามาารถใช้ข้อมูลเชิงพื้นที่เพื่อสร้างแผนที่หรือแผนภูมิประเภทอื่นได้ใน Tableau หากคุณมีแหล่งข้อมูลเชิงพื้นที่สองชุด คุณสามารถรวมข้อมูลได้โดยใช้ฟีเจอร์เชิงพื้นที่ (ภูมิศาสตร์ หรือ เรขาคณิต) คุณสามารถรวมไฟล์เชิงพื้นที่สองไฟล์เข้าด้วยกันหรือใช้การคำนวณเชิงพื้นที่เพื่อรวมไฟล์เชิงพื้นที่ด้วยข้อมูลที่ไม่ใช่ข้อมูลเชิงพื้นที่ ซึ่งรวมถึงฟิลด์ละติจูดและลองจิจูด

Tableau รองรับการเชื่อมต่อกับแหล่งข้อมูลเชิงพื้นที่ดังต่อไปนี้

- Shapefiles
- ตาราง MapInfo
- ไฟล์ Keyhole Markup Language (KML)
- ไฟล์ GeoJSON
- ไฟล์ TopoJSON
- Esri File Geodatabases

หากคุณมี WKT (ข้อความที่รู้จักกันดี) ในไฟล์ CSV หรือ Excel คุณสามารถนำเข้าข้อมูลแล้วแปลเป็นข้อมูลเชิงพื้นที่ได้ที่หน้า “แหล่งข้อมูล” คุณยังสามารถใช้ MAKEPOINT เพื่อแปลงข้อมูลที่มีพิกัดละติจูดและลองจิจูดไปเป็นข้อมูลเชิงพื้นที่ได้ โปรดดู [สร้างข้อมูลเชิงพื้นที่โดยใช้ MAKEPOINT](https://help.tableau.com/current/public/desktop/th-th/functions_functions_spatial.htm#Create)

สำหรับข้อมูลเพิ่มเติมเกี่ยวกับประเภทของไฟล์เชิงพื้นที่ที่เชื่อมต่อได้ใน Tableau และวิธีการเชื่อมต่อข้อมูล โปรดดูตัวอย่างตัวเชื่อมต่อ [ไฟล์เชิงพื้นที่](https://help.tableau.com/current/public/desktop/th-th/examples_spatial_files.htm)

**หมายเหตุสำคัญ:** ใน Tableau 2021.3 หรือใหม่กว่า คุณสามารถสร้างการรวมเชิงพื้นที่ได้ระหว่างฟีเจอร์ จุด/รูปหลายเหลี่ยม รูปหลายเหลี่ยม/เส้น และเส้น/รูปหลายเหลี่ยม ใน Tableau เวอร์ชัน 2021.2 หรือก่อนหน้า คุณสามารถสร้างการรวมเชิงพื้นที่ได้ระหว่างจุดและรูปหลายเหลี่ยมเท่านั้น

## การรวมไฟล์เชิงพื้นที่

> [!TIP]
> 
> เคล็ดลับ: การสร้าง แก้ไข หรือดูการรวมเชิงพื้นที่ คุณต้องเปิดตารางตรรกะในแคนวาสความสัมพันธ์ก่อน ซึ่งเป็นพื้นที่ที่คุณจะเห็นเมื่อเปิดหรือสร้างแหล่งข้อมูล แล้วจึงเข้าถึงแคนวาสรวม

1. เปิด Tableau แล้วเชื่อมต่อกับแหล่งข้อมูลเชิงพื้นที่
2. เปิดแคนวาสรวมสำหรับแหล่งข้อมูลโดยดับเบิลคลิกที่ตารางบนแคนวาสเพื่อเปิดแคนวาสรวม (เลเยอร์ทางกายภาพ)
3. ด้านซ้ายบนของหน้า “แหล่งข้อมูล” ใต้ “การเชื่อมต่อ” ให้ดับเบิลคลิกที่ เพิ่ม
4. ใน “เพิ่ม” เมนู “การเชื่อมต่อ” จะปรากฏขึ้น ให้เชื่อมต่อกับข้อมูลรองของคุณ ลากแหล่งข้อมูลรองไปที่แคนวาสรวม  
    ![แผนภาพการเชื่อมต่อเชิงพื้นที่ระหว่างชุดข้อมูลเชิงพื้นที่](/tableau/current/th-th/public/desktop/th-th/Img/spatial_join1.png)

1. คลิกไอคอนการรวม
2. ในกล่องโต้ตอบ "รวม" ที่ปรากฏขึ้น ให้ทำดังนี้:

- เลือกประเภทการรวม
    
    หากต้องการข้อมูลเพิ่มเติม โปรดดู [รวมข้อมูลของคุณ](https://help.tableau.com/current/public/desktop/th-th/joining_tables.htm#jointypes)
- ใต้ แหล่งข้อมูล ให้เลือกฟิลด์เชิงพื้นที่ที่จะรวม
    
    หมายเหตุ: เรขาคณิตเป็นค่าเริ่มต้นชื่อฟิลด์สำหรับแหล่งข้อมูลเชิงพื้นที่ ยกเว้นใน SQL Server ที่ผู้ใช้สร้างชื่อฟิลด์เอง ฟิลด์เชิงพื้นที่จะมีไอคอนลูกโลก ![ไอคอนรูปโลกที่ระบุว่าบทบาททางภูมิศาสตร์ถูกนำไปใช้กับฟิลด์แล้ว](/tableau/current/th-th/public/desktop/th-th/Img/globe.png) อยู่ถัดจากฟิลด์นั้น
- สำหรับแหล่งข้อมูลรอง ให้เลือกฟิลด์อื่น หากแหล่งข้อมูลรองของคุณไม่ใช่ไฟล์เชิงพื้นที่และมีฟิลด์ละติจูดและลองจิจูด ให้เลือก สร้างการรวมการคำนวณ เป็นคำสั่งรวมข้อมูลเพื่อให้ข้อมูลของคุณใช้ได้ในการรวมเชิงพื้นที่ หากต้องการข้อมูลเพิ่มเติม โปรดดู [ฟังก์ชันเชิงพื้นที่](https://help.tableau.com/current/public/desktop/th-th/functions_functions_spatial.htm)
- คลิกที่เครื่องหมาย \= แล้วเลือก ตัดกัน จากเมนูดรอปดาวน์ คุณสามารถตัดได้เพียงฟิลด์เชิงพื้นที่สองฟิลด์
    
    ![กล่องโต้ตอบการรวม Tableau พร้อมตัวเลือกสำหรับการรวมด้านใน ด้านซ้าย ด้านขวา และด้านนอกเต็มรูปแบบ](/tableau/current/th-th/public/desktop/th-th/Img/spatial_join2.png)

4. เมื่อเสร็จสิ้น ให้ปิดกล่องโต้ตอบการรวม
    
    แผนที่จะอัปเดตเพื่อแสดงการนับการมองเห็นนกน้ำในแต่ละแหล่งน้ำ และคุณพร้อมที่จะเริ่มวิเคราะห์ข้อมูลเชิงพื้นที่ได้
    
    ![แผนที่ญี่ปุ่นซึ่งมีเฉดสีเขียวต่างๆ กัน ซึ่งแสดงถึงค่ากลางของความลาดชัน](/tableau/current/th-th/public/desktop/th-th/Img/maps_spatial_analysis.png)
    
    หากต้องการข้อมูลเพิ่มเติมในการสร้างประเภทแผนภูมิที่แตกต่างกัน โปรดดู [สร้างแผนภูมิและวิเคราะห์ข้อมูล](https://help.tableau.com/current/public/desktop/th-th/design_and_analyze.htm)

## แก้ปัญหาการรวมเชิงพื้นที่

### ข้อผิดพลาด SQL Server: เรขาคณิตเข้ากันไม่ได้กับภูมิศาสตร์

แม้ว่า SQL Server จะรองรับประเภทข้อมูลทั้งภูมิศาสตร์และเรขาคณิต แต่ Tableau รองรับเฉพาะประเภทข้อมูลภูมิศาสตร์จาก SQL Server จากฟิลด์ทางภูมิศาสตร์ต่อไปนี้ EPSG:WGS84 = 4326, EPSG:NAD83 = 4269, EPSG:ETRS89=4258 หากคุณพยายามเพิ่มฟิลด์ทางภูมิศาสตร์หรือเรขาคณิตที่แตกต่างกันจาก SQL Server ไปที่การวิเคราะห์ของคุณ จะทำให้เกิดข้อผิดพลาด

### คำสั่ง Vertex

ระบบเชิงพื้นที่ที่แตกต่างกันอาจมีคำสั่ง Vertex ต่างกัน หากไฟล์เชิงพื้นที่สองไฟล์มีคำสั่ง Vertex ต่างกัน อาจทำให้เกิดปัญหาในการวิเคราะห์ Tableau ตีความข้อมูลจำเพาะของคำสั่งตามคำสั่งของแหล่งข้อมูลเชิงพื้นที่

หากต้องการข้อมูลเพิ่มเติม โปรดดู [การรวมเชิงพื้นที่ช้าและส่งคืนผลการกลับค่าโดยใช้ KML หรือ ข้อมูลเชิงพื้นที่ SQL ที่นำเข้าจาก Shapefile หรือ GeoJSON](https://kb.tableau.com/articles/issue/spatial-join-slow-and-returns-inverted-results-using-kml-or-sql-spatial-data-imported-from-shapefile-or-geojson?lang=th-th) และ [สนับสนุนการวิเคราะห์ิเชิงพื้นที่ขั้นสูงโดยการเปลี่ยนเส้นและมุมของรูปหลายเหลี่ยมใน Tableau](https://www.tableau.com/th-th/about/blog/2018/8/supporting-advanced-spatial-analytics-changes-lines-and-polygon-edges-tableau?_ga=2.102831876.545437502.1654528953-1215196164.1596129853) ในฐานความรู้ Tableau

## ดูเพิ่มเติม:

[ไฟล์เชิงพื้นที่](https://help.tableau.com/current/public/desktop/th-th/examples_spatial_files.htm)

[รวมข้อมูลของคุณ](https://help.tableau.com/current/public/desktop/th-th/joining_tables.htm)

[สร้าง Tableau Maps จากไฟล์เชิงพื้นที่](https://help.tableau.com/current/public/desktop/th-th/maps_shapefiles.htm)

[สร้างแผนที่แกนคู่ (แบบเลเยอร์) ใน Tableau](https://help.tableau.com/current/public/desktop/th-th/maps_dualaxis.htm)