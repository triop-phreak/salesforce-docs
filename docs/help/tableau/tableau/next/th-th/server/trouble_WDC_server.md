---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0e1ebab44bdc809b8a42f1c8700c59482d19a3f979966d1612b2c9a0ab3de9a2
title: แก้ปัญหา WDC
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/trouble_WDC_server.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/trouble_WDC_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 91b64cc39b37d3944a9258e8ac504e96419988426542c024f138c695b94100ee
description: Troubleshoot Web Data Connector (WDC) problems on Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แก้ปัญหา WDC

ตัวเชื่อมต่อข้อมูลเว็บ (WDC) คือหน้าเว็บที่มีการเชื่อมต่อข้อมูลซึ่งสามารถเข้าถึงได้ผ่าน HTTP สำหรับแหล่งข้อมูลที่ยังไม่มีตัวเชื่อมต่อใน Tableau หัวข้อนี้ครอบคลุมถึงปัญหาที่อาจเกิดขึ้นกับ WDC

## การรีเฟรชการแยกข้อมูล WDC ล้มเหลวเนื่องจากเกิดข้อผิดพลาดใน 'กระบวนการแสดงผลสิ้นสุดลง - กระบวนการแสดงผลล้มเหลว (exit code =-2147483645)'

เราขอแนะนำให้คุณใช้บัญชีบริการ Run As ที่ไม่ได้อยู่ในกลุ่มผู้ดูแลระบบสำหรับคอมพิวเตอร์ที่ Tableau Server กำลังทำงานอยู่ ซึ่งเป็นแนวทางปฏิบัติที่ดีที่สุดสำหรับเหตุผลด้านความปลอดภัย แต่ก็ยังส่งผลกระทบต่อปัญหาการเชื่อมต่อกับแหล่งข้อมูลและ WDC ปัญหาเฉพาะของการรีเฟรชการแยกข้อมูล WDC ล้มเหลวคือ ปัญหาการเชื่อมต่อประเภทหนึ่งที่อาจเกิดขึ้นได้หากบัญชีบริการ Run As ของคุณเป็นสมาชิกของกลุ่ม "ผู้ดูแลระบบ" บนคอมพิวเตอร์ Tableau Server หากต้องการแก้ไขปัญหานี้ ให้อัปเดตบัญชีบริการ Run As เพื่อไม่ให้มีสิทธิ์ผู้ดูแลระบบในคอมพิวเตอร์

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับปัญหานี้ โปรดดู[ฐานความรู้ของ Tableau](https://kb.tableau.com/articles/Issue/wdc-extract-refresh-failed-with-error-render-process-terminated-render-process-crashed-exit-code-2147483645?lang=th-th)

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับแนวทางปฏิบัติที่ดีที่สุดเมื่อสร้างหรืออัปเดตบัญชีบริการ Run As โปรดดู[การสร้างการเรียกใช้งานในฐานะบัญชีบริการ](https://help.tableau.com/v0.0/server/th-th/runas_acct.htm#best)