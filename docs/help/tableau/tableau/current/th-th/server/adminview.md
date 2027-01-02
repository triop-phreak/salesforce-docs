---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d5979bfb4a9a66277ff508f6d0a4bf5d9e6714a8c5265da64a4eb6003f590c72
title: มุมมองสำหรับการดูแลระบบ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/adminview.md
canonical_url: https://help.tableau.com/current/server/th-th/adminview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ced9c6ce0e026cebf3befe629ec502c1d76c5ee41db5bf2072af148a5ed0facd
description: Find and navigate to pre-built admin views and Admin Insights to monitor Tableau Cloud site activity.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# มุมมองสำหรับการดูแลระบบ

หน้าสถานะมีเวิร์กบุ๊ก Tableau แบบฝังพร้อมมุมมองสำหรับการดูแลระบบต่างๆ มุมมองเหล่านี้ช่วยให้คุณตรวจสอบเซิร์ฟเวอร์หรือกิจกรรมในไซต์ประเภทต่างๆ ได้

**สำคัญ:** ตั้งแต่เวอร์ชัน 2023.1.0 คุณต้องติดตั้งไดรเวอร์ PostgreSQL หากต้องการใช้มุมมองการดูแลระบบในตัว คุณสามารถค้นหาไดรเวอร์และคำแนะนำในการติดตั้งได้ที่[หน้าดาวน์โหลดไดรเวอร์](https://www.tableau.com/th-th/support/drivers)  
  
**การอัปเกรด:** หากคุณกำลังทำการอัปเกรด ไดรเวอร์เดิมของคุณจะยังคงทำงานต่อไปและคุณไม่จำเป็นต้องติดตั้งไดรเวอร์ใหม่ แต่การดาวน์โหลดและติดตั้งไดรเวอร์จะให้เวอร์ชันล่าสุด หากกำลังอัปเกรดโดยติดตั้งอินสแตนซ์ใหม่ของ Tableau Server คุณต้องดาวน์โหลดไดรเวอร์

## การไปที่มุมมองสำหรับการดูแลระบบ

หากต้องการดูมุมมองสำหรับการดูแลระบบ ให้คลิกสถานะ ผู้ดูแลไซต์สามารถดูมุมมองการดูแลระบบสำหรับไซต์ของตนเองได้ ผู้ดูแลของไซต์หลายรายการสามารถดูมุมมองสำหรับไซต์ปัจจุบันได้

บนเซิร์ฟเวอร์หลายไซต์ ผู้ดูแลเซิร์ฟเวอร์สามารถดูมุมมองสำหรับเซิร์ฟเวอร์ทั้งหมดได้ คลิกเมนูไซต์ แล้วคลิกจัดการไซต์ทั้งหมดเพื่อเข้าถึงเมนูเซิร์ฟเวอร์

![เมนูที่มีตัวเลือกสำหรับหน้าแรก สำรวจ รายการโปรด ล่าสุด ผู้ใช้ กลุ่ม กำหนดการ ทาสก์ สถานะเซิร์ฟเวอร์ และการตั้งค่า](/tableau/current/th-th/server/th-th/Img/nav_status_multi_site_serveradmin.png)

หากต้องการดูมุมมองสำหรับไซต์แต่ละรายการบนเซิร์ฟเวอร์หลายไซต์ ให้คลิกเมนูไซต์ เลือกชื่อไซต์ แล้วคลิกสถานะไซต์

![เมนูที่มีตัวเลือกสำหรับหน้าแรก สำรวจ รายการโปรด ล่าสุด ผู้ใช้ กลุ่ม กำหนดการ ทาสก์ สถานะเซิร์ฟเวอร์ และการตั้งค่า](/tableau/current/th-th/server/th-th/Img/nav_status_multi_site_serveradmin01.png)

## บทความอื่นๆ ในส่วนนี้