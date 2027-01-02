---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 36cf93b7757f48b9fc74ef5f53759913769167230ae9f6476909a96b017c7744
title: ข้อมูลสถิติสำหรับเวลาการโหลด
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/adminview_stats_load_time.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/adminview_stats_load_time.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e95af0d8e6e8fb7c10f7c554248a38cbbdc94e5435e56572b6e8a86b38888c04
description: Use the Stats for Load Times view to find the views most expensive to server performance.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ข้อมูลสถิติสำหรับเวลาการโหลด

มุมมองสถิติสำหรับเวลาโหลดแสดงให้คุณเห็นว่ามุมมองใดที่มีมูลค่าที่สุดในแง่ของประสิทธิภาพของเซิร์ฟเวอร์ คุณสามารถกรองตามมุมมองและช่วงเวลาได้ ผู้ดูแลเซิร์ฟเวอร์สามารถกรองเว็บไซต์ได้ คุณยังสามารถจำกัดมุมมองตามเวลาโหลดเป็นวินาที โดยใช้ตัวกรองเวลาในการโหลดแบบเลื่อน เวลาในการโหลดมีไว้สำหรับเซิร์ฟเวอร์ เวลาในการโหลดจริงอาจแตกต่างกันเล็กน้อยขึ้นอยู่กับเบราว์เซอร์ไคลเอ็นต์และระบบเครือข่ายของคุณ

กราฟเวลาในการโหลดเฉลี่ยแสดงเวลาในการโหลดเฉลี่ยสำหรับมุมมองตามตัวกรองที่คุณกำหนด วางเมาส์เหนือจุดเพื่อดูรายละเอียด เลือกจุดบนเส้นเพื่ออัปเดตมุมมองที่เหลือสำหรับการเลือก:

![แผนภูมิเส้นแสดงเวลาโหลดสำหรับมุมมองในช่วงชั่วโมงที่ผ่านมา ในขณะที่แผนภาพการกระจายแสดงเวลาโหลดสำหรับมุมมองแต่ละมุมมอง](/tableau/next/th-th/server-linux/th-th/Img/adminview_loadtime.png)

มุมมองเวลาโหลดที่แน่นอนแสดงเวลาที่แน่นอนในการโหลดมุมมองที่แสดงรายการ เส้นแนวตั้งแสดงเวลาในการโหลดเฉลี่ยสำหรับแต่ละมุมมอง เลือกเครื่องหมายเพื่อดูรายละเอียดของอินสแตนซ์เฉพาะของการโหลดมุมมอง:

![ตารางพร้อมรายการมุมมองและเวลาโหลด](/tableau/next/th-th/server-linux/th-th/Img/adminview_load_time_exact.png)