---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1095a7a4b4ee591e64dac2440731cc9567ea77566530731dfc854c13eedfd6d4
title: การอัปเกรดแบบหลายโหนด -- เรียกใช้การตั้งค่ากับแต่ละโหนด
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/server-upgrade-baseline-multinode-setup-add-nodes.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/server-upgrade-baseline-multinode-setup-add-nodes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 77b4faf17bd78e90733d95835c28fc5814dc3493c9b68e39cbfe5aedcc738cb1
description: Run Setup on each additional node during a multi-node Tableau Server upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การอัปเกรดแบบหลายโหนด -- เรียกใช้การตั้งค่ากับแต่ละโหนด

## เรียกใช้การตั้งค่า

บนโหนดเพิ่มเติมแต่ละโหนด ให้ไปยังโฟลเดอร์ที่คุณคัดลอกโปรแกรมการตั้งค่า Tableau Server และเรียกใช้โปรแกรมการตั้งค่า เช่นเดียวกับที่คุณทำบนโหนดเริ่มต้น การดำเนินการนี้จะติดตั้ง Tableau Server เวอร์ชันใหม่ในแต่ละโหนด ขนานไปกับเวอร์ชันที่กำลังทำงาน

ดำเนินการต่อไปที่[การอัปเกรดหลายโหนด -- เรียกใช้สคริปต์อัปเกรด](https://help.tableau.com/current/server-linux/th-th/server-upgrade-baseline-multinode-run-script.htm)