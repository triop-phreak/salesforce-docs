---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53d6d882343a5c83c1f9ff4b777b255ba5c38ed62b163f85d003a4b627722b2f
title: ใช้แบบอักษรที่กำหนดเองใน Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/customize_fonts.md
canonical_url: https://help.tableau.com/current/server/th-th/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1820806578033ef1d2c1cb117d2a7da10f29795a77adced76423532161cf57ab
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ใช้แบบอักษรที่กำหนดเองใน Tableau Server

คุณสามารถปรับแต่งแบบอักษรด้วย Tableau Server ได้ เมื่อคุณปรับแต่งแบบอักษร วิธีที่ปลอดภัยที่สุดที่จะรับรองว่าผู้ใช้จะได้รับประสบการณ์ที่คุณตั้งใจก็คือการระลึกถึงสิ่งเหล่านี้

\-- ต้องติดตั้งแบบอักษรบนคอมพิวเตอร์ที่ Tableau Server ทำงานอยู่ บนเซิร์ฟเวอร์ Windows ให้ติดตั้งแบบอักษรสำหรับผู้ใช้ทั้งหมด (เลือกติดตั้งสำหรับผู้ใช้ทั้งหมด) หลังติดตั้งแบบอักษร รีสตาร์ท Tableau Server เพื่อใช้แบบอักษรใหม่
- ต้องติดตั้งแบบอักษรบนคอมพิวเตอร์ฝั่งไคลเอนต์ทั้งหมดที่จะเชื่อมต่อกับ Tableau Server คุณต้องติดตั้งแบบอักษรไว้ในเครื่องเพื่อให้เบราว์เซอร์แสดงแบบอักษรได้อย่างเหมาะสม
- แนวทางปฏิบัติที่ดีที่สุดที่เราแนะนำก็คือ ใช้แบบอักษรที่ “ปลอดภัยสำหรับเว็บ” ที่ติดตั้งไว้ตามค่าเริ่มต้นบนเบราว์เซอร์หลักทั้งหมด วิธีนี้เพิ่มแนวโน้มที่แบบอักษรจะแสดงอย่างเหมาะสมบนเครื่องฝั่งไคลเอนต์
- เบราว์เซอร์ต่างกันแสดงผลแบบอักษรเดียวกันต่างกัน ดังนั้นถึงแม้เบราว์เซอร์ฝั่งไคลเอนต์จะติดตั้งแบบอักษรที่กำหนดเองเอาไว้แล้ว แบบอักษรก็อาจดูต่างกันเมื่อดูในต่างเบราว์เซอร์ โดยจะสังเกตเห็นได้ง่ายเป็นพิเศษในส่วนของความคิดเห็นหรือชื่อที่ใช้การแบ่งวรรคแบบเจาะจงเพื่อให้ได้เอ็ฟเฟ็กต์ตามที่ต้องการ

**หมายเหตุ:** ดูข้อมูลเพิ่มเติมเกี่ยวกับการติดตั้งแบบอักษรใน Windows ได้ที่[ฐานความรู้ของ Microsoft](https://support.microsoft.com/th-th/kb/314960)