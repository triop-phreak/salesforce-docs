---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b632a12f3d88c51c1ab2b88c0aef1472a7f990e60bf045b06e34c5f2476294dc
title: กำหนดค่าแคชข้อมูล
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/config_cache.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84c908f87ef7bb9bfd34c4fbd995b1bc6fafd8d3b4e1e90bf803415a971e06be
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่าแคชข้อมูล

มุมมองที่เผยแพร่ไปยัง Tableau Server เป็นแบบโต้ตอบและบางครั้งก็มีการเชื่อมต่อแบบสดกับฐานข้อมูล เมื่อผู้ใช้โต้ตอบกับมุมมองในเว็บเบราว์เซอร์ ข้อมูลที่มีการค้นหาจะจัดเก็บในแคช โดยการเข้าชมครั้งต่อๆ ไปจะดึงข้อมูลจากแคชนี้หากมี ตามค่าเริ่มต้น Tableau Server จะแคชและนำข้อมูลกลับมาใช้ใหม่ให้นานที่สุด คุณสามารถเปลี่ยนลักษณะการทำงานนี้ได้โดยการกำหนดค่าตัวเลือกการแคชด้วยคำสั่ง `[tsm data-access caching set](https://help.tableau.com/v0.0/server/th-th/cli_data-access.htm#caching-set)`

1. เรียกใช้คำสั่งนี้:
    
    `tsm data-access caching set -r <value>`
    
    ซึ่ง <value> เป็นตัวเลือกเหล่านี้
    
    - **สตริงต่ำหรือว่าง (" )** นี่คือค่าเริ่มต้นและระบุว่า Tableau Server ควรกำหนดค่าแคชและใช้ข้อมูลแคชเสมอเมื่อพร้อมใช้งาน
    - <value> "<value>" ระบุจำนวนนาทีสูงสุดที่ควรมีการแคชข้อมูล
    - **เสมอ**หรือ **0** (ศูนย์) ค่าเหล่านี้ระบุว่า Tableau Server ควรรับข้อมูลล่าสุดเสมอและระบบควรรีเฟรชแคชในแต่ละครั้งที่โหลดหน้าเว็บใหม่
2. ใช้การเปลี่ยนแปลงกับคำสั่ง `tsm pending-changes apply` โดยการดำเนินการนี้จะรีสตาร์ท Tableau Server