---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 94948a3dc04a9ea3d9df51434fc02121250c821718955ccf4103c1a8353421df
title: ฟังก์ชันการรวบรวมใน Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/calculations_calculatedfields_aggregate_create.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/calculations_calculatedfields_aggregate_create.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f95482a6033927ae08f357a4251321b432564b7cd1f164365c666570972f42e0
description: Reference of Tableau aggregate functions like AVG, COUNT, and CORR, with an example calculation.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ฟังก์ชันการรวบรวมใน Tableau

บทความนี้จะอธิบายฟังก์ชันการรวบรวมและการใช้งานใน Tableau และจะสาธิตวิธีสร้างการคำนวณรวมโดยใช้ตัวอย่าง

## ทำไมจึงควรใช้ฟังก์ชันการรวบรวม

ฟังก์ชันการรวบรวมจะช่วยสรุปหรือเปลี่ยนแปลงมุมมองแบบละเอียดของข้อมูลให้คุณได้

ตัวอย่างเช่น คุณอาจจะอยากทราบจำนวนคำสั่งซื้อที่ร้านค้าของคุณได้รับในปีนั้นๆ คุณสามารถใช้ฟังก์ชัน COUNTD เพื่อนับจำนวนคำสั่งซื้อที่ไม่ซ้ำกันที่บริษัทของคุณได้รับ จากนั้นแยกย่อยภาพข้อมูลในแต่ละปีได้

การคำนวณอาจมีลักษณะดังนี้:

`COUNTD(Order ID)`

การแสดงเป็นภาพอาจมีลักษณะดังนี้:

![](/tableau/current/th-th/public/desktop/th-th/Img/aggregate_function1.png)

## ฟังก์ชันการรวบรวมที่มีอยู่ใน Tableau

**การรวมและเลขทศนิยม**: ผลลัพธ์ของการรวมบางรายการอาจไม่ตรงตามที่คุณคาดไว้เสมอไป ตัวอย่างเช่น คุณอาจพบว่าฟังก์ชัน SUM ส่งคืนค่าเช่น -1.42e-14 สำหรับคอลัมน์ของจำนวนที่คุณทราบว่าควรรวมเป็น 0 ทุกประการ ซึ่งเกิดขึ้นเนื่องจากมาตรฐานค่าทศนิยมของ Institute of Electrical and Electronics Engineers (IEEE) 754 กำหนดให้จัดเก็บตัวเลขในรูปแบบไบนารี จึงหมายความว่า บางครั้งตัวเลขจะถูกปัดเศษในระดับความแม่นยำที่ละเอียดมาก คุณสามารถกำจัดสิ่งรบกวนที่อาจเกิดขึ้นเหล่านี้ได้โดยใช้ฟังก์ชัน ROUND (ดู[ฟังก์ชันตัวเลข](https://help.tableau.com/current/public/desktop/th-th/functions_functions_number.htm)) หรือโดยการจัดรูปแบบตัวเลขเพื่อแสดงตำแหน่งทศนิยมให้น้อยลง

### ATTR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>ATTR(expression)</code></td></tr><tr><td>คำนิยาม</td><td>แสดงค่าของนิพจน์หากมีค่าเดียวสำหรับแถวทั้งหมด หรือแสดงเป็นดอกจัน ค่า null จะถูกละเว้น</td></tr></tbody></table>

### AVG

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>AVG(expression)</code></td></tr><tr><td>คำนิยาม</td><td>แสดงค่าเฉลี่ยของค่าทั้งหมดในนิพจน์ ค่า null จะถูกละเว้น</td></tr><tr><td>หมายเหตุ</td><td><code>AVG</code> ใช้ได้กับฟิลด์ตัวเลขเท่านั้น</td></tr></tbody></table>

### เก็บ

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>COLLECT(spatial)</code></td></tr><tr><td>คำนิยาม</td><td>การคำนวณรวมที่รวมค่าในฟิลด์อาร์กิวเมนต์ ค่า null จะถูกละเว้น</td></tr><tr><td>หมายเหตุ</td><td><code>COLLECT</code> ใช้ได้กับฟิลด์เชิงพื้นที่เท่านั้น</td></tr></tbody></table>

### CORR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>CORR(expression1, expression2)</code></td></tr><tr><td>เอาต์พุต</td><td>ตัวเลขตั้งแต่ -1 ถึง 1</td></tr><tr><td>คำนิยาม</td><td>แสดงค่าสัมประสิทธิ์สหสัมพันธ์ของ Pearson ของนิพจน์สองรายการ</td></tr><tr><td>ตัวอย่าง</td><td><pre>example</pre></td></tr><tr><td>หมายเหตุ</td><td><p>สหสัมพันธ์ของ Pearson วัดความสัมพันธ์เชิงเส้นระหว่างสองตัวแปร ผลลัพธ์อยู่ในช่วงตั้งแต่ -1 ถึง +1 โดยรวม ซึ่ง 1 บ่งบอกถึงความสัมพันธ์เชิงเส้นทางบวกอย่างแน่นอน 0 บ่งบอกว่าไม่มีความสัมพันธ์เชิงเส้นระหว่างตัวแปร และ −1 คือความสัมพันธ์ทางลบอย่างแน่นอน</p><p>กำลังสองของผลลัพธ์ CORR เทียบเท่ากับค่า R-Squared สำหรับแบบจำลองเส้นแนวโน้มแบบเชิงเส้น ดู<a href="https://help.tableau.com/current/pro/desktop/th-th/trendlines_add.htm#Terms" target="_blank">ข้อกำหนดของแบบจำลองเส้นแนวโน้ม</a></p><p><b>ใช้กับนิพจน์ LOD ที่กำหนดขอบเขตตาราง:</b></p><p>คุณสามารถใช้ CORR เพื่อแสดงความสัมพันธ์เป็นภาพในการกระจายแบบแยกส่วนโดยใช้<a href="https://help.tableau.com/current/pro/desktop/th-th/calculations_calculatedfields_lod.htm#Table" target="_blank">ระดับของนิพจน์รายละเอียดในขอบเขตตาราง</a> ตัวอย่าง:</p><pre>{CORR(Sales, Profit)}</pre><p>เมื่อใช้นิพจน์ระดับรายละเอียด จะเป็นการเรียกใช้สหสัมพันธ์ในทุกแถว หากคุณใช้สูตรอย่างเช่น <code>CORR(Sales, Profit)</code> (โดยไม่มีวงเล็บคลุมเพื่อทำให้เป็นนิพจน์ระดับรายละเอียด) มุมมองจะแสดงสหสัมพันธ์ของแต่ละจุดในแผนภาพการกระจายที่มีแต่ละจุดนั้น ซึ่งไม่ได้มีการกำหนด</p></td></tr><tr><td>ข้อจำกัดของฐานข้อมูล</td><td><p><code>CORR</code> ใช้ได้กับแหล่งข้อมูลต่อไปนี้: การแยกข้อมูล Tableau, Cloudera Hive, EXASolution, Firebird (เวอร์ชัน 3.0 ขึ้นไป), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica</p><p>สำหรับแหล่งข้อมูลอื่นๆ ให้พิจารณาแยกข้อมูลหรือใช้ <code>WINDOW_CORR</code> โปรดดู <a href="https://help.tableau.com/current/pro/desktop/th-th/functions_functions_tablecalculation.htm" target="_blank">ฟังก์ชันการคำนวณตาราง</a></p></td></tr></tbody></table>

### COUNT

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>COUNT(expression)</code></td></tr><tr><td>คำนิยาม</td><td>แสดงจำนวนรายการ ค่า null จะไม่ถูกนับ</td></tr></tbody></table>

### COUNTD

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>COUNTD(expression)</code></td></tr><tr><td>คำนิยาม</td><td>แสดงจำนวนรายการที่ต่างกันในกลุ่ม ค่า null จะไม่ถูกนับ</td></tr></tbody></table>

### COVAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>COVAR(expression1, expression2)</code></td></tr><tr><td>คำนิยาม</td><td>แสดงค่าความแปรปรวนร่วมเกี่ยว<i>ตัวอย่าง</i>ของสองนิพจน์</td></tr><tr><td>หมายเหตุ</td><td><p>ค่าความแปรปรวนร่วมเกี่ยวแสดงปริมาณที่สองตัวแปรเปลี่ยนแปลงร่วมกัน ค่าความแปรปรวนร่วมเกี่ยวเชิงบวกบ่งบอกว่าตัวแปรมีแนวโน้มจะเคลื่อนไปในทิศทางเดียวกัน เมื่อค่าตัวแปรหนึ่งที่มีขนาดใหญ่ขึ้นมีแนวโน้มจะสอดคล้องกับค่าของอีกตัวแปรที่มีขนาดใหญ่ขึ้นโดยเฉลี่ย <i>ค่าความแปรปรวนร่วมเกี่ยวตัวอย่าง</i>ใช้จำนวนจุดข้อมูลที่ไม่ใช่ค่า ืnull n - 1 เพื่อสร้างมาตรฐานการคำนวณค่าความแปรปรวนร่วมเกี่ยว แทนที่จะใช้ n ซึ่งใช้ในค่าความแปรปรวนร่วมเกี่ยวประชากร (มีให้ใช้งานในฟังก์ชัน <code>COVARP</code>) ค่าความแปรปรวนร่วมเกี่ยวตัวอย่างเป็นตัวเลือกที่เหมาะสมเมื่อข้อมูลเป็นตัวอย่างสุ่มที่ใช้เพื่อประมาณการค่าความแปรปรวนร่วมเกี่ยวของประชากรขนาดใหญ่</p><p>หาก <code>&lt;expression1&gt;</code> และ <code>&lt;expression2&gt;</code> เหมือนกัน ตัวอย่างเช่น <code>COVAR([profit], [profit])</code>, <code>COVAR</code> จะแสดงค่าที่บ่งบอกความกว้างของการกระจายค่า</p><p>ค่าของ <code>COVAR(X, X)</code> เท่ากับค่าของ <code>VAR(X)</code> และค่าของ <code>STDEV(X)^2</code> ด้วย</p></td></tr><tr><td>ข้อจำกัดของฐานข้อมูล</td><td><p><code>COVAR</code> ใช้ได้กับแหล่งข้อมูลต่อไปนี้: การแยกข้อมูล Tableau, Cloudera Hive, EXASolution, Firebird (เวอร์ชัน 3.0 ขึ้นไป), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica</p><p>สำหรับแหล่งข้อมูลอื่นๆ ให้พิจารณาแยกข้อมูลหรือใช้ <code>WINDOW_COVAR</code> โปรดดู <a href="https://help.tableau.com/current/pro/desktop/th-th/functions_functions_tablecalculation.htm" target="_blank">ฟังก์ชันการคำนวณตาราง</a></p></td></tr></tbody></table>

### COVARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>COVARP(expression 1, expression2)</code></td></tr><tr><td>คำนิยาม</td><td>แสดงค่าความแปรปรวนร่วมเกี่ยว<i>ประชากร</i>ของสองนิพจน์</td></tr><tr><td>หมายเหตุ</td><td><p>ค่าความแปรปรวนร่วมเกี่ยวแสดงปริมาณที่สองตัวแปรเปลี่ยนแปลงร่วมกัน ค่าความแปรปรวนร่วมเกี่ยวเชิงบวกบ่งบอกว่าตัวแปรมีแนวโน้มจะเคลื่อนไปในทิศทางเดียวกัน เมื่อค่าตัวแปรหนึ่งที่มีขนาดใหญ่ขึ้นมีแนวโน้มจะสอดคล้องกับค่าของอีกตัวแปรที่มีขนาดใหญ่ขึ้นโดยเฉลี่ย <i>ค่าความแปรปรวนร่วมเกี่ยวประชากร</i>เป็นค่าความแปรปรวนร่วมเกี่ยวตัวอย่างคูณด้วย (n-1)/n ซึ่งเป็นจำนวนรวมของจุดข้อมูลที่ไม่ใช่ค่า Null ค่าความแปรปรวนร่วมเกี่ยวประชากรเป็นตัวเลือกที่เหมาะสมเมื่อมีข้อมูลให้ใช้งานสำหรับรายการที่สนใจทั้งหมด ซึ่งตรงข้ามกับกรณีที่มีเฉพาะเซตย่อยของรายการแบบสุ่ม ซึ่งจะเหมาะกับค่าความแปรปรวนร่วมเกี่ยวตัวอย่าง (ที่มีฟังก์ชัน <code>COVAR</code>)</p><p>หาก <code>&lt;expression1&gt;</code> และ <code>&lt;expression2&gt;</code> เหมือนกัน ตัวอย่างเช่น <code>COVARP([profit], [profit])</code>, <code>COVARP</code> จะแสดงค่าที่บ่งบอกความกว้างของการกระจายค่า หมายเหตุ: ค่าของ <code>COVARP(X, X)</code> เท่ากับค่าของ <code>VARP(X)</code> และค่าของ <code>STDEVP(X)^2</code> ด้วย</p></td></tr><tr><td>ข้อจำกัดของฐานข้อมูล</td><td><p><code>COVARP</code> สามารถใช้ได้กับแหล่งข้อมูลต่อไปนี้: การแยกข้อมูล Tableau, Cloudera Hive, EXASolution, Firebird (เวอร์ชัน 3.0 ขึ้นไป), Google BigQuery, Hortonworks Hadoop Hive, IBM PDA (Netezza), Oracle, PostgreSQL, Presto, SybaseIQ, Teradata, Vertica</p><p>สำหรับแหล่งข้อมูลอื่นๆ ให้พิจารณาแยกข้อมูลหรือใช้ <code>WINDOW_COVAR</code> โปรดดู <a href="https://help.tableau.com/current/pro/desktop/th-th/functions_functions_tablecalculation.htm" target="_blank">ฟังก์ชันการคำนวณตาราง</a></p></td></tr></tbody></table>

### MAX

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>MAX(expression)</code> หรือ <code>MAX(expr1, expr2)</code></td></tr><tr><td>เอาต์พุต</td><td>ประเภทข้อมูลเดียวกันกับอาร์กิวเมนต์หรือ <code>NULL&nbsp;</code> หากส่วนใดส่วนหนึ่งของอาร์กิวเมนต์เป็นค่า null</td></tr><tr><td>คำนิยาม</td><td><p>แสดงค่าสูงสุดของสองอาร์กิวเมนต์ ซึ่งต้องเป็นประเภทข้อมูลเดียวกัน</p><p><code>MAX</code> ยังสามารถนำไปใช้กับฟิลด์เดียวเป็นการรวบรวมได้</p></td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">MAX(4,7) = 7<br>MAX(#3/25/1986#, #2/20/2021#) = #2/20/2021# <br>MAX([Name]) = "Zander"</pre></td></tr><tr><td>หมายเหตุ</td><td><p><b>สำหรับสตริง</b></p><p>โดยปกติ <code>MAX</code> จะเป็นค่าที่อยู่หลังสุดตามลำดับตัวอักษร</p><p class="note">สำหรับแหล่งข้อมูลของฐานข้อมูล ค่าสตริง <code>MAX</code> จะเป็นค่าที่สูงที่สุดในลำดับการจัดเรียงที่กำหนดตามฐานข้อมูลของคอลัมน์นั้น</p><p><b>สำหรับวันที่</b></p><p>สำหรับวันที่ <code>MAX</code> เป็นวันที่ล่าสุด หาก <code>MAX</code> เป็นการรวบรวม ผลลัพธ์จะไม่มีลำดับชั้นวันที่ หาก <code>MAX</code> คือการเปรียบเทียบ ผลลัพธ์จะคงลำดับชั้นวันที่ไว้</p><p><b>เป็นการรวบรวม</b></p><p><code>MAX(expression)</code> เป็นฟังก์ชันรวมและแสดงผลลัพธ์รวมเพียงรายการเดียว สิ่งนี้จะแสดงเป็น <code>AGG(expression)</code> ในการแสดงเป็นภาพ</p><p><b>เป็นการเปรียบเทียบ</b></p><p><code>MAX(expr1, expr2)</code> เปรียบเทียบค่าทั้งสองและแสดงค่าระดับแถว</p><p>ดูเพิ่มเติมที่ <code><a href="#MIN" class="xref">MIN</a></code></p></td></tr></tbody></table>

### ค่ามัธยฐาน

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>MEDIAN(expression)</code></td></tr><tr><td>คำนิยาม</td><td>แสดงค่ามัธยฐานของนิพจน์ในระเบียนทั้งหมด ค่า null จะถูกละเว้น</td></tr><tr><td>หมายเหตุ</td><td><code>MEDIAN</code> ใช้ได้กับฟิลด์ตัวเลขเท่านั้น</td></tr><tr><td>ข้อจำกัดของฐานข้อมูล</td><td><p><code>MEDIAN</code> <b>ไม่</b> พร้อมใช้งานสำหรับแหล่งข้อมูลต่อไปนี้: Access, Amazon Redshift, Cloudera Hadoop, HP Vertica, IBM DB2, IBM PDA (Netezza), Microsoft SQL Server, MySQL, SAP HANA, Teradata</p><p>สำหรับแหล่งข้อมูลประเภทอื่นๆ คุณสามารถแยกข้อมูลของคุณลงในไฟล์การแยกข้อมูลเพื่อใช้ฟังก์ชันนี้ได้ ดู<a href="https://help.tableau.com/current/pro/desktop/th-th/extracting_data.htm" target="_blank">แยกข้อมูลของคุณ</a></p></td></tr></tbody></table>

### MIN

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>MIN(expression)</code> หรือ <code>MIN(expr1, expr2)</code></td></tr><tr><td>เอาต์พุต</td><td>ประเภทข้อมูลเดียวกันกับอาร์กิวเมนต์หรือ <code>NULL&nbsp;</code> หากส่วนใดส่วนหนึ่งของอาร์กิวเมนต์เป็นค่า null</td></tr><tr><td>คำนิยาม</td><td><p>แสดงค่าสูงสุดของสองอาร์กิวเมนต์ ซึ่งต้องเป็นประเภทข้อมูลเดียวกัน</p><p><code>MIN </code>ยังสามารถนำไปใช้กับฟิลด์เดียวเป็นการรวบรวมได้</p></td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">MIN(4,7) = 4<br>MIN(#3/25/1986#, #2/20/2021#) = #3/25/1986#<br>MIN([Name]) = "Abebi"</pre></td></tr><tr><td>หมายเหตุ</td><td><p><b>สำหรับสตริง</b></p><p>โดยปกติแล้ว <code>MIN</code> จะเป็นค่าที่มาก่อนตามลำดับตัวอักษร</p><p class="note">สำหรับแหล่งข้อมูลของฐานข้อมูล ค่าสตริง <code>MIN</code> จะเป็นค่าที่ต่ำสุดในลำดับการจัดเรียงที่กำหนดตามฐานข้อมูลของคอลัมน์นั้น</p><p><b>สำหรับวันที่</b></p><p>สำหรับวันที่ <code>MIN</code> เป็นวันแรกที่สุด หาก <code>MIN</code> เป็นการรวบรวม ผลลัพธ์จะไม่มีลำดับชั้นวันที่ หาก <code>MIN</code> คือการเปรียบเทียบ ผลลัพธ์จะคงลำดับชั้นวันที่ไว้</p><p><b>เป็นการรวบรวม</b></p><p><code>MIN(expression)</code> เป็นฟังก์ชันรวมและแสดงผลลัพธ์รวมเพียงรายการเดียว สิ่งนี้จะแสดงเป็น <code>AGG(expression)</code> ในการแสดงเป็นภาพ</p><p><b>เป็นการเปรียบเทียบ</b></p><p><code>MIN(expr1, expr2)</code> เปรียบเทียบค่าทั้งสองและแสดงค่าระดับแถว</p><p>ดูเพิ่มเติมที่ <code><a href="#MAX" class="xref">MAX</a></code></p></td></tr></tbody></table>

### PERCENTILE

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>PERCENTILE(expression, number)</code></td></tr><tr><td>คำนิยาม</td><td>แสดงค่าเปอร์เซ็นต์ไทล์จากนิพจน์ที่กำหนดซึ่งสอดคล้องกับ <code>&lt;number&gt;</code> ที่ระบุ <code>&lt;number&gt;</code> ต้องอยู่ระหว่าง 0 ถึง 1 (โดยรวม) และต้องเป็นค่าตัวเลขคงที่</td></tr><tr><td>ตัวอย่าง</td><td><pre xml:space="preserve">PERCENTILE([Score], 0.9)</pre></td></tr><tr><td>ข้อจำกัดของฐานข้อมูล</td><td><p>ฟังก์ชันนี้ใช้ได้กับแหล่งข้อมูลต่อไปนี้: การเชื่อมต่อ Microsoft Excel และไฟล์ข้อความที่ไม่ใช่แบบเดิม, การแยกข้อมูลและการแยกข้อมูลประเภทแหล่งข้อมูลเท่านั้น (เช่น Google Analytics, OData หรือ Salesforce), แหล่งข้อมูล Sybase IQ 15.1 ขึ้นไป, แหล่งข้อมูล Oracle 10 ขึ้นไป, แหล่งข้อมูล Cloudera Hive และ Hortonworks Hadoop Hive, EXASolution 4.2 ขึ้นไป</p><p>สำหรับแหล่งข้อมูลประเภทอื่นๆ คุณสามารถแยกข้อมูลของคุณลงในไฟล์การแยกข้อมูลเพื่อใช้ฟังก์ชันนี้ได้ ดู<a href="https://help.tableau.com/current/pro/desktop/th-th/extracting_data.htm" target="_blank">แยกข้อมูลของคุณ</a></p></td></tr></tbody></table>

### STDEV

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>STDEV(expression)</code></td></tr><tr><td>คำนิยาม</td><td>แสดงค่าเบี่ยงเบนมาตรฐานทางสถิติของค่าทั้งหมดในนิพจน์ที่กำหนดตามตัวอย่างของประชากร</td></tr></tbody></table>

### STDEVP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>STDEVP(expression)</code></td></tr><tr><td>คำนิยาม</td><td>แสดงค่าเบี่ยงเบนมาตรฐานทางสถิติของค่าทั้งหมดในนิพจน์ที่กำหนดตามประชากรที่ได้รับการชดเชย</td></tr></tbody></table>

### SUM

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>SUM(expression)</code></td></tr><tr><td>คำนิยาม</td><td>แสดงผลรวมของค่าทั้งหมดในนิพจน์ ค่า null จะถูกละเว้น</td></tr><tr><td>หมายเหตุ</td><td><code>SUM</code> ใช้ได้กับฟิลด์ตัวเลขเท่านั้น</td></tr></tbody></table>

### VAR

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>VAR(expression)</code></td></tr><tr><td>คำนิยาม</td><td>แสดงค่าความแปรปรวนทางสถิติของค่าทั้งหมดในนิพจน์ที่กำหนดตามตัวอย่างของประชากร</td></tr></tbody></table>

### VARP

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>ไวยากรณ์</td><td><code>VARP(expression)</code></td></tr><tr><td>คำนิยาม</td><td>แสดงค่าความแปรปรวนทางสถิติของค่าทั้งหมดในนิพจน์ที่กำหนดตามประชากรทั้งหมด</td></tr></tbody></table>

  

## สร้างการคำนวณรวม

ทำตามขั้นตอนด้านล่างเพื่อเรียนรู้วิธีสร้างการคำนวณรวม

1. ใน Tableau Desktop ให้เชื่อมต่อกับแหล่งข้อมูลที่บันทึกไว้ **ตัวอย่าง - Superstore** ที่มาพร้อมกับ Tableau
2. ไปที่เวิร์กชีต แล้วเลือกการวิเคราะห์ \> สร้างฟิลด์ที่คำนวณ
3. ในตัวแก้ไขการคำนวณที่เปิดขึ้น ให้ทำดังนี้
    
    - ตั้งชื่อฟิลด์ที่คำนวณว่า Margin (ส่วนต่าง)
    - ป้อนสูตรต่อไปนี้:
        
        `IIF(SUM([Sales]) !=0, SUM([Profit])/SUM([Sales]), 0)`
        
        **หมายเหตุ**: คุณสามารถใช้การอ้างอิงฟังก์ชันในการค้นหาและเพิ่มฟังก์ชันการรวบรวมและฟังก์ชันอื่นๆ (เช่น ฟังก์ชัน IIF เชิงตรรกะในตัวอย่างนี้) ในสูตรการคำนวณ หากต้องการข้อมูลเพิ่มเติม โปรดดู[ใช้การอ้างอิงฟังก์ชันในตัวแก้ไขการคำนวณ](https://help.tableau.com/current/public/desktop/th-th/calculations_calculatedfields_tips.htm#functions)
    - เมื่อเสร็จแล้ว ให้คลิกตกลง
    
    การคำนวณรวมใหม่จะปรากฏในส่วน**การคำนวณ**ในแผง**ข้อมูล** คุณสามารถใช้ฟิลด์นี้ในการแสดงเป็นภาพได้มากกว่าหนึ่งรายการ เช่นเดียวกับฟิลด์อื่นๆ
    
    **หมายเหตุ**: การคำนวณการรวมจะเป็นการวัดผลเสมอ
    
    เมื่อวาง Margin ลงในแถบหรือการ์ดในเวิร์กชีต ชื่อจะเปลี่ยนเป็น AGG(Margin) ซึ่งจะบ่งชี้ว่าเป็นการคำนวณรวมและไม่สามารถรวมต่อไปได้อีก
    
    ![กราฟิกที่แสดงสิ่งที่เกิดขึ้นเมื่อคุณวางการคำนวณรวมลงในบนแถบ ฟิลด์นี้แสดงคำนำหน้า AGG](/tableau/current/th-th/public/desktop/th-th/Img/calc_agg8.png)

## กฎของการคำนวณรวม

การคำนวณรวมจะใช้กฎต่อไปนี้

- สำหรับการคำนวณรวมใดๆ คุณไม่สามารถรวมค่ารวมและค่าที่ไม่ใช่ค่ารวมเข้าด้วยกันได้ ตัวอย่างเช่น `SUM(Price)*[Items]` ไม่ใช่นิพจน์ที่ถูกต้องเนื่องจาก SUM(Price) เป็นค่ารวมและ Items ไม่ใช่ค่ารวม อย่างไรก็ตาม ทั้ง `SUM(Price*Items)` และ `SUM(Price)*SUM(Items)` นั้นถูกต้อง
- ค่าคงที่ในนิพจน์จะเป็นค่ารวมหรือไม่ใช่ค่ารวมก็ได้แล้วแต่ความเหมาะสม ตัวอย่างเช่น: ทั้ง `SUM(Price*7)` และ `SUM(Price)*7` เป็นนิพจน์ที่ถูกต้อง
- ฟังก์ชันทั้งหมดสามารถประเมินได้จากค่ารวม อย่างไรก็ตาม อาร์กิวเมนต์ของฟังก์ชันที่กำหนดจะต้องเป็นค่ารวมทั้งหมดหรือไม่ใช่ค่ารวมทั้งหมด ตัวอย่างเช่น `MAX(SUM(Sales),Profit)` ไม่ใช่นิพจน์ที่ถูกต้องเนื่องจาก Sales เป็นค่ารวมและ Profit ไม่ใช่ค่ารวม อย่างไรก็ตาม, `MAX(SUM(Sales),SUM(Profit))` เป็นนิพจน์ที่ถูกต้อง
- ผลลัพธ์ของการคำนวณรวมจะเป็นการวัดผลเสมอ ซึ่งรวมถึงนิพจน์ เช่น ATTR(Dimension) หรือ MIN(Dimension)
- เช่นเดียวกับการรวมที่กำหนดไว้ล่วงหน้า การคำนวณรวมจะมีการคำนวณอย่างถูกต้องสำหรับผลรวมทั้งหมด หากต้องการข้อมูลเพิ่มเติม โปรดดู “รวมทั้งหมด”

## ดูเพิ่มเติม

[ทำความเข้าใจการคำนวณ: การคำนวณรวม](https://help.tableau.com/current/public/desktop/th-th/calculations_calculatedfields_understand_types.htm#Aggregate)

[การรวมข้อมูลใน Tableau](https://help.tableau.com/current/public/desktop/th-th/calculations_aggregation.htm)

[ฟังก์ชันใน Tableau](https://help.tableau.com/current/public/desktop/th-th/functions.htm)

[ฟังก์ชัน Tableau (ตามหมวดหมู่)](https://help.tableau.com/current/public/desktop/th-th/functions_all_categories.htm)

[ฟังก์ชัน Tableau (เรียงตามตัวอักษร)](https://help.tableau.com/current/public/desktop/th-th/functions_all_alphabetical.htm)