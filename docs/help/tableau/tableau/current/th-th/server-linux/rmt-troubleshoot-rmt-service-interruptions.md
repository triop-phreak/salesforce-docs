---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8f04cbba4f867b8382f1cb54611ea314403cfa74c07b20d83f21f95819239023
title: แก้ไขปัญหาการหยุดชะงักของบริการ RMT Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/rmt-troubleshoot-rmt-service-interruptions.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/rmt-troubleshoot-rmt-service-interruptions.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 570b3e0447fd70411c2aedb993850e617976b39fcdf628228cb7e028e2d7738d
description: Troubleshoot RMT Server service interruptions caused by non-compliant accounts.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แก้ไขปัญหาการหยุดชะงักของบริการ RMT Server

คุณอาจประสบปัญหาบริการหยุดชะงักเนื่องจาก RMT Server หยุดทำงานเป็นประจำ ซึ่งมีโอกาสเป็นไปได้สูงเนื่องจาก Resource Monitoring Tool ได้รับการกำหนดค่าด้วยบัญชีบริการที่ไม่สอดคล้องกับนโยบาย IT ภายในของคุณ แผนก IT จำนวนมากใช้เครื่องมืออัตโนมัติที่จะเพิกถอนสิทธิ์ในบัญชีที่เห็นว่าไม่เป็นไปตามมาตรฐาน และเป็นสาเหตุของการหยุดชะงักของบริการ

**วิธีแก้ปัญหาชั่วคราว:** รีสตาร์ท RMT Server โดยเรียกใช้ `rmtadmin start -master`

**วิธีแก้ปัญหาระยะยาว:** คุณสามารถกำหนดค่า Resource Monitoring Tool ให้ทำงานภายใต้บัญชีที่สอดคล้องกับนโยบายการกำกับดูแลภายในของคุณ (แนะนำ) หรือหระสานงานร่วมกับแผนก IT ของคุณเพื่อขอให้ยกเว้นจากนโยบาย

## ใครสามารถดำเนินการนี้ได้บ้าง

คุณจำเป็นต้องเป็นผู้ดูแลระบบในเครื่องและเป็นผู้ดูแลระบบของ Resource Monitoring Tool เพื่อเปลี่ยนแปลงการกำหนดค่าและฐานข้อมูล