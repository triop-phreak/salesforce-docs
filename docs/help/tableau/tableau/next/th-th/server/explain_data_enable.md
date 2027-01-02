---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f836ed38db30a035a8df14d28a80a9380eacd5136201d838a2dec7766360e8bb
title: ปิดหรือเปิดใช้งาน “อธิบายข้อมูล” สำหรับไซต์
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/explain_data_enable.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c955b8d138944c51f915d2ca61d8f1f4d0964b063e7585acaea455aaf44a5250
description: Disable or enable Explain Data availability for a Tableau site.
products:
  - Tableau Server
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปิดหรือเปิดใช้งาน “อธิบายข้อมูล” สำหรับไซต์

“อธิบายข้อมูล” ถูกเปิดใช้งานสำหรับไซต์ตามค่าเริ่มต้น แต่ผู้ดูแลระบบ Tableau สามารถปิดใช้งานได้

1. ไปที่การตั้งค่าทั่วไปของไซต์
2. (เฉพาะ Tableau Server) ในส่วนการเขียนเว็บ ให้เลือกให้ผู้ใช้แก้ไขเวิร์กบุ๊กในเบราว์เซอร์ของตนได้
3. ในส่วนความพร้อมใช้งานของ “อธิบายข้อมูล” ให้เลือกจากตัวเลือกเหล่านี้
    
    - เปิดใช้เพื่อให้ Creator และ Explorer ที่มีสิทธิ์ที่เหมาะสมเรียกใช้ “อธิบายข้อมูล” ในโหมดแก้ไขได้ ให้ผู้ใช้ทุกคนที่มีสิทธิ์ที่เหมาะสมเรียกใช้ “อธิบายข้อมูล” ได้เมื่อเปิดใช้ในโหมดการดู
    - ปิดใช้ป้องกันไม่ให้ผู้ใช้ทั้งหมดเรียกใช้ “อธิบายข้อมูล” หรือเข้าถึงการตั้งค่า “อธิบายข้อมูล” ในเวิร์กบุ๊ก
4. ใน Tableau Cloud และ Tableau Server 2023.3 หรือใหม่กว่า หากต้องการใช้ฟังก์ชันอธิบายข้อมูล:
    
    - ในส่วน ความพร้อมใช้งานของคู่มือข้อมูล ให้เลือก แสดง หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับคู่มือข้อมูล โปรดดูที่[สำรวจแดชบอร์ดด้วยคู่มือข้อมูล](https://help.tableau.com/v0.0/server/th-th/data_guide.htm)