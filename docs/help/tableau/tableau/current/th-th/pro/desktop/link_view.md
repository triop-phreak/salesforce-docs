---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: deba21e764b1540a116451ca378967ef6754798acdd5660eadfdc1f7bd9c27f4
title: ลิงก์ไปยัง PNG, PDF หรือ CSV ของมุมมอง
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/link_view.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/link_view.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c667b3215fc2bd8f159e1e6e5ccf9f7a5c53d7c31ee10ce134b3fda12d088f94
description: Link to PNG, PDF, or CSV versions of a view for sites that don't support embedding.
products:
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ลิงก์ไปยัง PNG, PDF หรือ CSV ของมุมมอง

**หมายเหตุ:** หากต้องการดาวน์โหลดรูปแบบไฟล์เหล่านี้แทนที่จะลิงก์ไปยังพวกมัน โปรดดู[ดาวน์โหลดมุมมองและเวิร์กบุ๊ก](https://help.tableau.com/current/pro/desktop/th-th/export.htm)แทน หรือหาคุณกำลังใช้งาน Tableau Desktop อยู่ โปรดดู[ส่งออกมุมมอง](https://help.tableau.com/current/pro/desktop/th-th/save_export_image.htm)และ[ส่งออกข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/save_export_data.htm)

หากคุณทำงานกับเว็บไซต์หรือแอปพลิเคชันที่ไม่รองรับ[มุมมอง Tableau เชิงโต้ตอบแบบฝัง](https://help.tableau.com/current/pro/desktop/th-th/embed.htm) คุณก็สามารถลิงก์ไปยังเวอร์ชัน PNG หรือ PDF ได้

หากคุณมีความคุ้นเคยกับการเขียนสคริปต์ คุณยังสามารถใช้ลิงก์เพื่อแปลงหลายมุมมองเป็น PNG, PDF หรือแม้แต่ CSV ได้โดยอัตโนมัติอีกด้วย สามารถแชร์ไฟล์ผลลัพธ์กับผู้ที่ไม่มีบัญชี Tableau Cloud หรือ Tableau Server ที่รวมอยู่ในงานนำเสนอ หรือที่เก็บถาวรไว้เพื่อใช้อ้างอิงในอนาคตได้

เมื่อคุณลิงก์ไปยังไฟล์รูปแบบใดรูปแบบหนึ่งเหล่านี้ ระบบจะโหลดข้อมูลล่าสุดของไฟล์ที่มีอยู่ในเซิร์ฟเวอร์เสมอ แต่พึงระลึกไว้เสมอว่าระบบจะลิงก์ CSV ของแดชบอร์ดไปยังชีตเดียวเท่านั้น ซึ่งเป็นชีตที่มีชื่ออยู่ในอันดับแรกโดยเรียงตามลำดับตัวอักษร

1. โปรดตรวจสอบให้แน่ใจว่าผู้ชมของคุณมี[สิทธิ์ในการเข้าถึงเนื้อหา](https://help.tableau.com/current/online/th-th/permissions.htm) ด้วยความช่วยเหลือจากเจ้าของเนื้อหา Tableau หรือผู้ดูแลไซต์ (หากคุณใช้สคริปต์เพื่อประมวลผลหลายไฟล์อยู่ เพียงคุณเท่านั้นที่ต้องมีสิทธิ์เข้าถึง)
    - สำหรับลิงก์ที่นำไปยังไฟล์ PNG และ PDF ผู้ใช้ต้องมีสิทธิ์ “ดาวน์โหลดรูปภาพ/PDF” จึงจะสามารถดาวน์โหลดได้
    - สำหรับลิงก์ที่ไปยังไฟล์ CSV ผู้ใช้ต้องมีสิทธิ์ “ดาวน์โหลดข้อมูลสรุป”
2. แทนที่ส่วนท้ายของ URL เบราว์เซอร์ของมุมมองด้วยนามสกุลไฟล์ที่เหมาะสม
    
    ตัวอย่างเช่น เปลี่ยน `http://<servername>/#/views/<workbook>/sheet**?:iid=7**` เป็น `http://<servername>/#/views/<workbook>/sheet**.png**`
3. หากคุณต้องการกรองมุมมอง ให้เพิ่มเครื่องหมายคำถามหลังนามสกุลไฟล์ ตามด้วย[พารามิเตอร์ URL](https://help.tableau.com/current/pro/desktop/th-th/embed_structure.htm#Adding) ที่สะท้อนถึงโครงสร้างข้อมูลของมุมมองนั้น
    
    ตัวอย่างเช่น เปลี่ยน `http://<servername>/#/views/<workbook>/sheet.png` เป็น `http://<servername>/#/views/<workbook>/sheet.png**?Region=South&Department=Sales**`