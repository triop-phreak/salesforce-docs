---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5f93e070dd3d93ca1fbdbf9ba6e70788bfedefa5ed9d8fba33e19f457ff612ec
title: การใช้ค่าของฟิลด์และตัวกรองในชื่อการดำเนินการ
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/pro/desktop/actions_fieldvalues_names.md
canonical_url: https://help.tableau.com/v0.0/pro/desktop/th-th/actions_fieldvalues_names.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 30e845486d040bf3e27acd1bdbb5672c63124cfa1cbc72b25698b801def7baa7
description: Insert field, parameter, and filter values as variables in Tableau action names for context-aware menus.
products:
  - Tableau Desktop
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การใช้ค่าของฟิลด์และตัวกรองในชื่อการดำเนินการ

นอกเหนือจากการใช้ค่าของฟิลด์ พารามิเตอร์ และตัวกรองใน URL แล้ว คุณสามารถใช้ข้อมูลนี้เป็นตัวแปรในชื่อการดำเนินการได้ ชื่อของการดำเนินการแสดงในเมนูบริบทเมื่อเปิดการดำเนินการโดยใช้เมนูดังกล่าว การใช้ตัวแปรของฟิลด์และตัวกรองในชื่อจะเป็นประโยชน์ต่อการดำเนินการกับเครื่องหมายที่เลือกโดยเฉพาะ ในมุมมองที่แสดงข้อมูลอสังหาริมทรัพย์ คุณสามารถตั้งชื่อการดำเนินการกับ URL เป็น “แสดงรูปภาพดาวเทียมของ <Address>” ได้ เมื่อคุณคลิกขวา (กดปุ่ม Control แล้วคลิกบน Mac) ที่เครื่องหมายที่ต้องการ ระบบจะแทนที่แท็ก <Address> ด้วยค่าตำแหน่งที่เชื่อมโยงกับเครื่องหมายนั้น

1. เริ่มพิมพ์ชื่อของการดำเนินการในกล่องโต้ตอบ “เพิ่มการดำเนินการ”
2. วางเคอร์เซอร์ในจุดที่ต้องการแทรกค่าของฟิลด์หรือตัวกรอง
3. คลิกลูกศรทางด้านขวาของกล่องข้อความและเลือกฟิลด์หรือตัวกรองที่ต้องการเพิ่มเป็นตัวแปร โดยระบบจะเพิ่มชื่อฟิลด์หรือตัวกรองระหว่างวงเล็บมุม
    
    ![เมนูแสดงตัวเลือกต่างๆ สำหรับการดำเนินการกับ URL พร้อมทั้งไฮไลต์ “วิธีจัดส่ง”](/tableau/next/th-th/pro/desktop/th-th/Img/parameter4.png)
    
    นี่คือตัวอย่างที่เสร็จสมบูรณ์สำหรับการเรียกใช้การดำเนินการจากเมนูเคล็ดลับเครื่องมือ
    
    ![เคล็ดลับเครื่องมือพร้อมไฮเปอร์ลิงก์ที่ไฮไลต์](/tableau/next/th-th/pro/desktop/th-th/Img/action_name.png)