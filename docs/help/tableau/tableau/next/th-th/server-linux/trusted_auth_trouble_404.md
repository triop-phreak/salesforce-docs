---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf019af27db03c4073ba43932702686b88f6651e762725668707267e57929630
title: HTTP 404 - ไม่พบไฟล์
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: de7306fbb36139c6ca0f8f05f4533443bdac613218cc6d18bcd102e83103f8ce
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# HTTP 404 - ไม่พบไฟล์

คุณอาจเจอข้อผิดพลาดนี้หากโค้ดโปรแกรมของคุณอ้างอิง Tableau Server URL ที่ไม่มีอยู่ ตัวอย่างเช่น เว็บเซิร์ฟเวอร์ของคุณอาจสร้าง URL ไม่ถูกต้องซึ่งระบบหาไม่พบเมื่อหน้าเว็บพยายามดึงมาใช้

อีกกรณีสำหรับข้อผิดพลาดนี้คือหากคุณไม่ได้กรอกเว็บเซิร์ฟเวอร์ที่เชื่อถือได้ดังที่ระบุใน[เพิ่มที่อยู่ IP ที่เชื่อถือได้หรือชื่อโฮสต์ให้กับ Tableau Server](https://help.tableau.com/v0.0/server-linux/th-th/trusted_auth_trustIP.htm) หากคุณกรอกเว็บเซิร์ฟเวอร์ที่เชื่อถือได้แล้ว ให้ตรวจสอบว่าที่อยู่ IP นั้นหรือชื่อโฮสต์ถูกต้อง