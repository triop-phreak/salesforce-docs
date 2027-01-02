---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3824d3d2655f78e314fa9ee1862b26e1a252db10a2f4ff350ca17c2779cc5151
title: การปรับแต่งประสิทธิภาพ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/perf_tuning.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/perf_tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fe1eb92cf64251d2a408e33fd08a26b279fbb03543806cbe69c8ebe66d0e265d
description: Use collected performance data to identify ways to tune Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การปรับแต่งประสิทธิภาพ

ส่วนนี้อธิบายวิธีใช้ข้อมูลประสิทธิภาพที่คุณเก็บเพื่อระบุวิธีปรับปรุงประสิทธิภาพของ Tableau Server เนื่องจากสภาพแวดล้อมของแต่ละเซิร์ฟเวอร์แตกต่างกัน เราจึงไม่สามารถมอบกฎที่แท้จริงและรวดเร็วเพื่อปรับแต่งประสิทธิภาพของเซิร์ฟเวอร์ อย่างไรก็ตาม คุณอาจได้ข้อสรุปเกี่ยวกับประสิทธิภาพจากรูปแบบในข้อมูลที่คุณเก็บ

ตัวอย่างเช่น มีการเพิ่มขึ้นอย่างรวดเร็วซ้ำหรือไม่ มีรูปแบบใดที่คุณสังเกตเห็นในมุมมองสำหรับการดูแลระบบสอดคล้องกับรูปแบบเดียวกันใน Monitoring Toolหรือไม่ การสังเกตรูปแบบเช่นนี้ช่วยให้แนวทางในการทดสอบและการปรับแต่งแบบเพิ่มหน่วยแก่คุณได้

การปรับแต่งประสิทธิภาพสำหรับ Tableau Server ลดลงไปถึงแนวทางทั่วไปดังนี้

- **[เพิ่มประสิทธิภาพสำหรับการเข้าชมของผู้ใช้](https://help.tableau.com/current/server-linux/th-th/perf_optimize_user_traffic.htm):** ปรับแต่งเซิร์ฟเวอร์ให้ตอบสนองต่อคำขอของผู้ใช้และแสดงมุมมองอย่างรวดเร็ว
- **[เพิ่มประสิทธิภาพสำหรับการแยกข้อมูล](https://help.tableau.com/current/server-linux/th-th/perf_optimize_extracts.htm):** ปรับแต่งเซิร์ฟเวอร์ให้รีเฟรชการแยกข้อมูลสำหรับแหล่งข้อมูลที่เผยแพร่ คุณอาจต้องการเพิ่มประสิทธิภาพสำหรับการรีเฟรชการแยกข้อมูลหากองค์กรของคุณมีข้อมูลจำนวนมากและข้อมูลดังกล่าวต้องเป็นข้อมูลล่าสุดเท่าที่เป็นไปได้
- **[เพิ่มประสิทธิภาพสำหรับสภาพแวดล้อมการค้นหาการแยกข้อมูลจำนวนมาก](https://help.tableau.com/current/server-linux/th-th/perf_tuning_long_queries_for_extracts.htm):** เป็นการกำหนดค่าเซิร์ฟเวอร์เฉพาะเพื่อเพิ่มประสิทธิภาพสำหรับประสิทธิภาพการค้นหาของเวิร์กบุ๊กซึ่งใช้การแยกข้อมูลเป็นแหล่งข้อมูล

การแสดงผลมุมมองและการรีเฟรชการแยกข้อมูลสร้างโหลดให้แก่เซิร์ฟเวอร์มากที่สุด คุณจึงควรเพิ่มประสิทธิภาพให้แก่งานที่องค์กรของคุณสนใจมากที่สุด

การเพิ่มประสิทธิภาพเวิร์กบุ๊กของคุณเพื่อประสิทธิภาพเป็นแนวทางปฏิบัติที่ดีที่สุด หากต้องการข้อมูลและแหล่งข้อมูลเพิ่มเติมเกี่ยวกับวิธีเพิ่มประสิทธิภาพให้เวิร์กบุ๊ก โปรดดูที่[Optimize Workbook Performance](https://help.tableau.com/current/pro/desktop/th-th/performance_tips.htm)

## บทความอื่นๆ ในส่วนนี้