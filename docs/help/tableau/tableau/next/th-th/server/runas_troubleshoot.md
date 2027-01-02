---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13042d749067ab9cdffbd416adf0139d4e5c0223bab7a498eaaf5f33fbed1855
title: แก้ปัญหา “เรียกใช้งานในฐานะผู้ใช้”
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/runas_troubleshoot.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/runas_troubleshoot.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9864a40fb9b73c1f911e8b002c98729715ca7636d27a8d801d9ebfc1185c112a
description: Troubleshoot Run As service account permission issues in Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แก้ปัญหา “เรียกใช้งานในฐานะผู้ใช้”

ตามที่ได้พูดคุยในหัวข้อ[เรียกใช้งานในฐานะบัญชีบริการ](https://help.tableau.com/v0.0/server/th-th/runas.htm) Tableau Server จำเป็นต้องมีสิทธิ์เข้าถึงที่เหมือนการดูแลระบบสำหรับเครื่องที่มีการติดตั้ง Tableau Server ดังนั้น เมื่อคุณอัปเดตบัญชีบริการ “เรียกใช้งานในฐานะ” ขั้นตอนที่ดำเนินการในพื้นหลังจะกำหนดค่าสิทธิ์บนคอมพิวเตอร์ Tableau สำหรับบัญชีดังกล่าว อย่างไรก็ตาม ในสถานการณ์การปรับใช้ที่ซับซ้อน คุณอาจต้องตรวจสอบหรือกำหนดค่าสิทธิ์บัญชีบริการ “เรียกใช้งานในฐานะ” บนคอมพิวเตอร์ Tableau Server ภายในด้วยตนเอง ใช้ส่วนนี้เพื่อตรวจสอบวิธีกำหนดค่าสิทธิ์บนเครื่องที่เรียกใช้ Tableau Server ในการปรับใช้ของคุณ ส่วนนี้ยังมีขั้นตอนที่อธิบายวิธีกำหนดสิทธิ์และกำหนดค่านโยบายการรักษาความปลอดภัยสำหรับบัญชีบริการ “เรียกใช้งานในฐานะ” ด้วยเช่นกัน

## บทความอื่นๆ ในส่วนนี้