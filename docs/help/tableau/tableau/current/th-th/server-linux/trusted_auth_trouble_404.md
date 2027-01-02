---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a64de3a3b7210b778b9f42a92e869e3b3b5305fc1c484e569575c7b221e16ccb
title: HTTP 404 - ไม่พบไฟล์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8a7f22757cbf8524ebe5e604372215c116bed87f1b4de799f5823bc97c434607
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# HTTP 404 - ไม่พบไฟล์

คุณอาจเจอข้อผิดพลาดนี้หากโค้ดโปรแกรมของคุณอ้างอิง Tableau Server URL ที่ไม่มีอยู่ ตัวอย่างเช่น เว็บเซิร์ฟเวอร์ของคุณอาจสร้าง URL ไม่ถูกต้องซึ่งระบบหาไม่พบเมื่อหน้าเว็บพยายามดึงมาใช้

อีกกรณีสำหรับข้อผิดพลาดนี้คือหากคุณไม่ได้กรอกเว็บเซิร์ฟเวอร์ที่เชื่อถือได้ดังที่ระบุใน[เพิ่มที่อยู่ IP ที่เชื่อถือได้หรือชื่อโฮสต์ให้กับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/trusted_auth_trustIP.htm) หากคุณกรอกเว็บเซิร์ฟเวอร์ที่เชื่อถือได้แล้ว ให้ตรวจสอบว่าที่อยู่ IP นั้นหรือชื่อโฮสต์ถูกต้อง