---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2e007ad5efd2c25bcb8c2bf728e056ee0437240b573d5fdfd4b2865df40b4b45
title: รีสตาร์ทคอมพิวเตอร์ที่ใช้ Tableau Server แบบหลายโหนด
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/distrib_server_restart.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/distrib_server_restart.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ea0e55dcb66fba184264441d204c815a64f78e52565687ef8c74d4667b517aa4
description: Restart the computers in a multi-node Tableau Server installation in the correct order.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# รีสตาร์ทคอมพิวเตอร์ที่ใช้ Tableau Server แบบหลายโหนด

คุณต้องทำตามขั้นตอนเฉพาะบางอย่างเพื่อรีสตาร์ทคอมพิวเตอร์ที่ใช้การติดตั้ง Tableau Server ในหลายโหนด

หากต้องการรีสตาร์ทคอมพิวเตอร์ที่ใช้การติดตั้ง Tableau Server ในหลายโหนดให้ทำดังนี้

1. หยุดการทำงาน Tableau Server วิธีดำเนินการมีดังนี้
    
    1. ในโหนดเริ่มต้น ให้เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลระบบ
    2. เรียกใช้คำสั่ง tsm นี้:
        
        tsm stop
    3. รอจนกว่า Tableau Server หยุดทำงาน
2. รีสตาร์ทคอมพิวเตอร์ที่มีโหนดเพิ่มเติม โดยให้ดำเนินการบนคอมพิวเตอร์ทุกเครื่อง _ยกเว้น_เครื่องที่เรียกใช้ตัวควบคุม TSM
3. รอให้คอมพิวเตอร์ที่มีโหนดเพิ่มเติมแต่ละเครื่องรีสตาร์ทจนเสร็จสมบูรณ์ รวมถึงกระบวนการของ Tableau Services Manager (TSM) ที่ติดตั้งในคอมพิวเตอร์เหล่านั้นด้วย
4. รีสตาร์ทคอมพิวเตอร์ที่มีโหนดแรก (คอมพิวเตอร์ที่เรียกใช้ตัวควบคุม TSM) เมื่อรีสตาร์ทจนเสร็จสมบูรณ์และ Tableau Server ทำงานแล้ว การเชื่อมต่อไปยังโหนดเพิ่มเติมแต่ละรายการควรได้รับการกู้คืน