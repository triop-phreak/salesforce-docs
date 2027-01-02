---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 082f25738b74d80da215081375bcdf824ba79d81ae6cd57fdc65babdbc2fca12
title: การบำรุงรักษาฐานข้อมูล
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/blueprint/bp_database_maintenance.md
canonical_url: https://help.tableau.com/current/blueprint/th-th/bp_database_maintenance.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3e7da3d1bedfbf91fbaee36881c324429cbbd8103e38a531328c01ced167d91f
description: Blueprint guidance on Tableau Server database maintenance to free disk space by clearing old files.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การบำรุงรักษาฐานข้อมูล

> [!TIP]
> 
> เนื้อหานี้เป็นส่วนหนึ่งของ Tableau Blueprint ซึ่งเป็นเฟรมเวิร์กที่สมบูรณ์ซึ่งช่วยให้คุณสามารถขยายและปรับปรุงวิธีที่องค์กรของคุณใช้ข้อมูลเพื่อกระตุ้นผลลัพธ์ เพื่อเริ่มต้นการเดินทางของคุณ โปรดทำ[การประเมิน](https://www.tableau.com/th-th/learn/webinars/tableaus-blueprint-self-assessment)

หมายเหตุ: หัวข้อนี้ใช้กับ Tableau Server เท่านั้น

การบำรุงรักษาฐานข้อมูลสร้างพื้นที่ว่างในการปรับใช้ Tableau Server โดยการลบไฟล์เก่า ซึ่งรวมถึงไฟล์บันทึก ไฟล์ชั่วคราว และแถวต่างๆ ออกจากตาราง http\_requests หากคุณเรียกใช้ Tableau Server บนการปรับใช้ที่แจกจ่าย ให้เรียกใช้[คำสั่ง tsm maintenance cleanup](https://help.tableau.com/current/server/th-th/cli_maintenance_tsm.htm#tsm-maintenance-cleanup) นี้บนโหนดที่ใช้กระบวนการของตัวควบคุม TSM โดยค่าเริ่มต้นแล้ว ตัวควบคุมจะอยู่บนโหนดแรกในคลัสเตอร์ ([Windows](https://help.tableau.com/current/server/th-th/cli_maintenance_tsm.htm) | [Linux](https://help.tableau.com/current/server-linux/th-th/cli_maintenance_tsm.htm))

หมายเหตุ: หากคุณต้องการข้อมูลในอดีตใน http\_requests สำหรับการวิเคราะห์ข้อมูล ให้ ETL ข้อมูลจากตาราง http\_requests ไปยังฐานข้อมูลอื่นก่อนที่จะเรียกใช้คำสั่งล้างข้อมูล หากคำสั่งล้างข้อมูลเป็นส่วนหนึ่งของสคริปต์การสำรองข้อมูล ข้อมูลในตาราง http\_requests จะถูกตัดทอน