---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0ab5311e1cde6d53c3658857817a1a19894a00aed9dba1331ce92ea498eb03f5
title: สร้างการพยากรณ์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/forecast_create.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/forecast_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 237359101f966b2d8fcc21306305255af4c2c24f050de8e2e69a10e278405c8c
description: Create a forecast in a view using a date dimension and a measure.
products:
  - Tableau Desktop
  - Tableau Public
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สร้างการพยากรณ์

หากต้องการสร้างการพยากรณ์ มุมมองของคุณต้องมีการใช้งานอย่างน้อยหนึ่งมิติข้อมูลวันที่และหนึ่งการวัดผล

หากต้องการเปิดการพยากรณ์ ให้คลิกขวา (กด Ctrl แล้วคลิกบน Mac) ที่การแสดงผล แล้วเลือกการพยากรณ์ >แสดงการพยากรณ์ หรือเลือกการวิเคราะห์ >การพยากรณ์ >แสดงการพยากรณ์

แต่ละตัวอย่างต่อไปนี้ระบุโครงสร้างซึ่งรองรับการสร้างการพยากรณ์

- ฟิลด์ที่คุณต้องการพยากรณ์อยู่บนแถบแถว และฟิลด์วันที่แบบต่อเนื่องอยู่บนแถบคอลัมน์
- ฟิลด์ที่คุณต้องการพยากรณ์อยู่บนแถบคอลัมน์ และฟิลด์วันที่แบบต่อเนื่องอยู่บนแถบแถว
- ฟิลด์ที่คุณต้องการพยากรณ์อยู่บนแถบแถวหรือคอมลัมน์ และวันที่แบบแยกกันอยู่บนแถบแถวหรือคอลัมน์ ระดับวันที่รวมอย่างน้อยหนึ่งระดับต้องเป็น “ปี”
- ฟิลด์ที่คุณต้องการพยากรณ์อยู่บนการ์ดเครื่องหมาย และเซ็ตวันที่แบบต่อเนื่องหรือวันที่แบบแยกกันจะอยู่บนแถว คอลัมน์ หรือเครื่องหมาย

**หมายเหตุ**: คุณยังสามารถสร้างการพยากรณ์เมื่อมิติข้อมูลวันที่ไม่ปรากฏหากมีมิติข้อมูลในมุมมองที่มีค่าจำนวนเต็ม โปรดดู[การพยากรณ์เมื่อไม่มีวันที่ในมุมมอง](https://help.tableau.com/current/public/desktop/th-th/forecast_no_date.htm)

เมื่อเปิดการพยากรณ์ Tableau จะแสดงค่าในอนาคตโดยประมาณของการวัดผล เพิ่มเติมจากค่าจริงในอดีต ค่าโดยประมาณปรากฏขึ้นตามค่าเริ่มต้นในเฉดสีที่อ่อนกว่าสีที่ใช้สำหรับข้อมูลในอดีต

![แผนภูมิเส้นแสดงแนวโน้มยอดขายตั้งแต่ปี 2011 ถึง 2016](/tableau/current/th-th/public/desktop/th-th/Img/forecast.png)

## ช่วงการคาดการณ์

พื้นที่แรเงาในรูปภาพข้างต้นแสดงช่วงการคาดการณ์ 95% สำหรับการพยากรณ์ นั่นคือ โมเดลได้กำหนดว่ามีโอกาส 95% ที่มูลค่าการขายจะอยู่ภายในพื้นที่แรเงาสำหรับระยะเวลาคาดการณ์ คุณสามารถกำหนดค่าเปอร์เซ็นไทล์ระดับความมั่นใจสำหรับแถบการคาดการณ์หรือไม่ก็แถบการคาดการณ์ที่รวมอยู่ในการพยากรณ์ โดยใช้การตั้งค่าแสดงการช่วงการคาดการณ์ในกล่องโต้ตอบ “ตัวเลือกการพยากรณ์” ดังนี้

![เมนูดรอปดาวน์พร้อมตัวเลือกสำหรับช่วงการคาดการณ์: 90%, 95% และ 99%](/tableau/current/th-th/public/desktop/th-th/Img/forecast_prediction_intervals.png)

ล้างช่องทำเครื่องหมายหากคุณไม่ต้องการแสดงแถบการคาดการณ์ในการพยากรณ์ หากต้องการตั้งค่าช่วงการคาดการณ์ ให้เลือกค่าใดค่าหนึ่งหรือป้อนค่าแบบกำหนดเอง ยิ่งคุณตั้งค่าเปอร์เซ็นไทล์สำหรับระดับความมั่นใจน้อยเท่าไร แถบการคาดการณ์ยิ่งแคบลงเท่านั้น

ช่วงการคาดการณ์ของคุณจะปรากฏเช่นไรขึ้นอยู่กับประเภทเครื่องหมายของเครื่องหมายการพยากรณ์ ดังนี้

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><b>ประเภทเครื่องหมายการพยากรณ์</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><b>ช่วงการคาดการณ์ปรากฏโดยใช้</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">เส้น</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">แถบ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">รูปทรง สี่เหลี่ยม วงกลม แผนภูมิแท่ง หรือแผนภูมิวงกลม</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">วิสเกอร์</td></tr></tbody></table>

ในตัวอย่างต่อไปนี้ จะระบุข้อมูลการพยากรณ์ด้วยวงกลมเฉดสีอ่อน และจะระบุช่วงการคาดการณ์ด้วยเส้นที่สิ้นสุดด้วยวิสเกอร์ ดังนี้

![แผนภาพการกระจายแสดงกำไรตามยอดขายในปีงบประมาณ 2010 ถึง 2015](/tableau/current/th-th/public/desktop/th-th/Img/forecast_scatterplot.png)

## ปรับปรุงการพยากรณ์

สำหรับค่าการพยากรณ์แต่ละค่า พิจารณาคุณภาพหรือความแม่นยำของการพยากรณ์โดยการลากกรณีอื่นๆ ของการวัดผลการพยากรณ์จากแผงข้อมูลไปยังแถบ “ข้อมูล” บนการ์ดเครื่องหมาย จากนั้นหลังจากคลิกขวาที่ฟิลด์เพื่อเปิดเมนูเนื้อหา ให้เลือกตัวเลือกใดตัวเลือกหนึ่งดังต่อไปนี้

![เมนูดรอปดาวน์ที่แสดงตัวเลือกสำหรับการแก้ไขสูตรการคาดการณ์ การดูผลลัพธ์การคาดการณ์ และการควบคุมเคล็ดลับเครื่องมือ](/tableau/current/th-th/public/desktop/th-th/Img/ForecastEnhance2.png)

หากต้องการคำอธิบายตัวเลือกเหล่านี้ โปรดดู[ผลลัพธ์ฟิลด์การพยากรณ์](https://help.tableau.com/current/public/desktop/th-th/forecast_field_results.htm)

คุณสามารถทำกระบวนการซ้ำเพื่อเพิ่มประเภทผลลัพธ์เพิ่มเติมสำหรับค่าการพยากรณ์แต่ละค่า ดูข้อมูลการเปลี่ยนประเภทผลลัพธ์ที่ประเภท "การเปลี่ยนพยากรณ์ผลลัพธ์ในฟิลด์" ใน[ผลลัพธ์ฟิลด์การพยากรณ์](https://help.tableau.com/current/public/desktop/th-th/forecast_field_results.htm)

การเพิ่มประเภทผลลัพธ์ดังกล่าวในแถบ “รายละเอียด” คุณได้เพิ่มข้อมูลเกี่ยวกับการพยากรณ์ไปยังเคล็ดลับเครื่องมือสำหรับเครื่องหมายทั้งหมดที่ยึดตามข้อมูลการพยากรณ์

![เคล็ดลับเครื่องมือพยากรณ์ยอดขายในเดือนเมษายน 2015 แสดงให้เห็นยอดขาย 54,753 ดอลลาร์สหรัฐ](/tableau/current/th-th/public/desktop/th-th/Img/ForecastEnhance.png)