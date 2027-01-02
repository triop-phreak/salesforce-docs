---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 757f975bcea9840bdd02afb88112f9eb798cf3be40f8540a264d7d7d0132c940
title: ปรับงานรีเฟรชให้เป็นระบบอัตโนมัติ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/extract_refresh.md
canonical_url: https://help.tableau.com/current/server/th-th/extract_refresh.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 40de56b43ed5e6ec1d851ebe3503e88e9e45a85756db3880fc70ee48173bc6f2
description: Automate extract refresh tasks using schedules and tabcmd on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปรับงานรีเฟรชให้เป็นระบบอัตโนมัติ

คุณสามารถเชื่อมโยงงานการรีเฟรชการแยกข้อมูลที่มีกำหนดเวลาใน Tableau Server เพื่อรีเฟรชการแยกข้อมูลโดยอัตโนมัติ คุณยังสามารถทำให้การรีเฟรชการแยกข้อมูลเป็นอัตโนมัติโดยใช้ tabcmd ซึ่งเป็นยูทิลิตี้บรรทัดคำสั่งที่คุณสามารถดาวน์โหลดเพื่อใช้งานได้กับ Tableau Server โดยเฉพาะอย่างยิ่ง คุณสามารถใช้คำสั่ง `refreshextracts` ร่วมกับคำสั่งอื่นๆ ในสคริปต์ของคุณได้ ตัวอย่าง:

`tabcmd login - http://mytabserver -u jsmith -p P@ssw0rd! refreshextracts --datasource salesq4`

**หมายเหตุ:** เมื่อทำการรีเฟรชการแยกข้อมูลในการแยกข้อมูลที่สร้างใน Tableau 10.4 และเก่ากว่า (กล่าวคือ การแยกข้อมูล .tde) การแยกข้อมูลนั้นจะอัปเกรดเป็นการแยกข้อมูล .hyper โดยอัตโนมัติ แม้ว่าการอัปเกรดไปใช้การแยกข้อมูล .hyper จะมีประโยชน์มากมาย แต่ผู้ใช้ของคุณจะไม่สามารถเปิดการแยกข้อมูลกับ Tableau Desktop เวอร์ชันเก่าได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู [การอัปเกรดการแยกข้อมูลเป็นรูปแบบ .hyper](https://help.tableau.com/current/server/th-th/extracting_upgrade.htm) 

## หมายเหตุ

- ช่วงย่อยจะถูกแปลงเป็น UTC โดยอัตโนมัติ ในสภาพแวดล้อมที่ใช้เขตเวลาอื่นที่ไม่ใช่ UTC ให้กำหนดค่าช่วงย่อยตาม UTC

หากต้องการข้อมูลเกี่ยวกับการดาวน์โหลดยูทิลิตี้ tabcmd โปรดดู [tabcmd](https://help.tableau.com/current/server/th-th/tabcmd.htm)