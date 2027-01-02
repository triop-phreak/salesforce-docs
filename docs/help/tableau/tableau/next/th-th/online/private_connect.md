---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: de2ad49bcd9e548609dcf53cb1badde5f908697feb89b7178e1e24fdcbe283d0
title: การเชื่อมต่อส่วนตัว
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/online/private_connect.md
canonical_url: https://help.tableau.com/v0.0/online/th-th/private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 736d05249b37c91d7dd7603043f580f2a5ab738ec7463528b1cd97c3f0b2c1a5
description: Understand Private Connect for AWS, providing secure private connections to data.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเชื่อมต่อส่วนตัว

การเชื่อมต่อส่วนตัวใช้ AWS PrivateLink เพื่อมอบการเชื่อมต่อที่ปลอดภัย เป็นส่วนตัว และเฉพาะระหว่างสภาพแวดล้อมเครือข่ายของคุณและ Tableau Cloud การกำหนดเส้นทางการรับส่งข้อมูลทั้งหมดผ่านพื้นที่ที่อยู่ส่วนตัว ข้อมูลของคุณจะไม่ผ่านอินเทอร์เน็ตสาธารณะ การแยกเครือข่ายนี้ช่วยให้ปฏิบัติตามนโยบายการรักษาความปลอดภัยที่เข้มงวดและข้อบังคับการปฏิบัติตามข้อกำหนด เช่น GDPR, HIPAA และ CCPA

## การเชื่อมต่อส่วนตัวขาออก

การเชื่อมต่อส่วนตัวขาออกช่วยให้ผู้ใช้สามารถเชื่อมต่อจาก Tableau Cloud ไปยังผู้ให้บริการข้อมูลที่โฮสต์บนคลาวด์ได้อย่างปลอดภัย โดยจำกัดการรับส่งข้อมูลไปยังเครือข่ายส่วนตัวและสามารถลดความซับซ้อนของสถาปัตยกรรมได้โดยไม่จำเป็นต้องใช้เครื่องมืออื่นๆ เช่น Tableau Bridge เมื่อสร้างแล้ว Creator จะใช้ที่อยู่การเชื่อมต่อพิเศษเหมือนกับที่ใช้กับการเชื่อมต่อฐานข้อมูลมาตรฐาน

หากต้องการข้อมูลเพิ่มเติม โปรดดู[การเชื่อมต่อส่วนตัวขาออก](https://help.tableau.com/v0.0/online/th-th/private_connect_setup_overview.htm)

## การเชื่อมต่อส่วนตัวขาเข้า

การเชื่อมต่อส่วนตัวขาเข้ารักษาความปลอดภัยการรับส่งข้อมูลจากเครือข่ายขององค์กรของคุณไปยัง Tableau Cloud การเชื่อมต่อนี้รองรับการโต้ตอบมาตรฐานผ่านการเชื่อมต่อส่วนตัว รวมถึงการเข้าถึงเว็บเบราว์เซอร์ การเผยแพร่ Tableau Desktop การเชื่อมต่อ Tableau Bridge และการเรียกใช้ API ซึ่งจะแยกข้อมูลการวิเคราะห์ เซสชันผู้ใช้ และหน้าเข้าสู่ระบบออกจากเว็บสาธารณะอย่างสมบูรณ์

หากต้องการข้อมูลเพิ่มเติม โปรดดู[การเชื่อมต่อส่วนตัวขาเข้า](https://help.tableau.com/v0.0/online/th-th/private_connect_inbound.htm)

## บทความอื่นๆ ในส่วนนี้