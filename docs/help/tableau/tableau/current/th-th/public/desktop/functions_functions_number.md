---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1f803be80e29e883db4e33397c27c29d85e8c433f7839ef40a7ee4c8533fed41
title: ฟังก์ชันตัวเลข
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/functions_functions_number.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/functions_functions_number.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4fc5a2924fbc7f0e539bac9ab826137c3accbfbc24be3dbbe4a8886c7ee3997
description: Reference for Tableau number functions used in calculations.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ฟังก์ชันตัวเลข

บทความนี้จะอธิบายฟังก์ชันตัวเลขและการใช้งานใน Tableau นอกจากนี้ยังสาธิตวิธีในการสร้างการคำนวณตัวเลขโดยมีตัวอย่างอีกด้วย

## เหตุใดจึงต้องใช้ฟังก์ชันตัวเลข

ฟังก์ชันตัวเลขจะช่วยให้คุณสามารถคำนวณค่าข้อมูลในฟิลด์ของคุณได้ สามารถใช้ฟังก์ชันตัวเลขกับฟิลด์ที่มีค่าที่เป็นตัวเลขเท่านั้น หากต้องการข้อมูลเพิ่มเติม โปรดดู [ประเภทข้อมูล](https://help.tableau.com/current/public/desktop/th-th/datafields_typesandroles_datatypes.htm)

ตัวอย่างเช่น คุณอาจมีฟิลด์ที่มีค่าสำหรับผลต่างในงบประมาณของคุณอยู่ที่ชื่อว่า “ผลต่างงบประมาณ” หนึ่งในค่าเหล่านั้นอาจเป็น -7 คุณสามารถใช้ฟังก์ชัน ABS เพื่อคืนค่าสัมบูรณ์ของตัวเลขนั้น และค่าอื่นๆ ทั้งหมดในฟิลด์นั้นได้

การคำนวณอาจมีลักษณะดังนี้:

`ABS[Budget Variance]`

และสำหรับค่า -7 นั้น ผลลัพธ์จะเป็น 7

## ฟังก์ชันตัวเลขที่มีอยู่ใน Tableau

### ABS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>ABS(number)</code></td></tr><tr><td>เอาต์พุต</td><td>ตัวเลข (บวก)</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าสัมบูรณ์ของ <code>&lt;number&gt;</code> ที่กำหนด</td></tr><tr><td>ตัวอย่าง</td><td><pre>ABS(-7) = 7<br>ABS([Budget Variance])</pre><p>ตัวอย่างที่สองแสดงค่าสัมบูรณ์ของจำนวนทั้งหมดที่อยู่ในฟิลด์ “ผลต่างงบประมาณ”</p></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#SIGN" class="xref">SIGN</a></code></td></tr></tbody></table>

### ACOS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>ACOS(number)</code></td></tr><tr><td>เอาต์พุต</td><td>ตัวเลข (มุมเป็นเรเดียน)</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าอาร์คโคไซน์ (มุม) ของ <code>&lt;number&gt;</code> ที่กำหนด</td></tr><tr><td>ตัวอย่าง</td><td><pre>ACOS(-1) = 3.14159265358979</pre></td></tr><tr><td>หมายเหตุ</td><td>ฟังก์ชันผกผัน <code><a href="#COS" class="xref">COS</a></code> ใช้มุมเป็นเรเดียนเป็นอาร์กิวเมนต์และแสดงค่าโคไซน์</td></tr></tbody></table>

### ASIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>ASIN(number)</code></td></tr><tr><td>เอาต์พุต</td><td>ตัวเลข (มุมเป็นเรเดียน)</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าอาร์คไซน์ (มุม) ของ <code>&lt;number&gt;</code> ที่กำหนด</td></tr><tr><td>ตัวอย่าง</td><td><pre>ASIN(1) = 1.5707963267949</pre></td></tr><tr><td>หมายเหตุ</td><td>ฟังก์ชันผกผัน <code><a href="#SIN" class="xref">SIN</a></code> ใช้มุมเป็นเรเดียนเป็นอาร์กิวเมนต์และแสดงค่าไซน์</td></tr></tbody></table>

### ATAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>ATAN(number)</code></td></tr><tr><td>เอาต์พุต</td><td>ตัวเลข (มุมเป็นเรเดียน)</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าอาร์กแทนเจนต์ (มุม) ของ <code>&lt;number&gt;</code> ที่กำหนด</td></tr><tr><td>ตัวอย่าง</td><td><pre>ATAN(180) = 1.5652408283942</pre></td></tr><tr><td>หมายเหตุ</td><td><p>ฟังก์ชันผกผัน <code>TAN</code> ใช้มุมเป็นเรเดียนเป็นอาร์กิวเมนต์และแสดงค่าแทนเจนต์</p><p>ดูเพิ่มเติมที่ <code><a href="#ATAN2" class="xref">ATAN2</a></code> และ <code><a href="#COT" class="xref">COT</a></code></p></td></tr></tbody></table>

### ATAN2

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>ATAN2(y number, x number)</code></td></tr><tr><td>เอาต์พุต</td><td>ตัวเลข (มุมเป็นเรเดียน)</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าอาร์กแทนเจนต์ (มุม) ระหว่างตัวเลขสองตัว (x และ y) ผลลัพธ์เป็นเรเดียน</td></tr><tr><td>ตัวอย่าง</td><td><pre>ATAN2(2, 1) = 1.10714871779409</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code>, และ <code><a href="#COT" class="xref">COT</a></code></td></tr></tbody></table>

### CEILING

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>CEILING(number)</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>ปัดเศษ <code>&lt;number&gt;</code> ให้เป็นจำนวนเต็มที่ใกล้เคียงที่สุดที่มีค่าเท่ากับหรือมากกว่า</td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">CEILING(2.1) = 3</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#FLOOR" class="xref">FLOOR</a></code> และ <code><a href="#ROUND" class="xref">ROUND</a></code></td></tr><tr><td>ข้อจำกัดของฐานข้อมูล</td><td><p><code>CEILING</code> พร้อมใช้งานผ่านตัวเชื่อมต่อต่อไปนี้ ได้แก่ Microsoft Excel, ไฟล์ข้อความ, ไฟล์เชิงสถิติ, แหล่งข้อมูลที่เผยแพร่, Amazon EMR Hadoop Hive, Amazon Redshift, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, Microsoft SQL Server, Salesforce, Spark SQL</p></td></tr></tbody></table>

### COS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>COS(number)</code><p>อาร์กิวเมนต์ตัวเลขคือมุมในหน่วยเรเดียน</p></td></tr><tr><td>เอาต์พุต</td><td>หมายเลข</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าโคไซน์ของมุม</td></tr><tr><td>ตัวอย่าง</td><td><pre>COS(PI( ) /4) = 0.707106781186548</pre></td></tr><tr><td>หมายเหตุ</td><td><p>ฟังก์ชันผกผัน <code><a href="#ACOS" class="xref">ACOS</a></code>นำโคไซน์เป็นอาร์กิวเมนต์และแสดงผลมุมเป็นเรเดียน</p><p>ดูเพิ่มเติมที่ <code><a href="#PI" class="xref">PI</a></code> หากต้องการแปลงมุมจากองศาเป็นเรเดียน ให้ใช้ <code><a href="#RADIANS" class="xref">RADIANS</a></code></p></td></tr></tbody></table>

### COT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>COT(number)</code><p>อาร์กิวเมนต์ตัวเลขคือมุมในหน่วยเรเดียน</p></td></tr><tr><td>เอาต์พุต</td><td>หมายเลข</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าโคแทนเจนต์ของมุม</td></tr><tr><td>ตัวอย่าง</td><td><pre>COT(PI( ) /4) = 1</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#TAN" class="xref">TAN</a></code>, และ <code><a href="#PI" class="xref">PI</a></code> หากต้องการแปลงมุมจากองศาเป็นเรเดียน ให้ใช้ <code><a href="#RADIANS" class="xref">RADIANS</a></code></td></tr></tbody></table>

### DEGREES

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>DEGREES(number)</code><p>อาร์กิวเมนต์ตัวเลขคือมุมในหน่วยเรเดียน</p></td></tr><tr><td>เอาต์พุต</td><td>จำนวน (องศา)</td></tr><tr><td>คำนิยาม</td><td>แปลงมุมที่เป็นเรเดียนเป็นองศา</td></tr><tr><td>ตัวอย่าง</td><td><pre>DEGREES(PI( )/4) = 45.0</pre></td></tr><tr><td>หมายเหตุ</td><td><p>ฟังก์ชันผกผัน <code><a href="#RADIANS" class="xref">RADIANS</a></code> หามุมเป็นองศาและแสดงมุมเป็นเรเดียน</p><p>ดูเพิ่มเติมที่ <code><a href="#PI" class="xref">PI</a>()</code></p></td></tr></tbody></table>

### DIV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>DIV(integer1, integer2)</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>แสดงส่วนจำนวนเต็มของการหาร ซึ่ง <code>&lt;integer1&gt;</code> จะหารด้วย <code>&lt;integer2&gt;</code></td></tr><tr><td>ตัวอย่าง</td><td><pre>DIV(11,2) = 5</pre></td></tr></tbody></table>

### EXP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>EXP(number)</code></td></tr><tr><td>เอาต์พุต</td><td>หมายเลข</td></tr><tr><td>คำนิยาม</td><td>แสดงค่า e ยกกำลังของ <code>&lt;number&gt;</code>. ที่กำหนด</td></tr><tr><td>ตัวอย่าง</td><td><pre>EXP(2) = 7.389<br>EXP(-[Growth Rate]*[Time])</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#LN" class="xref">LN</a></code></td></tr></tbody></table>

### FLOOR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>FLOOR(number)</code></td></tr><tr><td>เอาต์พุต</td><td>จำนวนเต็ม</td></tr><tr><td>คำนิยาม</td><td>ปัดเศษตัวเลขให้เป็น <code>&lt;number&gt;</code> ที่ใกล้เคียงที่สุดที่มีค่าเท่ากับหรือน้อยกว่า</td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">FLOOR(7.9) = 7</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#CEILING" class="xref">CEILING</a></code> และ <code><a href="#ROUND" class="xref">ROUND</a></code></td></tr><tr><td>ข้อจำกัดของฐานข้อมูล</td><td><p><code>FLOOR</code> พร้อมใช้งานผ่านตัวเชื่อมต่อต่อไปนี้ ได้แก่ Microsoft Excel, ไฟล์ข้อความ, ไฟล์เชิงสถิติ, แหล่งข้อมูลที่เผยแพร่, Amazon EMR Hadoop Hive, Cloudera Hadoop, DataStax Enterprise, Google Analytics, Google BigQuery, Hortonworks Hadoop Hive, Microsoft SQL Server, Salesforce, Spark SQL</p></td></tr></tbody></table>

### HEXBINX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>HEXBINX(number, number)</code></td></tr><tr><td>เอาต์พุต</td><td>หมายเลข</td></tr><tr><td>คำนิยาม</td><td>แมปพิกัด x, y กับพิกัด x ของกล่องหกเหลี่ยมที่ใกล้ที่สุด กล่องมีความยาวด้านข้างเป็น 1 ดังนั้นอินพุตอาจต้องได้รับการปรับขนาดอย่างเหมาะสม</td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">HEXBINX([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>หมายเหตุ</td><td><code>HEXBINX </code>และ <code><a href="#HEXBINY" class="xref">HEXBINY</a></code> เป็นฟังก์ชันกล่องเก็บและพล็อตสำหรับกล่องหกเหลี่ยม กล่องหกเหลี่ยมเป็นตัวเลือกที่สวยงามและมีประสิทธิภาพสำหรับแสดงผลข้อมูลในระนาบ X/Y เช่น แผนที่ เนื่องจากกล่องเป็นทรงหกเหลี่ยม แต่ละกล่องจะใกล้เคียงกับวงกลมและลดระยะห่างที่แตกต่างกันจากจุดข้อมูลไปจถึงกึ่งกลางของถัง ซึ่งทำให้การจัดคลัสเตอร์ทั้งถูกต้องแม่นยำและให้ข้อมูล</td></tr></tbody></table>

### HEXBINY

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>HEXBINY(number, number)</code></td></tr><tr><td>เอาต์พุต</td><td>หมายเลข</td></tr><tr><td>คำนิยาม</td><td>แมปพิกัด x, y กับพิกัด y ของกล่องหกเหลี่ยมที่ใกล้ที่สุด กล่องมีความยาวด้านข้างเป็น 1 ดังนั้นอินพุตอาจต้องได้รับการปรับขนาดอย่างเหมาะสม</td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">HEXBINY([Longitude]*2.5, [Latitude]*2.5)</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#HEXBINX" class="xref">HEXBINX</a></code></td></tr></tbody></table>

### LN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>LN(number)</code></td></tr><tr><td>เอาต์พุต</td><td><p>หมายเลข</p><p>เอาต์พุตคือ <code>Null</code> หากอาร์กิวเมนต์น้อยกว่าหรือเท่ากับศูนย์</p></td></tr><tr><td>คำนิยาม</td><td>แสดงค่าลอการิทึมธรรมชาติของ <code>&lt;number&gt;</code></td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">LN(50) = 3.912023005</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#EXP" class="xref">EXP</a></code> และ <code><a href="#LOG" class="xref">LOG</a></code></td></tr></tbody></table>

### LOG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>LOG(number, [base])</code><p>หากไม่มีอาร์กิวเมนต์ฐานเผื่อเลือก จะใช้ฐาน 10</p></td></tr><tr><td>เอาต์พุต</td><td>หมายเลข</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าลอการิทึมของตัวเลขสำหรับฐานที่กำหนด</td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">LOG(16,4) = 2</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#POWER" class="xref">POWER</a></code> <code><a href="#LN" class="xref">LN</a></code></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>MAX(expression)</code> หรือ <code>MAX(expr1, expr2)</code></td></tr><tr><td>เอาต์พุต</td><td>ประเภทข้อมูลเดียวกันกับอาร์กิวเมนต์หรือ <code>NULL&nbsp;</code> หากส่วนใดส่วนหนึ่งของอาร์กิวเมนต์เป็นค่า null</td></tr><tr><td>คำนิยาม</td><td><p>แสดงค่าสูงสุดของสองอาร์กิวเมนต์ ซึ่งต้องเป็นประเภทข้อมูลเดียวกัน</p><p><code>MAX</code> ยังสามารถนำไปใช้กับฟิลด์เดียวเป็นการรวบรวมได้</p></td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>หมายเหตุ</td><td><p><b>สำหรับสตริง</b></p><p>โดยปกติ <code>MAX</code> จะเป็นค่าที่อยู่หลังสุดตามลำดับตัวอักษร</p><p class="note">สำหรับแหล่งข้อมูลของฐานข้อมูล ค่าสตริง <code>MAX</code> จะเป็นค่าที่สูงที่สุดในลำดับการจัดเรียงที่กำหนดตามฐานข้อมูลของคอลัมน์นั้น</p><p><b>สำหรับวันที่</b></p><p>สำหรับวันที่ <code>MAX</code> เป็นวันที่ล่าสุด หาก <code>MAX</code> เป็นการรวบรวม ผลลัพธ์จะไม่มีลำดับชั้นวันที่ หาก <code>MAX</code> คือการเปรียบเทียบ ผลลัพธ์จะคงลำดับชั้นวันที่ไว้</p><p><b>เป็นการรวบรวม</b></p><p><code>MAX(expression)</code> เป็นฟังก์ชันรวมและแสดงผลลัพธ์รวมเพียงรายการเดียว สิ่งนี้จะแสดงเป็น <code>AGG(expression)</code> ในการแสดงเป็นภาพ</p><p><b>เป็นการเปรียบเทียบ</b></p><p><code>MAX(expr1, expr2)</code> เปรียบเทียบค่าทั้งสองและแสดงค่าระดับแถว</p><p>ดูเพิ่มเติมที่ <code><a href="#MIN" class="xref">MIN</a></code></p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>MIN(expression)</code> หรือ <code>MIN(expr1, expr2)</code></td></tr><tr><td>เอาต์พุต</td><td>ประเภทข้อมูลเดียวกันกับอาร์กิวเมนต์หรือ <code>NULL&nbsp;</code> หากส่วนใดส่วนหนึ่งของอาร์กิวเมนต์เป็นค่า null</td></tr><tr><td>คำนิยาม</td><td><p>แสดงค่าสูงสุดของสองอาร์กิวเมนต์ ซึ่งต้องเป็นประเภทข้อมูลเดียวกัน</p><p><code>MIN </code>ยังสามารถนำไปใช้กับฟิลด์เดียวเป็นการรวบรวมได้</p></td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>หมายเหตุ</td><td><p><b>สำหรับสตริง</b></p><p>โดยปกติแล้ว <code>MIN</code> จะเป็นค่าที่มาก่อนตามลำดับตัวอักษร</p><p class="note">สำหรับแหล่งข้อมูลของฐานข้อมูล ค่าสตริง <code>MIN</code> จะเป็นค่าที่ต่ำสุดในลำดับการจัดเรียงที่กำหนดตามฐานข้อมูลของคอลัมน์นั้น</p><p><b>สำหรับวันที่</b></p><p>สำหรับวันที่ <code>MIN</code> เป็นวันแรกที่สุด หาก <code>MIN</code> เป็นการรวบรวม ผลลัพธ์จะไม่มีลำดับชั้นวันที่ หาก <code>MIN</code> คือการเปรียบเทียบ ผลลัพธ์จะคงลำดับชั้นวันที่ไว้</p><p><b>เป็นการรวบรวม</b></p><p><code>MIN(expression)</code> เป็นฟังก์ชันรวมและแสดงผลลัพธ์รวมเพียงรายการเดียว สิ่งนี้จะแสดงเป็น <code>AGG(expression)</code> ในการแสดงเป็นภาพ</p><p><b>เป็นการเปรียบเทียบ</b></p><p><code>MIN(expr1, expr2)</code> เปรียบเทียบค่าทั้งสองและแสดงค่าระดับแถว</p><p>ดูเพิ่มเติมที่ <code><a href="#MAX" class="xref">MAX</a></code></p></td></tr></tbody></table>

### PI

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>PI()</code></td></tr><tr><td>เอาต์พุต</td><td>หมายเลข</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าพายคงที่ที่เป็นตัวเลข: 3.14159...</td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">PI()&nbsp;= 3.14159</pre></td></tr><tr><td>หมายเหตุ</td><td>มีประโยชน์สำหรับฟังก์ชันตรีโกณมิติที่รับอินพุตเป็นเรเดียน ดูเพิ่มเติมที่ <code><a href="#RADIANS" class="xref">RADIANS</a></code></td></tr></tbody></table>

### POWER

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>POWER(number, power)</code></td></tr><tr><td>เอาต์พุต</td><td>หมายเลข</td></tr><tr><td>คำนิยาม</td><td>เพิ่ม <code>&lt;number&gt;</code> ให้เป็น <code>&lt;power&gt;</code> ที่ระบุ</td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">POWER(5,3) = 125<br>POWER([Temperature], 2)</pre></td></tr><tr><td>หมายเหตุ</td><td>คุณยังสามารถใช้สัญลักษณ์ ^ ได้ เช่น such as <code>5^3 = POWER(5,3) = 125</code><p>ดูเพิ่มเติมที่ <code><a href="#EXP" class="xref">EXP</a></code>, <code><a href="#LOG" class="xref">LOG</a></code>, และ <code><a href="#SQUARE" class="xref">SQUARE</a></code></p></td></tr></tbody></table>

### RADIANS

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>RADIANS(number)</code></td></tr><tr><td>เอาต์พุต</td><td>ตัวเลข (มุมเป็นเรเดียน)</td></tr><tr><td>คำนิยาม</td><td>แปลง <code>&lt;number&gt;</code> ที่กำหนดจากองศาเป็นเรเดียน</td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">RADIANS(180) = 3.14159</pre></td></tr><tr><td>หมายเหตุ</td><td>ฟังก์ชันผกผัน <code><a href="#DEGREES" class="xref">DEGREES</a></code> หามุมเป็นเรเดียนและแสดงมุมเป็นองศา</td></tr></tbody></table>

### ROUND

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>ROUND(number, [decimals])</code></td></tr><tr><td>เอาต์พุต</td><td>หมายเลข</td></tr><tr><td>คำนิยาม</td><td><p>ปัดเศษ <code>&lt;number&gt;</code> เป็นจำนวนหลักที่ระบุ</p><p>อาร์กิวเมนต์ <code>decimals</code> ที่ไม่บังคับจะระบุจำนวนจุดทศนิยมของความแม่นยำที่จะรวมไว้ในผลลัพธ์ขั้นสุดท้าย หากละเว้น <code>decimals</code> จะปัดเศษตัวเลขให้เป็นจำนวนเต็มที่ใกล้เคียงที่สุด</p></td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">ROUND(1/3, 2) = 0.33</pre></td></tr><tr><td>หมายเหตุ</td><td><p>ฐานข้อมูลบางอย่าง เช่น SQL Server อนุญาตให้ระบุความยาวที่เป็นค่าลบ โดยที่ -1 จะปัดเศษตัวเลขเป็น 10 และ -2 จะปัดเศษเป็น 100 เช่นนี้ไปเรื่อยๆ การดำเนินการนี้ไม่เป็นจริงสำหรับฐานข้อมูลทั้งหมด ตัวอย่างเช่น ไม่เป็นจริงสำหรับ Excel หรือ Access</p><blockquote><p>[!TIP]</p><p><b>เคล็ดลับ</b>: เนื่องจาก <code>ROUND</code> อาจก่อให้เกิดปัญหาเนื่องจากการแสดงค่าทศนิยมของตัวเลข เช่น การปัดเศษ 9.405 เป็น 9.40 จึงควร<a href="https://help.tableau.com/current/pro/desktop/th-th/formatting_specific_numbers.htm">จัดรูปแบบตัวเลข</a>ให้เป็นจำนวนจุดทศนิยมที่ต้องการแทนการปัดเศษ การจัดรูปแบบ 9.405 เป็นทศนิยมสองตำแหน่งจะได้ผลลัพธ์ 9.41 ที่คาดไว้</p></blockquote><p>ดูเพิ่มเติมที่ <code><a href="#CEILING" class="xref">CEILING</a></code> และ <code><a href="#FLOOR" class="xref">FLOOR</a></code></p></td></tr></tbody></table>

### SIGN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>SIGN(number)</code></td></tr><tr><td>เอาต์พุต</td><td>-1, 0, หรือ 1</td></tr><tr><td>คำนิยาม</td><td>แสดงเครื่องหมายของ <code>&lt;number&gt;</code>: ค่าที่แสดงที่เป็นไปได้คือ -1 ถ้าตัวเลขเป็นค่าลบ และ 0 ถ้าตัวเลขเป็นศูนย์ หรือ 1 ถ้าตัวเลขเป็นค่าบวก</td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">SIGN(AVG(Profit)) = -1</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#ABS" class="xref">ABS</a></code></td></tr></tbody></table>

### SIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>SIN(number)</code><p>อาร์กิวเมนต์ตัวเลขคือมุมในหน่วยเรเดียน</p></td></tr><tr><td>เอาต์พุต</td><td>หมายเลข</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าไซน์ของมุม</td></tr><tr><td>ตัวอย่าง</td><td><pre>SIN(0) = 1.0<br>SIN(PI( )/4) = 0.707106781186548</pre></td></tr><tr><td>หมายเหตุ</td><td><p>ฟังก์ชันผกผัน <code><a href="#ASIN" class="xref">ASIN</a></code>นำไซน์เป็นอาร์กิวเมนต์และแสดงค่ามุมเป็นเรเดียน</p><p>ดูเพิ่มเติมที่ <code><a href="#PI" class="xref">PI</a></code> หากต้องการแปลงมุมจากองศาเป็นเรเดียน ให้ใช้ <code><a href="#RADIANS" class="xref">RADIANS</a></code></p></td></tr></tbody></table>

### SQRT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>SQRT(number)</code></td></tr><tr><td>เอาต์พุต</td><td>หมายเลข</td></tr><tr><td>คำนิยาม</td><td>แสดงค่ารากที่สองของ <code>&lt;number&gt;</code></td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">SQRT(25) = 5</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#SQUARE" class="xref">SQUARE</a></code></td></tr></tbody></table>

### SQUARE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>SQUARE(number)</code></td></tr><tr><td>เอาต์พุต</td><td>หมายเลข</td></tr><tr><td>คำนิยาม</td><td>แสดงค่ากำลังสองของ <code>&lt;number&gt;</code></td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">SQUARE(5) = 25</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#SQRT" class="xref">SQRT</a></code> และ <code><a href="#POWER" class="xref">POWER</a></code></td></tr></tbody></table>

### TAN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>TAN(number)</code><p>อาร์กิวเมนต์ตัวเลขคือมุมในหน่วยเรเดียน</p></td></tr><tr><td>เอาต์พุต</td><td>หมายเลข</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าแทนเจนต์ของมุม</td></tr><tr><td>ตัวอย่าง</td><td><pre>TAN(PI ( )/4) = 1.0</pre></td></tr><tr><td>หมายเหตุ</td><td>ดูเพิ่มเติมที่ <code><a href="#ATAN" class="xref">ATAN</a></code>, <code><a href="#ATAN2" class="xref">ATAN2</a></code>,<code><a href="#COT" class="xref">COT</a></code>, และ <code><a href="#PI" class="xref">PI</a></code> หากต้องการแปลงมุมจากองศาเป็นเรเดียน ให้ใช้ <code><a href="#RADIANS" class="xref">RADIANS</a></code></td></tr></tbody></table>

### ZN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>ZN(expression)</code></td></tr><tr><td>เอาต์พุต</td><td>ใดๆ หรือ o</td></tr><tr><td>คำนิยาม</td><td><p>แสดง <code>&lt;expression&gt;</code> หากไม่เป็นค่า null มิฉะนั้นจะแสดงค่าศูนย์</p><p>ใช้ฟังก์ชันนี้เพื่อแทนที่ค่า null ด้วยศูนย์</p></td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">ZN(Grade) = 0</pre></td></tr><tr><td>หมายเหตุ</td><td>นี่เป็นฟังก์ชันที่มีประโยชน์มากเมื่อใช้ฟิลด์ที่อาจมีค่า null ในการคำนวณ การล้อมฟิลด์ด้วย <code>ZN</code> สามารถป้องกันข้อผิดพลาดที่เกิดจากการคำนวณด้วยค่า null ได้</td></tr></tbody></table>  

## สร้างการคำนวณตัวเลข

ปฏิบัติตามขั้นตอนด้านล่างเพื่อเรียนรู้วิธีสร้างการคำนวณตัวเลข

1. ใน Tableau Desktop ให้เชื่อมต่อกับแหล่งข้อมูลที่บันทึกไว้ **ตัวอย่าง - Superstore** ที่มาพร้อมกับ Tableau
2. ไปที่เวิร์กชีต แล้วเลือกการวิเคราะห์ \> สร้างฟิลด์ที่คำนวณ
3. ในตัวแก้ไขการคำนวณที่เปิดขึ้น ให้ทำดังนี้

- ตั้งชื่อฟิลด์ที่คำนวณว่าธุรกรรมของ “ยอดขายขั้นต่ำ”
- ป้อนสูตรต่อไปนี้:
    
    `MIN(Sales)`
- เมื่อเสร็จแล้ว ให้คลิกตกลง

การคำนวณตัวเลขใหม่จะปรากฏในส่วน**การวัดผล**ในแผง**ข้อมูล** คุณสามารถใช้ฟิลด์นี้ในการแสดงเป็นภาพได้มากกว่าหนึ่งรายการ เช่นเดียวกับฟิลด์อื่นๆ

หลังจากใส่ “ยอดขายขั้นต่ำ” ลงบน “ข้อความ” บนการ์ด “เครื่องหมาย” ในเวิร์กชีต ระบบจะเปลี่ยนชื่อนั้นเป็น **AGG (ยอดขายขั้นต่ำ)** ซึ่งบ่งชี้ว่าระบบจะไม่สามารถรวมยอดเพิ่มเติมได้อีก เนื่องจากได้รวบรวมยอดทั้งหมดตั้งแต่ระดับต่ำสุดของรายละเอียดเอาไว้แล้ว (มูลค่าการขายที่น้อยที่สุดสำหรับระเบียนข้อมูลทั้งหมด)

ตัวอย่างนี้แสดงถึงยอดขายขั้นต่ำต่อหมวดหมู่

![ตารางแสดงหมวดหมู่และค่าที่เกี่ยวข้อง](/tableau/current/th-th/public/desktop/th-th/Img/number_function1.png)

เมื่อนำหมวดหมู่ย่อยเข้ามาในมุมมองแล้ว ยอดขายขั้นต่ำสำหรับแต่ละหมวดหมู่ย่อยจะปรากฏขึ้น

![ตารางแสดงปริมาณรายการภายในหมวดหมู่และหมวดหมู่ย่อยที่แตกต่างกัน](/tableau/current/th-th/public/desktop/th-th/Img/number_function2.png)

## ดูเพิ่มเติม

[ฟังก์ชันใน Tableau](https://help.tableau.com/current/public/desktop/th-th/functions.htm)

[ฟังก์ชัน Tableau (เรียงตามตัวอักษร)](https://help.tableau.com/current/public/desktop/th-th/functions_all_alphabetical.htm)

[ฟังก์ชัน Tableau (ตามหมวดหมู่)](https://help.tableau.com/current/public/desktop/th-th/functions_all_categories.htm)

[การเขียนการคำนวณใน Tableau](https://help.tableau.com/current/public/desktop/th-th/functions_operators.htm)