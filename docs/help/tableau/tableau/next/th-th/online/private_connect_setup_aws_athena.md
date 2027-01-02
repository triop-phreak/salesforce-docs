---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9878a7eee86968973ece60d2c411339e18c76094062c3764f2abf50a4d16d9a7
title: การเชื่อมต่อส่วนตัวขาออกสําหรับ Athena
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/online/private_connect_setup_aws_athena.md
canonical_url: https://help.tableau.com/v0.0/online/th-th/private_connect_setup_aws_athena.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af281bef5b56d1049dc94b8e9c7ac37775d2607f528c0b8fe761616db667b6ea
description: Set up a private connection for Amazon Athena in Tableau Cloud.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเชื่อมต่อส่วนตัวขาออกสําหรับ Athena

หัวข้อนี้จะอธิบายข้อมูลการตั้งค่าเฉพาะสำหรับผู้ให้บริการข้อมูล ข้อมูลทั่วไปเกี่ยวกับการตั้งค่าการเชื่อมต่อส่วนตัวจะอยู่ใน[การเชื่อมต่อส่วนตัวขาออก](https://help.tableau.com/v0.0/online/th-th/private_connect_setup_overview.htm) และข้อมูลเกี่ยวกับการตั้งค่าปลายทาง Tableau Cloud จะอยู่ใน[การตั้งค่าการเชื่อมต่อส่วนตัวขาออก: Tableau Cloud](https://help.tableau.com/v0.0/online/th-th/private_connect_setup_tableau_cloud.htm)

## ข้อกำหนดเบื้องต้น

- ไซต์ Tableau Cloud และผู้ให้บริการข้อมูลที่โฮสต์โดย AWS ของคุณต้องอยู่ในภูมิภาค AWS เดียวกัน สำหรับตารางที่รวมพ็อด Tableau Cloud และภูมิภาคที่เกี่ยวข้อง โปรดดู[ที่อยู่ IP สำหรับ Tableau Cloud](https://help.tableau.com/v0.0/online/th-th/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)

## ข้อมูล Tableau Cloud สำหรับผู้ให้บริการข้อมูล

ไม่เกี่ยวข้อง Amazon Athena ไม่ได้กำหนดให้มีการกําหนดค่าบริการปลายทาง ซึ่งหมายความว่าคุณไม่จำเป็นต้องรับ Identity and Access Management (IAM) Amazon Resource Name (ARN) จาก Tableau Cloud และเพิ่มลงในบริการปลายทาง

## ข้อมูลผู้ให้บริการข้อมูลสำหรับ Tableau Cloud

Tableau Cloud กำหนดให้มีชื่อบริการปลายทางจาก Amazon Athena เลือกชื่อบริการปลายทางสําหรับภูมิภาคของไซต์ของคุณจากรายการที่[ปลายทางและโควต้าของ Amazon Athena](https://docs.aws.amazon.com/general/latest/gr/athena.html) (ใช้คอลัมน์ “ปลายทาง”)

หมายเหตุ: ย้อนกลับองค์ประกอบชื่อโดเมนเพื่อให้พอดีกับรูปแบบชื่อบริการปลายทางที่คาดไว้ในกล่องโต้ตอบสร้างการเชื่อมต่อส่วนตัวของ Tableau Cloud

**ตัวอย่าง**

- **จากหน้า[ปลายทางและโควต้าของ Amazon Athena](https://docs.aws.amazon.com/general/latest/gr/athena.html):**  
    ปลายทาง: athena.us-east-2.amazonaws.com
- **ในกล่องโต้ตอบ “สร้างการเชื่อมต่อส่วนตัว”:**  
    ชื่อบริการปลายทาง: com.amazonaws.us-east-2.athena