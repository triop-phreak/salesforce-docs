---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b9fee79e19798402d6c4d8de499ea316cafefb928d2f43628a58ab964eefbb5
title: ตั้งค่าการเชื่อมต่อส่วนตัวสําหรับ AWS
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/online/cloud_manager_private_connect.md
canonical_url: https://help.tableau.com/v0.0/online/th-th/cloud_manager_private_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dab8694e1399ef3854662c51cb83e928bd0f5b03e816bc63f9c2ce1ac0a69357
description: Set up Private Connect for AWS to create private connections between Tableau Cloud and AWS data.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ตั้งค่าการเชื่อมต่อส่วนตัวสําหรับ AWS

การเชื่อมต่อส่วนตัวสำหรับ AWS (Amazon Web Services) ช่วยให้ผู้ดูแลระบบคลาวด์สามารถสร้างการเชื่อมต่อส่วนตัวที่ปลอดภัยเฉพาะระหว่าง Tableau Cloud กับผู้ให้บริการข้อมูลที่โฮสต์บน AWS การเชื่อมต่อส่วนตัวเหล่านี้ได้รับการจัดสรรไว้บน AWS PrivateLink โดยใช้พื้นที่ที่อยู่ IP ส่วนตัว ซึ่งหมายความว่าการรับส่งข้อมูลจะไม่ผ่านอินเทอร์เน็ตสาธารณะ ลักษณะการเชื่อมต่อส่วนตัวที่เป็นส่วนตัวและปลอดภัยเป็นข้อกําหนดหลักในการจํากัดการรับส่งข้อมูลไปยังเครือข่ายส่วนตัว

ในฐานะผู้ดูแลระบบคลาวด์ คุณสามารถสร้างการเชื่อมต่อส่วนตัวและกําหนดให้กับไซต์ได้ นอกจากนี้ยังสามารถให้ข้อมูลการเชื่อมต่อกับ Creator และกลุ่มที่สนับสนุนพวกเขาได้ด้วย

หากต้องการเรียนรู้เพิ่มเติมเกี่ยวกับการตั้งค่า “การเชื่อมต่อส่วนตัว” โปรดดู[การเชื่อมต่อส่วนตัว](https://help.tableau.com/v0.0/online/th-th/private_connect.htm)