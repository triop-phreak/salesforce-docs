---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4d0d7dc3b76821597cbb72473065c72575abd2fdec8ec82ec24240c6dc0362d6
title: กำหนดค่าการผสานรวม Einstein Discovery
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/config_einstein_extensions.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/config_einstein_extensions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cdb9e82326dee4af3feedce76fbf59b5ad828c83979bcad73517f7fa2de224e3
description: Configure Einstein Discovery integration for dashboards, analytics, and Prep flows in Tableau Cloud.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่าการผสานรวม Einstein Discovery

Tableau Server รองรับการผสานรวมกับ Einstein Discovery เริ่มต้นที่เวอร์ชัน 2021.1.0 ซึ่งทำให้ผู้เขียนและผู้ดูเวิร์กบุ๊กและแดชบอร์ดสามารถใช้งานการคาดการณ์ของ Einstein Discovery ได้ การคาดการณ์ของ Einstein Discovery พร้อมให้บริการเมื่อมีการเขียนลำดับงานบนไซต์ตั้งแต่เวอร์ชัน 2021.2.0

Einstein Discovery ใน Tableau ได้รับการขับเคลื่อนโดย [salesforce.com](http://salesforce.com/) หากต้องการทราบข้อกำหนดที่เกี่ยวข้อง โปรดศึกษาข้อตกลงของคุณกับ [salesforce.com](http://salesforce.com/)

หากคุณต้องการผสานรวม Einstein Discovery กับ Tableau Server จะมีขั้นตอนการกำหนดค่าที่จำเป็นหลายขั้นตอนที่ต้องดำเนินการ รวมถึงขั้นตอนบางอย่างใน Tableau Server และบางขั้นตอนใน Salesforce org ที่เรียกใช้งาน Einstein Discovery ภาพรวมนี้จะสรุปขั้นตอนต่างๆ สำหรับส่วนขยายของแดชบอร์ด ส่วนขยายการวิเคราะห์ และส่วนขยาย Tableau Prep และจะแสดงลิงก์ไปยังหัวแต่ละหัวข้อแบบเฉพาะเจาะจงพร้อมขั้นตอนในการกำหนดค่าเซิร์ฟเวอร์ให้เสร็จสิ้น

หากต้องการรายละเอียดเกี่ยวกับวิธีใช้การคาดการณ์ Einstein Discovery ใน Tableau รวมถึงข้อกำหนดด้านใบอนุญาตและสิทธิ์ โปรดดู [ผสานรวมการคาดการณ์ Einstein Discovery ใน Tableau](https://help.tableau.com/current/pro/desktop/th-th/einstein_discovery_predictions.htm) ใน Tableau Desktop และวิธีใช้การเขียนเว็บ หากต้องการข้อมูลเกี่ยวกับการเพิ่มการคาดการณ์ในลำดับงาน โปรดดู [เพิ่มการคาดการณ์ Einstein Discovery ลงในลำดับงานของคุณ](https://help.tableau.com/current/prep/th-th/prep_predictions.htm)

## ส่วนขยายของแดชบอร์ด Einstein Discovery

ส่วนขยายของแดชบอร์ด Einstein Discovery ช่วยให้ผู้เขียนเวิร์กบุ๊กแสดงการคาดการณ์แบบเรียลไทม์ใน Tableau ได้ ส่วนขยายของแดชบอร์ดจะส่งการคาดการณ์แบบออนดีมานด์ในเชิงโต้ตอบ โดยใช้ข้อมูลแหล่งที่มาในเวิร์กบุ๊ก Tableau และแบบจำลองที่ขับเคลื่อนโดย Einstein Discovery ที่ปรับใช้ใน Salesforce

หากต้องการกำหนดค่า Tableau Server สำหรับส่วนขยายของแดชบอร์ด Einstein Discovery คุณต้องดำเนินการดังต่อไปนี้

1. ใน Tableau Server:
    1. เปิดใช้งานโทเค็น OAuth ที่บันทึกไว้สำหรับการเชื่อมต่อข้อมูลและส่วนขยายใน Tableau Server [อนุญาตโทเค็นการเข้าถึงที่บันทึกไว้](https://help.tableau.com/current/server-linux/th-th/allow_saved_tokens.htm)
    2. เปิดใช้งานส่วนขยายของแดชบอร์ดจากเซิร์ฟเวอร์ โปรดดู : [จัดการส่วนขยายของแดชบอร์ดและการแสดงเป็นภาพใน Tableau Server](https://help.tableau.com/current/server-linux/th-th/dashboard_extensions_server.htm)
2. ใน Salesforce ในองค์กรที่เรียกใช้ Einstein Discovery:
    1. [กำหนดค่า CORS ใน Salesforce.com สำหรับการผสานรวม Einstein Discovery ใน Tableau Server](https://help.tableau.com/current/server-linux/th-th/config_cors_sfdc.htm)
    2. ใน Salesforce ให้สร้างแอปที่เชื่อมต่อในองค์กรที่เรียกใช้ Tableau CRM โปรดดู [ขั้นตอนที่ 1: กำหนดค่าการผสานรวมแอปใน Salesforce](https://help.tableau.com/current/server-linux/th-th/config_oauth_sfdc.htm#createSF-connectedApp)
3. ใน Tableau Server ให้กำหนดค่าเซิร์ฟเวอร์สำหรับข้อมูลเข้าสู่ระบบ SF OAuth ที่บันทึกไว้โดยใช้ข้อมูลจากแอปที่เชื่อมต่อ [ขั้นตอนที่ 2: กำหนดค่า Tableau Server สำหรับ Salesforce.com OAuth](https://help.tableau.com/current/server-linux/th-th/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## ส่วนขยายการวิเคราะห์ Einstein Discovery

ส่วนขยายการวิเคราะห์ Einstein Discovery ทำให้ผู้ใช้ของคุณสามารถฝังการคาดการณ์ลงในฟิลด์ที่คำนวณของ Tableau ได้โดยตรง สคริปต์การคำนวณตารางกำหนดให้มีการคาดการณ์จากแบบจำลองที่ปรับใช้ใน Salesforce โดยการส่งผ่าน ID การคาดการณ์ที่เกี่ยวข้องและป้อนข้อมูลที่แบบจำลองกำหนด ใช้ Model Manager ใน Salesforce เพื่อสร้างสคริปต์การคำนวณตาราง Tableau อัตโนมัติ แล้ววางสคริปต์ดังกล่าวลงในฟิลด์ที่คำนวณเพื่อใช้ในเวิร์กบุ๊ก Tableau

หากต้องการกำหนดค่า Tableau Server สำหรับส่วนขยายการวิเคราะห์ Einstein Discovery คุณต้องดำเนินการดังต่อไปนี้

1. ใน Tableau Server:
    1. เปิดใช้งานโทเค็น OAuth ที่บันทึกไว้สำหรับการเชื่อมต่อข้อมูลและส่วนขยายใน Tableau Server [อนุญาตโทเค็นการเข้าถึงที่บันทึกไว้](https://help.tableau.com/current/server-linux/th-th/allow_saved_tokens.htm)
    2. เปิดใช้งานส่วนขยายการวิเคราะห์สำหรับเซิร์ฟเวอร์และกำหนดค่าประเภทการเชื่อมต่อ โปรดดู : [กำหนดค่าการเชื่อมต่อกับส่วนขยายการวิเคราะห์](https://help.tableau.com/current/server-linux/th-th/config_r_tabpy.htm)
2. ใน Salesforce ให้สร้างแอปที่เชื่อมต่อในองค์กรที่เรียกใช้ Einstein Discovery โปรดดู [ขั้นตอนที่ 1: กำหนดค่าการผสานรวมแอปใน Salesforce](https://help.tableau.com/current/server-linux/th-th/config_oauth_sfdc.htm#createSF-connectedApp)
3. ใน Tableau Server ให้กำหนดค่าเซิร์ฟเวอร์สำหรับข้อมูลเข้าสู่ระบบ SF OAuth ที่บันทึกไว้โดยใช้ข้อมูลจากแอปที่เชื่อมต่อ [ขั้นตอนที่ 2: กำหนดค่า Tableau Server สำหรับ Salesforce.com OAuth](https://help.tableau.com/current/server-linux/th-th/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## ส่วนขยาย Tableau Prep Einstein Discovery

_รองรับใน Tableau Server และ Tableau Cloud ตั้งแต่เวอร์ชัน 2021.2.0_

ส่วนขยาย Tableau Prep Einstein Discovery ช่วยให้ผู้ใช้สามารถฝังการคาดการณ์ Einstein ได้โดยตรงในลำดับงานของพวกเขาเมื่อสร้างลำดับงานบนเว็บ

หากต้องการกำหนดค่า Tableau Server หรือ Tableau Cloudสำหรับส่วนขยาย Tableau Prep Einstein Discovery คุณต้องดำเนินการดังต่อไปนี้

1. ใน Tableau Server:
    1. เปิดใช้งานโทเค็น OAuth ที่บันทึกไว้สำหรับการเชื่อมต่อข้อมูลและส่วนขยายใน Tableau Server โปรดดู [อนุญาตโทเค็นการเข้าถึงที่บันทึกไว้](https://help.tableau.com/current/server-linux/th-th/allow_saved_tokens.htm)
    2. เปิดใช้งานส่วนขยาย Tableau Prep จากเซิร์ฟเวอร์ โปรดดู [เปิดใช้งานส่วนขยาย Tableau Prep](https://help.tableau.com/current/server-linux/th-th/web_author_flows.htm#prep_extensions)
2. ใน Salesforce ให้สร้างแอปที่เชื่อมต่อในองค์กรที่เรียกใช้ Einstein Discovery โปรดดู [ขั้นตอนที่ 1: กำหนดค่าการผสานรวมแอปใน Salesforce](https://help.tableau.com/current/server-linux/th-th/config_oauth_sfdc.htm#createSF-connectedApp)
3. ใน Tableau Server ให้กำหนดค่าเซิร์ฟเวอร์สำหรับข้อมูลเข้าสู่ระบบ SF OAuth ที่บันทึกไว้โดยใช้ข้อมูลจากแอปที่เชื่อมต่อ [ขั้นตอนที่ 2: กำหนดค่า Tableau Server สำหรับ Salesforce.com OAuth](https://help.tableau.com/current/server-linux/th-th/config_oauth_sfdc.htm#configServerSF-SavedOAuth)

## บทความอื่นๆ ในส่วนนี้