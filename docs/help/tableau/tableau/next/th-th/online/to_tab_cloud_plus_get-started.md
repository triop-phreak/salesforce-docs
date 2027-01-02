---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 09a6217ab3e433f5196a470800cc1ec0a00e49c63e7e542a26e7fc8f38cda972
title: การเริ่มใช้งาน Tableau Cloud+
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/online/to_tab_cloud_plus_get-started.md
canonical_url: https://help.tableau.com/v0.0/online/th-th/to_tab_cloud_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e4f615b7e341a56fd4e3bdc3eb86f685cbc843422ff34d34dfcda24ac1173e0b
description: Get started with Tableau Cloud+ edition features.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เริ่มต้นใช้งาน Tableau Cloud+ Edition

รุ่น Tableau Cloud+ ใช้งานได้สำหรับ Tableau Cloud เท่านั้น ปรับแต่งมาสำหรับการใช้งานแบบ Wall-to-wall ของการวิเคราะห์แบบ Self-service ซึ่งขับเคลื่อนด้วย AI ประกอบด้วยฟีเจอร์ระดับพรีเมียมที่ปรับแต่งสําหรับการปรับใช้ขนาดใหญ่หรือซับซ้อนมากขึ้น เช่น ฟังก์ชัน AI ระดับพรีเมียมที่มี Tableau Agent, ขีดจํากัด 50 ไซต์, Release Preview และ Premier Success สําหรับ Tableau Cloud

รุ่น Tableau Cloud+ มีแอตทริบิวต์บางอย่างที่ต้องมีการกำหนดค่า และหัวข้อนี้จะอธิบายสิ่งที่คุณต้องทำสำหรับแอตทริบิวต์แต่ละอย่าง บางส่วนมีเฉพาะใน Tableau Cloud+ ในขณะที่บางส่วนจะใช้ร่วมกับ Tableau Cloud รุ่นอื่นๆ บางส่วนต้องมีการกำหนดค่าใน Salesforce

ขั้นตอนเริ่มต้นขึ้นอยู่กับประเภทลูกค้าของคุณ:

- ลูกค้า Tableau ใหม่
    
    ในฐานะลูกค้าใหม่ของ Tableau Cloud คุณควรทำความคุ้นเคยกับ Tableau Cloud ก่อนที่จะสำรวจฟีเจอร์เฉพาะตัวของรุ่น Tableau Cloud+ ดู [เริ่มต้นใช้งาน](https://help.tableau.com/v0.0/online/th-th/to_get_started.htm) และ [เกี่ยวกับรุ่น Tableau Cloud+](https://help.tableau.com/v0.0/online/th-th/to_tab_cloud_plus_features.htm) หากต้องการเริ่มต้น ให้ทำตามขั้นตอนการกำหนดค่าต่อไปนี้
- ลูกค้า Tableau Cloud ที่มีอยู่
    
    สำหรับลูกค้า Tableau Cloud ที่มีอยู่ที่อัปเกรดเป็น Tableau Cloud+ นั้นแทบจะไม่ต้องทำอะไรเลยเกี่ยวกับการ “ย้ายข้อมูล” ไซต์ที่มีอยู่ของคุณยังคงอยู่ (ไม่จำเป็นต้อง “ย้าย” ออกไป) แต่ฟีเจอร์เฉพาะของ Tableau Cloud+ ต้องมีการกำหนดค่าบางอย่าง

## กำหนดค่าคุณลักษณะ Tableau Cloud และ Salesforce สำหรับ Tableau Cloud+

ฟีเจอร์ Tableau Cloud+ เหล่านี้ต้องมีการกำหนดค่าก่อนจึงจะใช้งานได้:

- **Tableau Pulse** [ตั้งค่าไซต์ของคุณสำหรับ Tableau Pulse](https://help.tableau.com/v0.0/online/th-th/pulse_set_up.htm) (**หมายเหตุ:** อย่าลืมเปิดใช้งานการสรุปเมตริกสำคัญของ Tableau Pulse ซึ่งอธิบายไว้ในหัวข้อเดียวกันที่นี่: [AI ใน Tableau สำหรับ Tableau Pulse](https://help.tableau.com/v0.0/online/th-th/pulse_set_up.htm#tableau-ai))
- **Tableau Agent** ในการเตรียมการ แค็ตตาล็อก และการเขียนเว็บ: [เปิดใช้งาน AI ในไซต์ Tableau Cloud ของคุณ](https://help.tableau.com/v0.0/online/th-th/setup_tabAI_site_setting.htm) เพื่อเปิดใช้งาน Tableau Agent
    
    สิ่งนี้ต้องมีการกำหนดค่าบนไซต์ Tableau Cloud แต่ละไซต์_และ_ในองค์กร Salesforce ที่มีการกำหนดค่า Einstein Generative AI ไว้ นอกจากนี้ยังต้องใช้อินสแตนซ์ Data 360 ด้วย
    
    - จะมีการจัดเตรียมอินสแตนซ์ Data 360 ให้กับลูกค้า Tableau ที่ไม่มีอินสแตนซ์ดังกล่าว
    - สำหรับผู้ที่ไม่มีระดับรุ่น Enterprise หรือองค์กร Salesforce ที่สูงกว่า จะมีให้โดยเป็นส่วนหนึ่งของใบอนุญาต Tableau Cloud+
- **Data 360** กำหนดค่า Data 360 โดยการตั้งค่าผู้ใช้ผู้ดูแลระบบและเปิดใช้งาน Data 360: [ขั้นตอนที่ 2: ตั้งค่าผู้ใช้ที่เป็นสถาปนิก Data Cloud](https://help.tableau.com/v0.0/online/th-th/setup_tabAI_site_setting.htm#setup_dc_permissions)

ฟีเจอร์ต่อไปนี้ไม่ใช่คุณลักษณะเฉพาะของ Tableau Cloud+ แต่ให้ฟังก์ชันการทำงานสำคัญเพิ่มเติมในอินสแตนซ์ Tableau Cloud ของคุณ:

- **การจัดการข้อมูล**: [เกี่ยวกับ Data Management](https://help.tableau.com/v0.0/online/th-th/dm_overview.htm) (มาพร้อมกับบล็อกทรัพยากรหนึ่งอัน หากต้องการข้อมูลเพิ่มเติม โปรดดู[การปิดกั้นทรัพยากร](https://help.tableau.com/v0.0/online/th-th/to_resource_blocks.htm)
- **Advanced Management**: [เกี่ยวกับ Tableau Advanced Management ใน Tableau Cloud](https://help.tableau.com/v0.0/online/th-th/itm_intro.htm)
- **Tableau Cloud Manager**: จัดการไซต์ Tableau Cloud หลายแห่งโดยใช้ TCM ลูกค้า Tableau Cloud+ สูงสุด 50 ไซต์ หากต้องการรายละเอียดเกี่ยวกับการใช้ TCM โปรดดู[ใช้ Tableau Cloud Manager](https://help.tableau.com/v0.0/online/th-th/cloud_manager_intro.htm)
- [Premier Success](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/): รับคุณค่าสูงสุดจาก Tableau ด้วยคำแนะนำจากผู้เชี่ยวชาญและการสนับสนุนที่รวดเร็ว
- [อีเลิร์นนิง](https://www.tableau.com/th-th/learn/training/elearning):เรียนรู้ Tableau ตามตารางเวลาของคุณเองโดยใช้หลักสูตรออนไลน์แบบเรียนด้วยตนเอง