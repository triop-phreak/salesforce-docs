---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5aff77e8fe79c784b8cde3952495963bb1aa1727b9ebe2e28d0400eebca664f6
title: แปลงฟิลด์เป็นฟิลด์วันที่
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/data_dateparse.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/data_dateparse.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1a75236b256bba62e4da59f2bf2ebd3f83d687cacf29c7c62af4004db8ea5700
description: Convert a text or numeric field to a date using data type changes and the DATEPARSE function.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แปลงฟิลด์เป็นฟิลด์วันที่

แต่ละฐานข้อมูลจะจัดเก็บฟิลด์วันที่ด้วยวิธีที่แตกต่างกันเล็กน้อย Tableau พยายามอย่างเต็มที่ในการแปลฟิลด์วันที่ แต่บางครั้งฟิลด์จะถูกนำเข้าไปยัง Tableau เป็นสตริงข้อความหรือฟิลด์ตัวเลข หากเกิดกรณีนี้ขึ้น เราสามารถดำเนินการแก้ไขปัญหาได้ในไม่กี่ขั้นตอน

> [!TIP]
> 
> **เคล็ดลับ**: ข้อมูลต่อไปนี้เกี่ยวกับการเปลี่ยนประเภทข้อมูลของฟิลด์เป็นวันที่ หากต้องการจัดรูปแบบฟิลด์วันที่ที่มีอยู่และควบคุมลักษณะที่ปรากฏในการแสดงเป็นภาพ โปรดดู[รูปแบบวันที่ที่กําหนดเอง](https://help.tableau.com/current/pro/desktop/th-th/dates_custom_date_formats.htm)

## การตรวจสอบฟิลด์วันที่

ฟิลด์วันที่อาจปรากฏเป็นสตริงพร้อมไอคอนประเภทข้อมูล Abc ![ค่าข้อความหรือสตริง](/tableau/current/th-th/public/desktop/th-th/Img/symbol_text_row.png)

เมื่อวันที่ถูกแปลเป็นสตริง คุณจะสูญเสียฟีเจอร์และความสะดวกทั้งหมดในการทำงานกับฟิลด์วันที่ เช่น การเจาะลึก การใช้การคำนวณวันที่ และการสลับระหว่างการวัดผลแบบต่อเนื่องและแบบแยกกัน

หากวันที่ของคุณไม่ได้แปลอย่างถูกต้อง ให้ทำตามขั้นตอนต่อไปนี้ตามลำดับ:

1. [เปลี่ยนประเภทข้อมูลของฟิลด์](#type)
2. [สร้างการคำนวณโดยใช้ฟังก์ชัน DATEPARSE](#dateparse)
3. [สร้างการคำนวณโดยใช้ฟังก์ชัน DATE](#date)

## เปลี่ยนประเภทข้อมูลของฟิลด์

ขั้นตอนแรกในการแก้ไขปัญหาการแปลฟิลด์วันที่คือ ตรวจสอบให้แน่ใจว่าได้ตั้งค่าชนิดข้อมูลเป็นวันที่หรือวันที่และเวลา

1. ในแผงแหล่งข้อมูลหรือข้อมูล ให้คลิกไอคอนประเภทข้อมูลสำหรับฟิลด์วันที่และเปลี่ยนประเภทข้อมูลเป็นวันที่หรือวันที่และเวลา
    
    ![เมนูดรอปดาวน์แสดงประเภทข้อมูลสำหรับฟิลด์โดยมีการไฮไลต์ตัวเลือกวันที่และเวลา](/tableau/current/th-th/public/desktop/th-th/Img/dateparse_type.png)
2. ตรวจสอบข้อมูลในมุมมองหรือแผงแหล่งข้อมูล หากคุณเห็นค่า Null จำนวนมาก ให้คืนค่าชนิดข้อมูลเป็นสตริงและดำเนิน[สร้างการคำนวณโดยใช้ฟังก์ชัน DATEPARSE](#dateparse) เพื่อแก้ไขปัญหา
    
    ![ค่า Null แสดงในหน้าแหล่งข้อมูล](/tableau/current/th-th/public/desktop/th-th/Img/dateparse_example_3.png "มีค่า Null อยู่")

## สร้างการคำนวณโดยใช้ฟังก์ชัน DATEPARSE

วันที่จะถูกเก็บไว้ในรูปแบบที่เกือบจะไม่มีที่สิ้นสุด ฟิลด์วันที่บางฟิลด์มีปีก่อนเดือน บางฟิลด์ใช้จุดแยกส่วนวันที่ และบางฟิลด์ยังใช้รูปแบบผสมกัน เมื่อ Tableau ไม่สามารถแปลฟิลด์วันที่ อาจเป็นเพราะไม่สามารถแปลรูปแบบเฉพาะได้

ฟังก์ชัน DATEPARSE ช่วยให้คุณกำหนดได้ชัดเจนว่าส่วนใดของฟิลด์ของคุณเป็นส่วนใดของวันที่ โดยพื้นฐานแล้ว คุณกำลังสร้างแผนที่ที่ Tableau สามารถใช้เพื่อแปลสตริงเป็นฟิลด์วันที่ แผนที่นี้เรียกว่ารูปแบบ

**หมายเหตุ:** ฟังก์ชันนี้ใช้งานได้ผ่านตัวเชื่อมต่อต่อไปนี้: Excel และการเชื่อมต่อไฟล์ข้อความที่ไม่ใช่แบบเดิม, Amazon EMR Hadoop Hive, Cloudera Hadoop, Google ชีต, Hortonworks Hadoop Hive, MapR Hadoop Hive, MySQL, Oracle, PostgreSQL และการแยกข้อมูล Tableau โดยบางรูปแบบอาจไม่พร้อมใช้งานสำหรับการเชื่อมต่อทั้งหมด  
  
DATEPARSE จะไม่รองรับตัวแปร Hive โดยจะรองรับเฉพาะ Denodo, Drill และ Snowflake เท่านั้น

### การสร้างการคำนวณ DATEPARSE

1. ตรวจสอบรูปแบบปัจจุบันของฟิลด์วันที่ของคุณ ดูว่าเดือน ปี ชั่วโมง และวันจะแสดงที่ใดในฟิลด์ของคุณ คุณจะต้องใช้ข้อมูลนี้สำหรับฟังก์ชัน DATEPARSE
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/th-th/Img/dateparse_example4.png" alt="สูตรแยกวิเคราะห์ข้อมูลที่มีส่วนของสูตรที่มีป้ายกำกับว่า A, B, C และ D"></td><td><p><span class="uicontrol">A</span>. วันของเดือน</p><p><span class="uicontrol">B</span>. เดือน</p><p><span class="uicontrol">C</span>. ปี</p><p><span class="uicontrol">D</span>. ชั่วโมง นาที วินาที มิลลิวินาที ช่วงเวลา</p></td></tr></tbody></table>
2. คลิกขวาที่ฟิลด์วันที่ของคุณในแผง “มิติข้อมูล” และเลือกสร้าง \> ฟิลด์ที่คำนวณ
3. ในกล่องโต้ตอบ ให้เขียนฟังก์ชัน DATEPARSE ฟังก์ชัน DATEPARSE มีสองส่วน ได้แก่ รูปแบบและสตริง สตริงคือฟิลด์ที่คุณต้องการแปลง ซึ่งต้องเป็นประเภทข้อมูลสตริง ![ค่าข้อความหรือสตริง](/tableau/current/th-th/public/desktop/th-th/Img/symbol_text_row.png)
    
    <table class="table--plain" style="width: 100%;"><colgroup><col style="width: 569px;"><col></colgroup><tbody><tr><td><img src="https://help.tableau.com/current/public/desktop/th-th/Img/dateparse_example_5.png" alt="สูตรแยกวิเคราะห์ข้อมูลที่มีส่วนสูตรที่มีป้ายกำกับว่า A และ B"></td><td><p><span class="uicontrol">A</span>. รูปแบบ</p><p><span class="uicontrol">B</span>. สตริง</p></td></tr></tbody></table>
    
    รูปแบบเป็นแนวทางที่ Tableau จะใช้แปลสตริงเป็นวันที่ แต่ละส่วนของสตริงวันที่หรือเวลามีสัญลักษณ์ที่ตรงกันดังที่แสดงในตารางด้านล่าง รูปแบบต้องซ้ำกับวิธีการแสดงวันที่ทุกประการ ตัวอย่างเช่น หากใช้รหัสปีเดียว ("Y") เมื่อสตริงมีรหัสปี 2 หลัก ("26") การคำนวณอาจส่งกลับค่า Null
    
    หมายเหตุ: ข้อยกเว้นสำหรับรูปแบบที่ซ้ำกันทุกประการกับสตริงที่แสดงคือส่วนที่เป็นแบบยาวของวันที่ ("กันยายน") สามารถจัดรูปแบบด้วยสัญลักษณ์สี่ตัว ("กันยายน" = "MMMM")
    
    รูปแบบต้องมีช่องว่าง ยัติภังค์ และสัญลักษณ์ที่ไม่ใช่ตัวอักษรและตัวเลขอื่นๆ ทั้งหมด เพื่อแปลสตริงได้อย่างถูกต้อง
    
    ### สัญลักษณ์ฟิลด์วันที่
    
    <table class="table-plain"><colgroup><col class="Column-Column1"><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><th class="BodyE-Column1-Body1" style="font-weight: bold;">ส่วนวันที่</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">สัญลักษณ์</th><th class="BodyE-Column1-Body1" style="font-weight: bold;">ตัวอย่างเอาต์พุต</th></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">ปี</td><td class="BodyE-Column1-Body2"><p>yy</p><p>y, yyyy</p><p>Y</p></td><td class="BodyE-Column1-Body2"><p>26</p><p>2026</p><p>2026 (ใช้สำหรับปฏิทินแบบสัปดาห์ของปี)</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">ไตรมาสของปี</td><td class="BodyE-Column1-Body1"><p>Q</p><p>QQ</p><p>QQQ</p><p>QQQQ</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>02</p><p>Q2</p><p>ไตรมาส 2</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">เดือน</td><td class="BodyE-Column1-Body1"><p>M</p><p>MM</p><p>MMM</p><p>MMMM</p></td><td class="BodyE-Column1-Body1"><p>9</p><p>09</p><p>ก.ย.</p><p>กันยายน</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">สัปดาห์ของปี</td><td class="BodyE-Column1-Body2">w, ww</td><td class="BodyE-Column1-Body2">47</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">วันของสัปดาห์</td><td class="BodyE-Column1-Body2"><p>E, EE, EEE</p><p>EEEE</p><p>EEEEE</p></td><td class="BodyE-Column1-Body2"><p>จ.</p><p>วันจันทร์</p><p>M</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">วันของเดือน</td><td class="BodyE-Column1-Body1"><p>d</p><p>dd</p></td><td class="BodyE-Column1-Body1"><p>1, 15</p><p>01, 15</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">วันของปี (1-365)</td><td class="BodyE-Column1-Body2">D</td><td class="BodyE-Column1-Body2">23, 143</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2"><p>ชั่วโมง (1-12)</p></td><td class="BodyE-Column1-Body2"><p>h</p><p>hh</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">ชั่วโมง (0-23)</td><td class="BodyE-Column1-Body2"><p>H</p><p>HH</p></td><td class="BodyE-Column1-Body2"><p>8</p><p>08</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">นาที</td><td class="BodyE-Column1-Body1"><p>m</p><p>mm</p></td><td class="BodyE-Column1-Body1"><p>8</p><p>08</p></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">วินาทีในหนึ่งนาที</td><td class="BodyE-Column1-Body2"><p>s</p><p>ss</p></td><td class="BodyE-Column1-Body2"><p>5</p><p>05</p></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">เศษส่วนวินาที</td><td class="BodyE-Column1-Body1"><p>S</p><p>SS</p><p>SSS</p><p>SSSS</p></td><td class="BodyE-Column1-Body1"><p>2</p><p>23</p><p>235</p><p>2350</p></td></tr><tr class="Body-Body2"><td class="BodyB-Column1-Body2">มิลลิวินาทีในหนึ่งวัน</td><td class="BodyB-Column1-Body2">A</td><td class="BodyB-Column1-Body2">34532</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">ช่วงเวลา (เครื่องหมาย am/pm)</td><td class="BodyE-Column1-Body1">a, aa, aaa</td><td class="BodyE-Column1-Body1">AM, am, PM</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">เขตเวลา</td><td class="BodyE-Column1-Body2"><p>z, zz, zzz</p><p>zzzz</p><p>Z, ZZ, ZZZ</p><p>ZZZZ</p></td><td class="BodyE-Column1-Body2"><p>PDT</p><p>เวลาออมแสงแปซิฟิก</p><p>-0800</p><p>PST-08:00</p></td></tr></tbody></table>
    
    สำหรับรายการสัญลักษณ์วันที่ทั้งหมด โปรดดู[การจัดรูปแบบภาพรวมวันที่และเวลาบนหน้าส่วนประกอบสากล](https://unicode-org.github.io/icu/userguide/format_parse/datetime/) สำหรับ Unicode
    
    **หมายเหตุ:** ข้อมูลและประเภทไฟล์ทั้งหมดไม่รองรับรูปแบบวันที่บางรูปแบบ
4. ตรวจสอบรูปแบบของคุณกับสตริงที่แสดงใน Tableau ถ้าสัญลักษณ์และการจัดรูปแบบถูกต้อง เลือก “ตกลง” เพื่อสร้างฟิลด์จากการคำนวณใหม่ ฟิลด์ที่คำนวณจะทำหน้าที่เป็นฟิลด์วันที่ในมุมมองของคุณ
    
    ![ไดอะแกรมของฟังก์ชัน DATEPARSE](/tableau/current/th-th/public/desktop/th-th/Img/dateparse_example_6.png "เปรียบเทียบรูปแบบกับสตริง")

### การแยกข้อมูล Hyper

สำหรับแหล่งข้อมูลการแยกข้อมูล .hyper สัญลักษณ์จะถูกกำหนดโดย Unicode Consortium หากต้องการข้อมูลเพิ่มเติม ไปที่ [จัดรูปแบบไวยากรณ์ในฟังก์ชัน DATEPARSE สำหรับการแยกข้อมูลของแหล่งข้อมูล](https://help.tableau.com/current/public/desktop/th-th/dates_custom_date_formats.htm#dateparse)เพื่อดูชุดย่อยของประเภทฟิลด์และสัญลักษณ์ที่สามารถใช้กับฟังก์ชัน DATEPARSE ในการแยกข้อมูล .hyper ได้

### ข้อควรพิจารณาเกี่ยวกับภาษา

ฟังก์ชัน DATEPARSE อาศัยตำแหน่งที่ตั้งที่ระบุโดยการตั้งค่าคอมพิวเตอร์ของคุณเพื่อแปลและแสดงสตริงที่คุณต้องการแปลง โดยเฉพาะอย่างยิ่ง ภาษาจะส่งผลต่อการจดจำรูปแบบใดรูปแบบหนึ่ง ซึ่งหมายความว่าหากรูปแบบไม่รองรับภาษา คุณอาจเห็นค่า Null หรือไม่มีการคืนค่าใดๆ ตัวอย่างเช่น สมมติว่าคุณมีสตริงต่อไปนี้ในข้อมูลของคุณ:

`12Sep2026:9:8:8.6546`

ค่าที่ส่งคืนจากฟังก์ชัน DATEPARSE สำหรับสตริงนี้จะแตกต่างกันไปตามภาษา ในภาษาอังกฤษ คุณจะได้รับค่าบางอย่าง แต่สำหรับภาษาญี่ปุ่น คุณจะไม่ได้รับค่าใดๆ ในกรณีนี้ จะไม่มีการคืนค่าใดๆ เนื่องจากภาษาญี่ปุ่นไม่รู้จัก “ก.ย.”

**ค่าวันที่และเวลา**

| ภาษาอังกฤษ | ภาษาญี่ปุ่น |
| --- | --- |
| #9/12/2026 09:08:09 น.# | \- |

เช่นเดียวกับวันที่ทั้งหมด หลังจากที่คุณได้ใช้ฟังก์ชัน DATEPARSE เพื่อแปลงสตริงเป็นประเภทวันที่และเวลา โดยค่าเริ่มต้น Tableau จะแสดค่าวันที่และเวลาในรูปแบบเริ่มต้นตามภาษาของคุณ หากสถานที่เปลี่ยนแปลง ผลลัพธ์ของฟังก์ชัน DATEPARSE อาจแสดงค่าวันที่และเวลาใหม่ของในรูปแบบอื่น

## สร้างการคำนวณโดยใช้ฟังก์ชัน DATE

หากฟังก์ชัน DATEPARSE ไม่พร้อมใช้งานสำหรับข้อมูลที่คุณกำลังทำงานด้วย หรือฟิลด์ที่คุณพยายามแปลงเป็นประเภทข้อมูลตัวเลข คุณสามารถใช้ฟังก์ชัน DATE แทนได้

ฟังก์ชัน DATE จะแปลงนิพจน์ตัวเลข สตริง หรือวันที่เป็นประเภทวันที่ เมื่อคุณสร้างการคำนวณที่ใช้ฟังก์ชัน DATE Tableau จะสร้างฟิลด์ใหม่ในแหล่งข้อมูลของ Tableau ที่ให้คุณโต้ตอบกับข้อมูลวันที่เป็นวันที่ได้ ในการสร้างค่าวันที่จากตัวเลข สตริง หรือนิพจน์วันที่โดยใช้ฟังก์ชัน DATE ได้สำเร็จ Tableau จะต้องสามารถแปลส่วนประกอบของสตริงออกเป็นส่วนๆ ของวันที่ได้ หลังจากระบุส่วนประกอบของวันที่แล้ว Tableau จะใช้ภาษาของคอมพิวเตอร์เพื่อกำหนดรูปแบบเริ่มต้นของวันที่

ตัวอย่างเช่น สมมติว่าตารางที่คุณกำลังทำงานด้วยมีคอลัมน์ข้อมูลวันที่ที่เรียกว่า "ข้อมูลดั้งเดิม" คอลัมน์ "ข้อมูลดั้งเดิม" จะเป็นประเภทสตริง

- **วันที่เดิม**: 03Jan2026, 05Jan2026, 07Mar2026, 19Mar2026, 30Apr2026

ในกรณีนี้ คุณสามารถสร้างฟิลด์จากการคำนวณที่เรียกว่า "วันที่ใหม่" ที่ใช้นิพจน์ในฟังก์ชัน DATE เพื่อแปลงค่าสตริงในฟิลด์ "วันที่เดิม" เป็นค่าวันที่ได้

`DATE (LEFT([Original Date], 2) + "/" + MID([Original Date],3,3) + "/" + RIGHT([Original Date],4))`

สำหรับตัวอย่างนี้ นิพจน์วันที่ประกอบด้วยฟังก์ชัน LEFT เพื่อแยกองค์ประกอบวัน, ฟังก์ชัน MID เพื่อแยกองค์ประกอบเดือน และฟังก์ชัน RIGHT เพื่อแยกองค์ประกอบปี

การคำนวณ "วันที่ใหม่" จะสร้างคอลัมน์ต่อไปนี้

- **วันที่ใหม่**: 1/3/2026, 1/5/2026, 3/7/2026, 19/3/2026, 30/4/2026

ในตัวอย่างนี้ ค่าวันที่ใหม่จะเป็นไปตามภาษาอังกฤษและการจัดรูปแบบเริ่มต้น

## ดูเพิ่มเติม

[รูปแบบวันที่แบบกำหนดเอง](https://help.tableau.com/current/public/desktop/th-th/dates_custom_date_formats.htm)

[จัดรูปแบบวันที่โดยใช้ ISO-8601 สำหรับสัปดาห์และปี](https://help.tableau.com/current/public/desktop/th-th/dates_custom_date_formats_week.htm)

[ฟังก์ชันวันที่](https://help.tableau.com/current/public/desktop/th-th/functions_functions_date.htm)

[ฟังก์ชันทั้งหมด (ตามหมวดหมู่): วันที่](https://help.tableau.com/current/public/desktop/th-th/functions_all_categories.htm#Date)

[ฟังก์ชัน STR() ละเว้นวันที่เริ่มต้นและการจัดรูปแบบตัวเลข](http://kb.tableau.com/articles/Issue/str-function-ignores-date-and-number-formatting?lang=th-th) (ฐานความรู้ของ Tableau)