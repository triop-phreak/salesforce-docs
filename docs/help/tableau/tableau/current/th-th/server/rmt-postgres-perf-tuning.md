---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9989ccb10966535d95146f296d8acd5e911cfcfba7206a265f2bab14e77690d
title: การเปลี่ยนแปลงของฮาร์ดแวร์ของเซิร์ฟเวอร์ RMT - การปรับแต่งฐานข้อมูล PostgreSQL
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server/th-th/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dd8d059f95a27c8ae3116d570876f96d1ed0e6706b47882a7c86b27f996a02e2
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเปลี่ยนแปลงของฮาร์ดแวร์ของเซิร์ฟเวอร์ RMT - การปรับแต่งฐานข้อมูล PostgreSQL

บางครั้งคุณอาจต้องอัปเกรดหรือเปลี่ยนฮาร์ดแวร์บนเครื่องที่ติดตั้งเซิร์ฟเวอร์ RMT เมื่อคุณทำการเปลี่ยนแปลงฮาร์ดแวร์ โดยเฉพาะหน่วยความจำและ CPU คุณควรปรับแต่งฐานข้อมูล PostgreSQL เบื้องหลังที่ติดตั้งเซิร์ฟเวอร์ RMT

เมื่อคุณติดตั้งเซิร์ฟเวอร์ RMT โปรแกรมตั้งค่าจะกำหนดค่าฐานข้อมูล PostgreSQL ให้เพิ่มประสิทธิภาพการใช้ฮาร์ดแวร์ที่มีบนเครื่อง ตัวอย่างการเพิ่มประสิทธิภาพได้แก่การจัดการบัฟเฟอร์และขนาดแคช อาจมีผลกระทบต่อประสิทธิภาพเมื่อคุณเปลี่ยนฮาร์ดแวร์บนเครื่องของคุณ

ใช้ขั้นตอนต่อไปนี้เพื่อตรวจสอบให้แน่ใจว่าการกำหนดค่าได้อัปเดตเพื่อแสดงการเปลี่ยนแปลงในฮาร์ดแวร์:

1. เปิดข้อความแจ้งคำสั่ง PowerShell เรียกใช้ในฐานะผู้ดูแลระบบ
2. ไปยังไดเรกทอรีข้อกำหนดเบื้องต้นใน Tableau Resource Monitoring Tool โดยค่าเริ่มต้นจะเป็น _C:\\Program Files\\Tableau Resource Monitoring Tool\\prerequisites_
    
    `cd C:\Program Files\Tableau Resource Monitoring Tool\master\`
3. เรียกใช้คำสั่งต่อไปนี้:
    
    `.\tunePostgres.psl`
    
    คุณจะเห็นข้อความที่ระบุว่ามีการอัปเดตไฟล์การกำหนดค่าแล้ว และจะระบุด้วยว่าจำเป็นต้องมีการรีสตาร์ทบริการ PostgreSQL ก่อน การเปลี่ยนแปลงจึงจะมีผล การอัปเดตไฟล์การกำหนดค่าไม่จำเป็นต้องมีเวลาหยุดทำงานของเซิร์ฟเวอร์
4. รีสตาร์ทฐานข้อมูล PostgreSQL คุณสามารถทำเช่นนี้ได้นอกเวลาทำการเมื่อไม่มีการใช้งาน Resource Monitoring Tool