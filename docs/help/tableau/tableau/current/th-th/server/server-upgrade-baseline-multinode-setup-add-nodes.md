---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e76ca677ee5b7d5fa606289b60abe120ffce9045b6e2f188d4c8ddf65a64e1c9
title: การอัปเกรดแบบหลายโหนด -- เรียกใช้การตั้งค่ากับแต่ละโหนด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server/th-th/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9fb89798b111b211322279cece984fc902f97153196fb6ebff33492cff26695c
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรดแบบหลายโหนด -- เรียกใช้การตั้งค่ากับแต่ละโหนด

## เรียกใช้การตั้งค่า

บนโหนดเพิ่มเติมแต่ละโหนด ให้ไปยังโฟลเดอร์ที่คุณคัดลอกโปรแกรมการตั้งค่า Tableau Server และเรียกใช้โปรแกรมการตั้งค่า เช่นเดียวกับที่คุณทำบนโหนดเริ่มต้น การดำเนินการนี้จะติดตั้ง Tableau Server เวอร์ชันใหม่ในแต่ละโหนด ขนานไปกับเวอร์ชันที่กำลังทำงาน

เมื่อการติดตั้งเสร็จสิ้นบนโหนดเพิ่มเติมแต่ละโหนด หน้าสุดท้ายของโปรแกรมการตั้งค่าจะแจ้งให้คุณทราบว่าการอัปเกรดยังไม่เสร็จ ตรวจดูว่า_ไม่ได้_เลือกเปิดใช้สคริปต์การอัปเกรดโดยอัตโนมัติแล้วคลิกตกลงเพื่อปิดหน้าต่างการตั้งค่า คุณจะเรียกใช้สคริปต์อัปเกรดหลังจากติดตั้งเวอร์ชันใหม่บนโหนดทั้งหมดแล้ว

ดำเนินการต่อไปที่[การอัปเกรดหลายโหนด -- เรียกใช้สคริปต์อัปเกรด](https://help.tableau.com/current/server/th-th/server-upgrade-baseline-multinode-run-script.htm)