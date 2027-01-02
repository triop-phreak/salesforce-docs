---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 11d387e4b2037928fbc13efa9318bae16e87c9f13f24114607ac7f52fcc0afcb
title: การอัปเกรดแบบหลายโหนด -- เรียกใช้การตั้งค่ากับแต่ละโหนด
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7081e581751b73be0ad16b082457557e8b6361983df66c8469bb8210ab53acfd
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรดแบบหลายโหนด -- เรียกใช้การตั้งค่ากับแต่ละโหนด

## เรียกใช้การตั้งค่า

บนโหนดเพิ่มเติมแต่ละโหนด ให้ไปยังโฟลเดอร์ที่คุณคัดลอกโปรแกรมการตั้งค่า Tableau Server และเรียกใช้โปรแกรมการตั้งค่า เช่นเดียวกับที่คุณทำบนโหนดเริ่มต้น การดำเนินการนี้จะติดตั้ง Tableau Server เวอร์ชันใหม่ในแต่ละโหนด ขนานไปกับเวอร์ชันที่กำลังทำงาน

ดำเนินการต่อไปที่[การอัปเกรดหลายโหนด -- เรียกใช้สคริปต์อัปเกรด](https://help.tableau.com/v0.0/server-linux/th-th/server-upgrade-baseline-multinode-run-script.htm)