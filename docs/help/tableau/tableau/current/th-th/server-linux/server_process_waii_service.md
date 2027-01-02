---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 49759bb53c83574621e656f361e9266cbc5547ed843291d1495e5f140958eb14
title: Tableau Server บริการ WAII
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server_process_waii_service.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server_process_waii_service.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 70dc030048dda598de5b2a572321518bf0ae75af2d278e0b225fac3055ce5d4e
description: Understand the retired Tableau Statistical Service for Explain Data.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Tableau Server บริการ WAII

ระบบจะติดตั้งบริการ WAII เริ่มตั้งแต่ Tableau Server 2026.3.0 และบริการนี้รองรับฟีเจอร์ Conversational Analytics for Business Users

บริการ WAII จะพร้อมใช้งานหากคุณมีใบอนุญาต Server+

**สำคัญ:** บริการนี้ต้องใช้การกำหนดค่าเฉพาะของ PostgreSQL (ที่เก็บ) และไม่สามารถติดตั้งหรือเปิดใช้งานได้หากไม่มีการกำหนดค่านี้หากต้องการข้อมูลเพิ่มเติม โปรดดู[เกี่ยวกับ Tableau Server และส่วนขยาย pgvector ใน PostgreSQL](https://help.tableau.com/current/server-linux/th-th/server_repository_pgvector.htm)

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>กระบวนการ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p> Tableau Server WAII Service (<code>waiiservice</code>)</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><strong>สถานะ</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">สถานะของ  Tableau Server WAII Service จะปรากฏในหน้าสถานะของ TSM และจากบรรทัดคำสั่งโดยใช้คำสั่ง <code>tsm status -v</code>หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/service_viewstatus.htm" class="xref">ดูสถานะกระบวนการของเซิร์ฟเวอร์</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><strong>การบันทึก</strong></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">บันทึกที่สร้างโดยกระบวนการ  Tableau Statistical Service จะอยู่ใน <code><code>/var/opt/tableau/tableau_server/data/tabsvc/logs/</code>waiiservice</code>หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://help.tableau.com/current/server-linux/th-th/logs_loc.htm" class="xref">บันทึก Tableau Server และตำแหน่งไฟล์บันทึก</a></td></tr></tbody></table>

## ผลกระทบหากบริการ WAII หยุดทำงาน

หากบริการ WAII หยุดทำงาน Tableau Agent ในแดชบอร์ดจะแสดงข้อผิดพลาดและไม่สามารถใช้งานได้

## โทโพโลยีและการกำหนดค่า

โดยค่าเริ่มต้น บริการ WAII จะติดตั้งบนโหนดแรก ควบคู่ไปกับบริการ [บริการ Hyper HBI](https://help.tableau.com/current/server-linux/th-th/server_process_hyper-hbi.htm)เราขอแนะนำให้คุณย้ายบริการเหล่านี้ไปยังโหนดอื่น (โหนดที่ไม่ได้โฮสต์ Tableau Administration Service) และให้ทั้งสองบริการอยู่ร่วมกันบนโหนดเดียวกัน

คุณจะถูกจำกัดให้ใช้งานบริการ WAII ได้เพียงอินสแตนซ์เดียวหากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการกำหนดค่าโทโพโลยีของโหนด Tableau Server โปรดดู [กำหนดค่าโหนด](https://help.tableau.com/current/server-linux/th-th/config_nodes.htm)

## คำแนะนำด้านประสิทธิภาพและการวัดขนาด

บริการ WAII อาจใช้ทรัพยากร CPU และ RAM สูงเราขอแนะนำให้คุณตรวจสอบ Tableau Server และปรับการปรับใช้ของคุณตามความจำเป็น โดยแยกบริการ WAII และ HyperHBI ไปยังโหนดแยกต่างหากหรือเพิ่มทรัพยากรเซิร์ฟเวอร์ขอแนะนำให้ใช้โหนดที่มี RAM 64 GB สำหรับคลัสเตอร์ขนาดใหญ่