---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bd4c40260fff3972f3d9629b5726bfe3c5531b565484663575dd0a4856237efc
title: ปรับงานการให้สิทธิ์อนุญาตให้เป็นแบบอัตโนมัติ
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/license_automating.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/license_automating.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 96e945d4acace1cc20dc6339f94107bb0830dbb33153a91ab9f4554a7d467e67
description: Automate Tableau Server licensing tasks using command line tools and scripts.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปรับงานการให้สิทธิ์อนุญาตให้เป็นแบบอัตโนมัติ

คุณสามารถใช้คำสั่ง `[tsm licenses](https://help.tableau.com/v0.0/server-linux/th-th/cli_licenses_tsm.htm)` เพื่อดำเนินงานการให้สิทธิ์อนุญาตได้ เช่น การเปิดใช้งานหรือปิดใช้งานคีย์ผลิตภัณฑ์ Tableau Server ทั้งแบบออนไลน์และออฟไลน์ และการรับไฟล์ที่เกี่ยวข้องเพื่อการเปิดใช้งานหรือปิดใช้งานออฟไลน์ได้ อย่างไรก็ตาม จะต้องใช้งานและกำหนดค่า Tableau Server ไว้แล้ว คุณสามารถปรับงานการให้สิทธิ์อนุญาตเหล่านี้ให้เป็นแบบอัตโนมัติได้โดยใช้ [Tableau Services Manager API](http://onlinehelp.tableau.com/v0.0/api/tsm_api/th-th/index.htm)

`C:\ProgramData\Tableau\Tableau Server\data\tabsvc\logs\`