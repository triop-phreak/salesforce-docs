---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9b351462b8f321662092ef3fd707ec1875ac31634fee4570a915037d31498c0
title: ปิดหรือเปิดใช้งาน “อธิบายข้อมูล” สำหรับไซต์
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/explain_data_enable.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/explain_data_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: deec1b4e5ccb34fce398932b9c68a04c8644a8027bc822f65da2241dd29cf5c3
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
    
    - ในส่วน ความพร้อมใช้งานของคู่มือข้อมูล ให้เลือก แสดง หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับคู่มือข้อมูล โปรดดูที่[สำรวจแดชบอร์ดด้วยคู่มือข้อมูล](https://help.tableau.com/current/server-linux/th-th/data_guide.htm)