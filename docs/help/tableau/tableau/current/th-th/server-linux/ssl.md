---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: fb3a65fe6b27e10871f05b456731557515e07fcf29b9420841bac10a734201a6
title: SSL (Secure Sockets Layer)
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ssl.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ssl.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 495009218cea49c3aae57a67bc5bf7108e5857748e525bb28a013442ad67a11a
description: Overview of using SSL to encrypt communication with Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# SSL (Secure Sockets Layer)

ในหน้าเหล่านี้ เราใช้คำว่า “SSL” เพื่อกล่าวถึงเทคโนโลยีการรักษาความปลอดภัยที่สร้างลิงก์ที่เข้ารหัสระหว่างเว็บเซิร์ฟเวอร์กับไคลเอ็นต์ ซึ่งรวมถึง TLS (Transport Layer Security) ซึ่งเป็นรุ่นต่อจาก SSL และเทคโนโลยีที่ Tableau Server ใช้ หากต้องการใช้ SSL คุณต้องติดตั้งใบรับรอง SSL บน Tableau Server

**สําคัญ:** ตั้งแต่เวอร์ชัน 2025.2 (Tableau Desktop), 2025.3 (Tableau Server) และเดือนมิถุนายน 2025 Tableau (Tableau Cloud) Tableau จะใช้การรักษาความปลอดภัย OpenSSL 3.4.x และระดับ 2 การรักษาความปลอดภัยระดับ 2 ต้องใช้คีย์ 2048 บิตขึ้นไป คีย์การรักษาความปลอดภัยระดับ 1 ที่มีอยู่จะไม่ทํางานอีกต่อไป และคุณจะต้องสร้างและปรับใช้คู่คีย์ใหม่ หากคุณสร้างคีย์ความยาวอย่างน้อย 2048 บิตตามที่แนะนํา ก็ไม่จําเป็นต้องดําเนินการใดๆ หากต้องการข้อมูลเพิ่มเติม โปรดดู[สร้างคีย์](https://help.tableau.com/current/server-linux/th-th/ssl_cert_create.htm#generate-key)

คุณสามารถกำหนดค่า Tableau Server เพื่อใช้ SSL ด้วยวิธีดังต่อไปนี้

- ใช้ SSL สำหรับทราฟฟิก HTTP ภายนอกจากไคลเอ็นต์ (Tableau Desktop, เว็บเบราว์เซอร์, API และ tabcmd.exe) ไปยัง Tableau Server
- ใช้ SSL ร่วมกัน (แบบสองทาง) ระหว่างไคลเอ็นต์ (Tableau Desktop, เว็บเบราว์เซอร์ และ tabcmd.exe) กับ Tableau Server หากคุณใช้ SSL แบบร่วมกัน ไคลเอ็นต์แต่ละรายจะต้องมีใบรับรองด้วย
- ใช้ SSL สำหรับทราฟฟิก HTTP ระหว่างส่วนประกอบเซิร์ฟเวอร์ภายในและที่เก็บ ซึ่งสามารถกำหนดค่าให้ต้องใช้สำหรับการเชื่อมต่อทั้งหมด ไม่บังคับสำหรับการเชื่อมต่อผู้ใช้ หรือปิดสำหรับการเชื่อมต่อทั้งหมด (ไม่แนะนำ)
- ใช้ SSL สำหรับการสื่อสารระหว่างส่วนประกอบเซิร์ฟเวอร์ภายในกับที่เก็บ ความสามารถนี้ได้เพิ่มเข้ามาในเวอร์ชัน 2026.3.0

**หมายเหตุ:** Tableau Server ใช้ SSL สำหรับการตรวจสอบสิทธิ์ผู้ใช้ SSL ไม่ได้ใช้เพื่อจัดการสิทธิ์และการให้สิทธิ์สำหรับเนื้อหา (แหล่งข้อมูลและเวิร์กบุ๊ก) ที่โฮสต์บน Tableau Server

## บทความอื่นๆ ในส่วนนี้