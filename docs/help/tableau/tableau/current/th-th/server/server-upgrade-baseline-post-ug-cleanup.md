---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff770016617a38757621c52003a1f20f637c16395cc58400a7dc79a16eb736a3
title: การทำความสะอาดหลังอัปเกรด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/server-upgrade-baseline-post-ug-cleanup.md
canonical_url: https://help.tableau.com/current/server/th-th/server-upgrade-baseline-post-ug-cleanup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8cc017ebed77c713b5067a1bde02031cbaceb9226c30477e7d9cada9a90673fe
description: Uninstall the previous Tableau Server version after a successful upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การทำความสะอาดหลังอัปเกรด

ตามที่อธิบายใน[การอัปเกรด Tableau Server ทำงานอย่างไร](https://help.tableau.com/current/server/th-th/server-upgrade-how-upgrade-works.htm) กระบวนการอัปเกรดของ Tableau Server จะติดตั้งเวอร์ชันใหม่ขนาดไปกับเวอร์ชันที่คุณกำลังใช้ ตอนนี้การอัปเกรดเสร็จสมบูรณ์และได้รับการยืนยันแล้ว คุณสามารถลบ Tableau Server เวอร์ชันเก่าเพื่อเพิ่มพื้นที่ว่างในดิสก์ได้ นี่คือขั้นตอนทางเลือกที่ไม่บังคับ

## ถอนการติดตั้งเวอร์ชันก่อนหน้า

หากต้องการถอนการติดตั้งเวอร์ชันของ Tableau Server:

1. เปิดแผงควบคุม แล้วคลิกถอนการติดตั้งโปรแกรม แล้วระบุเวอร์ชันที่คุณต้องการถอนการติดตั้ง
    
    ตรวจดูว่าคุณเลือกเวอร์ชันที่ต้องการถอนการติดตั้งถูกต้อง:
    
    - การถอนการติดตั้ง Tableau Server เวอร์ชันก่อนหน้าจะไม่ส่งผลต่อเวอร์ชันที่กำลังใช้งาน แต่เป็นแค่ลบไฟล์ที่ไม่จำเป็นออกจากเวอร์ชันก่อนหน้าเท่านั้น
    - **ห้าม** ถอนการติดตั้งเวอร์ชันที่กำลังใช้ในปัจจุบัน การถอนการติดตั้ง Tableau Server เวอร์ชันปัจจุบันที่กำลังใช้งานจะหยุดการทำงานของเซิร์ฟเวอร์และลบไฟล์รวมถึงโฟลเดอร์เฉพาะเซิร์ฟเวอร์ออก แต่อาจทิ้งองค์ประกอบบางอย่างเอาไว้ การถอนการติดตั้งจะไม่สร้างการสำรองข้อมูลที่เก็บของคุณ
2. ใน Tableau Server เวอร์ชัน ให้คลิกถอนการติดตั้ง

## ลบโฟลเดอร์ 'Tableau Server' ออกจากไดเรกทอรี `\packages`

หลังจากการอัปเกรด คุณจะเห็นโฟลเดอร์ Tableau Server หลายเวอร์ชันในโฟลเดอร์ \\packages เมื่อการอัปเกรดเสร็จสมบูรณ์ คุณสามารถลบโฟลเดอร์ที่เกี่ยวข้องกับเวอร์ชันเก่าที่คุณอัปเกรดได้ คุณสามารถระบุโฟลเดอร์เหล่านี้ได้ด้วยรหัสเวอร์ชันในชื่อโฟลเดอร์ ยกตัวอย่างเช่น `scripts.<version_code>` หากต้องการทราบข้อมูลเพิ่มเติมเกี่ยวกับรหัสเวอร์ชัน ให้ดูที่ [ดูเวอร์ชันเซิร์ฟเวอร์](https://help.tableau.com/current/server/th-th/version_server_view.htm)