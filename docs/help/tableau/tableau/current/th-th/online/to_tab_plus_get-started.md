---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 99818a9a1bade5e204183e28c7bb8899402bcd1830a5400809d37d90ad17fecc
title: การเริ่มใช้งาน Tableau+ Bundle
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/to_tab_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/th-th/to_tab_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b20cf150d96845b6e4e63bf812d3ca1c1ee43745316982d90b490138f269a5a
description: Get started with Tableau+ Bundle features.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเริ่มใช้งาน Tableau+ Bundle

Tableau+ Bundle เป็นแพ็กเกจที่ครอบคลุมซึ่งออกแบบมาเพื่อการใช้งานแบบ Wall-to-wall สำหรับการวิเคราะห์แบบ Self-service ด้วยเอเจนต์ ใน Tableau Cloud และ Tableau Next ประกอบด้วยฟีเจอร์ระดับพรีเมียมที่ปรับแต่งสําหรับการปรับใช้ขนาดใหญ่หรือซับซ้อนมากขึ้น เช่น ตัวอย่างรุ่นและขีดจํากัดไซต์ 50 รายการ ฟังก์ชัน AI ระดับพรีเมียม เช่น Tableau Agent และ Premier Success สําหรับ Tableau Cloud เมื่อใช้ Tableau+ Bundle ลูกค้ายังสามารถเข้าถึงแพลตฟอร์มการวิเคราะห์ด้วยเอเจนต์แห่งแรกของโลกอย่าง Tableau Next

Tableau+ Bundle มีฟีเจอร์บางอย่างที่ต้องมีการกำหนดค่า และหัวข้อนี้จะอธิบายสิ่งที่คุณต้องทำสำหรับฟีเจอร์แต่ละอย่าง บางส่วนมีเฉพาะใน Tableau+ Bundle ในขณะที่บางส่วนจะใช้ร่วมกับ Tableau Cloud รุ่นต่างๆ บางส่วนต้องมีการกำหนดค่าใน Salesforce

ขั้นตอนเริ่มต้นขึ้นอยู่กับประเภทลูกค้าของคุณ:

- ลูกค้า Tableau ใหม่
    
    ในฐานะลูกค้าใหม่ของ Tableau Cloud คุณควรทำความคุ้นเคยกับ Tableau Cloud ก่อนที่จะสำรวจฟีเจอร์เฉพาะตัวของ Tableau+ Bundle ดู[เริ่มต้นใช้งาน](https://help.tableau.com/current/online/th-th/to_get_started.htm)และ[เกี่ยวกับ Tableau+ Bundle](https://help.tableau.com/current/online/th-th/to_tab_plus_features.htm) ในการเริ่มต้น แล้วทำตามขั้นตอนการกำหนดค่าต่อไปนี้
- ลูกค้า Tableau Cloud ที่มีอยู่
    
    สำหรับลูกค้า Tableau Cloud ที่มีอยู่ที่อัปเกรดเป็น Tableau+ Bundle นั้นแทบจะไม่ต้องทำอะไรเลยเกี่ยวกับการ “ย้ายข้อมูล” ไซต์ที่มีอยู่ของคุณยังคงอยู่ (ไม่จำเป็นต้อง “ย้าย” ออกไป) แต่ฟีเจอร์เฉพาะของ Tableau+ Bundle ต้องมีการกำหนดค่าบางอย่าง

## กำหนดค่าฟีเจอร์ Tableau Cloud และ Salesforce สำหรับ Tableau+ Bundle

ฟีเจอร์ Tableau+ Bundle เหล่านี้ต้องมีการกำหนดค่าก่อนจึงจะใช้งานได้:

- **Tableau Pulse** [ตั้งค่าไซต์ของคุณสำหรับ Tableau Pulse](https://help.tableau.com/current/online/th-th/pulse_set_up.htm) (**หมายเหตุ:** อย่าลืมเปิดใช้งานการสรุปเมตริกสำคัญของ Tableau Pulse ซึ่งอธิบายไว้ในหัวข้อเดียวกันที่นี่: [AI ใน Tableau สำหรับ Tableau Pulse](https://help.tableau.com/current/online/th-th/pulse_set_up.htm#tableau-ai))
- **Tableau Agent** ในการเตรียมการ แค็ตตาล็อก และการเขียนเว็บ: [เปิดใช้งาน AI ในไซต์ Tableau Cloud ของคุณ](https://help.tableau.com/current/online/th-th/setup_tabAI_site_setting.htm) เพื่อเปิดใช้งาน Tableau Agent
    
    สิ่งนี้ต้องมีการกำหนดค่าบนไซต์ Tableau Cloud แต่ละไซต์_และ_ในองค์กร Salesforce ที่มีการกำหนดค่า Einstein Generative AI ไว้ นอกจากนี้ยังต้องใช้อินสแตนซ์ Data 360 ด้วย
    
    - จะมีการจัดเตรียมอินสแตนซ์ Data 360 ให้กับลูกค้า Tableau+ Bundle ที่ไม่มีอินสแตนซ์ดังกล่าว
    - สำหรับผู้ที่ไม่มีระดับรุ่น Enterprise หรือองค์กร Salesforce ที่สูงกว่า จะมีให้โดยเป็นส่วนหนึ่งของ Tableau+ Bundle
- **Data 360** กำหนดค่า Data 360 โดยการตั้งค่าผู้ใช้ผู้ดูแลระบบและเปิดใช้งาน Data 360: [ขั้นตอนที่ 2: ตั้งค่าผู้ใช้ที่เป็นสถาปนิก Data Cloud](https://help.tableau.com/current/online/th-th/setup_tabAI_site_setting.htm#setup_dc_permissions)

ฟีเจอร์ต่อไปนี้ไม่ใช่คุณลักษณะเฉพาะของ Tableau+ Bundle แต่ให้ฟังก์ชันการทำงานสำคัญเพิ่มเติมในอินสแตนซ์ Tableau Cloud ของคุณ:

- **การจัดการข้อมูล**: [เกี่ยวกับ Data Management](https://help.tableau.com/current/online/th-th/dm_overview.htm) (มาพร้อมกับบล็อกทรัพยากรหนึ่งอัน หากต้องการข้อมูลเพิ่มเติม โปรดดู[การปิดกั้นทรัพยากร](https://help.tableau.com/current/online/th-th/to_resource_blocks.htm)
- **Advanced Management**: [เกี่ยวกับ Tableau Advanced Management ใน Tableau Cloud](https://help.tableau.com/current/online/th-th/itm_intro.htm)
- **Tableau Cloud Manager (TCM):** จัดการไซต์ Tableau Cloud หลายแห่งโดยใช้ TCM ลูกค้า Tableau+ Bundle ได้รับสูงสุด 50 ไซต์ หากต้องการรายละเอียดเกี่ยวกับการใช้ TCM โปรดดู[ใช้ Tableau Cloud Manager](https://help.tableau.com/current/online/th-th/cloud_manager_intro.htm)
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/): รับคุณค่าสูงสุดจาก Tableau ด้วยคำแนะนำจากผู้เชี่ยวชาญและการสนับสนุนที่รวดเร็ว
- [อีเลิร์นนิง](https://www.tableau.com/th-th/learn/training/elearning):เรียนรู้ Tableau ตามตารางเวลาของคุณเองโดยใช้หลักสูตรออนไลน์แบบเรียนด้วยตนเอง