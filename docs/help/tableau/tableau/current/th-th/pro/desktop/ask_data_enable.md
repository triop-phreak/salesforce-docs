---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 765ebbb4ba27319ca6d06d1b2c0c76100cbaaf9cabaa5e7638f93e718ccde7a2
title: ปิดใช้งานหรือเปิดใช้การสอบถามข้อมูลสำหรับไซต์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/ask_data_enable.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/ask_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c06fa61f541a061ab068e57ff584d0c9bdf4c2bccc154c35cb48595e23afcd2e
description: การเปลี่ยนแปลงสำคัญสำหรับ “สอบถามข้อมูล” และ “เมตริก”
products:
  - Tableau Server
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปิดใช้งานหรือเปิดใช้การสอบถามข้อมูลสำหรับไซต์

**การเปลี่ยนแปลงสำคัญสำหรับ “สอบถามข้อมูล” และ “เมตริก”**

ฟีเจอร์ “สอบถามข้อมูล” และ “เมตริก” ของ Tableau เลิกใช้ใน Tableau Cloud ในเดือนกุมภาพันธ์ 2024 และ Tableau Server เวอร์ชัน 2024.2 ด้วยความก้าวหน้าของเทคโนโลยีภาษาธรรมชาติ เรากำลังพัฒนาอินเทอร์เฟซที่ได้รับการปรับปรุง ซึ่งจะช่วยให้ถามคำถามเกี่ยวกับข้อมูลของคุณได้ง่ายขึ้น และติดตามการเปลี่ยนแปลงอยู่เสมอ หากต้องการข้อมูลเพิ่มเติม โปรดดู[Tableau AI และ Tableau Pulse จะพลิกโฉมประสบการณ์ด้านข้อมูลอย่างไร](https://www.tableau.com/th-th/blog/tableau-pulse-and-tableau-gpt)

การสอบถามข้อมูลถูกเปิดใช้งานสำหรับไซต์ตามค่าเริ่มต้น แต่ผู้ดูแลระบบ Tableau อาจปิดใช้งานได้

1. ไปที่การตั้งค่าทั่วไปของไซต์
2. (เฉพาะ Tableau Server) ในส่วนการเขียนเว็บ ให้เลือกให้ผู้ใช้แก้ไขเวิร์กบุ๊กในเบราว์เซอร์ของตนได้
3. ในส่วนความพร้อมใช้งานของการสอบถามข้อมูล ให้เลือกจากตัวเลือกเหล่านี้
    
    - เปิดใช้งานการสร้างเลนส์สอบถามข้อมูลสำหรับแหล่งข้อมูลที่เผยแพร่ทั้งหมด
    - ปิดการใช้งานการซ่อนการสอบถามข้อมูลทั่วทั้งไซต์ ในขณะที่รักษาข้อมูลเกี่ยวกับเลนส์ที่สร้างไว้ก่อนหน้านี้เพื่อให้สามารถกู้คืนได้หากเปิดใช้งานการสอบถามข้อมูลอีกครั้ง