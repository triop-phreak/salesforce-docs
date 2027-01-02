---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 394f8e66a188d0ea624df5190538dadd2a1368e84bb81277a09a05c9c4e11561
title: ฟังก์ชันวันที่
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/functions_functions_date.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/functions_functions_date.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5910884d1565c114357b98fabc662ed8fc6c76bd3328557655c88ef2daa4b339
description: Reference for Tableau date functions used in calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ฟังก์ชันวันที่

วันที่เป็นองค์ประกอบที่พบบ่อยในแหล่งข้อมูลส่วนใหญ่ ถ้าฟิลด์มีวันที่ที่รู้จัก ฟิลด์นั้นจะมีประเภทข้อมูลเป็น**วันที่**หรือ**วันที่และเวลา** เมื่อใช้ฟิลด์วันที่ในการแสดงเป็นภาพ ฟิลด์เหล่านั้นจะได้รับชุดฟังก์ชันพิเศษ ซึ่งรวมถึงการเจาะลึกลำดับชั้นวันที่อัตโนมัติ ตัวเลือกตัวกรองเฉพาะวันที่ และตัวเลือกการจัดรูปแบบวันที่แบบพิเศษ การใช้วันที่ในการคำนวณมักต้องใช้ฟังก์ชันเฉพาะวันที่

## ทำความคุ้นเคยกับแนวคิดอื่นๆ เกี่ยวกับวันที่

ฟังก์ชันวันที่บางครั้งจะอ้างอิงองค์ประกอบเฉพาะวันที่ ซึ่งรวมถึงอาร์กิวเมนต์ `date_part`, พารามิเตอร์ `[start_of_week]` ที่ระบุหรือไม่ก็ได้ และตัวอักษรวันที่ (#) โดยจะกล่าวถึงในรายละเอียดเพิ่มเติมที่ส่วนท้ายของหัวข้อนี้

มีหัวข้ออื่นๆ มากมายที่อาจน่าสนใจ แต่ไม่ใช่ส่วนหนึ่งของฟังก์ชันวันที่:

- จัดรูปแบบการแสดงวันที่ในการแสดงเป็นภาพ: [รูปแบบวันที่แบบกำหนดเอง](https://help.tableau.com/current/public/desktop/th-th/dates_custom_date_formats.htm)
- หากต้องการข้อมูลเพิ่มเติม โปรดดูที่[คุณสมบัติวันที่สำหรับแหล่งข้อมูล](https://help.tableau.com/current/public/desktop/th-th/date_properties.htm)
- ทำงานกับวันที่ทางบัญชี: [วันที่งบประมาณ](https://help.tableau.com/current/public/desktop/th-th/dates_fiscal.htm)
- ใช้ปฏิทิน ISO-8601: [ปฏิทิน ISO-8601 แบบสัปดาห์](https://help.tableau.com/current/public/desktop/th-th/dates_calendar.htm)

> [!TIP]
> 
> **เคล็ดลับ**: ฟิลด์ของคุณได้รับการจดจำแล้วว่าเป็นวันที่ (มีไอคอนวันที่ในแผงข้อมูล) และคุณกำลังพยายามควบคุมลักษณะที่ปรากฏในการแสดงเป็นภาพนี้หรือไม่ คุณอาจต้องจัดรูปแบบแทนที่จะใช้ฟังก์ชันวันที่ ตัวอย่างเช่น คุณต้องการแสดง 22Sept2024 เป็น 09/24 การดำเนินการนี้จะดำเนินการโดยการจัดรูปแบบวันที่ ไม่ใช่การคำนวณ  
>   
> ดู[รูปแบบวันที่แบบกำหนดเอง](https://help.tableau.com/current/public/desktop/th-th/dates_custom_date_formats.htm) และหัวข้อที่เกี่ยวข้องกับการทำงานกับช่องวันที่ ฟังก์ชันวันที่ในหน้านี้ช่วยให้คุณสามารถจัดการฟิลด์ที่คำนวณของวันที่ได้ ซึ่งไม่ใช่ตั้งค่าการจัดรูปแบบการแสดงผล

## ฟังก์ชันวันที่ที่มีอยู่ใน Tableau

### DATE

ฟังก์ชันการแปลงประเภทซึ่งจะเปลี่ยนนิพจน์สตริงและตัวเลขเป็นวันที่ ตราบใดที่อยู่ในรูปแบบที่จดจำได้

<table class="table--plain"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>DATE(expression)</code></td></tr><tr><td>เอาต์พุต</td><td>วันที่</td></tr><tr><td>คำนิยาม</td><td>แสดงวันที่ที่กำหนด <code>&lt;expression&gt;</code> ของตัวเลข สตริง หรือวันที่</td></tr><tr><td>ตัวอย่าง</td><td><pre>DATE([Employee Start Date])</pre><pre>DATE("September 22, 2018") </pre><pre xml:space="preserve">DATE("9/22/2018")</pre><pre>DATE(#2018-09-22 14:52#)</pre></td></tr><tr><td>หมายเหตุ</td><td><p>ไม่จำเป็นต้องระบุรูปแบบ ซึ่งแตกต่างจาก <code><a href="#DATEPARS" class="xref">DATEPARSE</a></code> เนื่องจาก <code>DATE</code> จะจดจำรูปแบบวันที่มาตรฐานต่างๆ มากมายโดยอัตโนมัติ อย่างไรก็ตาม หาก <code>DATE</code> ไม่จดจำอินพุต ให้ลองใช้ <code>DATEPARSE</code> และระบุรูปแบบ</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code> เป็นฟังก์ชันที่คล้ายกันอีกฟังก์ชันหนึ่ง แต่ <code>MAKEDATE</code> ต้องมีการป้อนค่าตัวเลขสำหรับปี เดือน และวัน</p></td></tr></tbody></table>

### DATEADD

เพิ่มจำนวนส่วนของวันที่ที่ระบุ (เดือน วัน ฯลฯ) ให้กับวันที่เริ่มต้น

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>DATEADD(date_part, interval, date)</code></td></tr><tr><td>เอาต์พุต</td><td>วันที่</td></tr><tr><td>คำนิยาม</td><td>แสดง <code>&lt;date&gt;</code> เฉพาะเจาะจงพร้อมหมายเลขที่ระบุ <code>&lt;interval&gt;</code> ที่เพิ่มไปยัง <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> ที่ระบุของวันที่นั้น ตัวอย่างเช่น การเพิ่ม 3 เดือนหรือ 12 วันไปยังวันที่เริ่มต้น</td></tr><tr><td>ตัวอย่าง</td><td><p>เลื่อนวันครบกำหนดทั้งหมดออกไป 1 สัปดาห์</p><pre>DATEADD('week', 1, [due date])</pre><p>เพิ่ม 280 วันไปยังวันที่ 20 กุมภาพันธ์ 2021</p><pre xml:space="preserve">DATEADD('day', 280, #2/20/21#) = #November 27, 2021#</pre></td></tr><tr><td>หมายเหตุ</td><td>รองรับวันที่ ISO 8601</td></tr></tbody></table>

### DATEDIFF

แสดงจำนวนส่วนของวันที่ (สัปดาห์ ปี ฯลฯ) ระหว่างวันที่ 2 วัน

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>DATEDIFF(date_part, date1, date2, [start_of_week])</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าความแตกต่างระหว่าง <code>&lt;date1&gt;</code> กับ <code>&lt;date2&gt;</code> ที่แสดงในหน่วย <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> ตัวอย่างเช่น การลบวันที่ที่มีคนเข้ามาและออกจากวงดนตรีเพื่อดูว่าพวกเขาอยู่ในวงดนตรีนานแค่ไหน</td></tr><tr><td>ตัวอย่าง</td><td><p>จำนวนวันระหว่างวันที่ 25 มีนาคม 1986 ถึง 20 กุมภาพันธ์ 2021</p><pre>DATEDIFF('day', #3/25/1986#, #2/20/2021#) = 12,751</pre><p>มีกี่เดือนที่มีคนอยู่ในวงดนตรี</p><pre>DATEDIFF('month', [date joined band], [date left band])</pre></td></tr><tr><td>หมายเหตุ</td><td>รองรับวันที่ ISO 8601</td></tr></tbody></table>

### DATENAME

แสดงชื่อของส่วนวันที่ที่ระบุเป็นสตริงแยกกัน

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>DATENAME(date_part, date, [start_of_week])</code></td></tr><tr><td>เอาต์พุต</td><td>สตริง</td></tr><tr><td>คำนิยาม</td><td>แสดง <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> ของ <code>&lt;date&gt;</code> เป็นสตริง</td></tr><tr><td>ตัวอย่าง</td><td><pre>DATENAME('year', #3/25/1986#) = "1986"</pre><pre>DATENAME('month', #1986-03-25#) = "March"</pre></td></tr><tr><td>หมายเหตุ</td><td><p>รองรับวันที่ ISO 8601</p><p>การคำนวณที่คล้ายกันมากคือ <a href="#DATEPART" class="xref">DATEPART</a> ซึ่งแสดงค่าของส่วนวันที่ที่ระบุเป็นจำนวนเต็มต่อเนื่อง <code>DATEPART</code> อาจเร็วกว่าเพราะเป็นการดำเนินการเชิงตัวเลข</p><p>โดยการเปลี่ยนแอตทริบิวต์ของผลลัพธ์การคำนวณ (มิติข้อมูลหรือการวัดผล ต่อเนื่องหรือแยกกัน) และการจัดรูปแบบวันที่ ผลลัพธ์ของ <code>DATEPART</code> และ <code>DATENAME</code> สามารถจัดรูปแบบให้เหมือนกันได้</p><p>ฟังก์ชันผกผันคือ <a href="#DATEPARS" class="xref">DATEPARSE</a> ซึ่งรับค่าสตริงและจัดรูปแบบเป็นวันที่</p></td></tr></tbody></table>

### DATEPARSE

แสดงสตริงที่จัดรูปแบบพิเศษเป็นวันที่

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>DATEPARSE(date_format, date_string)</code></td></tr><tr><td>เอาต์พุต</td><td>วันที่</td></tr><tr><td>คำนิยาม</td><td>อาร์กิวเมนต์ <code>&lt;date_format&gt;</code> จะอธิบายวิธีจัดเรียงฟิลด์ <code>&lt;date_string&gt;</code> เนื่องจากฟิลด์แบบสตริงสามารถเรียงลำดับได้หลายแบบ <code>&lt;date_format&gt;</code> จะต้องตรงกันทุกประการ หากต้องการดูคำอธิบายฉบับเต็มและรายละเอียดการจัดรูปแบบ โปรดดู<a href="https://help.tableau.com/current/pro/desktop/th-th/data_dateparse.htm" target="_blank">แปลงฟิลด์เป็นฟิลด์วันที่</a></td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">DATEPARSE('yyyy-MM-dd', "1986-03-25") = #March 25, 1986#</pre></td></tr><tr><td>หมายเหตุ</td><td><p><code><a href="#top" class="xref">DATE</a></code> เป็นฟังก์ชันที่คล้ายกันซึ่งจดจำรูปแบบวันที่มาตรฐานต่างๆ มากมายโดยอัตโนมัติ <code>DATEPARSE</code> อาจเป็นตัวเลือกที่ดีกว่าหาก <code>DATE</code> ไม่จดจำรูปแบบอินพุต</p><p><code><a href="#MAKEDATE" class="xref">MAKEDATE</a></code> เป็นฟังก์ชันที่คล้ายกันอีกฟังก์ชันหนึ่ง แต่ <code>MAKEDATE</code> ต้องมีการป้อนค่าตัวเลขสำหรับปี เดือน และวัน</p><p>ฟังก์ชันผกผัน ซึ่งแยกวันที่ออกจากกันและแสดงค่าของส่วนต่างๆ คือ <code><a href="#DATEPART" class="xref">DATEPART</a></code> (เอาต์พุตจำนวนเต็ม) และ <code><a href="#DATENAME" class="xref">DATENAME</a></code> (เอาต์พุตสตริง)</p></td></tr><tr><td>ข้อจำกัดของฐานข้อมูล</td><td><p><code>DATEPARSE</code> ใช้งานได้ผ่านตัวเชื่อมต่อต่อไปนี้: Excel และการเชื่อมต่อไฟล์ข้อความที่ไม่ใช่แบบเดิม, Amazon EMR Hadoop Hive, Cloudera Hadoop, Google Sheets, Hortonworks Hadoop Hive, MapR Hadoop Hive, MySQL, Oracle, PostgreSQL และการแยกข้อมูลของ Tableau โดยบางรูปแบบอาจไม่พร้อมใช้งานสำหรับการเชื่อมต่อทั้งหมด</p><p><code>DATEPARSE</code> จะไม่รองรับตัวแปร Hive โดยจะรองรับเฉพาะ Denodo, Drill และ Snowflake เท่านั้น</p></td></tr></tbody></table>

### DATEPART

แสดงชื่อของส่วนวันที่ที่ระบุเป็นจำนวนเต็ม

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>DATEPART(date_part, date, [start_of_week])</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>แสดง <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> ของ <code>&lt;date&gt;</code> เป็นจำนวนเต็ม</td></tr><tr><td>ตัวอย่าง</td><td><pre>DATEPART('year', #1986-03-25#) = 1986</pre><pre>DATEPART('month', #1986-03-25#) = 3</pre></td></tr><tr><td>หมายเหตุ</td><td><p>รองรับวันที่ ISO 8601</p><p>การคำนวณที่คล้ายกันมากคือ <code><a href="#DATENAME" class="xref">DATENAME</a></code> ซึ่งแสดงค่าของส่วนวันที่ที่ระบุเป็นจำนวนเต็มที่ไม่ต่อเนื่อง <code>DATEPART</code> อาจเร็วกว่าเพราะเป็นการดำเนินการเชิงตัวเลข โดยการเปลี่ยนแอตทริบิวต์ของฟิลด์ (มิติข้อมูลหรือการวัดผล ต่อเนื่องหรือแยกกัน) และการจัดรูปแบบวันที่ ผลลัพธ์ของ <code>DATEPART</code> และ <code>DATENAME</code> สามารถจัดรูปแบบให้เหมือนกันได้</p><p>ฟังก์ชันผกผันคือ <code><a href="#DATEPARS" class="xref">DATEPARSE</a></code> ซึ่งรับค่าสตริงและจัดรูปแบบเป็นวันที่</p></td></tr></tbody></table>

### DATETRUNC

ฟังก์ชันนี้ถือได้ว่าเป็นการปัดเศษวันที่ โดยใช้วันที่ที่ระบุและแสดงเวอร์ชันของวันที่นั้นตามความจำเพาะที่ต้องการ เนื่องจากทุกวันต้องมีค่าสำหรับวัน เดือน ไตรมาส และปี `DATETRUNC` จึงตั้งค่าเป็นค่าต่ำสุดสำหรับแต่ละส่วนของวันที่จนถึงส่วนของวันที่ที่ระบุ โปรดดูข้อมูลเพิ่มเติมได้ที่ตัวอย่าง

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>DATETRUNC(date_part, date, [start_of_week])</code></td></tr><tr><td>เอาต์พุต</td><td>วันที่</td></tr><tr><td>คำนิยาม</td><td>ตัดทอน <code>&lt;date&gt;</code> ให้ถูกต้องตามที่ระบุโดย <code>&lt;<a href="#arg" class="xref">date_part</a>&gt;</code> ฟังก์ชันนี้จะแสดงวันที่ใหม่ ตัวอย่างเช่น เมื่อคุณตัดทอนวันที่ที่อยู่กลางเดือนในระดับเดือน ฟังก์ชันนี้จะแสดงวันที่แรกของเดือน</td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">DATETRUNC('day', #9/22/2018#) = #9/22/2018#</pre><pre xml:space="preserve">DATETRUNC('iso-week', #9/22/2018#) = #9/17/2018#</pre><p>(วันจันทร์ของสัปดาห์ที่ 9/22/2018)</p><pre xml:space="preserve">DATETRUNC(quarter, #9/22/2018#) = #7/1/2018# </pre><p>(วันแรกของไตรมาสที่ 9/22/2018)</p><p class="note">หมายเหตุ: สำหรับสัปดาห์และสัปดาห์แบบ ISO ค่า <code>start_of_week</code> จะเข้ามามีบทบาท สัปดาห์แบบ ISO จะเริ่มต้นที่วันจันทร์เสมอ สำหรับภาษาของตัวอย่างนี้ <code>start_of_week</code> ที่ไม่ระบุหมายถึงสัปดาห์เริ่มต้นที่วันอาทิตย์</p></td></tr><tr><td>หมายเหตุ</td><td><p>รองรับวันที่ ISO 8601</p><p>คุณไม่ควรใช้ <code>DATETRUNC</code> เพื่อหยุดแสดงเวลาสำหรับฟิลด์วันที่และเวลาในการแสดงเป็นภาพ เป็นต้น หากคุณต้องการตัดทอนการแสดงวันที่ แทนที่จะปัดเศษเพื่อความถูกต้องแม่นยำ ให้<a href="https://help.tableau.com/current/pro/desktop/th-th/dates_custom_date_formats.htm" target="_blank">ปรับการจัดรูปแบบ</a></p><p>ตัวอย่างเช่น <code>DATETRUNC('day', #5/17/2022 3:12:48 PM#)</code> หากจัดรูปแบบในการแสดงเป็นภาพที่สอง จะแสดงเป็น <code>5/17/2022 12:00:00 AM</code> ค่าถูกตัดทอนเป็นวัน แต่การแสดงผลจะไปเป็นวินาที</p></td></tr></tbody></table>

### DAY

แสดงวันของเดือน (1-31) เป็นจำนวนเต็ม

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>DAY(date)</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>แสดงวันของ <code>&lt;date&gt;</code> ที่กำหนดเป็นจำนวนเต็ม</td></tr><tr><td>ตัวอย่าง</td><td><pre>Day(#September 22, 2018#) = 22</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">QUARTER</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> และค่าเทียบเท่า ISO</td></tr></tbody></table>

### ISDATE

ตรวจสอบว่าสตริงเป็นรูปแบบวันที่ที่ถูกต้องหรือไม่

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>ISDATE(string)</code></td></tr><tr><td>เอาต์พุต</td><td>บูลีน</td></tr><tr><td>คำนิยาม</td><td>แสดงค่า True หาก <code>&lt;string&gt;</code> ที่กำหนดเป็นวันที่ที่ถูกต้อง</td></tr><tr><td>ตัวอย่าง</td><td><pre>ISDATE(09/22/2018) = true</pre><pre>ISDATE(22SEP18) = false</pre></td></tr><tr><td>หมายเหตุ</td><td>อาร์กิวเมนต์ที่ต้องการต้องเป็นสตริง ไม่สามารถใช้ ISDATE สำหรับฟิลด์ที่มีประเภทข้อมูลที่เป็นวันที่ การคำนวณจะแสดงข้อผิดพลาด</td></tr></tbody></table>

### ISOQUARTER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>ISOQUARTER(date)</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าไตรมาสตามสัปดาห์ ISO8601 ของ <code>&lt;date&gt;</code> ที่ระบุเป็นจำนวนเต็ม</td></tr><tr><td>ตัวอย่าง</td><td><pre>ISOQUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> และค่าเทียบเท่า ISO</td></tr></tbody></table>

### ISOWEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>ISOWEEK(date)</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าสัปดาห์ตามสัปดาห์ ISO8601 ของ <code>&lt;date&gt;</code> ที่กำหนดเป็นจำนวนเต็ม</td></tr><tr><td>ตัวอย่าง</td><td><pre>ISOWEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> และค่าเทียบเท่า ISO</td></tr></tbody></table>

### ISOWEEKDAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>ISOWEEKDAY(date)</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าวันในสัปดาห์ตามสัปดาห์ ISO8601 ของ <code>&lt;date&gt;</code> ที่ระบุเป็นจำนวนเต็ม</td></tr><tr><td>ตัวอย่าง</td><td><pre>ISOWEEKDAY(#1986-03-25#) = 2</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code>, <code><a href="#ISOYEAR" class="xref">ISOYEAR</a></code> และค่าเทียบเท่า ISO</td></tr></tbody></table>

### ISOYEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>ISOYEAR(date)</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าปีตามสัปดาห์ ISO8601 ของ <code>&lt;date&gt;</code> ที่ระบุเป็นจำนวนเต็ม</td></tr><tr><td>ตัวอย่าง</td><td><pre>ISOYEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#ISOWEEK" class="xref">ISOWEEK</a></code>, <code><a href="#ISOWEEKDAY" class="xref">ISOWEEKDAY</a></code>, <code><a href="#ISOQUARTER" class="xref">ISOQUARTER</a></code> และค่าเทียบเท่า ISO</td></tr></tbody></table>

### MAKEDATE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>MAKEDATE(year, month, day)</code></td></tr><tr><td>เอาต์พุต</td><td>วันที่</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าวันที่ที่สร้างจาก <code>&lt;year&gt;</code>, <code>&lt;month&gt;</code> และ <code>&lt;day&gt;</code> ที่ระบุ</td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">MAKEDATE(1986,3,25) = #1986-03-25#</pre></td></tr><tr><td>หมายเหตุ</td><td><p class="note"><b>หมายเหตุ</b>: ค่าที่ป้อนไม่ถูกต้องจะถูกปรับเป็นวันที่ เช่น <code>MAKEDATE(2020,4,31) = May 1, 2020</code> แทนที่จะแสดงข้อผิดพลาดเนื่องจากไม่มีวันที่ 31 เมษายน</p><p>มีให้ใช้งานสำหรับการแยกข้อมูลใน Tableau ตรวจสอบความพร้อมใช้งานในแหล่งข้อมูลอื่นๆ</p><p><code>MAKEDATE</code> ต้องใช้การป้อนข้อมูลที่เป็นตัวเลขสำหรับส่วนของวันที่ หากข้อมูลของคุณเป็นสตริงที่ควรเป็นวันที่ ให้ลองใช้ฟังก์ชัน <code><a href="#top" class="xref">DATE</a></code> <code>DATE</code> จะจดจำรูปแบบวันที่มาตรฐานต่างๆ มากมายโดยอัตโนมัติ หาก <code>DATE</code> ไม่จดจำอินพุต ให้ลองใช้ <code><a href="#DATEPARS" class="xref">DATEPARSE</a></code></p></td></tr></tbody></table>

### MAKEDATETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>MAKEDATETIME(date, time)</code></td></tr><tr><td>เอาต์พุต</td><td>วันเวลา</td></tr><tr><td>คำนิยาม</td><td>แสดงวันที่และเวลาที่มีการรวม <code>&lt;date&gt;</code> และ <code>&lt;time&gt;</code> วันที่อาจเป็นวันที่ วันที่และเวลา หรือประเภทสตริง เวลาต้องเป็นวันที่และเวลา</td></tr><tr><td>ตัวอย่าง</td><td><pre>MAKEDATETIME("1899-12-30", #07:59:00#) = #12/30/1899 7:59:00 AM#</pre><pre>MAKEDATETIME([Date], [Time]) = #1/1/2001 6:00:00 AM#</pre></td></tr><tr><td>หมายเหตุ</td><td><p>ฟังก์ชันนี้ใช้งานได้สำหรับการเชื่อมต่อที่เข้ากันได้กับ MySQL เท่านั้น (โดยสำหรับ Tableau ก็คือ MySQL และ Amazon Aurora)</p><p><code><a href="#MAKETIME" class="xref">MAKETIME</a></code> เป็นฟังก์ชันที่คล้ายกันสำหรับการแยกข้อมูลของ Tableau และแหล่งข้อมูลอื่นๆ</p></td></tr></tbody></table>

### MAKETIME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>MAKETIME(hour, minute, second)</code></td></tr><tr><td>เอาต์พุต</td><td>วันเวลา</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าวันที่ที่สร้างจาก <code>&lt;hour&gt;</code>, <code>&lt;minute&gt;</code> และ <code>&lt;second&gt;</code> ที่ระบุ</td></tr><tr><td>ตัวอย่าง</td><td><pre>MAKETIME(14, 52, 40) = #1/1/1899 14:52:40#</pre></td></tr><tr><td>หมายเหตุ</td><td><p>เนื่องจาก Tableau ไม่รองรับประเภทข้อมูลที่เป็นเวลา แต่รองรับเฉพาะวันที่เวลา เอาต์พุตจึงจะเป็นวันที่เวลา ส่วนวันที่ของฟิลด์จะเป็น 1/1/1899</p><p>โดยคล้ายกับฟังก์ชัน <code><a href="#MAKEDATETIME" class="xref">MAKEDATETIME</a></code> ซึ่งใช้ได้เฉพาะกับการเชื่อมต่อที่เข้ากันได้กับ MYSQL เท่านั้น</p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>MAX(expression)</code> หรือ <code>MAX(expr1, expr2)</code></td></tr><tr><td>เอาต์พุต</td><td>ประเภทข้อมูลเดียวกันกับอาร์กิวเมนต์หรือ <code>NULL</code> หากส่วนใดส่วนหนึ่งของอาร์กิวเมนต์เป็นค่า null</td></tr><tr><td>คำนิยาม</td><td><p>แสดงค่าสูงสุดของสองอาร์กิวเมนต์ ซึ่งต้องเป็นประเภทข้อมูลเดียวกัน</p><p><code>MAX</code> ยังสามารถนำไปใช้กับฟิลด์เดียวเป็นการรวบรวมได้</p></td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>หมายเหตุ</td><td><p><b>สำหรับสตริง</b></p><p>โดยปกติ <code>MAX</code> จะเป็นค่าที่อยู่หลังสุดตามลำดับตัวอักษร</p><p class="note">สำหรับแหล่งข้อมูลของฐานข้อมูล ค่าสตริง <code>MAX</code> จะเป็นค่าที่สูงที่สุดในลำดับการจัดเรียงที่กำหนดตามฐานข้อมูลของคอลัมน์นั้น</p><p><b>สำหรับวันที่</b></p><p>สำหรับวันที่ <code>MAX</code> เป็นวันที่ล่าสุด หาก <code>MAX</code> เป็นการรวบรวม ผลลัพธ์จะไม่มีลำดับชั้นวันที่ หาก <code>MAX</code> คือการเปรียบเทียบ ผลลัพธ์จะคงลำดับชั้นวันที่ไว้</p><p><b>เป็นการรวบรวม</b></p><p><code>MAX(expression)</code> เป็นฟังก์ชันรวมและแสดงผลลัพธ์รวมเพียงรายการเดียว สิ่งนี้จะแสดงเป็น <code>AGG(expression)</code> ในการแสดงเป็นภาพ</p><p><b>เป็นการเปรียบเทียบ</b></p><p><code>MAX(expr1, expr2)</code> เปรียบเทียบค่าทั้งสองและแสดงค่าระดับแถว</p><p>ดูเพิ่มเติมที่ <code><a href="#MIN" class="xref">MIN</a></code></p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>MIN(expression)</code> หรือ <code>MIN(expr1, expr2)</code></td></tr><tr><td>เอาต์พุต</td><td>ประเภทข้อมูลเดียวกันกับอาร์กิวเมนต์หรือ <code>NULL&nbsp;</code> หากส่วนใดส่วนหนึ่งของอาร์กิวเมนต์เป็นค่า null</td></tr><tr><td>คำนิยาม</td><td><p>แสดงค่าสูงสุดของสองอาร์กิวเมนต์ ซึ่งต้องเป็นประเภทข้อมูลเดียวกัน</p><p><code>MIN </code>ยังสามารถนำไปใช้กับฟิลด์เดียวเป็นการรวบรวมได้</p></td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>หมายเหตุ</td><td><p><b>สำหรับสตริง</b></p><p>โดยปกติแล้ว <code>MIN</code> จะเป็นค่าที่มาก่อนตามลำดับตัวอักษร</p><p class="note">สำหรับแหล่งข้อมูลของฐานข้อมูล ค่าสตริง <code>MIN</code> จะเป็นค่าที่ต่ำสุดในลำดับการจัดเรียงที่กำหนดตามฐานข้อมูลของคอลัมน์นั้น</p><p><b>สำหรับวันที่</b></p><p>สำหรับวันที่ <code>MIN</code> เป็นวันแรกที่สุด หาก <code>MIN</code> เป็นการรวบรวม ผลลัพธ์จะไม่มีลำดับชั้นวันที่ หาก <code>MIN</code> คือการเปรียบเทียบ ผลลัพธ์จะคงลำดับชั้นวันที่ไว้</p><p><b>เป็นการรวบรวม</b></p><p><code>MIN(expression)</code> เป็นฟังก์ชันรวมและแสดงผลลัพธ์รวมเพียงรายการเดียว สิ่งนี้จะแสดงเป็น <code>AGG(expression)</code> ในการแสดงเป็นภาพ</p><p><b>เป็นการเปรียบเทียบ</b></p><p><code>MIN(expr1, expr2)</code> เปรียบเทียบค่าทั้งสองและแสดงค่าระดับแถว</p><p>ดูเพิ่มเติมที่ <code><a href="#MAX" class="xref">MAX</a></code></p></td></tr></tbody></table>

### MONTH

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>MONTH(date)</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>แสดงเดือนของ <code>&lt;date&gt;</code> ที่กำหนดเป็นจำนวนเต็ม</td></tr><tr><td>ตัวอย่าง</td><td><pre>MONTH(#1986-03-25#) = 3</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#QUARTER" class="xref">QUARTER</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> และค่าเทียบเท่า ISO</td></tr></tbody></table>

### NOW

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>NOW()</code></td></tr><tr><td>เอาต์พุต</td><td>วันเวลา</td></tr><tr><td>คำนิยาม</td><td>แสดงวันที่และเวลาปัจจุบันของระบบในเครื่อง</td></tr><tr><td>ตัวอย่าง</td><td><pre>NOW() = 1986-03-25 1:08:21 PM</pre></td></tr><tr><td>หมายเหตุ</td><td><p><code>NOW</code> ไม่ใช้อาร์กิวเมนต์</p><p>ดูเพิ่มเติมที่ <code><a href="#TODAY" class="xref">TODAY</a></code> การคำนวณที่คล้ายกันซึ่งแสดงวันที่ แทนที่จะเป็นวันที่และเวลา</p><p>หากแหล่งข้อมูลเป็นการเชื่อมต่อแบบเรียลไทม์ วันที่และเวลาของระบบอาจอยู่ในโซนเวลาอื่น หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีจัดการเรื่องนี้ โปรดดูที่<a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=th-th">ฐานความรู้</a></p></td></tr></tbody></table>

### QUARTER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>QUARTER(date)</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>แสดงไตรมาสของ <code>&lt;date&gt;</code> ที่กำหนดเป็นจำนวนเต็ม</td></tr><tr><td>ตัวอย่าง</td><td><pre>QUARTER(#1986-03-25#) = 1</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> และค่าเทียบเท่า ISO</td></tr></tbody></table>

### TODAY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>TODAY()</code></td></tr><tr><td>เอาต์พุต</td><td>วันที่</td></tr><tr><td>คำนิยาม</td><td>แสดงวันที่ปัจจุบันของระบบในเครื่อง</td></tr><tr><td>ตัวอย่าง</td><td><pre>TODAY() = 1986-03-25</pre></td></tr><tr><td>หมายเหตุ</td><td><p><code>TODAY</code> ไม่ใช้อาร์กิวเมนต์</p><p>ดูเพิ่มเติมที่ <a href="#NOW" class="xref">NOW</a> การคำนวณที่คล้ายกันซึ่งแสดงวันที่และเวลา แทนที่จะเป็นวันที่</p><p>หากแหล่งข้อมูลเป็นการเชื่อมต่อแบบเรียลไทม์ วันที่ของระบบอาจอยู่ในโซนเวลาอื่น หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีจัดการเรื่องนี้ โปรดดูที่<a href="https://kb.tableau.com/articles/issue/now-function-returns-utc-time?lang=th-th">ฐานความรู้</a></p></td></tr></tbody></table>

### WEEK

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>WEEK(date)</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>แสดงสัปดาห์ของ <code>&lt;date&gt;</code> ที่กำหนดเป็นจำนวนเต็ม</td></tr><tr><td>ตัวอย่าง</td><td><pre>WEEK(#1986-03-25#) = 13</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">QUARTER</a></code>, <code><a href="#YEAR" class="xref">YEAR</a></code> และค่าเทียบเท่า ISO</td></tr></tbody></table>

### YEAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>YEAR(date)</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>แสดงปีของ <code>&lt;date&gt;</code> ที่กำหนดเป็นจำนวนเต็ม</td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">YEAR(#1986-03-25#) = 1,986</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#DAY" class="xref">DAY</a></code>, <code><a href="#WEEK" class="xref">WEEK</a></code>, <code><a href="#MONTH" class="xref">MONTH</a></code>, <code><a href="#QUARTER" class="xref">QUARTER</a></code> และค่าเทียบเท่า ISO</td></tr></tbody></table>

## date\_part

ฟังก์ชันวันที่จำนวนมากใน Tableau ใช้อาร์กิวเมนต์ `date_part` ซึ่งเป็นค่าคงที่ของสตริงที่บอกฟังก์ชันว่าต้องพิจารณาส่วนใดของวันที่ เช่น วัน สัปดาห์ ไตรมาส เป็นต้น ค่า `date_part` ที่ถูกต้องที่คุณสามารถใช้ได้คือ:

| date\_part | ค่า |
| --- | --- |
| `'year'` | ปีแบบสี่หลัก |
| `'quarter'` | 1-4 |
| `'month'` | 1-12 หรือ “มกราคม” “กุมภาพันธ์” และต่อเนื่องไป |
| `'dayofyear'` | วันของปี 1 ม.ค. คือ 1, 1 ก.พ. คือ 32 และต่อเนื่องไป |
| `'day'` | 1-31 |
| `'weekday'` | 1-7 หรือ “วันอาทิตย์” “วันจันทร์” และต่อเนื่องไป |
| `'week'` | 1-52 |
| `'hour'` | 0-23 |
| `'minute'` | 0-59 |
| `'second'` | 0-60 |
| `'iso-year'` | ISO 8601 ปี 4 หลัก |
| `'iso-quarter'` | 1-4 |
| `'iso-week'` | 1-52, วันเริ่มต้นสัปดาห์เป็นวันจันทร์เสมอ |
| `'iso-weekday'` | 1-7, วันเริ่มต้นสัปดาห์เป็นวันจันทร์เสมอ |

## พารามิเตอร์ `[start_of_week]`

บางฟังก์ชันจะมีพารามิเตอร์ `[start_of_week]` ซึ่งระบุหรือไม่ก็ได้ พารามิเตอร์ `start_of_week` สามารถใช้ระบุว่าวันใดที่ถือว่าเป็นวันแรกของสัปดาห์ เช่น "วันอาทิตย์" หรือ "วันจันทร์" หากเว้นไป วันเริ่มต้นของสัปดาห์จะกำหนดตามแหล่งข้อมูล โปรดดู[คุณสมบัติวันที่สำหรับแหล่งข้อมูล](https://help.tableau.com/current/public/desktop/th-th/date_properties.htm)

สำหรับตัวอย่างด้านล่าง 22 กันยายนเป็นวันอาทิตย์ และ 24 กันยายนเป็นวันอังคาร ระบบกำลังใช้ฟังก์ชัน DATEDIFF เพื่อคำนวณสัปดาห์ระหว่างวันที่เหล่านี้

`DATEDIFF('week', #2013-09-22#, #2013-09-24#, 'monday') = 1`

- เนื่องจาก start\_of\_week คือ “วันจันทร์” วันที่เหล่านี้จึงอยู่คนละสัปดาห์

`DATEDIFF('week', #2013-09-22#, #2013-09-24#, 'sunday') = 0`

- เนื่องจาก start\_of\_week คือ “วันอาทิตย์” วันที่เหล่านี้จึงอยู่ในสัปดาห์เดียวกัน

## ตัวอักษรวันที่ (#)

ตัวอย่างมักใช้สัญลักษณ์ปอนด์ (#) กับนิพจน์วันที่ นี่คือตัวอักษรวันที่ คล้ายกับการใช้เครื่องหมายคำพูดสำหรับสตริงข้อความ และบอก Tableau ว่าค่าภายในสัญลักษณ์คือวันที่

หากไม่มีตัวอักษรวันที่ วันที่อาจถูกตีความว่าเป็นข้อมูลประเภทอื่นๆ ตัวอย่าง:

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">รูปแบบ</td><td style="font-weight: bold;">ประเภทข้อมูล</td><td style="font-weight: bold;">ค่า</td></tr><tr><td>'March 25, 1986'</td><td>สตริง</td><td>'March 25, 1986'</td></tr><tr><td>#3/25/1986#</td><td>วันที่</td><td>#3/25/1986#</td></tr><tr><td>March 25, 1986</td><td>ทศนิยม</td><td>0.00006042</td></tr><tr><td>March 25, 1986</td><td>จำนวนเต็ม</td><td>1,958</td></tr><tr><td>March 25, 1986</td><td>-</td><td>ไม่ถูกต้อง</td></tr></tbody></table>

![แผงข้อมูลพร้อมไอคอนรูปแบบวันที่ต่างๆ ถูกไฮไลต์ไว้](/tableau/current/th-th/public/desktop/th-th/Img/datefunc_dateformats.png)

หากต้องการข้อมูลเพิ่มเติม โปรดดูที่[ไวยากรณ์นิพจน์สัญพจน์](https://help.tableau.com/current/public/desktop/th-th/functions_operators.htm#literals)

## สร้างการคำนวณข้อมูล

ฝึกสร้างการคำนวณวันที่โดยใช้แหล่งข้อมูลตัวอย่าง Superstore

1. ใน Tableau Desktop ให้เชื่อมต่อแหล่งข้อมูล**ตัวอย่าง - Superstore** ที่บันทึกไว้ซึ่งมาพร้อมกับ Tableau
2. เปิดเวิร์กชีต
3. จากแผง**ข้อมูล**ใต้มิติข้อมูล ให้ลากวันที่สั่งซื้อไปที่แถบแถว
4. บนแผง **แถว** ให้คลิกไอคอนเครื่องหมายบวก (**+**) บนฟิลด์ **YEAR(Order Date)**
    
    QUARTER(วันที่สั่งซื้อ) ได้รับการเพิ่มไปยังแผงแถวและการอัปเดตมุมมอง
    
    ![ตารางแสดงข้อมูลการสั่งซื้อตามปีและไตรมาส](/tableau/current/th-th/public/desktop/th-th/Img/datefunctions2.png)
5. ที่แผง แถว ให้คลิกไอคอนบวก (**+**) ที่ฟิลด์ QUARTER(วันที่สั่งซื้อ) เพื่อดูรายละเอียดแนวลึกสำหรับ MONTH(Order Date)
    
    ![ตารางแสดงปี ไตรมาส และเดือนของวันที่สั่งซื้อ](/tableau/current/th-th/public/desktop/th-th/Img/datefunctions3.png)
6. เลือก “การวิเคราะห์” > สร้างฟิลด์ที่คำนวณ
7. ในตัวแก้ไขการคำนวณที่เปิดขึ้น ให้ทำดังนี้

- ตั้งชื่อฟิลด์ที่คำนวณว่าวันที่ของไตรมาส
- ป้อนสูตรต่อไปนี้: `DATETRUNC('quarter', [Order Date])`
- เมื่อเสร็จแล้ว ให้คลิก**ตกลง**
    
    ฟิลด์ที่คำนวณวันที่ใหม่จะปรากฏใต้ **มิติข้อมูล** ในหน้าต่าง**วันที่** คุณสามารถใช้ฟิลด์นี้ในการแสดงเป็นภาพได้มากกว่าหนึ่งรายการ เช่นเดียวกับฟิลด์อื่นๆ

9. จากแผง**ข้อมูล**ใต้มิติข้อมูล ให้ลากวันที่ของไตรมาส ไปที่แถบแถว และวางไว้ทางด้านขวาของ MONTH(Order Date) การแสดงเป็นภาพจะอัปเดตด้วยค่าปี นี่เป็นเพราะ Tableau ควบรวมข้อมูลวันที่จนถึงระดับสูงสุดของรายละเอียด
10. บนแผงแถว ให้คลิกขวาที่ YEAR(Quarter Date) แล้วเลือกวันที่แน่นอน
11. บนแผงแถว ให้คลิกขวาที่ YEAR(Quarter Date) อีกครั้งแล้วเลือกแบบแยกกัน
    
    การแสดงเป็นภาพจะอัปเดตด้วยวันที่ของไตรมาสที่แน่นอนสำหรับแต่ละแถวในตาราง
    
    ![ตารางแสดงวันที่สั่งซื้อตามปี ไตรมาส เดือน และวันที่ไตรมาส](/tableau/current/th-th/public/desktop/th-th/Img/datefunctions1.png)