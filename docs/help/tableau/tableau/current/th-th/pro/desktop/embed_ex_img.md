---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 328eb0ef4cc045c30cb024cf26a70e0d38354ad125495f41f955cfbb85f2ee22
title: ฝังรูปภาพของมุมมอง Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/embed_ex_img.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/embed_ex_img.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e42530bdf046a0287a03d06aa5ce5db9aa9378740ab23135410b7b0a3347189
description: Embed a non-interactive image of a Tableau Server view into a webpage.
products:
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ฝังรูปภาพของมุมมอง Tableau Server

นอกจากการฝังมุมมองลงในแท็ก `<script>` หรือ `<iframe>` คุณยังสามารถฝังมุมมองเป็นรูปภาพได้ด้วย เมื่อฝังรูปภาพ คุณจะโต้ตอบกับมุมมองไม่ได้ แต่ระบบจะอัปเดตรูปภาพทุกครั้งที่มีการโหลดหน้าใหม่ทั้งหมดเพื่อแสดงข้อมูลล่าสุด

**หมายเหตุ:** แนวนี้จะได้ผลก็ต่อเมื่อผู้ใช้ที่เข้าถึงรูปภาพแบบฝังมีเซสชันเว็บเบราว์เซอร์ที่ทำงานอยู่กับ Tableau Server และเข้าสู่ระบบอัตโนมัติโดยใช้ Active Directory

1. ไปยังหน้าที่คุณต้องการฝังรูปภาพ
2. แก้ไขหน้าและเพิ่มแท็ก `<img>` โดยใช้แหล่งที่มาเป็น URL ที่คุณได้รับเมื่อคลิกแชร์ในมุมมอง แล้วคลิกคัดลอกลิงก์ ตัวอย่าง:
    
    <img src="http://tableauserver/views/Date-Time/DateCalcs.png" 
    width="900" height="700">