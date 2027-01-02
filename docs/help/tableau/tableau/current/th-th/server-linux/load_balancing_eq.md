---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: cadd085cab43a4f3cfe586d7572d214d702abc7e4bf4437e89eef49c3bc3e66c
title: การรักษาสมดุลโหลดในการค้นหาการแยกข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/load_balancing_eq.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/load_balancing_eq.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ab1d9442796717c28d6c0f834c5ec4af0113d1f422e5c38b5c15dc288bb27b8e
description: Understand extract query load balancing improvements in Tableau Server.
products:
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การรักษาสมดุลโหลดในการค้นหาการแยกข้อมูล

ใน Tableau Server เวอร์ชัน 2020.2 และใหม่กว่าได้มีการพัฒนาการรักษาสมดุลโหลดสำหรับการค้นหาแบบอ้างอิงจากการแยกข้อมูลแล้ว และอาจส่งผลให้ระยะเวลาในการโหลดมีความรวดเร็วยิ่งขึ้นสำหรับแดชบอร์ดแบบอ้างอิงจากการแยกข้อมูล อาจเห็นการเปลี่ยนแปลงที่ดีขึ้นมากที่สุดในการปรับใช้ขนาดใหญ่ที่มีการแยกข้อมูลและมีปริมาณแดชบอร์ดจำนวนมาก โดยเฉพาะอย่างยิ่งหากมี Hyper ที่ทำงานบนโหนดแบบสแตนด์อะโลนอยู่ อาจเห็นการเปลี่ยนแปลงทางด้านประสิทธิภาพที่ดีขึ้นด้วยเช่นกันสำหรับการปรับใช้ที่มีขนาดเล็กกว่าที่มี Hyper ทำงานบนโหนดที่แชร์กับกระบวนการจากเซิร์ฟเวอร์อื่น

Hyper บันทึกเมตริกความสมบูรณ์ของเซิร์ฟเวอร์เกี่ยวกับจำนวนทรัพยากรที่ Hyper ใช้งานอยู่ อีกทั้งยังพิจารณาโหลดจากกระบวนการ Tableau อื่นๆ ที่อาจทำงานบนโหนดเซิร์ฟเวอร์เดียวกันอีกด้วย จากข้อมูลนี้ ระบบจะดำเนินการส่งการค้นหาการแยกข้อมูลไปยังโหนดที่มีทรัพยากรที่พร้อมใช้งานในการประมวลผลการค้นหา นอกเหนือจากการประเมินทรัพยากรระบบแล้ว ตัวรักษาสมดุลโหลดยังช่วยเพิ่มโอกาสในการที่โหนดที่คุณถูกกำหนดเส้นทางไปนั้นได้มีการดำเนินการแคชการแยกข้อมูลแล้วอีกด้วย วิธีนี้จะช่วยลดจำนวนการแยกข้อมูลที่ซ้ำกันในโหนดต่างๆ ได้ และเป็นการปรับปรุงการใช้หน่วยความจำและ I/O

หากต้องการใช้ฟีเจอร์นี้ “เซิร์ฟเวอร์แคช” จำเป็นต้องเปิดใช้งานอยู่ หากต้องการข้อมูลเพิ่มเติม โปรดดู [เซิร์ฟเวอร์แคชของ Tableau Server](https://help.tableau.com/current/server-linux/th-th/server_process_cache-server.htm) หากไม่ได้เปิดใช้งานกระบวนการ “เซิร์ฟเวอร์แคช” การรักษาสมดุลโหลดจะเปลี่ยนกลับเป็นฟังก์ชันก่อนหน้าโดยอัตโนมัติ

ระบบจะเปิดใช้ฟีเจอร์นี้เป็นค่าเริ่มต้น หากต้องการปิดใช้งาน ให้ใช้คำสั่ง tsm ต่อไปนี้:

`tsm configuration set -k hyper_standalone.consistent_hashing.enabled -v false`

`tsm configuration set -k hyper_standalone.health.enabled -v false`

ปรับใช้การเปลี่ยนแปลงโดยใช้คำสั่ง tsm ต่อไปนี้: `tsm pending-changes apply`

หากต้องการข้อมูลเพิ่มเติม โปรดดู[ตัวเลือกการกำหนดค่า tsm ที่ตั้งค่าไว้](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm)