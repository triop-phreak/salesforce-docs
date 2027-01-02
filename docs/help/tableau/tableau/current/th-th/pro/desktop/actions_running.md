---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f4a54b463c2862b0a5dd9973d9660837eb401461fc4ab4f68689604fd995f1c2
title: การดำเนินการเรียกใช้
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/actions_running.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/actions_running.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae44790e9b49c0898d0af269067cc9f864c94a1a26517218aaa3c30bd2950720
description: Choose how users trigger actions in Tableau using Hover, Select, or Menu interaction methods.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การดำเนินการเรียกใช้

ขึ้นอยู่กับวิธีการสร้างการดำเนินการ คุณสามารถเรียกใช้การดำเนินการโดยใช้หนึ่งในสามวิธีต่อไปนี้

- วางเมาส์เหนือ - วางตัวชี้ไว้เหนือเครื่องหมายในมุมมองเพื่อเรียกใช้การดำเนินการ ตัวเลือกนี้ทำงานได้ดีสำหรับการไฮไลต์และกรองภายในแดชบอร์ด
- เลือก คลิกที่เครื่องหมายในมุมมองเพื่อเรียกใช้การดำเนินการ ตัวเลือกนี้ใช้ได้ดีกับการดำเนินการทุกประเภท
- เมนู บน Tableau Desktop คลิกขวา (Ctrl แล้วคลิกบน Mac) บนเครื่องหมายที่เลือกในมุมมอง จากนั้นเลือกตัวเลือกในเมนูบริบท บน Tableau Server หรือ Tableau Cloud คลิกซ้าย (คลิกบน Mac) บนเครื่องหมายที่เลือกในมุมมองเพื่อดูเมนูบริบท ตัวเลือกนี้ใช้ได้ดีกับการดำเนินการกับ URL

<table class="TableStyle-Basic-NoBorder" style="text-align: left;border-top: none;border-bottom: none;border-left: none;border-right: none;mc-table-style: url('Resources/TableStyles/Basic-NoBorder.css');" cellspacing="0"><colgroup><col title="1" style="width: 26;" class="Column-Column1"><col title="2" style="width: 26;" class="Column-Column1"><col title="3" style="width: 49;" class="Column-Column1"></colgroup><tbody style="vertical-align: top;"><tr class="Body-Body1"><td class="BodyE-Column1-Body1"><span class="uicontrol">วางเมาส์เหนือ</span></td><td class="BodyE-Column1-Body1"><span class="uicontrol">เลือก</span></td><td class="BodyD-Column1-Body1"><span class="uicontrol">เมนู</span></td></tr><tr class="Body-Body1"><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/pro/desktop/th-th/Img/actions2.png" style="text-align: center;" alt="แผนภาพการกระจายที่มีคลัสเตอร์จุดสองคลัสเตอร์"></td><td class="BodyB-Column1-Body1"><img src="https://help.tableau.com/current/pro/desktop/th-th/Img/actions4.png" style="text-align: center;" alt="แผนภาพการกระจายที่มีคลัสเตอร์จุดสองคลัสเตอร์และมีเคอร์เซอร์เลือกเครื่องหมายหนึ่งรายการ"></td><td class="BodyA-Column1-Body1"><img src="https://help.tableau.com/current/pro/desktop/th-th/Img/actions1.png" style="text-align: center;" alt="เคล็ดลับเครื่องมือพร้อมด้วยชื่อผลิตภัณฑ์ วิธีจัดส่ง กำไร และคุณภาพ"></td></tr></tbody></table>

ลิงก์จะไม่ปรากฏให้เห็นในทุกเวิร์กชีตและเครื่องหมาย เนื่องจากลิงก์ถูกแมปกับฟิลด์เฉพาะในแหล่งข้อมูล ลิงก์จะพร้อมใช้งานสำหรับเวิร์กชีตที่ใช้ฟิลด์ที่แมปเท่านั้น ตัวอย่างเช่น หากคุณเพิ่มไฮเปอร์ลิงก์ที่ใช้ทั้งละติจูดและลองจิจูดเป็นพารามิเตอร์ในลิงก์ ลิงก์จะพร้อมใช้งานสำหรับเวิร์กชีตที่ใช้ละติจูดและลองจิจูดในมุมมองเท่านั้น นอกจากนี้ ลิงก์จะพร้อมใช้งานบนเครื่องหมายและส่วนหัวที่มีค่าที่เกี่ยวข้องเท่านั้น