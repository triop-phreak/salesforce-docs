---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2af810203d5cab957d9f4d6df1bcc8c2184a67cfa299a127c217f566b5ae0db5
title: ซิงโครไนซ์กลุ่ม Active Directory ทั้งหมดตามกำหนดการ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/qs_ad_group_sync.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/qs_ad_group_sync.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d6cf2338ac3a2a1d8429a673dcbe94c152a538de3afa7a2e4b21d6e20ae92a10
description: Synchronize all Active Directory groups on Tableau Server on a schedule.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ซิงโครไนซ์กลุ่ม Active Directory ทั้งหมดตามกำหนดการ

หลังจากนำเข้ากลุ่ม Active Directory ใน Tableau Server แล้ว คุณสามารถตรวจสอบให้แน่ใจว่ากลุ่มมีการซิงโครไนซ์เสมอใน Tableau Server โดยการสร้างกำหนดการ คุณยังซิงโครไนซ์กลุ่ม Active Directory ทั้งหมดบนเซิร์ฟเวอร์แบบออนดีมานด์ได้ทุกเมื่อ ระบบจะใช้การตั้งค่าบทบาทในไซต์ขั้นต่ำสำหรับกลุ่มเมื่อผู้ใช้ได้รับการซิงโครไนซ์

**หมายเหตุ**: ในบริบทการซิงโครไนซ์ผู้ใช้หรือกลุ่ม Tableau Server ที่กำหนดค่าด้วยที่เก็บข้อมูลประจำตัว LDAP จะเทียบเท่ากับ Active Directory ฟีเจอร์การซิงโครไนซ์ Active Directory ใน Tableau Server ทำงานอย่างไร้รอยต่อร่วมกับโซลูชันไดเรกทอรี LDAP ที่กำหนดค่าไว้อย่างเหมาะสม

ตั้งแต่เวอร์ชัน 2021.1.23, 2021.2.21, 2021.3.20, 2021.4.15, 2022.1.11, 2022.3.3, 2023.1 คุณสามารถกำหนดขีดจำกัดเวลาสูงสุดที่การซิงโครไนซ์กลุ่มที่กำหนดเวลาไว้อาจใช้เวลาก่อนที่จะถูกยกเลิก ขีดจำกัดเวลาเริ่มต้นคือ 4 ชั่วโมง หากต้องการข้อมูลเพิ่มเติม โปรดดูที่ [backgrounder.timeout.sync\_ad\_group](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#backgrounder_timeout_ad_group_sync)

## 1 กำหนดบทบาทในไซต์ขั้นต่ำสำหรับการซิงโครไนซ์

ในไซต์ ให้คลิกกลุ่ม เลือกกลุ่ม จากนั้นคลิกการดำเนินการ > บทบาทในไซต์ขั้นต่ำ เลือกบทบาทในไซต์ขั้นต่ำ แล้วคลิกเปลี่ยนบทบาทในไซต์ ผู้ดูแลระบบเซิร์ฟเวอร์และไซต์สามารถกำหนดบทบาทในไซต์ขั้นต่ำสำหรับผู้ใช้ในกลุ่มที่จะนำไปใช้ระหว่างการซิงโครไนซ์ Active Directory หากคุณไม่ได้ตั้งค่าบทบาทในไซต์ขั้นต่ำ ระบบจะเพิ่มผู้ใช้ใหม่เป็นไม่มีใบอนุญาต

![เมนูดรอปดาวน์พร้อมตัวเลือกในการเปลี่ยนบทบาทไซต์สำหรับกลุ่ม](/tableau/current/th-th/server-linux/th-th/Img/qs_adsync_1.png)

การซิงโครไนซ์อาจเลื่อนขั้นบทบาทในไซต์ของผู้ใช้ แต่จะไม่ลดขั้นบทบาทในไซต์ของผู้ใช้

## 2 กำหนดเวลา

ผู้ดูแลระบบเซิร์ฟเวอร์สามารถเปิดใช้การซิงโครไนซ์สำหรับกลุ่ม Active Directory ทั้งหมดได้ในแท็บทั่วไปของหน้าการตั้งค่าสำหรับเซิร์ฟเวอร์ เปิดใช้การซิงโครไนซ์ เลือกความถี่ จากนั้นคลิกบันทึก

![แบบฟอร์มที่มีตัวเลือกในการตั้งค่าการซิงโครไนซ์ Active Directory ตามกำหนดการสม่ำเสมอ](/tableau/current/th-th/server-linux/th-th/Img/qs_adsync_2.png)

กลุ่ม Active Directory ทั้งหมดในเซิร์ฟเวอร์จะได้รับการซิงโครไนซ์ตามกำหนดการเดียวกัน

## 3 เรียกใช้การซิงโครไนซ์แบบออนดีมานด์ (ไม่บังคับ)

ในแท็บทั่วไปของหน้าการตั้งค่า ให้คลิกซิงโครไนซ์ทุกกลุ่มเพื่อซิงโครไนซ์กลุ่ม Active Directory ทั้งหมดบน Tableau Server ทันที คลิกปุ่มนี้ได้ทุกเมื่อเพื่อให้แน่ใจว่ากลุ่ม Active Directory ทั้งหมดบนเซิร์ฟเวอร์แสดงผู้ใช้และการเปลี่ยนแปลงใหม่

![แบบฟอร์มที่มีตัวเลือกการตั้งค่าสำหรับการซิงโครไนซ์ Active Directory รวมถึงตัวเลือกในการซิงโครไนซ์กลุ่มทั้งหมด](/tableau/current/th-th/server-linux/th-th/Img/qs_adsync_3.png)

คลิกซิงโครไนซ์ทุกกลุ่มเพื่อซิงโครไนซ์กลุ่ม Active Directory ทั้งหมดบนเซิร์ฟเวอร์นอกเวลาของกำหนดการ

## 4 ดูสถานะของงานการซิงโครไนซ์

ผู้ดูแลระบบเซิร์ฟเวอร์และไซต์สามารถดูผลลัพธ์ของงานการซิงโครไนซ์ Active Directory ในมุมมองสำหรับการดูแลระบบ**งานที่ดำเนินการในพื้นหลังที่ไม่ใช่การแยกข้อมูล** คลิกสถานะบนเซิร์ฟเวอร์หรือไซต์ ในการวิเคราะห์ ให้คลิกงานที่ดำเนินการในพื้นหลังที่ไม่ใช่การแยกข้อมูล แล้วกรองงานคิวซิงค์กลุ่ม Active Directory และซิงค์กลุ่ม Active Directory

![หน้าต่างสถานะเซิร์ฟเวอร์แสดงทาสก์พื้นหลังที่ทำทาสก์บนเซิร์ฟเวอร์](/tableau/current/th-th/server-linux/th-th/Img/groups_adsync_viewtasks.png)

**คิวซิงค์กลุ่ม Active Directory** จะจัดคิวการเรียกใช้งาน**ซิงค์กลุ่ม Active Directory**