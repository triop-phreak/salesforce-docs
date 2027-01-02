---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8c1160796d748e12bf88e144fdf64f7ceb237f6880908b059b5ab397ea5234b3
title: การเปลี่ยนแปลงของฮาร์ดแวร์ของเซิร์ฟเวอร์ RMT - การปรับแต่งฐานข้อมูล PostgreSQL
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4c44a01903a32a0e7011137df61fd47639df6009a57646387bc390fb98dbf844
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเปลี่ยนแปลงของฮาร์ดแวร์ของเซิร์ฟเวอร์ RMT - การปรับแต่งฐานข้อมูล PostgreSQL

บางครั้งคุณอาจต้องอัปเกรดหรือเปลี่ยนฮาร์ดแวร์บนเครื่องที่ติดตั้งเซิร์ฟเวอร์ RMT เมื่อคุณทำการเปลี่ยนแปลงฮาร์ดแวร์ โดยเฉพาะหน่วยความจำและ CPU คุณควรปรับแต่งฐานข้อมูล PostgreSQL เบื้องหลังที่ติดตั้งเซิร์ฟเวอร์ RMT

เมื่อคุณติดตั้งเซิร์ฟเวอร์ RMT โปรแกรมตั้งค่าจะกำหนดค่าฐานข้อมูล PostgreSQL ให้เพิ่มประสิทธิภาพการใช้ฮาร์ดแวร์ที่มีบนเครื่อง ตัวอย่างการเพิ่มประสิทธิภาพได้แก่การจัดการบัฟเฟอร์และขนาดแคช อาจมีผลกระทบต่อประสิทธิภาพเมื่อคุณเปลี่ยนฮาร์ดแวร์บนเครื่องของคุณ

ใช้ขั้นตอนต่อไปนี้เพื่อตรวจสอบให้แน่ใจว่าการกำหนดค่าได้อัปเดตเพื่อแสดงการเปลี่ยนแปลงในฮาร์ดแวร์:

1. เชื่อมต่อกับเซิร์ฟเวอร์ RMT ในฐานะผู้ใช้ที่มีการเข้าถึงเทียมสมบูรณ์
2. ไปที่ไดเรกทอรี "หลัก” และเรียกใช้คำสั่งต่อไปนี้:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize`
    
    คุณจะเห็นข้อความที่ระบุว่ามีการอัปเดตไฟล์การกำหนดค่าแล้ว และจะระบุด้วยว่าจำเป็นต้องมีการรีสตาร์ทบริการ PostgreSQL ก่อน การเปลี่ยนแปลงจึงจะมีผล การอัปเดตไฟล์การกำหนดค่าไม่จำเป็นต้องมีเวลาหยุดทำงานของเซิร์ฟเวอร์
3. รีสตาร์ทฐานข้อมูล PostgreSQL คุณสามารถทำเช่นนี้ได้นอกเวลาทำการเมื่อไม่มีการใช้งาน Resource Monitoring Tool