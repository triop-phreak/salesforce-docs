---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8a9922c6ef2f1b92e8d57ddce5b5f28bcaedad222c1142d5d72aecd41ce509b6
title: การสำรองข้อมูลและการคืนค่า
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b794f25d13cad403a01f9dd81442507a842dd277c6a7c0d26d6a61cba64e5081
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การสำรองข้อมูลและการคืนค่า

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

หมายเหตุ: หัวข้อนี้ใช้กับ Tableau Server เท่านั้น

ผู้ดูแลระบบ Tableau Server ต้องสำรองข้อมูล Tableau Server และข้อมูลในนั้นทุกวัน การทำตามขั้นตอนเหล่านี้จะช่วยให้แน่ใจได้ว่า Tableau Server จะทำงานโดยมีการสูญเสียน้อยที่สุด คุณจะใช้เครื่องมือบรรทัดคำสั่งของ Tableau Services Manager (TSM) ในการสำรองข้อมูลและคืนค่าข้อมูลของ Tableau ซี่งรวมถึงฐานข้อมูล PostgreSQL ของ Tableau Server ที่เก็บเวิร์กบุ๊กและเมตาดาต้าของผู้ใช้ ไฟล์แยกข้อมูล ข้อมูลการกำหนดค่าเซิร์ฟเวอร์ และไฟล์บันทึก ([Windows](https://help.tableau.com/current/server/th-th/db.htm) | [Linux](https://help.tableau.com/current/server-linux/th-th/db.htm)) ตั้งแต่เวอร์ชัน 2018.2 เป็นต้นไป Tableau Server เวอร์ชัน Windows และ Linux ต่างก็ใช้ TSM