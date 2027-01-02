---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4616cd91721cd484a24e0a37db71e80a114d0ab07cefc3a5d6ffe7661195f4ed
title: HTTP 404 - ไม่พบไฟล์
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/trusted_auth_trouble_404.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/trusted_auth_trouble_404.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e94ec07d796cba948086fc92db8ff7318945d0691c662b81f7302c3a650e2e3
description: Understand the HTTP 404 File Not Found error in trusted authentication.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# HTTP 404 - ไม่พบไฟล์

คุณอาจเจอข้อผิดพลาดนี้หากโค้ดโปรแกรมของคุณอ้างอิง Tableau Server URL ที่ไม่มีอยู่ ตัวอย่างเช่น เว็บเซิร์ฟเวอร์ของคุณอาจสร้าง URL ไม่ถูกต้องซึ่งระบบหาไม่พบเมื่อหน้าเว็บพยายามดึงมาใช้

อีกกรณีสำหรับข้อผิดพลาดนี้คือหากคุณไม่ได้กรอกเว็บเซิร์ฟเวอร์ที่เชื่อถือได้ดังที่ระบุใน[เพิ่มที่อยู่ IP ที่เชื่อถือได้หรือชื่อโฮสต์ให้กับ Tableau Server](https://help.tableau.com/v0.0/server/th-th/trusted_auth_trustIP.htm) หากคุณกรอกเว็บเซิร์ฟเวอร์ที่เชื่อถือได้แล้ว ให้ตรวจสอบว่าที่อยู่ IP นั้นหรือชื่อโฮสต์ถูกต้อง