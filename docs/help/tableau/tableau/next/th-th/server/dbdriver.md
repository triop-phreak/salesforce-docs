---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d54941078420dd1e9ba9f78920dd37a17632633606c11dbbd50e806606730739
title: ไดรเวอร์ฐานข้อมูล
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/dbdriver.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd3fe7c50af4bd8888dd550e0f39525e05e88297b014509a4c65ffb03ae52a0e
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ไดรเวอร์ฐานข้อมูล

ตัวเชื่อมต่อ Tableau ต้องการไดรเวอร์เพื่อติดต่อกับฐานข้อมูล ก่อนที่คุณจะสามารถเชื่อมต่อกับแหล่งข้อมูลจาก Tableau Server คุณต้องติดตั้งไดรเวอร์สำหรับแหล่งข้อมูลที่คุณต้องการเชื่อมต่อ คุณสามารถค้นหาลิงก์ไดรเวอร์และคำแนะนำในการติดตั้งตัวเชื่อมต่อที่รองรับทั้งหมดได้ใน[หน้าดาวน์โหลดไดรเวอร์](https://www.tableau.com/th-th/support/drivers)

**สำคัญ:** ตั้งแต่เวอร์ชัน 2023.1.0 คุณต้องติดตั้งไดรเวอร์ PostgreSQL หากต้องการใช้[มุมมองสำหรับการดูแลระบบในตัว](https://help.tableau.com/current/server/th-th/adminview.htm) คุณสามารถค้นหาสิ่งนี้ได้ที่[หน้าดาวน์โหลดไดรเวอร์](https://www.tableau.com/th-th/support/drivers)

## การติดตั้งไดรเวอร์ในเซิร์ฟเวอร์แบบหลายโหนด

คุณต้องติดตั้งไดรเวอร์สำหรับแหล่งข้อมูลของคุณบนโหนดเริ่มต้นในคลัสเตอร์ Tableau Server หากคุณติดตั้ง Tableau Server บนหลายโหนด คุณต้องติดตั้งไดรเวอร์บนทุกโหนดที่เรียกใช้กระบวนการต่อไปนี้

- เซิร์ฟเวอร์แอปพลิเคชัน (Vizportal)
- แบ็กกราวเดอร์
- เซิร์ฟเวอร์ข้อมูล
- VizQL Server

## หยุดเซิร์ฟเวอร์ก่อนอัปเดตไดรเวอร์

เมื่ออัปเดตไดรเวอร์ เราขอแนะนําให้คุณหยุด Tableau Server ก่อนที่จะติดตั้งไดรเวอร์เวอร์ชันใหม่และถอนการติดตั้งเวอร์ชันเก่า การดําเนินการนี้อาจไม่จําเป็นสําหรับไดรเวอร์ทั้งหมด แต่การหยุดเซิร์ฟเวอร์ช่วยให้แน่ใจว่าการเชื่อมต่อทั้งหมดใช้ไดรเวอร์ที่อัปเดตแล้วโดยไม่มีข้อขัดแย้ง