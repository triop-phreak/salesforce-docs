---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ed85a473b7ad8884cd0ec08c6760725b27d6853444f6b5983ad3823b2c302d7
title: การซ่อมบำรุง Tableau
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: aada9bd5405437b63d841d8244ecead07af9eda6620a52a37677274e733f7478
description: Blueprint overview of regular maintenance activities that keep a Tableau deployment running smoothly.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การซ่อมบำรุง Tableau

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

เมื่อทั่วทั้งองค์กรของคุณใช้การวิเคราะห์เพิ่มมากขึ้น Tableau จะกลายเป็นส่วนสำคัญของพันธกิจสำหรับการตัดสินใจทางธุรกิจที่ขับเคลื่อนด้วยข้อมูล กิจกรรมการซ่อมบำรุงเป็นประจำจะทำให้การนำ Tableau ไปใช้งานเป็นไปด้วยดี ข้อมูลการตรวจสอบจะเป็นตัวขับเคลื่อนเบื้องหลังการตัดสินใจด้านการซ่อมบำรุงหลายอย่าง

คุณจะดำเนินการตามกระบวนการจัดการการเปลี่ยนแปลงเพื่อรองรับการใช้งานการวิเคราะห์ที่เพิ่มขึ้น รวมถึงการปรับแต่งประสิทธิภาพ การทดสอบโหลด และการวางแผนขีดความสามารถสำหรับ Tableau Server สำหรับทั้ง Tableau Server และ Tableau Cloud จะต้องวางแผนและดำเนินการอัปเกรดควบคู่ไปกับแผนการสื่อสาร การศึกษา และการสนับสนุนเพื่อย้ายไปยัง Tableau เวอร์ชันใหม่

## Tableau Server

ผู้ดูแลระบบ Tableau Server จะตรวจสอบสถานะของเซิร์ฟเวอร์ วิเคราะห์และติดตามตรวจสอบกิจกรรมของเซิร์ฟเวอร์ จัดการงานที่กำหนดเวลา รวมถึงดำเนินกิจกรรมซ่อมบำรุงอื่นๆ ตารางด้านล่างนี้คือกิจกรรมการซ่อมบำรุง Tableau Server

<table class="table--plain"><thead><tr><th><p>ทาสก์</p></th><th><p>คำอธิบาย</p></th><th><p>พร้อม</p></th><th><p>ความถี่</p></th></tr></thead><tbody><tr><td><p>การซิงโครไนซ์ Active Directory</p></td><td><p>ซิงโครไนซ์กลุ่ม Active Directory</p></td><td><p>การตั้งค่า Tableau Server</p></td><td><p>ทุกวัน</p></td></tr><tr><td><p>การสำรองข้อมูลสภาพแวดล้อมที่ใช้งานจริง</p></td><td><p>สร้างสำเนาเนื้อหาและการตั้งค่าในตำแหน่งภายนอกคลัสเตอร์ Tableau Server และรักษาเอาไว้นาน 7 วัน</p></td><td><p>TSM CLI</p></td><td><p>ทุกวัน</p></td></tr><tr><td><p>คืนค่าสภาพแวดล้อมที่ใช้งานจริงเป็นสภาพแวดล้อมการทดสอบ</p></td><td><p>ทำให้สภาพแวดล้อมการทดสอบเป็นสถานะปัจจุบันของสภาพแวดล้อมที่ใช้งานจริง</p></td><td><p>TSM CLI</p></td><td><p>ก่อนการทดสอบโหลด ให้ทดสอบการอัปเกรด หรือมีส่วนร่วมในโปรแกรมเบต้า</p></td></tr><tr><td><p>การซ่อมบำรุงฐานข้อมูล/</p><p>การทำความสะอาดไฟล์ข้อมูลบันทึก</p></td><td><p>ลบและจัดเก็บไฟล์ข้อมูลบันทึกของ Tableau Server รวมถึงไฟล์ชั่วคราว และแถวจากตาราง http_requests ในฐานข้อมูล Tableau Server PostgreSQL</p></td><td><p>TSM CLI</p></td><td><p>ทุกเดือน</p><p>&nbsp;</p></td></tr><tr><td><p>การทดสอบโหลด/<br>การวางแผนขีดความสามารถ</p></td><td><p>ทำความเข้าใจขีดความสามารถของ Tableau Server โดยคำนึงถึงสภาพแวดล้อม ข้อมูล เวิร์กโหลด และโปรไฟล์การใช้งาน</p></td><td><p>TabJolt (Windows เท่านั้น)</p></td><td><p>ทุกไตรมาส</p></td></tr><tr><td><p>การจัดการทรัพยากร</p></td><td><p>เก็บถาวรเนื้อหาเก่าที่ไม่มีการเข้าถึงใน 180 วัน</p></td><td><p>มุมมองของผู้ดูแลระบบ</p></td><td><p>2-4 ครั้งต่อปีก่อนการอัปเกรด</p></td></tr><tr><td><p>การอัปเกรด</p></td><td><p>กระบวนการประเมินการเปิดตัวเวอร์ชันใหม่ และวางแผน/ดำเนินการอัปเกรด</p></td><td><p>TSM CLI</p></td><td><p>ตามที่ตกลงกันระหว่างผู้สนับสนุนและทีมงานของโปรเจกต์</p></td></tr></tbody></table>

## Tableau Cloud

หนึ่งในข้อดีของ Tableau Cloud คือการซ่อมบำรุงโดย Tableau เพราะเป็นแพลตฟอร์มการวิเคราะห์ SaaS ผลที่ได้คือ ต้องทำการซ่อมบำรุงน้อยมาก

<table class="table--plain"><colgroup><col style="width: 135px;"><col style="width: 460px;"><col style="width: 83px;"><col></colgroup><thead><tr><th><p>ทาสก์</p></th><th><p>คำอธิบาย</p></th><th><p>พร้อม</p></th><th><p>ความถี่</p></th></tr></thead><tbody><tr><td><p>การจัดการเนื้อหาเก่า</p></td><td><p>เก็บถาวรเนื้อหาเก่าที่ไม่มีการเข้าถึงใน 180 วัน</p></td><td><p>มุมมองของผู้ดูแลระบบ</p></td><td><p>2-4 ครั้งต่อปี</p></td></tr><tr><td><p>การอัปเกรดไคลเอนต์</p></td><td><p>กระบวนการประเมินเวอร์ชันใหม่และวางแผน/ดำเนินการอัปเกรดไคลเอนต์</p></td><td><p>การทดสอบไคลเอนต์</p></td><td><p>เมื่อกำหนดเวลาเปิดตัวเวอร์ชันใหม่</p></td></tr></tbody></table>

## บทความอื่นๆ ในส่วนนี้