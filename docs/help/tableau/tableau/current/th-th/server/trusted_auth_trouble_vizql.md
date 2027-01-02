---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 54628096c8c2cd38e06637a467412a5e9375f84a9f54a5535b831b34b9187497
title: เกิดข้อผิดพลาดระหว่างสื่อสารกับเซิร์ฟเวอร์ (403)
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/current/server/th-th/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 472a7a73cbfa0a2732037754f5d27db305a409cfac69e18a70b292b2a55af7e6
description: Resolve the server communication error 403 during trusted authentication.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เกิดข้อผิดพลาดระหว่างสื่อสารกับเซิร์ฟเวอร์ (403)

หากกำหนดค่า Tableau Server สำหรับการตรวจสอบสิทธิ์ที่เชื่อถือได้ คุณอาจเจอข้อผิดพลาดนี้หลังจากเปิดมุมมองใหม่ในเบราว์เซอร์และพยายามนำทางกลับไปยังมุมมองที่คุณเปิดก่อนหน้า

Tableau Server ให้การปกป้องจากการนำเซสชัน VizQL กลับมาใช้ใหม่ที่ไม่ได้รับอนุญาตผ่าน[ตัวเลือกการกำหนดค่า tsm ที่ตั้งค่าไว้](https://help.tableau.com/current/server/th-th/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions` ซึ่งตั้งค่าเป็น `true` ตามค่าเริ่มต้น เพราะระบบกำหนดค่า Tableau Server สำหรับการตรวจสอบสิทธิ์ที่เชื่อถือได้ คุณอาจไม่จำเป็นต้องมีการปกป้องถึงระดับนี้ หากต้องการปิดการใช้งานตัวเลือกนี้ คุณสามารถใช้[ตัวเลือกการกำหนดค่า tsm ที่ตั้งค่าไว้](https://help.tableau.com/current/server/th-th/cli_configuration-set_tsm.htm) เพื่อเปลี่ยน `vizqlserver.protect_sessions` เป็น `false` เริ่มตั้งแต่เวอร์ชัน 2024.2.0 เป็นต้นไป Tableau Server จะป้องกันไม่ให้เซสชัน VizQL ถูกใช้งานซ้ำทุกครั้งหลังจากผู้ใช้เดิมออกจากระบบ