---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 39da1b5d3491c0cb60edc76c57e792ba03a869aa3e13fb811abac22f8662875b
title: ตัวเชื่อมต่อที่สร้างด้วย Web Data Connector 3.0 SDK
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/examples_wdc_connector_sdk.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/examples_wdc_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 23f8e8f44014d439d7e6271245b286e93c980a3a868f5d3160eeb412ed55cc46
description: Use and build connectors with the Web Data Connector 3.0 SDK for web data and APIs.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตัวเชื่อมต่อที่สร้างด้วย Web Data Connector 3.0 SDK

ตัวเชื่อมต่อข้อมูลเว็บ 3.0 เป็นเวอร์ชันล่าสุดของตัวเชื่อมต่อข้อมูลเว็บ ซึ่งเป็นโซลูชันของ Tableau สำหรับการเชื่อมต่อกับข้อมูลในเว็บแอปพลิเคชันและบริการที่แสดงผ่าน API แทนไดรเวอร์ ODBC/JDBC

Web Data Connector 3.0 SDK มีเครื่องมือที่คุณต้องการเพื่อสร้างตัวเชื่อมต่อแบบกำหนดเองของคุณกับข้อมูลเว็บ นอกจากนี้ คุณยังสามารถใช้ตัวเชื่อมต่อที่สร้างโดยพาร์ทเนอร์จาก Tableau Exchange ได้

**หมายเหตุ:** ตัวเชื่อมต่อข้อมูลเว็บ 3.0 เป็นส่วนหนึ่งของ Tableau รุ่น 2022.3

## เกี่ยวกับ Web Data Connector 3.0

ในส่วนที่ต่างไปจากการทำซ้ำของตัวเชื่อมต่อข้อมูลเว็บก่อนหน้านี้ และคล้ายคลึงกับ Tableau Connector SDK Web Data Connector 3.0 ช่วยให้คุณสร้างตัวเชื่อมต่อแบบกำหนดเองไปยังข้อมูลเว็บและจัดแพ็กเกจตัวเชื่อมต่อเป็นไฟล์ .taco ได้ สามารถใช้ตัวเชื่อมต่อ WDC 3.0 ได้เหมือนเช่นเดียวกับตัวเชื่อมต่อที่ใช้ไดรเวอร์ที่สร้างขึ้นโดยใช้ Tableau Connector SDK และคุณไม่ต้องโฮสต์ตัวเชื่อมต่อบนเว็บเซิร์ฟเวอร์ของคุณเอง

เช่นเดียวกับตัวเชื่อมต่อ .taco อื่นๆ ตัวเชื่อมต่อ WDC 3.0 ได้มีแพ็กเกจและลงนามในไฟล์ .jar ที่มีชุดของไฟล์ XML และ Javascript/TypeScript ไฟล์เหล่านี้กำหนดลักษณะและการทำงานของตัวเชื่อมต่อ ได้แก่

- UI ของตัวเชื่อมต่อบนเว็บ
- การเรียก API เพื่อดึงข้อมูลจากปลายทางแอปพลิเคชันหรือปลายทางบริการของคุณ
- คำแนะนำในการแมปข้อมูลที่ดึงออกมาเป็นการแยกข้อมูลของ Tableau

### ข้อจำกัดของตัวเชื่อมต่อ WDC 3.0

- เมื่อใช้แหล่งข้อมูล WDC 3.0 ในการเชื่อมต่อใน Tableau การเพิ่มการเชื่อมต่อหลายรายการไปยังแหล่งข้อมูลอื่นจะ_ไม่_ รองรับ
- แม้ Web Data Connector 3.0 จะยังคงแยกข้อมูลได้เพียงอย่างเดียว แต่ช่วยให้คุณแสดงข้อมูลเป็นภาพและเผยแพร่การวิเคราะห์ของคุณได้เหมือนกับแหล่งข้อมูลอื่นๆ

## สร้างตัวเชื่อมต่อของคุณเอง

หากต้องการเริ่มต้นสร้างตัวเชื่อมต่อแบบกำหนดเองของคุณ โปรดดูเอกสาร [Web Data Connector 3.0](https://help.tableau.com/current/api/webdataconnector/th-th/index.html) อย่างเป็นทางการ

## ใช้ตัวเชื่อมต่อที่สร้างด้วย Web Data Connector 3.0 SDK

เมื่อสร้างตัวเชื่อมต่อด้วย Web Data Connector 3.0 SDK แล้ว ให้ทำตามขั้นตอนเหล่านี้เพื่อใช้กับ Tableau ดังนี้

1. ดาวน์โหลดไฟล์ตัวเชื่อมต่อ \[ชื่อตัวเชื่อมต่อ\].taco
2. วางไฟล์ .taco ในไดเรกทอรีต่อไปนี้ (ตำแหน่งเริ่มต้น):
    - สำหรับ 2021.2 และใหม่กว่า <table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>สำหรับ <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>สำหรับ Tableau Prep Builder</th><th>สำหรับ Tableau Server</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\My Tableau Repository\Connectors</li><li>macOS - /Users/[user]/Documents/My Tableau Repository/Connectors</li></ul></td><td><ul><li>Windows: C:\ผู้ใช้\[ผู้ใช้ Windows]\เอกสาร\ที่เก็บใน Tableau Prep ของฉัน\ตัวเชื่อมต่อ</li><li>MacOS: /Users//Documents/My Tableau Prep Repository/Connectors</li></ul></td><td><ul><li><p>Windows: C:\Program Files\Tableau\Connectors</p></li><li><p>Linux: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
    - สำหรับปี 2021.1 และเก่ากว่า<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 33%;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>สำหรับ <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>สำหรับ Tableau Prep Builder</th><th>สำหรับ Tableau Server, Tableau Prep Conductor, Tableau Prep Flow Authoring</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\My Tableau Repository\Connectors</li><li>macOS - /Users/[user]/Documents/My Tableau Repository/Connectors</li></ul></td><td><ul><li>Windows: C:\ผู้ใช้\[ผู้ใช้ Windows]\เอกสาร\ที่เก็บใน Tableau Prep ของฉัน\ตัวเชื่อมต่อ</li><li>MacOS: /Users//Documents/My Tableau Prep Repository/Connectors</li></ul></td><td><ul><li>Tableau Server: [ไดเรกทอรี_การติดตั้ง_Tableau_Server]/data/tabsvc/vizqlserver/Connectors</li></ul><p>ในการเปิดใช้งานตัวเชื่อมต่อสำหรับ Prep คุณต้องเพิ่ม taco ของคุณในตำแหน่งต่อไปนี้</p><ul><li>Tableau Prep Conductor: [ไดเรกทอรี_การติดตั้ง_Tableau_Server]/data/tabsvc/flowprocessor/Connectors</li><li>การเขียนเว็บโฟลว์ Tableau Prep: [ไดเรกทอรี_การติดตั้ง_Tableau_Server]/data/tabsvc/flowqueryservice/Connectors</li></ul></td></tr></tbody></table>

**หมายเหตุ:** เมื่อคุณติดตั้งตัวเชื่อมต่อแล้ว ตัวเชื่อมต่อนั้นจะปรากฏในรายการตัวเชื่อมต่อใน Tableau

หากคุณพบปัญหาเกี่ยวกับไลบรารี WDC ตัวจำลอง หรือตัวอย่างใดๆ ของนักพัฒนา โปรด [แจ้งปัญหาบน Github](https://github.com/tableau/wdc3/issues)

## เชื่อมต่อ Tableau กับข้อมูล

1. เริ่ม Tableau และภายใต้ การเชื่อมต่อ ให้เลือกชื่อของตัวเชื่อมต่อที่คุณเพิ่งติดตั้ง หากต้องการดูรายการตัวเชื่อมต่อข้อมูลทั้งหมด โปรดเลือก เพิ่มเติม ในส่วน ไปยังเซิร์ฟเวอร์
2. ป้อนข้อมูลที่คุณได้รับข้อความแจ้ง แล้วเลือก เข้าสู่ระบบ
3. รอสักครู่ในขณะที่ตัวเชื่อมต่อดึงข้อมูลของคุณไปยัง Tableau
4. เลือกแท็บชีตเพื่อเริ่มต้นการวิเคราะห์

## ลำดับการโหลดสำหรับตัวเชื่อมต่อ

หากตัวเชื่อมต่อมีคลาสเดียวกันกับตัวเชื่อมต่อที่ลงทะเบียนแล้ว ตัวเชื่อมต่อใหม่จะได้รับการปฏิเสธ ตัวเชื่อมต่อที่โหลดก่อนมีความสำคัญกว่าเมื่อตัวเชื่อมต่อสองตัวใช้ชื่อคลาสเดียวกัน

ตัวเชื่อมต่อโหลด Tableau ตามไดเรกทอรีตามลำดับต่อไปนี้

1. ตัวเชื่อมต่อ Tableau ในตัว
2. ตัวเชื่อมต่อที่อยู่ใน`C:\Program Files\Tableau\Connectors`(Windows) หรือ`/opt/tableau/connectors` (Linux)
3. ตัวเชื่อมต่อที่อยู่ใน`My Tableau Repository/Connectors`
4. (ไม่บังคับ) ตัวเชื่อมต่อในเส้นทาง dev ที่ระบุโดย`-DConnectPluginsPath`

## ปัญหาที่ทราบแล้ว (Tableau Server เท่านั้น)

เมื่อพยายามเชื่อมต่อกับตัวเชื่อมต่อที่ใช้ WDC 3.0 บน Tableau Server ผู้ใช้จะเห็นข้อความแสดงข้อผิดพลาด “Tableau Server (เวอร์ชัน <หมายเลขเวอร์ชัน>) พบข้อผิดพลาดขณะทำงานกับเวิร์กชีตนี้”

ข้อผิดพลาดนี้เกิดขึ้นเนื่องจากตัวเชื่อมต่อที่ใช้ตัวเชื่อมต่อข้อมูลบนเว็บ 3.0 ที่ใช้สร้างเวิร์กบุ๊กไม่เข้ากันได้กับ Tableau Server แบบหลายโหนด ปัญหานี้ได้รับการแก้ไขในการเผยแพร่การบำรุงรักษา หากต้องการข้อมูลเพิ่มเติม โปรดดูบทความในฐานข้อมูล[เมื่อสร้างเว็บโดยใช้ตัวเชื่อมที่ใช้ WDC 3.0 จะได้รับ HTTP 503 พร้อมข้อผิดพลาด “พบข้อผิดพลาด”](https://help.tableau.com/current/public/desktop/th-th/%3Chttps://issues.salesforce.com/issue/a028c00000yDv5zAAC/unable-to-use-the-connector-created-by-customers-as-the-taco-file-with-wdc-30-sdk-and-receiving- http-สถานะ-รหัส-503>)

## ดูเพิ่มเติม

- [ตั้งค่าแหล่งข้อมูล](https://help.tableau.com/current/public/desktop/th-th/datasource_prepare.htm) เพิ่มข้อมูลเพิ่มเติมลงในแหล่งข้อมูลนี้หรือเตรียมข้อมูลของคุณก่อนที่คุณจะวิเคราะห์
- [สร้างแผนภูมิและวิเคราะห์ข้อมูล](https://help.tableau.com/current/public/desktop/th-th/design_and_analyze.htm) – เริ่มการวิเคราะห์ข้อมูลของคุณ

- [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk) ค้นหาข้อมูลและเครื่องมือเพื่อสร้างและทดสอบตัวเชื่อมต่อที่คุณกำหนดเอง
- [ใช้ตัวเชื่อมต่อที่สร้างโดยพาร์ทเนอร์จาก Tableau Exchange](https://help.tableau.com/current/public/desktop/th-th/gallery_connectors.htm) ค้นหาและติดตั้งตัวเชื่อมต่อจาก Tableau Exchange