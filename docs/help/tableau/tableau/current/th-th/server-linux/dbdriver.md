---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d66caca7ac18f65d0ee2b803624b979c956e471b0ab6491a85f0c3ffb095daf
title: ไดรเวอร์ฐานข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/dbdriver.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/dbdriver.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 60e8c733eb052722d82ddf307976862e564b70d68ce3ade7c73d9d3ef5498d0a
description: Install database drivers required for Tableau Server connectors, including in multi-node setups.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ไดรเวอร์ฐานข้อมูล

ตัวเชื่อมต่อ Tableau ต้องการไดรเวอร์เพื่อติดต่อกับฐานข้อมูล ก่อนที่คุณจะสามารถเชื่อมต่อกับแหล่งข้อมูลจาก Tableau Server คุณต้องติดตั้งไดรเวอร์สำหรับแหล่งข้อมูลที่คุณต้องการเชื่อมต่อ คุณสามารถค้นหาข้อมูลเกี่ยวกับแหล่งข้อมูลที่รองรับสำหรับ Tableau Server บน Linux ได้ที่[หน้าข้อมูลจำเพาะทางเทคนิคของ Tableau Server](https://www.tableau.com/th-th/products/techspecs#server) คุณสามารถค้นหาลิงก์ไดรเวอร์และคำแนะนำในการติดตั้งตัวเชื่อมต่อที่รองรับทั้งหมดได้ใน[หน้าดาวน์โหลดไดรเวอร์](https://www.tableau.com/th-th/support/drivers)

**สำคัญ:** คุณต้องติดตั้งไดรเวอร์ PostgreSQL หากต้องการใช้[มุมมองสำหรับการดูแลระบบในตัว](https://help.tableau.com/current/server-linux/th-th/adminview.htm) คุณสามารถค้นหาสิ่งนี้ได้ที่[หน้าดาวน์โหลดไดรเวอร์](https://www.tableau.com/th-th/support/drivers)

## การติดตั้งไดรเวอร์ในเซิร์ฟเวอร์แบบหลายโหนด

คุณต้องติดตั้งไดรเวอร์สำหรับแหล่งข้อมูลของคุณบนโหนดเริ่มต้นในคลัสเตอร์ Tableau Server หากคุณติดตั้ง Tableau Server บนหลายโหนด คุณต้องติดตั้งไดรเวอร์บนทุกโหนดที่เรียกใช้กระบวนการต่อไปนี้

- เซิร์ฟเวอร์แอปพลิเคชัน (Vizportal)
- แบ็กกราวเดอร์
- เซิร์ฟเวอร์ข้อมูล
- VizQL Server

## หยุดเซิร์ฟเวอร์ก่อนอัปเดตไดรเวอร์

เมื่ออัปเดตไดรเวอร์ เราขอแนะนําให้คุณหยุด Tableau Server ก่อนที่จะติดตั้งไดรเวอร์เวอร์ชันใหม่และถอนการติดตั้งเวอร์ชันเก่า การดําเนินการนี้อาจไม่จําเป็นสําหรับไดรเวอร์ทั้งหมด แต่การหยุดเซิร์ฟเวอร์ช่วยให้แน่ใจว่าการเชื่อมต่อทั้งหมดใช้ไดรเวอร์ที่อัปเดตแล้วโดยไม่มีข้อขัดแย้ง