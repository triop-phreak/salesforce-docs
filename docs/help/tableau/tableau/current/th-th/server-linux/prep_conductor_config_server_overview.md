---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7748a40f5d2ad12396d20e048883a24f3fe6d2ac0260a4d8a893487737682063
title: เปิดใช้งานและกำหนดค่า Tableau Prep Conductor บน Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/prep_conductor_config_server_overview.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/prep_conductor_config_server_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79adb3687cff086a9c64972b5c4537db6422e20310f6663df1b1baef4e6bbfb5
description: Enable and configure Tableau Prep Conductor on Tableau Server with Data Management.
products:
  - Tableau Prep
  - Tableau Data Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เปิดใช้งานและกำหนดค่า Tableau Prep Conductor บน Tableau Server

_รองรับใน Tableau Server เวอร์ชัน 2019.1 และใหม่กว่า_

Tableau Prep Conductor ได้รับอนุญาตผ่าน Data Management ตามการปรับใช้งานแต่ละครั้ง ซึ่งอิงตามผู้ใช้หรืออิงตามคอร์เป็นหลัก การปรับใช้จะรวมการติดตั้ง Tableau Server ที่ได้รับใบอนุญาตและใช้งานจริงและการติดตั้ง Tableau Server ที่ได้รับใบอนุญาตและไม่ได้ใช้งานจริงซึ่งรองรับการติดตั้งใช้งานจริง หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการนำไปใช้งาน โปรดดู [คู่มือการนำไปใช้งานของ Tableau](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_welcome.htm)

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีการทำงานของใบอนุญาต Tableau Prep Conductor โปรดดู [สิทธิ์อนุญาต Data Management](https://help.tableau.com/current/server-linux/th-th/dm_license.htm)

### โทโพโลยีเซิร์ฟเวอร์

เมื่อคุณติดตั้ง Tableau Server และเปิดใช้งาน Tableau Prep Conductor โดยใช้ผลิตภัณฑ์ Data Management โปรแกรมติดตั้งก็จะเปิดใช้งาน Tableau Prep Conductor โดยอัตโนมัติตามค่าเริ่มต้น

สำหรับการติดตั้งแบบหลายโหนด อินสแตนซ์ของ Tableau Prep Conductor เพียงอินสแตนซ์เดียวจะเปิดใช้งานบนโหนดใดๆ ที่ติดตั้งแบ็กกราวเดอร์ตามค่าเริ่มต้น ในตัวอย่างด้านล่าง Tableau Prep Conductor จะเปิดใช้งานบนโหนด 2 และ 3 ซึ่งจะเปิดใช้งานแบ็กกราวเดอร์ด้วย แต่ไม่ใช่บนโหนด 1,4 และ 5

![หน้าสถานะเซิร์ฟเวอร์ Tableau ที่แสดงว่า Tableau Prep Conductor เปิดใช้งานบนโหนด 2 และ 3 โดยที่โปรแกรมพื้นหลังก็เปิดใช้งานเช่นกัน แต่ไม่ได้เปิดใช้งานบนโหนด 1, 4 และ 5](/tableau/current/th-th/server-linux/th-th/Img/prep_conductor_multinode.png)

ด้านล่างนี้คือการแสดงภาพของเวิร์กโฟลว์ดังกล่าว

![โฟลว์ชาร์ตที่จะแนะนำคุณตลอดขั้นตอนการติดตั้งและกำหนดค่า Tableau Server ใหม่ รวมถึงการอัปเกรดเซิร์ฟเวอร์ที่มีอยู่](/tableau/current/th-th/server-linux/th-th/Img/prep_conductor_config_server_workflow.png)

## ขั้นตอนถัดไป:

การติดตั้ง Tableau Server ใหม่: [ขั้นตอนที่ 1 (ติดตั้งใหม่): ติดตั้ง Tableau Server ที่มี Tableau Prep Conductor](https://help.tableau.com/current/server-linux/th-th/prep_conductor_new_install.htm)

การติดตั้ง Tableau Server ที่มีอยู่: [ขั้นตอนที่ 1 (การติดตั้งที่มีอยู่): เปิดใช้งาน Tableau Prep Conductor](https://help.tableau.com/current/server-linux/th-th/prep_conductor_add_to_existing_install.htm)

### ใครสามารถดำเนินการนี้ได้บ้าง

ผู้ดูแลระบบเซิร์ฟเวอร์สามารถติดตั้ง Tableau Server และเปิดใช้งาน Tableau Prep Conductor ได้

การตั้งค่าระดับเซิร์ฟเวอร์สามารถกำหนดค่าได้โดยผู้ดูแลระบบ Tableau Server และการตั้งค่าระดับไซต์สามารถกำหนดค่าได้โดยผู้ดูแลระบบ Tableau Server และผู้ดูแลระบบไซต์

## บทความอื่นๆ ในส่วนนี้