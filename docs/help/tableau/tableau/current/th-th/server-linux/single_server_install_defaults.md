---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a839ec36a232a1213bb900f1a4d46b213f39e9068c4bc4bf9f7d4a3c6ec85967
title: ค่าเริ่มต้นของการติดตั้งโหนดตั้งต้น
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/single_server_install_defaults.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/single_server_install_defaults.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9791bb7c53cab2936f50e05fc2c806c40fa5a2b1e929c51120967febbb539877
description: Understand the default process configuration for the initial Tableau Server node.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ค่าเริ่มต้นของการติดตั้งโหนดตั้งต้น

ตามค่าเริ่มต้น ตัวติดตั้ง Tableau Server จะกำหนดค่าจำนวนอินสแตนซ์ของกระบวนการที่ Tableau Server ทำงานตามฮาร์ดแวร์ที่ตัวติดตั้งตรวจพบ การกำหนดค่าเริ่มต้นจะมีผลกับการติดตั้งเซิร์ฟเวอร์เดียวและกับเซิร์ฟเวอร์เริ่มต้นของการติดตั้งแบบหลายโหนด

คุณสามารถคำนวณการกำหนดค่าเริ่มต้นตามกฎต่อไปนี้ให้กับแต่ละกระบวนการ โดยที่ "จำนวนคอร์" หมายถึงจำนวนตัวประมวลผลทางกายภาพ:

| ชื่อกระบวนการ | จำนวนกระบวนการ |
| --- | --- |
| VizQL Server | เท่ากับจำนวนคอร์หารด้วยสี่ สูงสุดสี่อินสแตนซ์ของกระบวนการ |
| แบ็กกราวเดอร์ | ตั้งค่าให้เป็นสอง ยกเว้นในกรณีที่จำนวนคอร์ต่ำกว่าแปด |
| เซิร์ฟเวอร์แคช | ตั้งค่าให้เป็นสอง ยกเว้นในกรณีที่จำนวนคอร์ต่ำกว่าแปด |
| เซิร์ฟเวอร์ข้อมูล | ตั้งค่าให้เป็นสอง ยกเว้นในกรณีที่จำนวนคอร์ต่ำกว่าแปด |

สำหรับประเภทกระบวนการอื่นๆ ทั้งหมด ระบบจะกำหนดจำนวนอินสแตนซ์ของกระบวนการเป็นหนึ่งอินสแตนซ์ โดยไม่คำนึงถึงฮาร์ดแวร์

นี่คือตัวอย่างการกำหนดค่าเริ่มต้นสำหรับคอมพิวเตอร์ที่มี 16 คอร์:

| ชื่อกระบวนการ | จำนวนกระบวนการ |
| --- | --- |
| VizQL Server | 4 |
| เซิร์ฟเวอร์แอปพลิเคชัน | 1 |
| แบ็กกราวเดอร์ | 2 |
| เซิร์ฟเวอร์แคช | 2 |
| เซิร์ฟเวอร์ข้อมูล | 2 |
| ที่เก็บไฟล์ | 1 |
| เครื่องมือสำหรับข้อมูล | 1 |