---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 25eb95f6c3ac4ff1513f2b0d1262e64d6c9f900fe3ceee52828cfacd586bad8e
title: ข้อมูลสถิติสำหรับเวลาการโหลด
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 79178b0e6b16199524b4539aba2feddd2e90fc39104b7e5671d0889b484add47
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ข้อมูลสถิติสำหรับเวลาการโหลด

มุมมองสถิติสำหรับเวลาโหลดแสดงให้คุณเห็นว่ามุมมองใดที่มีมูลค่าที่สุดในแง่ของประสิทธิภาพของเซิร์ฟเวอร์ คุณสามารถกรองตามมุมมองและช่วงเวลาได้ ผู้ดูแลเซิร์ฟเวอร์สามารถกรองเว็บไซต์ได้ คุณยังสามารถจำกัดมุมมองตามเวลาโหลดเป็นวินาที โดยใช้ตัวกรองเวลาในการโหลดแบบเลื่อน เวลาในการโหลดมีไว้สำหรับเซิร์ฟเวอร์ เวลาในการโหลดจริงอาจแตกต่างกันเล็กน้อยขึ้นอยู่กับเบราว์เซอร์ไคลเอ็นต์และระบบเครือข่ายของคุณ

กราฟเวลาในการโหลดเฉลี่ยแสดงเวลาในการโหลดเฉลี่ยสำหรับมุมมองตามตัวกรองที่คุณกำหนด วางเมาส์เหนือจุดเพื่อดูรายละเอียด เลือกจุดบนเส้นเพื่ออัปเดตมุมมองที่เหลือสำหรับการเลือก:

![แผนภูมิเส้นแสดงเวลาโหลดสำหรับมุมมองในช่วงชั่วโมงที่ผ่านมา ในขณะที่แผนภาพการกระจายแสดงเวลาโหลดสำหรับมุมมองแต่ละมุมมอง](/tableau/next/th-th/server/th-th/Img/adminview_loadtime.png)

มุมมองเวลาโหลดที่แน่นอนแสดงเวลาที่แน่นอนในการโหลดมุมมองที่แสดงรายการ เส้นแนวตั้งแสดงเวลาในการโหลดเฉลี่ยสำหรับแต่ละมุมมอง เลือกเครื่องหมายเพื่อดูรายละเอียดของอินสแตนซ์เฉพาะของการโหลดมุมมอง:

![ตารางพร้อมรายการมุมมองและเวลาโหลด](/tableau/next/th-th/server/th-th/Img/adminview_load_time_exact.png)