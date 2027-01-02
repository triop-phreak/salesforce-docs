---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3d0496c58b1e6454d209a7a5b145c2a64d44e906616c46f578a075c70ddc7af8
title: ขนาดและประสิทธิภาพของเนื้อหา
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_content_size_performance.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_content_size_performance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3996625d156801701b116462113984713e8036862f7b0fd6dca4c94addd14645
description: Blueprint guidance on managing workbook and data source size to protect Tableau performance.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ขนาดและประสิทธิภาพของเนื้อหา

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

ประสิทธิภาพเป็นความรับผิดชอบร่วมกันใน Tableau Server และ Tableau Cloud เนื่องจากแดชบอร์ดที่ช้าและการรีเฟรชการแยกข้อมูลที่ใช้เวลานานอาจทำให้มีผลสะสมเกิดขึ้นกับทั้งระบบ คุณควรทำงานกับผู้ใช้เพื่อปรับปรุงประสิทธิภาพให้ได้ตามที่คาดหวัง โดยอิงตามค่าเกณฑ์ประสิทธิภาพที่คุณกำหนด แดชบอร์ดด้านล่างนี้จะอยู่ใน[มุมมองเริ่มต้นของผู้ดูแลระบบ](https://help.tableau.com/current/blueprint/th-th/bp_administrative_views.htm#default-administrative-views)บน Tableau Server และ Tableau Cloud หากต้องการเข้าถึงมุมมองของผู้ดูแลระบบใน Tableau Server หรือ Tableau Cloud จะต้องตั้ง[บทบาทในไซต์](https://help.tableau.com/current/server/th-th/users_site_roles.htm)ของคุณเป็นผู้ดูแลระบบเซิร์ฟเวอร์หรือผู้ดูแลไซต์ในฐานะ Creator  

1. การกระจายขนาดของเวิร์กบุ๊กและแหล่งข้อมูลคืออะไร (รายสัปดาห์)

![https://help.tableau.com/current/server/th-th/Img/adminview\_space.png](/tableau/current/th-th/blueprint/th-th/Img/bp_content_size_performance.png)

1. Tableau Server เท่านั้น: การโหลดมุมมองใช้เวลานานเท่าใด (รายสัปดาห์) — คุณได้กำหนดเวลาโหลดที่คาดหวังเพื่อให้ทราบว่าเวิร์กบุ๊กโหลดได้ช้าเกินไปแล้วหรือยัง คุณมีกระบวนการที่เป็นข้อยกเว้นหรือไม่

![https://help.tableau.com/current/server/th-th/Img/adminview\_loadtime.png](/tableau/current/th-th/blueprint/th-th/Img/bp_content_size_performance_1.png)

1. การแยกข้อมูลมีประสิทธิภาพเป็นอย่างไร (รายสัปดาห์) — ดูความสำเร็จและล้มเหลวของการแยกข้อมูล เพื่อให้ทราบว่าเวลารีเฟรชการแยกข้อมูลใช้เวลานานหรือไม่

![https://help.tableau.com/current/server/th-th/Img/adminview\_extract.png](/tableau/current/th-th/blueprint/th-th/Img/bp_content_size_performance_2.png)

1. Tableau Cloud เท่านั้น: ไคลเอ็นต์ Bridge ทำงานอย่างไร (รายสัปดาห์)

![https://help.tableau.com/current/online/th-th/Img/adminview\_bridge\_extracts.png](/tableau/current/th-th/blueprint/th-th/Img/adminview_bridge_extracts.png)

1. การสมัครรับข้อมูลต่างๆ ส่งมอบข้อมูลตรงเวลาหรือไม่ (รายสัปดาห์)

![https://help.tableau.com/current/server/th-th/Img/adminview\_nonextract.png](/tableau/current/th-th/blueprint/th-th/Img/bp_content_size_performance_3.png)

## Tableau Accelerators

[Tableau Accelerators](https://help.tableau.com/current/pro/desktop/th-th/accelerators.htm) คือแดชบอร์ดแบบสร้างขึ้นล่วงหน้าที่ออกแบบมาเพื่อช่วยให้คุณเริ่มต้นวิเคราะห์ข้อมูลได้อย่างรวดเร็ว คอลเลกชัน Accelerators ของเราประกอบด้วยแดชบอร์ด 2 รายการที่ผู้ดูแลระบบสามารถใช้ปรับปรุงเวลาโหลดของแดชบอร์ดตามขนาดได้ โปรดอ่าน[เพิ่มเติมบนบล็อกของ Tableau](https://www.tableau.com/th-th/blog/how-improve-dashboard-load-times-people-and-processes)  
  
เข้าถึงชุด Accelerators ที่สมบูรณ์ได้บน [Tableau Exchange](https://exchange.tableau.com/) และใน Tableau Desktop หรือคุณสามารถเลือกใช้ Accelerators ได้เมื่อสร้างเวิร์กบุ๊กใน Tableau Cloud