---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e2983449a083ec93093b719335cf0c23f68a43aa1c94e905d7da6ce132a2e634
title: ปรับงานการให้สิทธิ์อนุญาตให้เป็นแบบอัตโนมัติ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/license_automating.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 341fe3d1864138dbe304f4c8f78779165bf7d1716e72a24b07137aa945fcf362
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปรับงานการให้สิทธิ์อนุญาตให้เป็นแบบอัตโนมัติ

คุณสามารถใช้คำสั่ง `[tsm licenses](https://help.tableau.com/current/server-linux/th-th/cli_licenses_tsm.htm)` เพื่อดำเนินงานการให้สิทธิ์อนุญาตได้ เช่น การเปิดใช้งานหรือปิดใช้งานคีย์ผลิตภัณฑ์ Tableau Server ทั้งแบบออนไลน์และออฟไลน์ และการรับไฟล์ที่เกี่ยวข้องเพื่อการเปิดใช้งานหรือปิดใช้งานออฟไลน์ได้ อย่างไรก็ตาม จะต้องใช้งานและกำหนดค่า Tableau Server ไว้แล้ว คุณสามารถปรับงานการให้สิทธิ์อนุญาตเหล่านี้ให้เป็นแบบอัตโนมัติได้โดยใช้ [Tableau Services Manager API](http://onlinehelp.tableau.com/v0.0/api/tsm_api/th-th/index.htm)

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`