---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e627779519a68591b3c05d17f2ec2254af985d5fc3b42d663d61ffe92a36326f
title: การตรวจสอบสิทธิ์ SSL แบบร่วมกันทำงานอย่างไร
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/ssl_mutual_about.md
canonical_url: https://help.tableau.com/current/server/th-th/ssl_mutual_about.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5a9b2696c770605ccb2db115c2e6c27b86a938cf157cc8add774af9da0e3d069
description: Understand how mutual SSL authentication works with Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การตรวจสอบสิทธิ์ SSL แบบร่วมกันทำงานอย่างไร

การตรวจสอบสิทธิ์ SSL แบบร่วมกัน (หรือแบบสองทาง) เป็นการรวมระหว่างสตรีมข้อมูลที่เข้ารหัส การตรวจสอบสิทธิ์ร่วมกันของทั้งเซิร์ฟเวอร์และไคลเอ็นต์ และความสะดวกในการเข้าถึงโดยตรง หากต้องการใช้ SSL แบบร่วมกันกับ Tableau Server คุณต้องมีสิ่งดังต่อไปนี้

- กำหนดค่า SSL ภายนอกบน Tableau Server
- ใบรับรอง SSL ที่ออกโดย CA ที่เชื่อถือได้สำหรับ Tableau Server ไฟล์เป็นการเชื่อมโยงค่าระหว่างไฟล์ใบรับรอง CA "CA" คือ _ผู้ออกใบรับรอง_ ที่ออกใบรับรองไปยังคอมพิวเตอร์ไคลเอ็นต์ที่จะเชื่อมต่อกับ Tableau Server การดำเนินการอัปโหลดไฟล์ใบรับรอง CA จะสร้างความเชื่อถือ ซึ่งจะทำให้ Tableau Server สามารถรับรองสิทธิ์ใบรับรองแต่ละใบที่คอมพิวเตอร์ไคลเอ็นต์แสดง
- ใบรับรองในแต่ละไคลเอ็นต์ที่จะเชื่อมต่อกับ Tableau Server
- Tableau Server กำหนดค่าให้ใช้ SSL แบบร่วมกัน

Tableau Server และไคลเอ็นต์จะตรวจสอบซึ่งกันและกันว่ามีใบรับรองที่ถูกต้อง และ Tableau Server จะตรวจสอบสิทธิ์ของผู้ใช้ตามชื่อผู้ใช้ในใบรับรองไคลเอ็นต์

ภาพต่อไปนี้แสดงรายละเอียดเพิ่มเติมเล็กน้อยเกี่ยวกับลำดับเหตุการณ์ที่เกิดขึ้นกับ SSL แบบร่วมกัน

![แผนภาพที่แสดงกระบวนการสื่อสารระหว่างผู้ใช้ Tableau Server และ Tableau Server](/tableau/current/th-th/server/th-th/Img/ssl_mutual02.png)

1. ผู้ใช้ไปที่ Tableau Server
2. Tableau Server ส่งใบรับรอง SSL ไปยังคอมพิวเตอร์ไคลเอ็นต์
3. คอมพิวเตอร์ไคลเอ็นต์ตรวจสอบใบรับรอง Tableau Server
4. คอมพิวเตอร์ไคลเอ็นต์ส่งใบรับรองไปที่ Tableau Server
5. Tableau Server ตรวจสอบใบรับรองไคลเอ็นต์
6. Tableau Server อ้างอิงชื่อผู้ใช้ในใบรับรองไคลเอ็นต์เพื่อตรวจสอบสิทธิ์ผู้ใช้