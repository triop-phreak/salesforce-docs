---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5d9d2773aed533b5c5b81c4446fcff59b87bbb0f3d7bd1789d4750030fb8991f
title: ใช้ธีมการจัดรูปแบบที่กำหนดเอง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/formatting_custom_themes.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/formatting_custom_themes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a37c300ef936c6f40630373d43e1cfe68adc2256df95b21bd7218f086497baf0
description: Use custom formatting themes to apply consistent formatting across workbooks.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ใช้ธีมการจัดรูปแบบที่กำหนดเอง

Tableau มาพร้อมกับตัวเลือกการจัดรูปแบบต่างๆ มากมายเพื่อให้คุณสามารถปรับแต่งการแสดงเป็นภาพและแดชบอร์ดให้เหมาะกับความต้องการของคุณได้ หากคุณใช้การจัดรูปแบบเดียวกันสำหรับเวิร์กบุ๊กหลายรายการ หรือหากคุณมีแบบอักษรและสีพิเศษที่เหมาะสมกับธุรกิจของคุณมากกว่า คุณสามารถใช้ธีมการจัดรูปแบบที่กำหนดเองเพื่อประหยัดเวลาได้ ธีมที่กำหนดเองจะนำตัวเลือกการจัดรูปแบบของคุณไปใช้กับเวิร์กบุ๊ก Tableau ทั้งหมดได้อย่างรวดเร็ว

คุณสามารถเพิ่มธีมที่กำหนดเองลงในเวิร์กบุ๊ก Tableau ของคุณได้โดยการนำเข้าไฟล์ JSON ที่ระบุตัวเลือกการจัดรูปแบบของคุณ ในทำนองเดียวกัน หากคุณกำลังดูเวิร์กบุ๊กและต้องการใช้ธีมเดียวกันกับเวิร์กบุ๊กอื่น คุณสามารถส่งออกไฟล์ธีมที่กำหนดเองได้

หมายเหตุ: ฟีเจอร์นี้มีเฉพาะใน Tableau Desktop 2025.1 เท่านั้น

## นำเข้าธีมที่กำหนดเอง

1. เปิด Tableau Desktop และสร้างเวิร์กชีต
2. จากแถบเครื่องมือ เลือกจัดรูปแบบ
3. เลือกนำเข้าธีมที่กำหนดเอง…  
      
    ![เมนูรูปแบบที่มีตัวเลือก "นำเข้าธีมที่กำหนดเอง"](/tableau/current/th-th/public/desktop/th-th/Img/formatting_import_customtheme.png)
4. เลือกไฟล์ JSON ที่จะนำเข้าและเลือกเปิด
    
    กล่องโต้ตอบจะปรากฏขึ้นพร้อมตัวเลือกแทนที่หรือ รักษาการแก้ไขการจัดรูปแบบใดๆ ที่มีอยู่ที่คุณได้ทำ  
      
    ![กล่องโต้ตอบที่ให้เลือกใช้ธีมที่กำหนดเองเพื่อแทนที่หรือรักษาการจัดรูปแบบปัจจุบัน](/tableau/current/th-th/public/desktop/th-th/Img/formatting_override_customtheme.png)
    
    คุณสามารถเลือกให้ธีมที่กำหนดเองแทนที่การเปลี่ยนแปลงการจัดรูปแบบทั้งหมดที่ทำกับเวิร์กบุ๊ก Tableau ของคุณก่อนที่จะนำเข้าธีมที่กำหนดเอง คุณสามารถเลือกที่จะเก็บการเปลี่ยนแปลงที่ทำผ่านแผงการจัดรูปแบบไว้ก่อนนำเข้าธีมที่กำหนดเองได้
    
    หมายเหตุ: หากคุณเลือกให้ธีมที่กำหนดเองแทนที่การแก้ไขการจัดรูปแบบที่มีอยู่ จะแทนที่เฉพาะการเปลี่ยนแปลงสไตล์ที่คุณรวมไว้ในไฟล์ JSON เท่านั้น และจะไม่เขียนทับการเปลี่ยนแปลงสไตล์ที่ทำผ่านตัวแก้ไขข้อความที่หลากหลาย
    
    แทนที่: ไฟล์ธีมที่กำหนดเองจะแทนที่การจัดรูปแบบใดๆ ที่ทำกับเวิร์กบุ๊ก Tableau ของคุณ
    
    รักษา: ไฟล์ธีมที่กำหนดเองจะรักษาการจัดรูปแบบใดๆ ที่ทำกับเวิร์กบุ๊ก Tableau ของคุณ
5. เลือกแทนที่หรือรักษา

ธีมที่กำหนดเองของคุณนำเข้าและจัดรูปแบบใช้กับเวิร์กบุ๊กของคุณ

## ส่งออกธีมที่กำหนดเอง

คุณสามารถส่งออกธีมที่กำหนดเองได้สองวิธี: คุณสามารถส่งออกไฟล์ธีมที่กำหนดเองหรือส่งออกเวิร์กบุ๊กที่มีการนำธีมที่กำหนดเองไปใช้ เมื่อคุณส่งออกธีม ไฟล์ส่งออกจะรวมตัวเลือกการจัดรูปแบบที่เลือกไว้ในเวิร์กชีตที่คุณเลือก ตัวอย่างเช่น หากคุณมีตัวเลือกการจัดรูปแบบที่แตกต่างกันในเวิร์กชีตสองรายการที่แตกต่างกันภายในเวิร์กบุ๊ก ไฟล์ธีมที่กำหนดเองที่คุณส่งออกจะสะท้อนตัวเลือกการจัดรูปแบบบนเวิร์กชีตที่คุณเลือกเมื่อคุณส่งออกไฟล์ เฉพาะองค์ประกอบสไตล์ที่ได้รับการสนับสนุนและมีอยู่ในไฟล์ธีมที่กำหนดเองเท่านั้นที่จะถูกส่งออก

### ส่งออกไฟล์ JSON ที่มีธีมที่กำหนดเอง

1. จากแถบเครื่องมือ เลือกจัดรูปแบบ
2. เลือกส่งออกธีมที่กำหนดเอง…  
      
    ![เมนูรูปแบบที่มีตัวเลือก "ส่งออกธีมที่กำหนดเอง"](/tableau/current/th-th/public/desktop/th-th/Img/formatting_export_customtheme.png)
3. ไปที่โฟลเดอร์ที่คุณต้องการบันทึกไฟล์ธีมที่กำหนดเองแล้วกดบันทึก

ตอนนี้คุณสามารถค้นหาไฟล์ธีมที่กำหนดเองในเครื่องได้แล้ว ไฟล์ธีมนี้สามารถนำเข้าและใช้งานร่วมกับเวิร์กบุ๊กอื่นได้

### ส่งออกเวิร์กบุ๊กโดยใช้ธีมที่กำหนดเอง

1. จากแถบเครื่องมือบนเวิร์กชีต เลือกไฟล์ แล้วเลือกบันทึกเป็น
    
    หรือคุณสามารถเลือกส่งออกเวิร์กบุ๊กแบบแพ็คเกจ
2. บันทึกเวิร์กบุ๊กจากไฟล์ .twb หรือ .twbx

เมื่อคุณเปิดเวิร์กบุ๊กใน Tableau อีกครั้ง ธีมที่กำหนดเองจะถูกนำไปใช้

## สร้างธีมไฟล์ JSON

ไฟล์ JSON เป็นไฟล์ที่ที่ใช้กำหนดรูปแบบในธีมที่คุณกำหนดเอง คุณสามารถสร้างไฟล์โดยใช้โปรแกรมแก้ไขข้อความที่คุณชื่นชอบ โดยอย่าลืมรวมองค์ประกอบสไตล์ที่คุณต้องการสำหรับธีมที่คุณกำหนดเองด้วย ใช้ไฟล์ตัวอย่างเป็นเทมเพลตในการสร้างไฟล์ของคุณ

มีทรัพยากรบุคคลที่สามมากมายที่สามารถช่วยคุณตรวจสอบไฟล์ของคุณได้ เช่น https://www.jsonschemvalidator.net

คัดลอกไฟล์สคีมา JSON ที่จำเป็นในการตรวจสอบไฟล์ธีมของคุณ[ที่นี่](https://help.tableau.com/samples/en-us/custom_themes/CustomThemesSchema_1.0.0.json)

### องค์ประกอบที่จะรวมไว้ในไฟล์ธีมที่กำหนดเอง

ไฟล์ธีมที่คุณกำหนดเองควรมีเวอร์ชัน ธีมพื้นฐาน องค์ประกอบของสไตล์ แอตทริบิวต์ของสไตล์ และตัวเลือกการจัดรูปแบบ

#### เวอร์ชัน

บรรทัดแรกของไฟล์ธีมที่กำหนดเองควรมีเวอร์ชัน ใน Tableau 25.1 หมายเลขเวอร์ชันคือ 1.0.0 และบรรทัดควรมีลักษณะดังนี้: "เวอร์ชัน": "1.0.0"

หมายเลขเวอร์ชันอาจได้รับการอัปเดตใน Tableau เวอร์ชันต่อๆ ไป

#### ธีมพื้นฐาน

รายการที่สองของไฟล์ธีมที่กำหนดเองควรประกอบด้วยธีมพื้นฐาน ธีมพื้นฐานสอดคล้องกับธีมเวิร์กบุ๊กที่มีอยู่แล้วใน Tableau และขึ้นอยู่กับ Tableau Desktop เวอร์ชันต่างๆ รูปแบบการจัดรูปแบบใดๆ ที่ระบุไว้ในไฟล์ธีม JSON จะถูกนำไปใช้บนธีมพื้นฐาน

| ธีมพื้นฐาน | สอดคล้องกับ | รายการในไฟล์ธีม |
| --- | --- | --- |
| เรียบ | Tableau Desktop เวอร์ชัน 10.x และใหม่กว่า | _"base-theme": "smooth"_ |
| ล้าง | Tableau Desktop เวอร์ชัน 8.0.x – 9.3.x | _"base-theme": "clean"_ |
| ทันสมัย | Tableau Desktop เวอร์ชัน 3.5 – 7.0 | _"base-theme": "modern"_ |
| คลาสสิค | Tableau Desktop เวอร์ชัน 1.0 – 3.2 | _"base-theme": "classic"_ |

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับธีมเวิร์กบุ๊ก โปรดดู[อัปเกรดหรือเปลี่ยนธีมเวิร์กบุ๊กของคุณ (Tableau Desktop เท่านั้น)](https://help.tableau.com/current/public/desktop/th-th/formatting_workbook.htm#Upgrade_or_change_your_workbook_theme)

#### องค์ประกอบสไตล์

องค์ประกอบสไตล์ระบุว่าตัวเลือกการจัดรูปแบบจะถูกนำไปใช้ที่ระดับใด ตัวอย่างเช่น แบบอักษรทั้งหมด ชื่อตัวกรอง หรือแบบอักษรเฉพาะคำแนะนำเครื่องมือ ดูตารางองค์ประกอบสไตล์สำหรับรายการองค์ประกอบที่มีให้เลือกเพื่อระบุ

#### แอตทริบิวต์ของสไตล์

แอตทริบิวต์ของสไตล์จะระบุส่วนขององค์ประกอบสไตล์ที่คุณต้องการให้ใช้ตัวเลือกการจัดรูปแบบ ตัวอย่างเช่น สีแบบอักษรและขนาดแบบอักษรสำหรับองค์ประกอบสไตล์ทั้งหมด

อย่าลืมตรวจสอบรายการแอตทริบิวต์ขององค์ประกอบสไตล์ที่คุณกำลังใช้ ตัวอย่างเช่น ในขณะที่องค์ประกอบสไตล์ไฮไลต์รองรับแอตทริบิวต์สไตล์สีพื้นหลัง แต่องค์ประกอบชื่อไฮไลต์จะไม่รองรับ

#### ตัวเลือกการจัดรูปแบบ

ตัวเลือกการจัดรูปแบบระบุว่าคุณต้องการใช้สิ่งใดกับองค์ประกอบสไตล์และแอตทริบิวต์สไตล์ ตัวอย่างเช่น สีของแบบอักษร ตระกูลแบบอักษร และขนาดแบบอักษร ตัวเลือกการจัดรูปแบบจะต้องป้อนเป็นสตริงหรือจำนวนเต็ม ขึ้นอยู่กับแอตทริบิวต์ของสไตล์ ต้องป้อนสีเป็นรหัสสีแบบเลขฐานสิบหก เช่น #FF0000

ประเภทอินพุต**สตริง** ประกอบด้วยข้อความ

ประเภทอินพุต**จำนวนเต็ม** ประกอบด้วยตัวเลขจำนวนเต็ม

### ตัวอย่างไฟล์ธีมที่กำหนดเอง

คัดสำเนา

```
{   "version": "1.0.0",    "base-theme": "smooth",    "styles": {        "all": {            "font-color": "#d16302",            "font-family": "Tableau Bold"        },        "worksheet": {            "font-color": "#d16302",            "font-family": "Tableau Bold",            "font-size": 14        },        "worksheet-title": {            "font-color": "#d16302",            "font-family": "Tableau Bold",            "font-size": 14        },        "view": {            "background-color": "#ffb370"        }    }}
```

### องค์ประกอบสไตล์ได้รับการสนับสนุนด้วยธีมที่กำหนดเอง

ตารางนี้ประกอบด้วยรายการองค์ประกอบสไตล์ที่รองรับและแอตทริบิวต์สไตล์ที่รองรับที่สอดคล้องกัน แม้ว่าองค์ประกอบสไตล์บางส่วนที่มีอยู่ใน Tableau จะยังไม่รองรับธีมที่กำหนดเองในปัจจุบัน แต่เราจะเพิ่มองค์ประกอบสไตล์เพิ่มเติมในรุ่นต่อไป เมื่อคุณนำเข้าไฟล์ธีมที่กำหนดเอง องค์ประกอบสไตล์ของไฟล์นั้นจะนำไปใช้กับเวิร์กชีตทั้งหมดในเวิร์กบุ๊ก

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 137px;"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">องค์ประกอบสไตล์</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">คำอธิบาย</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">แอตทริบิวต์ของสไตล์</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">ประเภทอินพุต</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1">ตัวเลือกการจัดรูปแบบ</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">all</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">จัดรูปแบบอักษรทั้งหมดทั่วทั้งเวิร์กบุ๊ก</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">เวิร์กชีต</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">จัดรูปแบบอักษรเริ่มต้นของเวิร์กชีต</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">worksheet-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">จัดรูปแบบอักษรของชื่อเวิร์กชีต</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">เคล็ดลับเครื่องมือ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">จัดรูปแบบอักษรของเคล็ดลับครื่องมือ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">dashboard-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">จัดรูปแบบชื่อแดชบอร์ด</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-weight</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่ระบุเป็น <code>normal</code> หรือ <code>bold</code></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">story-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">จัดรูปแบบอักษรของชื่อเรื่อง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">ส่วนหัว</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">จัดรูปแบบอักษรส่วนหัว</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">legend</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">จัดรูปแบบอักษรของเนื้อหาคำอธิบายและสีพื้นหลัง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">background-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000 องค์ประกอบนี้ยังรองรับตัวเลขเพิ่มเติมสองตัวเพื่อความโปร่งใส เช่น #FF000080</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">legend-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">จัดรูปแบบอักษรของชื่อคำอธิบายบนเวิร์กชีตทั้งหมด</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">filter</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">จัดรูปแบบอักษรของตัวกรองและสีพื้นหลังบนเวิร์กชีตทั้งหมด</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">background-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000 องค์ประกอบนี้ยังรองรับตัวเลขเพิ่มเติมสองตัวเพื่อความโปร่งใส เช่น #FF000080</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">filter-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">จัดรูปแบบอักษรของชื่อตัวกรองบนเวิร์กชีตทั้งหมด</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">parameter-ctrl</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">จัดรูปแบบอักษรของเนื้อหาพารามิเตอร์และสีพื้นหลังบนเวิร์กชีตทั้งหมด</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">background-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000 องค์ประกอบนี้ยังรองรับตัวเลขเพิ่มเติมสองตัวเพื่อความโปร่งใส เช่น #FF000080</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">parameter-ctrl-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">จัดรูปแบบอักษรชื่อการควบคุมพารามิเตอร์บนเวิร์กชีตทั้งหมด</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">highlighter</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">จัดรูปแบบอักษรไฮไลท์และสีพื้นหลังบนเวิร์กชีตทั้งหมด</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">background-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000 องค์ประกอบนี้ยังรองรับตัวเลขเพิ่มเติมสองตัวเพื่อความโปร่งใส เช่น #FF000080</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">Highlighter-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">จัดรูปแบบอักษรของหัวเรื่องการควบคุมเครื่องมือไฮไลท์บนเวิร์กชีตทั้งหมด</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-size</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">page-ctrl-title</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="2">จัดรูปแบบอักษรของชื่อการ์ดหน้าในเวิร์กชีตทั้งหมด</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">font-family</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่มีความยาวสูงสุด 50 อักขระ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">gridline</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">จัดรูปแบบเส้นตารางบนมุมมอง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-visibility</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่ระบุเป็น<i>เปิด</i>หรือ<i>ปิด</i></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-pattern</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่ระบุเป็น<i>เส้นไข่ปลา</i> <i>เส้นประ</i> หรือ<i>เส้นทึบ</i></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-width</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000 องค์ประกอบนี้ยังรองรับตัวเลขเพิ่มเติมสองตัวเพื่อความโปร่งใส เช่น #FF000080</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">zeroline</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="4">จัดรูปแบบเส้นศูนย์บนมุมมอง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-visibility</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่ระบุเป็น<i>เปิด</i>หรือ<i>ปิด</i></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-pattern</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่ระบุเป็น<i>เส้นไข่ปลา</i> <i>เส้นประ</i> หรือ<i>เส้นทึบ</i></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-width</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จำนวนเต็ม</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">จำนวนเต็มที่มีค่าต่ำสุดคือ 1 และค่าสูงสุดคือ 99</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">line-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000 องค์ประกอบนี้ยังรองรับตัวเลขเพิ่มเติมสองตัวเพื่อความโปร่งใส เช่น #FF000080</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mark</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">จัดรูปแบบสีเครื่องหมายบนมุมมอง</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">mark-color</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">มุมมอง</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">จัดรูปแบบสีพื้นหลังบนมุมมอง</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">&nbsp;</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">สตริง</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">สตริงที่เป็นไปตามรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000</td></tr></tbody></table>

## แก้ปัญหาการนำเข้าไฟล์ธีมที่กำหนดเอง

### องค์ประกอบสไตล์บางอย่างของฉันไม่ได้ถูกนำไปใช้

ไม่สามารถแสดงประเภทรูปแบบอักษรได้

แบบอักษรสามารถแสดงได้เฉพาะในกรณีที่มีการติดตั้งมาพร้อมกับ Tableau หรือมีแบบอักษรนั้นอยู่ในสภาพแวดล้อมของคุณ

การจัดรูปแบบถูกนำไปใช้ผ่านเครื่องมือแก้ไข Rich Text

หากคุณได้นำการอัปเดตการจัดรูปแบบไปใช้ผ่านเครื่องมือแก้ไข Rich Text แทนที่จะใช้แผงการจัดรูปแบบ การจัดรูปแบบจะยังคงอยู่หากคุณเลือกที่จะแทนที่การจัดรูปแบบที่มีอยู่เมื่อใช้ธีมที่กำหนดเอง สิ่งนี้เกิดขึ้นเพราะการจัดรูปแบบระบบสไตล์

### ไม่สามารถนำเข้าไฟล์ธีมได้

ไฟล์ธีมมีข้อผิดพลาด

ข้อความแสดงข้อผิดพลาดจะแจ้งตำแหน่งที่เกิดข้อผิดพลาด (เช่น สีตัวอักษร) ค้นหาองค์ประกอบสไตล์ในตารางองค์ประกอบสไตล์ และตรวจสอบว่ารายการของคุณในองค์ประกอบสไตล์ตรงกับแนวทางประเภทอินพุต ตัวอย่างเช่น สีเป็นชนิดข้อมูลแบบสตริงและต้องปฏิบัติตามการจัดรูปแบบของรหัสสีเลขฐานสิบหก เช่น #FF0000  
  
![ข้อความแสดงข้อผิดพลาดที่แสดงตำแหน่งของข้อผิดพลาดในการตรวจสอบไฟล์ธีม](/tableau/current/th-th/public/desktop/th-th/Img/formatting_error_customtheme.png)  

มีทรัพยากรบุคคลที่สามมากมายที่สามารถช่วยคุณตรวจสอบไฟล์ธีมของคุณได้ เช่น https://www.jsonschemvalidator.net

คัดลอกไฟล์สคีมา JSON ที่จำเป็นในการตรวจสอบไฟล์ธีมของคุณ[ที่นี่](https://help.tableau.com/samples/en-us/custom_themes/CustomThemesSchema_1.0.0.json)

ไฟล์ธีมมีขนาดใหญ่เกินไป

ไฟล์ธีมมีขนาดใหญ่สูงสุดได้ไม่เกิน 15,000 ไบต์ (หรื 15 KB) ตรวจสอบขนาดของไฟล์ภาพ แล้วลองอีกครั้ง

เส้นทางไฟล์ธีมยาวเกินไป

เส้นทางของไฟล์ไม่สามารถยาวเกิน 256 อักขระ ลดความยาวของเส้นทางไฟล์แล้วลองอีกครั้ง

ชื่อไฟล์ธีมอาจมีตัวอักษรที่ไม่ถูกต้อง

ชื่อไฟล์สามารถมีได้เฉพาะตัวอักษรตัวเลข จุด เส้นประ ช่องว่าง และขีดล่างเท่านั้น ลบตัวอักษรในชื่อไฟล์ที่ไม่ถูกต้องแล้วลองอีกครั้ง