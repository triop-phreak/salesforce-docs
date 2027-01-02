---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 8ae160d43c23328d98e439e0777f3b8d93e0f98fa084f2621536040c5bfeaac9
title: การเรียกเก็บเงินสำหรับการเชื่อมต่อส่วนตัวขาเข้า
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/online/private_connect_inbound_billing.md
canonical_url: https://help.tableau.com/v0.0/online/th-th/private_connect_inbound_billing.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d16ae7e2d2eb6ce167a13777d332f8b3b97ebe95c6e702df71635ad0b6cf451e
description: การใช้งานข้อมูลการเชื่อมต่อส่วนตัวจะมีการวัดปริมาณและเรียกเก็บเงินตามปริมาณข้อมูลที่ส่งผ่านการเชื่อมต่อส่วนตัว AWS เผยแพร่เมตริกการใช้งานปลายทางไปยัง CloudWatch ซึ่งจะติดตามการใช้งานรับส่งข้อมูลขาเข้าและขาออกทั่วทั้งปลายทาง VPC ของคุณ Tableau จะเรียกเก็บเงินตามปริมาณการรับส่งข้อมูลรวมนี้
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเรียกเก็บเงินสำหรับการเชื่อมต่อส่วนตัวขาเข้า

## การใช้งานและการเรียกเก็บเงิน

การใช้งานข้อมูลการเชื่อมต่อส่วนตัวจะมีการวัดปริมาณและเรียกเก็บเงินตามปริมาณข้อมูลที่ส่งผ่านการเชื่อมต่อส่วนตัว AWS เผยแพร่เมตริกการใช้งานปลายทางไปยัง CloudWatch ซึ่งจะติดตามการใช้งานรับส่งข้อมูลขาเข้าและขาออกทั่วทั้งปลายทาง VPC ของคุณ Tableau จะเรียกเก็บเงินตามปริมาณการรับส่งข้อมูลรวมนี้

หากต้องการข้อมูลเกี่ยวกับการใช้งานหรือการกำหนดราคา หรือหากคุณสนใจที่จะเพิ่มการเชื่อมต่อส่วนตัวในสภาพแวดล้อมของคุณ โปรดติดต่อผู้จัดการบัญชี Tableau ของคุณ