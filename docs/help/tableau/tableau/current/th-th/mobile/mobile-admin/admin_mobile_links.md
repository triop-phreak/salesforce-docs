---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf4fc5e891f31661f206e99aeefd274720ebf656c557d062a5025b2648fb8b83
title: ควบคุมการลิงก์โดยตรงสำหรับ Tableau Mobile
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/mobile/mobile-admin/admin_mobile_links.md
canonical_url: https://help.tableau.com/current/mobile/mobile-admin/th-th/admin_mobile_links.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51b6bb973807d221c573685677d3cb34624047a2a0232553174a89cef59a48f7
description: ลิงก์ไปยังมุมมองและเมตริกจะเปิดใน Tableau Mobile หากเปิดใช้การลิงก์โดยตรง เมื่อผู้ใช้เลือกลิงก์ไปยังประเภทเนื้อหาเหล่านี้ ลิงก์จะเปิดในแอปโดยตรงหรือเปิดในเว็บเบราว์เซอร์ และเปลี่ยนเส้นทางไปยังแอปโดยอัตโนมัติ
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ควบคุมการลิงก์โดยตรงสำหรับ Tableau Mobile

ลิงก์ไปยังมุมมองและเมตริกจะเปิดใน Tableau Mobile หากเปิดใช้การลิงก์โดยตรง เมื่อผู้ใช้เลือกลิงก์ไปยังประเภทเนื้อหาเหล่านี้ ลิงก์จะเปิดในแอปโดยตรงหรือเปิดในเว็บเบราว์เซอร์ และเปลี่ยนเส้นทางไปยังแอปโดยอัตโนมัติ

โปรดทราบว่าแม้ว่าลิงก์ไปยังมุมมอง (แดชบอร์ดหรือชีตแต่ละรายการภายในเวิร์กบุ๊ก) จะเปิดอยู่ใน Tableau Mobile แต่ลิงก์ไปยังเวิร์กบุ๊กหรือโปรเจ็กต์ทั้งหมดจะไม่เปิดขึ้นในแอป หากต้องการทราบเกี่ยวกับภาพรวมของประเภทเนื้อหา โปรดดู[แนะนำการใช้งานไซต์ Tableau ของคุณ](https://help.tableau.com/current/pro/desktop/th-th/navigating.htm)

## ปิดใช้งานการลิงก์โดยตรงไปยัง Tableau Mobile

การลิงก์โดยตรงจะเปิดใช้งานตามค่าเริ่มต้น หากคุณปิดใช้งานการลิงก์โดยตรง ลิงก์จะเปิดในเว็บเบราว์เซอร์แทน Tableau Mobile

หากต้องการปิดใช้งานการลิงก์โดยตรง ให้ป้อนข้อมูลต่อไปนี้ในอินเทอร์เฟซบรรทัดคำสั่งสำหรับ Tableau Services Manager:

`tsm configuration set -k mobile.deep_linking.on_prem.enabled -v false`

หากต้องการข้อมูลเพิ่มเติม โปรดดูที่[ตัวเลือก TSM configuration set](https://help.tableau.com/current/server/th-th/cli_configuration-set_tsm.htm#mobile_link)

## ความแตกต่างในลักษณะการทำงานของการลิงก์โดยตรง

เมื่อผู้ใช้พยายามเปิดลิงก์ไปยังมุมมองหรือเมตริกใน Tableau Mobile ลักษณะการทำงานจะขึ้นอยู่กับสิ่งต่อไปนี้

- เวอร์ชันของ Tableau ที่ลิงก์ไว้
- ประเภทอุปกรณ์มือถือที่ใช้
- ที่มาของลิงก์

- คัดลอกจากแถบที่อยู่ของเบราว์เซอร์  
    หรือ
- สร้างโดยการสมัครรับข้อมูล การแจ้งเตือน หรือกล่องโต้ตอบการแชร์ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับฟีเจอร์เหล่านี้ โปรดดู[สร้างการสมัครรับข้อมูลไปยังมุมมองหรือเวิร์กบุ๊ก](https://help.tableau.com/current/pro/desktop/th-th/subscribe_user.htm) [ส่งการแจ้งเตือนตามข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/data_alerts.htm) หรือ[แชร์เนื้อหาเว็บ](https://help.tableau.com/current/pro/desktop/th-th/shareworkbooks.htm)

**หมายเหตุ:** ลิงก์ไปยังเนื้อหาอื่นนอกเหนือจากมุมมองและเมตริกจะเปิดขึ้นในเบราว์เซอร์ ไม่ใช่ใน Tableau Mobile

<table class="table--plain"><thead><tr><th>เวอร์ชัน Tableau</th><th>อุปกรณ์</th><th>ลักษณะการทำงาน</th></tr></thead><tbody><tr><td rowspan="2">Tableau Cloud</td><td>Android</td><td>ลิงก์ไปยังมุมมองที่ส่งโดยการสมัครรับข้อมูลหรือการแจ้งเตือน หรือลิงก์ที่คัดลอกหรือส่งจากกล่องโต้ตอบการแชร์จะเปิดขึ้นในแอปโดยตรง<p>ลิงก์ไปยังมุมมองที่คัดลอกจากแถบที่อยู่จะเปิดขึ้นในเบราว์เซอร์และเปลี่ยนเส้นทางไปยังแอป</p><p>ลิงก์ไปยังเมตริกจากแหล่งที่มาใดๆ จะเปิดขึ้นในแอป</p></td></tr><tr><td>iOS</td><td>ลิงก์จากการสมัครรับข้อมูล การแจ้งเตือน หรือแชร์จะเปิดขึ้นในแอปโดยตรง<p>สำหรับ iOS 13 ขึ้นไป ลิงก์ที่คัดลอกจากแถบที่อยู่จะเปิดขึ้นในแอปโดยตรง สำหรับ iOS 12 และเก่ากว่า ลิงก์จะเปิดขึ้นในเบราว์เซอร์และเปลี่ยนเส้นทางไปยังแอป</p></td></tr><tr><td>Tableau Server</td><td>Android และ iOS</td><td>ลิงก์จากการสมัครรับข้อมูล การแจ้งเตือน หรือการแชร์ และลิงก์ที่คัดลอกมาจากแถบที่อยู่ทั้งหมดจะเปิดขึ้นในเบราว์เซอร์และเปลี่ยนเส้นทางไปยังแอป</td></tr></tbody></table>