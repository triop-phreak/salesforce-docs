---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 579a992c77a4a78b0a95e49368a30ea05b8a353cf0b547511ce348beaaa172f0
title: ภาพรวมด้านประสิทธิภาพของ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/perf.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/perf.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 57e7f4bb66cc1574c6970e82821208262efbb1736ffc93266669ea2e20fa18fb
description: Overview of understanding and acting on Tableau Server performance.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ภาพรวมด้านประสิทธิภาพของ Tableau Server

เมื่อคุณใช้เวลาเพื่อทำความเข้าใจประสิทธิภาพของ Tableau Server คุณสามารถทำให้การบริการผู้ใช้เป็นเรื่องที่ง่ายขึ้นได้ โดยการปรับปรุงประสิทธิภาพของ Tableau Server แม้ว่าทุกสภาพแวดล้อมของเซิร์ฟเวอร์จะมีความเฉพาะตัว และมีตัวแปรมากมายที่อาจส่งผลต่อประสิทธิภาพการทำงาน แต่ขั้นตอนทั่วไปที่คุณจะใช้เพื่อทำความเข้าใจและดำเนินการกับข้อมูลประสิทธิภาพใน Tableau Server จะเหมือนกัน

- **การแจ้งเตือน** กำหนดค่าการแจ้งเตือนทางอีเมลสำหรับเหตุการณ์ที่สำคัญบนเซิร์ฟเวอร์ ยกตัวอย่างเช่น คุณสามารถรับการแจ้งเตือนเมื่อกระบวนการของเซิร์ฟเวอร์ไม่พร้อมใช้งานและเมื่อเซิร์ฟเวอร์มีพื้นที่ดิสก์ไม่เพียงพอ
- **การตรวจ** รวบรวมและวิเคราะห์ข้อมูลเกี่ยวกับ Tableau Server เพื่อทำความเข้าใจว่าเซิร์ฟเวอร์ทำงานได้ดีเพียงใด
- **การปรับแต่ง** ปรับเปลี่ยนงาน การกำหนดค่ากระบวนการ และอื่นๆ เพื่อปรับปรุงประสิทธิภาพของ Tableau Server
- **การแก้ปัญหา** ระบุปัญหาคอขวดในทรัพยากร เวิร์กบุ๊ก และอื่นๆ เพื่อปรับปรุงประสิทธิภาพของ Tableau Server