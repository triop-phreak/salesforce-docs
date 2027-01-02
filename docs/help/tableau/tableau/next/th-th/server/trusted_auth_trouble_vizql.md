---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efc2025c5399cd1e91e16f1eea5ab70960b78ae66fcd5489fa100051687cb394
title: เกิดข้อผิดพลาดระหว่างสื่อสารกับเซิร์ฟเวอร์ (403)
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/trusted_auth_trouble_vizql.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/trusted_auth_trouble_vizql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 26103184207979ba0e2e679865b25ccf7b4d1fec66c36b61d2901204965cff1d
description: Resolve the server communication error 403 during trusted authentication.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เกิดข้อผิดพลาดระหว่างสื่อสารกับเซิร์ฟเวอร์ (403)

หากกำหนดค่า Tableau Server สำหรับการตรวจสอบสิทธิ์ที่เชื่อถือได้ คุณอาจเจอข้อผิดพลาดนี้หลังจากเปิดมุมมองใหม่ในเบราว์เซอร์และพยายามนำทางกลับไปยังมุมมองที่คุณเปิดก่อนหน้า

Tableau Server ให้การปกป้องจากการนำเซสชัน VizQL กลับมาใช้ใหม่ที่ไม่ได้รับอนุญาตผ่าน[ตัวเลือกการกำหนดค่า tsm ที่ตั้งค่าไว้](https://help.tableau.com/v0.0/server/th-th/cli_configuration-set_tsm.htm) `vizqlserver.protect_sessions` ซึ่งตั้งค่าเป็น `true` ตามค่าเริ่มต้น เพราะระบบกำหนดค่า Tableau Server สำหรับการตรวจสอบสิทธิ์ที่เชื่อถือได้ คุณอาจไม่จำเป็นต้องมีการปกป้องถึงระดับนี้ หากต้องการปิดการใช้งานตัวเลือกนี้ คุณสามารถใช้[ตัวเลือกการกำหนดค่า tsm ที่ตั้งค่าไว้](https://help.tableau.com/v0.0/server/th-th/cli_configuration-set_tsm.htm) เพื่อเปลี่ยน `vizqlserver.protect_sessions` เป็น `false` เริ่มตั้งแต่เวอร์ชัน 2024.2.0 เป็นต้นไป Tableau Server จะป้องกันไม่ให้เซสชัน VizQL ถูกใช้งานซ้ำทุกครั้งหลังจากผู้ใช้เดิมออกจากระบบ