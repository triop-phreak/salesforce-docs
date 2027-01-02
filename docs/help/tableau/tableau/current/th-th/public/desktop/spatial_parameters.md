---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c6650c74fec1c26c04535a6c7a6c07d7eed0f3d39fb29d45dd146fa80a633886
title: พารามิเตอร์เชิงพื้นที่และตัวดำเนินการ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/spatial_parameters.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/spatial_parameters.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a13547a6619d3b59d3e378461d87ced1e50163942093be995f32df5fd2014377
description: Create spatial parameters and use spatial operators in calculations.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# พารามิเตอร์เชิงพื้นที่และตัวดำเนินการ

## พารามิเตอร์เชิงพื้นที่

คุณสามารถสร้างพารามิเตอร์เชิงพื้นที่เพื่อใช้ในการคำนวณจากข้อมูลเชิงพื้นที่ได้ คุณสามารถโหลดพารามิเตอร์เชิงพื้นที่จากแหล่งข้อมูล หรือคุณสามารถใช้ข้อความที่รู้จักดี (WKT) เพื่อสร้างพารามิเตอร์เชิงพื้นที่ใน Tableau ได้ พารามิเตอร์เชิงพื้นที่อาจเป็นจุด รูปหลายเหลี่ยม รูปหลายเหลี่ยมหลายเหลี่ยม เส้น หรือคอลเลกชันที่เป็นเนื้อเดียวกันของประเภทเหล่านี้ ใช้พารามิเตอร์เชิงพื้นที่ได้ในลักษณะเดียวกับที่คุณใช้พารามิเตอร์อื่นๆ ใน Tableau เช่น การควบคุมพารามิเตอร์ การดำเนินการกับพารามิเตอร์ และค่าไดนามิก

ใน Tableau 25.2 คุณสามารถใช้พารามิเตอร์วิวพอร์ตแผนที่แบบไดนามิกเพื่อตั้งค่าพารามิเตอร์ค่าข้อมูลเชิงพื้นที่เป็นสี่เหลี่ยมที่เป็นวิวพอร์ตแผนที่ของคุณ ฟีเจอร์นี้ช่วยให้คุณสร้างการแสดงแผนที่เป็นภาพแบบโต้ตอบและตอบสนองได้มากขึ้น หากต้องการเรียนรู้เพิ่มเติม โปรดดู[พารามิเตอร์วิวพอร์ตแผนที่](https://help.tableau.com/current/pro/desktop/th-th/Map_Viewport_Parameters.htm)

**หมายเหตุ:** สามารถสร้างพารามิเตอร์เชิงพื้นที่ได้โดยใช้ฟิลด์จากข้อมูลเชิงพื้นที่ เช่น พิกัดละติจูดและลองจิจูดเท่านั้น ไม่สามารถสร้างโดยใช้ฟิลด์สตริงข้อความได้ ตัวอย่างเช่น ฟิลด์ประเทศคือสตริงข้อความที่มีบทบาททางภูมิศาสตร์ แต่ก็ยังคงเป็นสตริงข้อความอยู่

### สร้างพารามิเตอร์เชิงพื้นที่

หากต้องการสร้างพารามิเตอร์จากแผงข้อมูล:

1. ให้คลิกลูกศรรายการดร็อปดาวน์ที่มุมขวาบน แล้วเลือกสร้างพารามิเตอร์
    
    หรือคลิกขวาที่ฟิลด์และเลือกสร้างพารามิเตอร์  
      
    ![กล่องโต้ตอบสำหรับสร้างพารามิเตอร์](/tableau/current/th-th/public/desktop/th-th/Img/parameter_create.png)
2. ในกล่องโต้ตอบ “สร้างพารามิเตอร์” ให้ตั้งชื่อพารามิเตอร์เชิงพื้นที่ของคุณ
3. เปิดเมนูแบบดรอปดาวน์ “ประเภทข้อมูล” และเลือกเชิงพื้นที่  
      
    ![ดรอปดาวน์ “ประเภทข้อมูล” ในกล่องโต้ตอบเพื่อสร้างพารามิเตอร์โดยเน้นประเภทเชิงพื้นที่](/tableau/current/th-th/public/desktop/th-th/Img/spatialtype_parameter.png)
4. ภายใต้ค่าที่อนุญาต ให้เลือกทั้งหมดหรือรายการ  
    เลือกรายการเพื่อป้อนค่าโดยใช้ WKT หรือจากฟิลด์ สำหรับพารามิเตอร์โดเมนรายการ เราขอแนะนำให้คุณใช้ชื่อนามแฝงเมื่อตั้งชื่อพารามิเตอร์ของคุณ ตัวอย่างเช่น แทนที่จะตั้งชื่อพารามิเตอร์เชิงพื้นที่ของคุณเป็น POINT(-73.9856 40.7484079) ให้ตั้งชื่อเป็น Empire State Building การใช้ชื่อแทนนั้นจะใช้ได้เฉพาะกับพารามิเตอร์โดเมนรายการเท่านั้น
5. เปิดเมนูแบบดรอปดาวน์ถัดจากเพิ่มค่าจากและเลือกฟิลด์ คุณสามารถพิมพ์ค่า WKT ลงในกริดโดยตรงได้
6. เลือกตกลง

พารามิเตอร์เชิงพื้นที่จะปรากฏที่ด้านล่างของแผงข้อมูลภายใต้ส่วน “พารามิเตอร์”

### แสดงภาพพารามิเตอร์เชิงพื้นที่ของคุณ

เพื่อให้มองเห็นพารามิเตอร์เชิงพื้นที่ ให้ใช้พารามิเตอร์ในการคำนวณ

1. เลือก การวิเคราะห์ > สร้างฟิลด์ที่คำนวณ
2. ในเครื่องมือแก้ไขการคำนวณที่เปิดอยู่ ให้ตั้งชื่อฟิลด์ที่คำนวณ
3. ในเครื่องมือแก้ไขการคำนวณ ให้ลากพารามิเตอร์ของคุณแล้ววางลงในสูตร
4. เลือกตกลง

ระบบจะเพิ่มฟิลด์ที่คำนวณใหม่ไปยังแผงข้อมูล มี = อยู่ด้านหน้าไอคอนประเภทข้อมูลเพื่อแสดงว่าเป็นฟิลด์ที่คำนวณ ตอนนี้คุณสามารถแสดงภาพพารามิเตอร์ของคุณได้โดยวางลงบนเลเยอร์แผนที่หรือคลิกสองครั้งที่ฟิลด์

คุณสามารถเปลี่ยนค่าพารามิเตอร์ได้โดยใช้การควบคุมพารามิเตอร์ การดำเนินการพารามิเตอร์ หรือพารามิเตอร์แบบไดนามิก

### แสดงการควบคุมพารามิเตอร์เชิงพื้นที่ในการแสดงเป็นภาพ

การควบคุมพารามิเตอร์เป็นการ์ดเวิร์กชีตที่ปรับเปลี่ยนค่าพารามิเตอร์ ซึ่งจะคล้ายกับการ์ดตัวกรองในจุดที่มีการควบคุมที่ปรับเปลี่ยนมุมมอง

หากต้องการแสดงการควบคุมพารามิเตอร์เชิงพื้นที่ ให้คลิกขวา (กด Control บน Mac) ที่พารามิเตอร์ในแผงข้อมูล แล้วเลือกแสดงพารามิเตอร์  
  
![เมนูบริบทของพารามิเตอร์พร้อมตัวเลือกในการแสดงพารามิเตอร์ที่ไฮไลต์ไว้](/tableau/current/th-th/public/desktop/th-th/Img/parameter_save.png)  

การควบคุมพารามิเตอร์เชิงพื้นที่สามารถใช้ได้หลายวิธี ในการใช้การควบคุมการพิมพ์ คุณสามารถพิมพ์ WKT เพื่อตั้งค่าพารามิเตอร์ของคุณ หรือคุณสามารถพิมพ์นามแฝงของพารามิเตอร์ได้ คุณยังสามารถใช้การควบคุมแบบรายการหรือดรอปดาวน์เพื่อดูพารามิเตอร์เชิงพื้นที่ของคุณได้

หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับพารามิเตอร์และวิธีใช้ โปรดดู[สร้างพารามิเตอร์](https://help.tableau.com/current/pro/desktop/th-th/parameters_create.htm)

## ตัวดำเนินการเชิงพื้นที่

ตั้งแต่ Tableau เวอร์ชัน 24.3 ขึ้นไป คุณสามารถใช้ตัวดำเนินการเชิงพื้นที่ในการคำนวณได้

หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับฟิลด์ที่คำนวณและวิธีการสร้าง โปรดดู[สร้างฟิลด์ที่คำนวณแบบง่ายใน Tableau](https://help.tableau.com/current/pro/desktop/th-th/calculations_calculatedfields_formulas.htm)

### สร้างฟิลด์ที่คำนวณโดยใช้ตัวดำเนินการเชิงพื้นที่

1. ในเวิร์กชีตใน Tableau ให้เลือกการวิเคราะห์ > สร้างฟิลด์ที่คำนวณ
2. ในเครื่องมือแก้ไขการคำนวณที่เปิดอยู่ ให้ตั้งชื่อฟิลด์ที่คำนวณ
3. ในเครื่องมือแก้ไขการคำนวณ ให้ใช้ตัวดำเนินการเชิงพื้นที่ในสูตร
    
    ตัวอย่าง: UNION(\[Geometry\])
4. เลือกตกลง

ระบบจะเพิ่มฟิลด์ที่คำนวณลงในแผงข้อมูลที่มีไอคอน ![เครื่องหมายเท่ากับและไอคอนโลกเพื่อระบุฟิลด์ที่คำนวณเชิงพื้นที่](/tableau/current/th-th/public/desktop/th-th/Img/spatialcalculatedfieldlogo_28x15.png) อยู่หน้าไอคอนประเภทข้อมูลเพื่อระบุว่าเป็นฟิลด์ที่คำนวณ

### ตัวดำเนินการเชิงพื้นที่ที่มีอยู่ใน Tableau

#### DIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ตัวดำเนินการ</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>DIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">คำนิยาม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">คำนวณส่วนของภูมิภาคที่เหลืออยู่เมื่อภูมิภาคทั้งหมดในอาร์กิวเมนต์ที่สองถูกแยกออกจากอาร์กิวเมนต์แรกในพื้นที่ที่ทับซ้อนกัน ยกเลิกภูมิภาคจากอาร์กิวเมนต์ที่สองในพื้นที่ที่ไม่ทับซ้อนกัน</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ตัวอย่าง</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/spatialoperator_difference.png" alt="แผนภาพ Venn ที่เติมเฉพาะด้านซ้ายและไม่เติมตรงกลาง ถัดจากพื้นที่ทางภูมิศาสตร์สองแห่ง ซึ่งแสดงเฉพาะความแตกต่างระหว่างทั้งสองแห่ง"></p></td></tr></tbody></table>

#### INTERSECTION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ตัวดำเนินการ</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>INTERSECTION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">คำนิยาม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">คำนวณและส่งคืนส่วนของภูมิภาคในอาร์กิวเมนต์ที่สองที่ทับซ้อนกับภูมิภาคในอาร์กิวเมนต์แรก</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ตัวอย่าง</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/spatialoperator_intersection.png" alt=""></p></td></tr></tbody></table>

#### SYMDIFFERENCE

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ตัวดำเนินการ</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>SYMDIFFERENCE</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">คำนิยาม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">คำนวณส่วนใดๆ ของภูมิภาคจากอาร์กิวเมนต์ที่สองที่ทับซ้อนกับภูมิภาคในอาร์กิวเมนต์แรกและลบออกจากทั้งสอง ส่งคืนส่วนที่เหลือของภูมิภาคจากทั้งสองอาร์กิวเมนต์</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ตัวอย่าง</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/spatialoperator_symdifference.png" alt="แผนภาพ Venn ที่มีส่วนตรงกลางถูกละทิ้งถัดจากแผนที่ที่มีข้อมูลเชิงพื้นที่สองชุดโดยมีพื้นที่ทับซ้อนกันถูกละทิ้ง"></p></td></tr></tbody></table>

#### UNION

<table class="TableStyle-Basic-Border" style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" cellspacing="0"><colgroup><col style="width: 20%;" class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ตัวดำเนินการ</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><code>UNION</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">คำนิยาม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p><strong>การผนวกแบบเดี่ยว (พารามิเตอร์เดียว) </strong></p><p>ไวยากรณ์: <code>Union (Spatial)</code></p><ul><li><p>จุดและเส้นตรง: ส่งคืนอินพุตเดิม</p></li><li><p>รูปหลายเหลี่ยม: คำนวณการผนวกเชิงพื้นที่ โดยผนวกรูปหลายเหลี่ยมที่แตกต่างกันทั้งหมดในชุดรูปหลายเหลี่ยมให้เป็นรูปหลายเหลี่ยมขนาดใหญ่ขึ้นทุกที่ที่ทับซ้อนกัน ส่งคืนชุดรูปหลายเหลี่ยม (ซึ่งบางครั้งจะประกอบด้วยรูปหลายเหลี่ยมหนึ่งรูป)</p></li></ul><p><strong>การผนวกแบบคู่ (สองพารามิเตอร์) </strong></p><p>ไวยากรณ์: <code>Union (Spatial, Spatial)
</code></p><ul><li><p>จุดและเส้นตรง: รวมองค์ประกอบทั้งหมดของแต่ละประเภทจากพารามิเตอร์ทั้งสองรายการ</p></li><li><p>รูปหลายเหลี่ยม: ทำการผนวกเชิงพื้นที่ โดยผนวกรูปหลายเหลี่ยมทั้งหมดจากพารามิเตอร์ทั้งสองรายการให้เป็นรูปหลายเหลี่ยมขนาดใหญ่ขึ้นทุกที่ที่ทับซ้อนกัน ส่งคืนชุดรูปหลายเหลี่ยม (ซึ่งบางครั้งจะประกอบด้วยรูปหลายเหลี่ยมหนึ่งรูป)</p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ตัวอย่าง</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p><img src="https://help.tableau.com/current/public/desktop/th-th/Img/spatialoperator_union.png" alt="แผนที่รัฐวอชิงตันโดยมีเมืองต่างๆ ทั้งหมดระบุด้วยรูปหลายเหลี่ยมของตัวเองถัดจากโครงร่างของรัฐวอชิงตันหลังจากใช้ตัวดำเนินการพื้นที่สหภาพในฟิลด์ที่คำนวณแล้ว"></p></td></tr></tbody></table>