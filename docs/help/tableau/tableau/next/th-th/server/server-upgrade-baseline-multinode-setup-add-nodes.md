---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c694fe56f344965844ab4ebfc4b22454060f0ea321ab1f6f681af6519346f279
title: การอัปเกรดแบบหลายโหนด -- เรียกใช้การตั้งค่ากับแต่ละโหนด
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 45530ad69d4e043ec5d629cfd876b28df571eec4ee5a484db315b8c380ac960b
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรดแบบหลายโหนด -- เรียกใช้การตั้งค่ากับแต่ละโหนด

## เรียกใช้การตั้งค่า

บนโหนดเพิ่มเติมแต่ละโหนด ให้ไปยังโฟลเดอร์ที่คุณคัดลอกโปรแกรมการตั้งค่า Tableau Server และเรียกใช้โปรแกรมการตั้งค่า เช่นเดียวกับที่คุณทำบนโหนดเริ่มต้น การดำเนินการนี้จะติดตั้ง Tableau Server เวอร์ชันใหม่ในแต่ละโหนด ขนานไปกับเวอร์ชันที่กำลังทำงาน

เมื่อการติดตั้งเสร็จสิ้นบนโหนดเพิ่มเติมแต่ละโหนด หน้าสุดท้ายของโปรแกรมการตั้งค่าจะแจ้งให้คุณทราบว่าการอัปเกรดยังไม่เสร็จ ตรวจดูว่า_ไม่ได้_เลือกเปิดใช้สคริปต์การอัปเกรดโดยอัตโนมัติแล้วคลิกตกลงเพื่อปิดหน้าต่างการตั้งค่า คุณจะเรียกใช้สคริปต์อัปเกรดหลังจากติดตั้งเวอร์ชันใหม่บนโหนดทั้งหมดแล้ว

ดำเนินการต่อไปที่[การอัปเกรดหลายโหนด -- เรียกใช้สคริปต์อัปเกรด](https://help.tableau.com/v0.0/server/th-th/server-upgrade-baseline-multinode-run-script.htm)