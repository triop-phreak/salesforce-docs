---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cc5c199faa65266b5ca5e70f41a337910bc5c84ecda0616185a97053a7e261e7
title: จัดรูปแบบฟิลด์ข้อมูลด้านภูมิศาสตร์ใน Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/maps_geographicroles.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/maps_geographicroles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 50d6d49dbde42d6733f8b7a5eab35a12e577696d038acb09e434d4e842ff5da4
description: Assign geographic roles to fields so you can use them to create map views.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดบทบาททางภูมิศาสตร์

บทความนี้อธิบายวิธีการกำหนดบทบาททางภูมิศาสตร์ให้กับฟิลด์ใน Tableau เพื่อให้คุณสามารถใช้สร้างมุมมองแผนที่ได้

_บทบาททางภูมิศาสตร์_ จะเชื่อมค่าแต่ละค่าในฟิลด์เข้ากับค่าละติจูดและลองติจูด เมื่อคุณกำหนดบทบาททางภูมิศาสตร์ให้ฟิลด์ Tableau จะกำหนดค่าละติจูดและลองติจูดไปยังแต่ละตำแหน่งในข้อมูลของคุณ โดยขึ้นอยู่กับข้อมูลที่สร้างไว้แล้วในเซิร์ฟเวอร์แผนที่ Tableau

## กำหนดบทบาททางภูมิศาสตร์ให้กับฟิลด์

การกำหนดบทบาททางภูมิศาสตร์ขึ้นอยู่กับประเภทของตำแหน่ง (เช่น รัฐเทียบกับรหัสไปรษณีย์) ช่วยให้มั่นใจว่าข้อมูลของคุณจะถูกพล็อตลงในมุมมองแผนที่อย่างถูกต้อง ตัวอย่างเช่น คุณสามารถกำหนดบทบาททางภูมิศาสตร์ของเมืองให้กับฟิลด์ที่มีรายชื่อเมืองได้

เมื่อฟิลด์ได้รับการกำหนดบทบาททางภูมิศาสตร์ Tableau จะสร้างมุมมองแผนที่เมื่อคุณเพิ่มฟิลด์ใน **รายละเอียด** บนบัตร **เครื่องหมาย** กล่าวคือ Tableau _ระบุพิกัดทางภูมิศาสตร์_ ของข้อมูลในฟิลด์

**กำหนดบทบาททางภูมิศาสตร์ให้กับฟิลด์**

- ในแผงข้อมูล คลิกไอคอนประเภทข้อมูลที่อยู่ถัดจากฟิลด์ เลือก บทบาททางภูมิศาสตร์ แล้วเลือกบทบาททางภูมิศาสตร์ที่คุณต้องการกำหนดให้กับฟิลด์

![เมนูบทบาททางภูมิศาสตร์เพื่อเลือกประเภทบทบาททางภูมิศาสตร์](/tableau/current/th-th/pro/desktop/th-th/Img/georoles1.png)

เมื่อคุณกำหนดบทบาททางภูมิศาสตร์ให้กับฟิลด์แล้ว Tableau จะเพิ่มฟิลด์สองฟิลด์ให้กับพื้นที่การวัดผลของแผงข้อมูล ซึ่งได้แก่ละติจูด (ที่สร้างขึ้น) และลองจิจูด (ที่สร้างขึ้น)

ฟิลด์เหล่านี้จะมีค่าละติจูดและลองจิจูด และจะได้รับการกำหนดบทบาททางภูมิศาสตร์แบบละติจูดและลองจิจูด หากคุณดับเบิลคลิกที่แต่ละฟิลด์ Tableau จะเพิ่มฟิลด์ไปที่แถบคอลัมน์และแถว และสร้างมุมมองแผนที่โดยใช้แผนที่พื้นหลังของ Tableau  
![การวัดละติจูดและลองจิจูดที่สร้างขึ้นโดย Tableau](/tableau/current/th-th/pro/desktop/th-th/Img/georoles2.png)

## ประเภทบทบาททางภูมิศาสตร์ใน Tableau

ตารางต่อไปนี้อธิบายบทบาททางภูมิศาสตร์ที่มีอยู่ใน Tableau บทบาทส่วนใหญ่เป็นแบบสากล แต่บางบทบาทก็จำกัดเฉพาะสหรัฐอเมริกาเท่านั้น

คุณสามารถกำหนดบทบาททางภูมิศาสตร์ให้กับฟิลด์ได้ตามประเภทของข้อมูลทางภูมิศาสตร์ที่มีอยู่ ตัวอย่างเช่น คุณสามารถกำหนดบทบาททางภูมิศาสตร์ของสนามบินให้กับฟิลด์ที่มีรหัสสมาคมขนส่งทางอากาศระหว่างประเทศ (IATA) ได้

หากข้อมูลตำแหน่งของคุณไม่ตรงกับบทบาทเหล่านี้ คุณอาจต้องนำเข้าพิกัดทางภูมิศาสตร์ที่กำหนดเองเพื่อพล็อตข้อมูลบนแผนที่ หากต้องการข้อมูลเพิ่มเติม โปรดดู[ตำแหน่งทางภูมิศาสตร์ที่ Tableau ไม่รู้จักและลงจุดไว้บนแผนที่](https://help.tableau.com/current/pro/desktop/th-th/custom_geocoding.htm)

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Shaded-NoBorder.css');" class="TableStyle-Shaded-NoBorder" cellspacing="0"><colgroup><col class="Column-Column1"><col class="Column-Column1"></colgroup><tbody><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><b>บทบาททางภูมิศาสตร์</b></td><td class="BodyD-Column1-Body1"><b>กำหนดบทบาทให้กับฟิลด์หากมี:</b></td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">สนามบิน</td><td class="BodyD-Column1-Body2">รหัสสนามบินของสมาคมขนส่งทางอากาศระหว่างประเทศ (IATA) หรือ องค์การการบินพลเรือนระหว่างประเทศ (ICAO)</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">รหัสพื้นที่ (สหรัฐฯ)</td><td class="BodyD-Column1-Body1">รหัสพื้นที่โทรศัพท์ (สหรัฐฯ) ที่เป็นตัวเลขเท่านั้น</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">CBSA/MSA (สหรัฐฯ)</td><td class="BodyD-Column1-Body2">พื้นที่ทางสถิติที่อิงตามพื้นที่หลักของสหรัฐอเมริกา (CBSA) ซึ่งประกอบด้วย พื้นที่ทางสถิตินครหลวง (MSA) ตามที่นิยามโดยสำนักการจัดการและการงบประมาณสหรัฐอเมริกา ระบบจะรู้จักรหัสและชื่อ CBSA/MSA</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">เมือง</td><td class="BodyD-Column1-Body1">เมืองทั่วโลกที่มีประชากรมากกว่า 15,000 คน ชื่อเป็นภาษาอังกฤษ (สหราชอาณาจักรหรือสหรัฐอเมริกา) ฝรั่งเศส เยอรมนี สเปน โปรตุเกส (บราซิล) ญี่ปุ่น เกาหลี และจีน (ตัวย่อและตัวเต็ม)</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">เขตรัฐสภา (สหรัฐฯ)</td><td class="BodyD-Column1-Body2">เขตรัฐสภาของสหรัฐฯ</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">ประเทศ/ภูมิภาค</td><td class="BodyD-Column1-Body1">ประเทศ ภูมิภาค และอาณาเขตทั่วโลก ชื่อเป็นภาษาอังกฤษ (สหราชอาณาจักรหรือสหรัฐอเมริกา), ฝรั่งเศส (แคนาดาและฝรั่งเศส), เยอรมัน, สเปน, บราซิล-โปรตุเกส, ญี่ปุ่น, เกาหลี, จีน (ตัวย่อและตัวเต็ม), สวีดิช ไทย และดัชต์ Tableau ยังรู้จัก FIPS 10, ISO 3166-1 alpha 2, และ ISO 3166-1 alpha 3 อีกด้วย ชื่ออาจมีหลายรูปแบบ รวมถึงแบบยาว แบบสั้น และตัวย่อที่หลากหลาย</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">เคาน์ตี้</td><td class="BodyD-Column1-Body2">การแบ่งการดูแลระดับที่สองสำหรับประเทศที่เลือก ตัวอย่างเช่น ประเทศสหรัฐฯ เขตการปกครองฝรั่งเศส วิกฤตกาลเยอรมัน เป็นต้น<br><br><b>หมายเหตุ:</b> คำนิยามสำหรับการแบ่งการดูแลระดับที่สองอาจแตกต่างกันในแต่ละประเทศ ใน Tableau การแบ่งการดูแลระดับที่สองทั้งหมดมีการระบุพิกัดทางภูมิศาสตร์ด้วยบทบาททางภูมิศาสตร์ของเคาน์ตี้ หากต้องการข้อมูลเพิ่มเติม โปรดดูส่วน <a href="https://help.tableau.com/current/pro/desktop/th-th/maps_data.htm#Counties" class="xref">ข้อมูลตำแหน่งที่ตั้งที่ Tableau สนับสนุนสำหรับการสร้างมุมมองแผนที่</a></td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">ระบบการตั้งชื่อของหน่วยอาณาเขตสำหรับสถิติ (NUTS) ของยุโรป</td><td class="BodyD-Column1-Body1">รหัส NUTS (ระบบการตั้งชื่อของหน่วยอาณาเขตสำหรับสถิติ) ระดับ 1–3 รองรับรหัสและชื่อ รวมถึงคำเหมือน</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">ละติจูด</td><td class="BodyD-Column1-Body2">ละติจูดเป็นค่าองศาทศนิยม พร้อมใช้งานเฉพาะสำหรับฟิลด์ตัวเลขเท่านั้น</td></tr><tr class="Body-Body1"><td class="BodyE-Column1-Body1">ลองจิจูด</td><td class="BodyD-Column1-Body1">ลองจิจูดเป็นค่าองศาทศนิยม พร้อมใช้งานเฉพาะสำหรับฟิลด์ตัวเลขเท่านั้น</td></tr><tr class="Body-Body2"><td class="BodyE-Column1-Body2">รัฐ/จังหวัด</td><td class="BodyD-Column1-Body2">รัฐ จังหวัด และการแบ่งการดูแลระดับที่หนึ่งทั่วโลก ชื่อเป็นภาษาอังกฤษ (สหราชอาณาจักรหรือสหรัฐอเมริกา) ฝรั่งเศส เยอรมนี สเปน โปรตุเกส (บราซิล) ญี่ปุ่น เกาหลี และจีน (ตัวย่อและตัวเต็ม) <b>หมายเหตุ:</b> บางชื่ออาจมีอยู่ในรูปแบบท้องถิ่นเท่านั้น</td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1">รหัสไปรษณีย์</td><td class="BodyA-Column1-Body1">รหัสไปรษณีย์สำหรับประเทศที่เลือก ตัวอย่างเช่น รหัสไปรษณีย์แบบห้าหลักของสหรัฐฯ รหัสไปรษณีย์แบบสี่หลักของออสเตรเลีย รหัสไปรษณีย์แบบห้าหลักของเยอรมนี เป็นต้น หากต้องการข้อมูลเพิ่มเติม โปรดดูส่วน <a href="https://help.tableau.com/current/pro/desktop/th-th/maps_data.htm#ZIP" target="_blank" class="xref">ข้อมูลตำแหน่งที่ตั้งที่ Tableau สนับสนุนสำหรับการสร้างมุมมองแผนที่</a></td></tr></tbody></table>

## ดูเพิ่มเติม:

[ข้อมูลตำแหน่งที่ตั้งที่ Tableau สนับสนุนสำหรับการสร้างมุมมองแผนที่](https://help.tableau.com/current/pro/desktop/th-th/maps_data.htm)

[ตำแหน่งทางภูมิศาสตร์ที่ Tableau ไม่รู้จักและลงจุดไว้บนแผนที่](https://help.tableau.com/current/pro/desktop/th-th/custom_geocoding.htm)

[ผสมผสานข้อมูลทางภูมิศาสตร์](https://help.tableau.com/current/pro/desktop/th-th/maps_customgeocode_ex_datablend.htm)

[สร้าง Tableau Maps จากไฟล์เชิงพื้นที่](https://help.tableau.com/current/pro/desktop/th-th/maps_shapefiles.htm)

[แก้ไขสถานที่ที่ไม่รู้จักหรือคลุมเครือ](https://help.tableau.com/current/pro/desktop/th-th/maps_editlocation.htm)