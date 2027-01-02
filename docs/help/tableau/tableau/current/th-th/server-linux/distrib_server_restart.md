---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 680ff8bef3bef78901847ebe95ca67f7f49516305d4ee03a8d340e3c1639c2e1
title: รีสตาร์ทคอมพิวเตอร์ที่ใช้ Tableau Server แบบหลายโหนด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/distrib_server_restart.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 99666904c979ba16cdae2e12bcc4c47df4fd538552a1dcf46f21a1ac6a35a6ff
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# รีสตาร์ทคอมพิวเตอร์ที่ใช้ Tableau Server แบบหลายโหนด

คุณต้องทำตามขั้นตอนเฉพาะบางอย่างเพื่อรีสตาร์ทคอมพิวเตอร์ที่ใช้การติดตั้ง Tableau Server ในหลายโหนด

หากต้องการรีสตาร์ทคอมพิวเตอร์ที่ใช้การติดตั้ง Tableau Server ในหลายโหนดให้ทำดังนี้

1. หยุดการทำงาน Tableau Server วิธีดำเนินการมีดังนี้
    
    1. ในโหนดเริ่มต้น ให้เปิดเซสชันเทอร์มินัล
    2. เรียกใช้คำสั่ง tsm นี้:
        
        tsm stop
    3. รอจนกว่า Tableau Server หยุดทำงาน
2. รีสตาร์ทคอมพิวเตอร์ที่มีโหนดเพิ่มเติม โดยให้ดำเนินการบนคอมพิวเตอร์ทุกเครื่อง _ยกเว้น_เครื่องที่เรียกใช้ตัวควบคุม TSM
3. รอให้คอมพิวเตอร์ที่มีโหนดเพิ่มเติมแต่ละเครื่องรีสตาร์ทจนเสร็จสมบูรณ์ รวมถึงกระบวนการของ Tableau Services Manager (TSM) ที่ติดตั้งในคอมพิวเตอร์เหล่านั้นด้วย
4. รีสตาร์ทคอมพิวเตอร์ที่มีโหนดแรก (คอมพิวเตอร์ที่เรียกใช้ตัวควบคุม TSM) เมื่อรีสตาร์ทจนเสร็จสมบูรณ์และ Tableau Server ทำงานแล้ว การเชื่อมต่อไปยังโหนดเพิ่มเติมแต่ละรายการควรได้รับการกู้คืน