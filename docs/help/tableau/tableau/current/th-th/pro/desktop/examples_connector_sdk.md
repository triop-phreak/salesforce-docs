---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 24f66a06f667094673080afd85e17cbb4b25ba7f48185268a14e1747ed91ff59
title: ตัวเชื่อมต่อที่สร้างด้วย Tableau Connector SDK
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/examples_connector_sdk.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/examples_connector_sdk.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff6df31e692bb80ae368ed68266fddbe588bb48386c7fb56d9c2e7f9695583d3
description: Use and install connectors built with the Tableau Connector SDK from the Tableau Exchange.
products:
  - Tableau Desktop
  - Tableau Server
  - Tableau Prep
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตัวเชื่อมต่อที่สร้างด้วย Tableau Connector SDK

Tableau มีการเชื่อมต่อที่ยอดเยี่ยมซึ่งช่วยให้คุณเห็นภาพข้อมูลจากทุกที่ นอกเหนือจากเครื่องมือเชื่อมต่อในตัวและตัวเชื่อมต่อสร้างโดยพาร์ทเนอร์เพิ่มเติม (มีอยู่ใน [Tableau Exchange](https://extensiongallery.tableau.com/)) Tableau ยังมอบเครื่องมือในการสร้างตัวเชื่อมต่อที่กำหนดเองด้วย Tableau Connector SDK

**หมายเหตุ:** ตัวเชื่อมต่อที่สร้างโดยใช้ Tableau Connector SDK บางครั้งเรียกว่าปลั๊กอินเนื่องจาก “เสียบเข้ากับ” Tableau เพื่อให้คุณสามารถเชื่อมต่อกับข้อมูลของคุณได้

## เกี่ยวกับ Tableau Connector SDK และไฟล์ตัวเชื่อมต่อ

คุณสามารถใช้ Tableau Connector SDK เพื่อสร้างและกำหนดตัวเชื่อมต่อเองได้ ตัวเชื่อมต่อสร้างโดยพาร์ทเนอร์ (ไม่ว่าจะสร้างโดยคุณหรือบุคคลอื่น) มักจะรองรับคุณสมบัติส่วนใหญ่เช่นเดียวกับตัวเชื่อมต่อ Tableau ในตัว ซึ่งรวมถึง [การกำหนดแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/datasource_prepare.htm) [การแสดงภาพข้อมูลของคุณ](https://help.tableau.com/current/pro/desktop/th-th/getstarted_buildmanual_ex1basic.htm) [การเผยแพร่ไปยังเซิร์ฟเวอร์](https://help.tableau.com/current/pro/desktop/th-th/publish_overview.htm) (หากเซิร์ฟเวอร์มีตัวเชื่อมต่อ) และอื่นๆ

ตัวเชื่อมต่อแต่ละตัวประกอบด้วยชุดของไฟล์ XML และ JavaScript ที่บีบอัดเป็นไฟล์ .jar ที่มีแพ็กเกจไฟล์เดียว และมีนามสกุลไฟล์ ".taco" ไฟล์ TACO นี้ลงนามโดยนักพัฒนาโดยใช้ผู้ออกใบรับรองสาธารณะที่เชื่อถือได้ ไฟล์ XML และ JavaScript เป็นไฟล์การกำหนดค่าที่อธิบายดังนี้

- องค์ประกอบ UI ที่จำเป็นในการรวบรวมอินพุตของผู้ใช้เพื่อสร้างการเชื่อมต่อกับแหล่งข้อมูล
- ภาษาถิ่นหรือการปรับแต่งที่จำเป็นสำหรับการเชื่อมต่อ
- วิธีเชื่อมต่อโดยใช้ไดรเวอร์ ODBC หรือ JDBC

ตัวเชื่อมต่อที่พัฒนาโดยใช้ Tableau Connector SDK เหมาะสำหรับการเชื่อมต่อกับไดรเวอร์ ODBC หรือ JDBC ซึ่งเชื่อมต่อโดยใช้ SQL เทคโนโลยีเบื้องหลังทำงานได้ดีกับฐานข้อมูลความสัมพันธ์

## รองรับตัวเชื่อมต่อที่สร้างโดยพาร์ทเนอร์

Tableau ไม่รองรับตัวเชื่อมต่อที่สร้างโดยพาร์ทเนอร์ อย่างไรก็ตาม หากคุณต้องการความช่วยเหลือ มีสถานที่บางแห่งที่คุณสามารถค้นหาข้อมูลเพิ่มเติมได้

- หน้าของพาร์ทเนอร์บางหน้าใน Tableau Exchange มีลิงก์การสนับสนุน โดยตรงเพื่อช่วยเหลือคุณ
- ค้นหาลิงก์สนับสนุนหรือไฟล์ README ในหน้าดาวน์โหลดไดรเวอร์ที่เกี่ยวข้องกับตัวเชื่อมต่อของคุณ
- ติดต่อผู้สร้างตัวเชื่อมต่อผ่านทางลิงก์เว็บไซต์นักพัฒนาใน Tableau Exchange

## สร้างตัวเชื่อมต่อของคุณเอง

ในการสร้างตัวเชื่อมต่อที่คุณกำหนดเอง ให้ใช้เครื่องมือและคำแนะนำในที่เก็บ [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk) บน GitHub

**หมายเหตุ:** หากคุณพบปัญหาเกี่ยวกับ SDK หรือตัวอย่างนักพัฒนา โปรด [ส่งปัญหาบน GitHub](https://github.com/tableau/connector-plugin-sdk/issues)

## ส่งตัวเชื่อมต่อไปยัง Tableau Exchange

หากคุณต้องการส่งตัวเชื่อมต่อของคุณไปยัง Tableau Exchange ให้ทำตาม [ขั้นตอนที่อธิบายไว้ใน Tableau Connector SDK](https://tableau.github.io/connector-plugin-sdk/docs/gallery-submission)

## ใช้ตัวเชื่อมต่อที่สร้างด้วย Tableau Connector SDK

หลังจากที่คุณสร้างตัวเชื่อมต่อด้วย Tableau Connector SDK แล้ว ให้ทำตามขั้นตอนเหล่านี้เพื่อใช้กับ Tableauดังนี้

1. ดาวน์โหลดไฟล์ตัวเชื่อมต่อ \[ชื่อตัวเชื่อมต่อ\].taco
2. วางไฟล์ .taco ในไดเรกทอรีต่อไปนี้ (ตำแหน่งเริ่มต้น):
    
    <table class="simple-table" style="width: 100%;"><colgroup><col style="width: 264px;"><col style="width: 33%;"><col></colgroup><tbody><tr><th>สำหรับ <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></th><th>สำหรับ Tableau Prep Builder</th><th>สำหรับ Tableau Server, Tableau Prep Conductor, Tableau Prep Flow Authoring</th></tr><tr><td><ul><li>Windows - C:\Users\[Windows User]\Documents\My Tableau Repository\Connectors</li><li>macOS - /Users/[user]/Documents/My Tableau Repository/Connectors</li></ul></td><td><ul><li>Windows: C:\ผู้ใช้\[ผู้ใช้ Windows]\เอกสาร\ที่เก็บใน Tableau Prep ของฉัน\ตัวเชื่อมต่อ</li><li>MacOS: /Users//Documents/My Tableau Prep Repository/Connectors</li></ul></td><td><ul><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\vizqlserver\Connectors</p></li><li><p>Windows: C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowminerva\Connectors</p></li><li><p>C:\ProgramData\Tableau\Tableau Server\data\tabsvc\flowprocessor\Connectors</p></li><li><p>Linux: /opt/tableau/connectors</p></li></ul></td></tr></tbody></table>
3. ก่อนที่คุณจะเชื่อมต่อ ให้ติดตั้งไดรเวอร์ ODBC หรือ JDBC ปฏิบัติตามคำแนะนำในการติดตั้งไดรเวอร์ที่ได้รับจากแหล่งข้อมูลของคุณ

เมื่อคุณติดตั้งตัวเชื่อมต่อแล้ว ตัวเชื่อมต่อนั้นจะปรากฏในรายการตัวเชื่อมต่อใน Tableau

## เชื่อมต่อ Tableau กับข้อมูล

1. เริ่ม Tableau และภายใต้ การเชื่อมต่อ ให้เลือกชื่อของตัวเชื่อมต่อที่คุณเพิ่งติดตั้ง หากต้องการดูรายการตัวเชื่อมต่อข้อมูลทั้งหมด โปรดเลือก เพิ่มเติม ในส่วน ไปยังเซิร์ฟเวอร์
2. ป้อนข้อมูลที่คุณได้รับข้อความแจ้ง แล้วเลือก เข้าสู่ระบบ
3. รอสักครู่ในขณะที่ตัวเชื่อมต่อดึงข้อมูลของคุณไปยัง Tableau
4. เลือกแท็บชีตเพื่อเริ่มต้นการวิเคราะห์

## เกี่ยวกับลำดับการโหลดสำหรับตัวเชื่อมต่อ

หากตัวเชื่อมต่อมีคลาสเดียวกันกับตัวเชื่อมต่อที่ลงทะเบียนแล้ว ตัวเชื่อมต่อใหม่จะได้รับการปฏิเสธ ซึ่งหมายความว่าตัวเชื่อมต่อที่โหลดก่อนจะมีความสำคัญกว่าเมื่อตัวเชื่อมต่อสองตัวใช้ชื่อคลาสเดียวกัน

ตัวเชื่อมต่อโหลด Tableau ตามไดเรกทอรีตามลำดับต่อไปนี้

1. ตัวเชื่อมต่อ Tableau ในตัว
2. ตัวเชื่อมต่อที่อยู่ใน`C:\Program Files\Tableau\Connectors`(Windows) หรือ`/opt/tableau/connectors` (Linux)
3. ตัวเชื่อมต่อที่อยู่ใน`My Tableau Repository/Connectors`
4. (ไม่บังคับ) ตัวเชื่อมต่อในเส้นทาง dev ที่ระบุโดย`-DConnectPluginsPath`

## ดูเพิ่มเติม

- [ตั้งค่าแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/datasource_prepare.htm) เพิ่มข้อมูลเพิ่มเติมลงในแหล่งข้อมูลนี้หรือเตรียมข้อมูลของคุณก่อนที่คุณจะวิเคราะห์
- [สร้างแผนภูมิและวิเคราะห์ข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/design_and_analyze.htm) – เริ่มการวิเคราะห์ข้อมูลของคุณ

- [Tableau Connector SDK](https://github.com/tableau/connector-plugin-sdk) ค้นหาข้อมูลและเครื่องมือเพื่อสร้างและทดสอบตัวเชื่อมต่อที่คุณกำหนดเอง
- [ใช้ตัวเชื่อมต่อที่สร้างโดยพาร์ทเนอร์จาก Tableau Exchange](https://help.tableau.com/current/pro/desktop/th-th/gallery_connectors.htm) ค้นหาและติดตั้งตัวเชื่อมต่อจาก Tableau Exchange