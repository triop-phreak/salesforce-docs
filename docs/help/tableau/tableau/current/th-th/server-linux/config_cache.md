---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4faecc267818564b5c393ba4d0a0eb1c1ce76e5b7e2de9a5ee45bb8bcac2ece6
title: กำหนดค่าแคชข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/config_cache.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/config_cache.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9c39fb412737373896884058f9a835045419f91040873fcca37925774f77a0bb
description: Configure the Tableau Server data cache to balance data freshness against performance.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่าแคชข้อมูล

มุมมองที่เผยแพร่ไปยัง Tableau Server เป็นแบบโต้ตอบและบางครั้งก็มีการเชื่อมต่อแบบสดกับฐานข้อมูล เมื่อผู้ใช้โต้ตอบกับมุมมองในเว็บเบราว์เซอร์ ข้อมูลที่มีการค้นหาจะจัดเก็บในแคช โดยการเข้าชมครั้งต่อๆ ไปจะดึงข้อมูลจากแคชนี้หากมี ตามค่าเริ่มต้น Tableau Server จะแคชและนำข้อมูลกลับมาใช้ใหม่ให้นานที่สุด คุณสามารถเปลี่ยนลักษณะการทำงานนี้ได้โดยการกำหนดค่าตัวเลือกการแคชด้วยคำสั่ง `[tsm data-access caching set](https://help.tableau.com/current/server-linux/th-th/cli_data-access.htm#caching-set)`

1. เรียกใช้คำสั่งนี้:
    
    `tsm data-access caching set -r <value>`
    
    ซึ่ง <value> เป็นตัวเลือกเหล่านี้
    
    - **สตริงต่ำหรือว่าง (" )** นี่คือค่าเริ่มต้นและระบุว่า Tableau Server ควรกำหนดค่าแคชและใช้ข้อมูลแคชเสมอเมื่อพร้อมใช้งาน
    - <value> "<value>" ระบุจำนวนนาทีสูงสุดที่ควรมีการแคชข้อมูล
    - **เสมอ**หรือ **0** (ศูนย์) ค่าเหล่านี้ระบุว่า Tableau Server ควรรับข้อมูลล่าสุดเสมอและระบบควรรีเฟรชแคชในแต่ละครั้งที่โหลดหน้าเว็บใหม่
2. ใช้การเปลี่ยนแปลงกับคำสั่ง `tsm pending-changes apply` โดยการดำเนินการนี้จะรีสตาร์ท Tableau Server