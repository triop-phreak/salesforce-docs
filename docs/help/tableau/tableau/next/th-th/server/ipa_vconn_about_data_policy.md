---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d3107e7e02c72f3042e855fe538edfa474c097f6fb335d3eb220a25c2abf8223
title: เกี่ยวกับนโยบายข้อมูล
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/ipa_vconn_about_data_policy.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/ipa_vconn_about_data_policy.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3177be39ff6704026b0332220b8bd8ccf909d6e77c6d51e7ec4a1f16bfdcda52
description: Quick help on data policies that apply row-level security in a virtual connection.
products:
  - Tableau Data Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เกี่ยวกับนโยบายข้อมูล

ใช้นโยบายข้อมูลเมื่อต้องการใช้ความปลอดภัยระดับแถวกับตารางหนึ่งตารางขึ้นไปในการเชื่อมต่อ นโยบายข้อมูลใช้ได้กับทั้งการเชื่อมต่อแบบสดและแบบแยกข้อมูล

นโยบายข้อมูลมีส่วนประกอบหลัก 3 ส่วนดังนี้

![ตัวอย่างส่วนประกอบหลักสามส่วนของนโยบายข้อมูล](/tableau/next/th-th/server/th-th/Img/ipa_vconns_policy_components.png)

1. ตารางที่ใช้กับนโยบายดังกล่าว เรียกว่าตารางนโยบาย ตารางเหล่านี้คือตารางที่มีการกรอง
2. คอลัมน์ที่จับคู่ไว้ซึ่งกำหนดความสัมพันธ์ระหว่างตาราง (เช่น ระหว่างตารางการให้สิทธิ์กับตารางข้อเท็จจริง) และระหว่างคอลัมน์ของตารางและคอลัมน์ของนโยบาย คอลัมน์ของนโยบายคือคอลัมน์ที่ใช้กรองข้อมูล
3. เงื่อนไขของนโยบายซึ่งเป็นนิพจน์ที่ได้รับการประเมินสำหรับทุกแถวในเวลาค้นหา เมื่อค่าเป็น TRUE แถวก็จะปรากฏในการค้นหา

หากต้องการเริ่มใช้งาน คลิก ![ปุ่มสร้างนโยบายใหม่](/tableau/next/th-th/server/th-th/Img/ipa_Create_New_Policy_btn.png)

[อ่านหัวข้อเต็ม](https://help.tableau.com/current/server/th-th/dm_vconn_create_rlspolicy.htm)

## งานที่เกี่ยวข้อง

[เกี่ยวกับเครื่องมือแก้ไขการเชื่อมต่อเสมือน](https://help.tableau.com/v0.0/server/th-th/ipa_vconn_about_editor.htm)

[เพิ่มตารางไปยังการเชื่อมต่อ](https://help.tableau.com/v0.0/server/th-th/ipa_vconn_add_tables.htm)

[สร้างและทดสอบนโยบายข้อมูล](https://help.tableau.com/v0.0/server/th-th/ipa_vconn_create_data_policy.htm)

ไม่พบสิ่งที่คุณต้องการใช่หรือไม่

ไปที่เว็บไซต์เพื่อดู[ความช่วยเหลือของ Tableau ทั้งหมด](https://www.tableau.com/th-th/support/help)