---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9c8ee933b0f6693f0d89fec948e8aaf6891df7c50227f24cbf1e437a68e29752
title: แก้ปัญหาการรายงานใบอนุญาต Desktop
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/trouble_desk_license_rpts.md
canonical_url: https://help.tableau.com/current/server/th-th/trouble_desk_license_rpts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e687aa725a288795752e748334c5863840690d072d155c8dbb6f1845e6d3b316
description: Troubleshoot Desktop license reporting administrative views.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แก้ปัญหาการรายงานใบอนุญาต Desktop

เมื่อกำหนดค่าอินสแตนซ์ Tableau Desktop และ Tableau Desktop อย่างถูกต้อง ข้อมูลการใช้งานสิทธิ์อนุญาต Tableau Desktop จะพร้อมใช้งานในมุมมองสำหรับการดูแลระบบ 2 มุมมอง ได้แก่ [การใช้งานใบอนุญาต Tableau Desktop](https://help.tableau.com/current/server/th-th/adminview_desktop_license_usage.htm)และ[ใบอนุญาต Tableau Desktop หมดอายุ](https://help.tableau.com/current/server/th-th/adminview_desktop_license_expiration.htm) หากคุณไม่เห็นมุมมองเหล่านี้ ให้ตรวจสอบข้อกำหนดด้านล่าง หากคุณเห็นมุมมองแต่ไม่ปรากฏข้อมูลในมุมมอง คุณสามารถแก้ปัญหาโดยใช้หัวข้อการแก้ปัญหาใน "คู่มือการนำไปใช้งานของเดสก์ท็อป": [การแก้ปัญหาการรายงานสิทธิ์อนุญาต](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_troubleshoot.htm#trouble) หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีกำหนดค่า Tableau Desktop โปรดดู[กำหนดค่าการรายงานสิทธิ์อนุญาตเดสก์ท็อป](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_reporting_admin.htm)ใน "คู่มือการนำไปใช้งานของ Tableau Desktop"

## มุมมองสำหรับการดูแลระบบไม่พร้อมใช้งาน

มุมมองสำหรับการดูแลระบบ "การรายงานสิทธิ์อนุญาตเดสก์ท็อป" พร้อมใช้งานสำหรับผู้ดูแลระบบ Tableau Server เท่านั้น หากคุณไม่เห็นลิงก์ไปยังมุมมอง "การใช้งานสิทธิ์อนุญาตเดสก์ท็อป" และ "เวลาหมดอายุของสิทธิ์อนุญาตเดสก์ท็อป" ในหน้าสถานะเซิร์ฟเวอร์ (ให้เลือกจัดการทุกไซต์ จากเมนูไซต์) ให้ตรวจสอบรายการต่อไปนี้:

- คุณเข้าสู่ระบบในฐานะผู้ดูแลระบบ Tableau Server
- คุณกำลังเรียกใช้ Tableau Server เวอร์ชัน 10.0 ขึ้นไป และผู้ใช้กำลังเรียกใช้ Tableau Desktop เวอร์ชัน 10.0 ขึ้นไป "การรายงานสิทธิ์อนุญาตเดสก์ท็อป" พร้อมใช้งานตั้งแต่เวอร์ชัน 10.0 ของ Tableau Server และ Tableau Desktop
- Tableau Server ได้เปิดใช้งาน "การรายงานสิทธิ์อนุญาตเดสก์ท็อป" (ฟีเจอร์ปิดใช้งานอยู่ตามค่าเริ่มต้น) หากต้องการข้อมูลเพิ่มเติม โปรดดู [เปิดใช้งานและกำหนดค่าการรายงานสิทธิ์อนุญาตเดสก์ท็อป](https://help.tableau.com/current/desktopdeploy/th-th/desktop_deploy_reporting_admin.htm#enable)