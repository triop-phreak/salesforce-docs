---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2044599abb7113128c6a62a0683f3b2285d512473532fb852ee4e16d11d9ec9f
title: ใช้แบบอักษรที่กำหนดเองใน Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/customize_fonts.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/customize_fonts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e0e9ef8624b11684ea5672f5f5fb9793e6d931c981f95ecaebd12dfc13469dd
description: Use custom fonts by installing them on the machine that is running Tableau Server and on any clients that connect to Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ใช้แบบอักษรที่กำหนดเองใน Tableau Server

คุณสามารถปรับแต่งแบบอักษรด้วย Tableau Server ได้ เมื่อคุณปรับแต่งแบบอักษร วิธีที่ปลอดภัยที่สุดที่จะรับรองว่าผู้ใช้จะได้รับประสบการณ์ที่คุณตั้งใจก็คือการระลึกถึงสิ่งเหล่านี้

\-- ต้องติดตั้งแบบอักษรบนคอมพิวเตอร์ที่ Tableau Server ทำงานอยู่ หลังติดตั้งแบบอักษร รีสตาร์ท Tableau Server เพื่อใช้แบบอักษรใหม่
- ต้องติดตั้งแบบอักษรบนคอมพิวเตอร์ฝั่งไคลเอนต์ทั้งหมดที่จะเชื่อมต่อกับ Tableau Server คุณต้องติดตั้งแบบอักษรไว้ในเครื่องเพื่อให้เบราว์เซอร์แสดงแบบอักษรได้อย่างเหมาะสม
- แนวทางปฏิบัติที่ดีที่สุดที่เราแนะนำก็คือ ใช้แบบอักษรที่ “ปลอดภัยสำหรับเว็บ” ที่ติดตั้งไว้ตามค่าเริ่มต้นบนเบราว์เซอร์หลักทั้งหมด วิธีนี้เพิ่มแนวโน้มที่แบบอักษรจะแสดงอย่างเหมาะสมบนเครื่องฝั่งไคลเอนต์
- เบราว์เซอร์ต่างกันแสดงผลแบบอักษรเดียวกันต่างกัน ดังนั้นถึงแม้เบราว์เซอร์ฝั่งไคลเอนต์จะติดตั้งแบบอักษรที่กำหนดเองเอาไว้แล้ว แบบอักษรก็อาจดูต่างกันเมื่อดูในต่างเบราว์เซอร์ โดยจะสังเกตเห็นได้ง่ายเป็นพิเศษในส่วนของความคิดเห็นหรือชื่อที่ใช้การแบ่งวรรคแบบเจาะจงเพื่อให้ได้เอ็ฟเฟ็กต์ตามที่ต้องการ

**หมายเหตุ:** หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการติดตั้งแบบอักษรบน Linux ดูที่เอกสารประกอบและการสนับสนุนของการกระจาย Linux