---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c2c246bdacec14f9879e4b4c0356bb3a9bd905caccb7e24bc89eae8944e13166
title: ข้อมูลสถิติสำหรับเวลาการโหลด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/current/server/th-th/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2205ee15b1dcae124d3630f890d871355cd4e4b2b2d53c04060e04317e872dfb
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ข้อมูลสถิติสำหรับเวลาการโหลด

มุมมองสถิติสำหรับเวลาโหลดแสดงให้คุณเห็นว่ามุมมองใดที่มีมูลค่าที่สุดในแง่ของประสิทธิภาพของเซิร์ฟเวอร์ คุณสามารถกรองตามมุมมองและช่วงเวลาได้ ผู้ดูแลเซิร์ฟเวอร์สามารถกรองเว็บไซต์ได้ คุณยังสามารถจำกัดมุมมองตามเวลาโหลดเป็นวินาที โดยใช้ตัวกรองเวลาในการโหลดแบบเลื่อน เวลาในการโหลดมีไว้สำหรับเซิร์ฟเวอร์ เวลาในการโหลดจริงอาจแตกต่างกันเล็กน้อยขึ้นอยู่กับเบราว์เซอร์ไคลเอ็นต์และระบบเครือข่ายของคุณ

กราฟเวลาในการโหลดเฉลี่ยแสดงเวลาในการโหลดเฉลี่ยสำหรับมุมมองตามตัวกรองที่คุณกำหนด วางเมาส์เหนือจุดเพื่อดูรายละเอียด เลือกจุดบนเส้นเพื่ออัปเดตมุมมองที่เหลือสำหรับการเลือก:

![แผนภูมิเส้นแสดงเวลาโหลดสำหรับมุมมองในช่วงชั่วโมงที่ผ่านมา ในขณะที่แผนภาพการกระจายแสดงเวลาโหลดสำหรับมุมมองแต่ละมุมมอง](/tableau/current/th-th/server/th-th/Img/adminview_loadtime.png)

มุมมองเวลาโหลดที่แน่นอนแสดงเวลาที่แน่นอนในการโหลดมุมมองที่แสดงรายการ เส้นแนวตั้งแสดงเวลาในการโหลดเฉลี่ยสำหรับแต่ละมุมมอง เลือกเครื่องหมายเพื่อดูรายละเอียดของอินสแตนซ์เฉพาะของการโหลดมุมมอง:

![ตารางพร้อมรายการมุมมองและเวลาโหลด](/tableau/current/th-th/server/th-th/Img/adminview_load_time_exact.png)