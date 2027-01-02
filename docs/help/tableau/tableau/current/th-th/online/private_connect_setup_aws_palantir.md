---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f264946b4246bb6ff9486df5b4d76ae8831ef58305864c1cb23e56d399a6025b
title: การเชื่อมต่อส่วนตัวขาออกสําหรับ Palantir
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/private_connect_setup_aws_palantir.md
canonical_url: https://help.tableau.com/current/online/th-th/private_connect_setup_aws_palantir.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b1d8cf4c8af4f10e9abd82804ecc89c2adf06e32cb79d6d754709577618ed398
description: Set up a private connection for Palantir in Tableau Cloud.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเชื่อมต่อส่วนตัวขาออกสําหรับ Palantir

หัวข้อนี้จะอธิบายข้อมูลการตั้งค่าเฉพาะสำหรับผู้ให้บริการข้อมูล ข้อมูลทั่วไปเกี่ยวกับการตั้งค่าการเชื่อมต่อส่วนตัวจะอยู่ใน[การเชื่อมต่อส่วนตัวขาออก](https://help.tableau.com/current/online/th-th/private_connect_setup_overview.htm) และข้อมูลเกี่ยวกับการตั้งค่าปลายทาง Tableau Cloud จะอยู่ใน[การตั้งค่าการเชื่อมต่อส่วนตัวขาออก: Tableau Cloud](https://help.tableau.com/current/online/th-th/private_connect_setup_tableau_cloud.htm)

## ข้อกำหนดเบื้องต้น

- **คุณสามารถเข้าถึงตัวแทน Palantir** สำหรับงานการกำหนดค่า Palantir
- **คุณมีโดเมนที่กำหนดเองกับ Palantir** หากต้องการข้อมูลเพิ่มเติม โปรดติดต่อตัวแทน Palantir ของคุณเกี่ยวกับการรับโดเมนที่กำหนดเอง และดูเอกสารประกอบของ Palantir: [กำหนดค่าโดเมนและใบรับรอง](https://www.palantir.com/docs/foundry/administration/configure-domains-and-certificates)
- **การกำหนดเส้นทางโดเมนที่กำหนดเองได้รับการกำหนดค่าใน Tableau Cloud** หากต้องการเริ่มต้นการกำหนดเส้นทางโดเมนที่กำหนดเอง ให้แจ้งโดเมนที่กำหนดเองจากข้อกำหนดเบื้องต้นก่อนหน้าแก่ Tableau Customer Success Manager ของคุณ การตั้งค่าด้าน Tableau จะขึ้นอยู่กับกำหนดการเปิดตัวผลิตภัณฑ์ และใช้เวลา 2-8 สัปดาห์ โดยขึ้นอยู่กับระยะเวลาก่อนถึงการเปิดตัวครั้งถัดไป

## ข้อมูล Tableau Cloud สำหรับผู้ให้บริการข้อมูล

ตัวแทน Palantir ของคุณจะจัดการการตั้งค่าการเชื่อมต่อส่วนตัวในฝั่งของ Palantir คุณจำเป็นต้องทราบ IAM ARN และหมายเลขบัญชี Tableau AWS ที่ Palantir ควรเพิ่มลงในรายการที่อนุญาต คุณต้องมีโดเมนที่กำหนดเองซึ่งคุณกำหนดไว้ในข้อกำหนดเบื้องต้นด้วย

### IAM ARN

วิธีรับ IAM ARN

1. เข้าสู่ระบบ Tableau Cloud Manager (TCM)
2. ไปที่การตั้งค่า
3. เลือกแท็บการเชื่อมต่อส่วนตัว
4. ขยายส่วนภูมิภาค IAM และ ARN
5. ค้นหาภูมิภาคสำหรับไซต์ Tableau Cloud ของคุณ
6. ในเมนูการดำเนินการ (...) ให้เลือกคัดลอก IAM ARN

### หมายเลขบัญชี

Palantir จำเป็นต้องอนุญาตหมายเลขบัญชี AWS ที่เฉพาะเจาะจงเพื่อเชื่อมต่อ (ไม่ใช่หมายเลขบัญชีใน IAM ARN) ติดต่อผู้จัดการฝ่ายความสำเร็จของลูกค้าของ Tableau ของคุณเพื่อรับหมายเลขบัญชีนี้

## ข้อมูลผู้ให้บริการข้อมูลสำหรับ Tableau Cloud

หลังจากตั้งค่าฝั่ง Palantir เสร็จแล้ว ตัวแทน Palantir ของคุณจะแจ้งที่อยู่ปลายทางให้คุณ ใช้ที่อยู่ปลายทางเป็นชื่อบริการปลายทางในกล่องโต้ตอบสร้างการเชื่อมต่อส่วนตัวใน Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู[การตั้งค่าการเชื่อมต่อส่วนตัวขาออก: Tableau Cloud](https://help.tableau.com/current/online/th-th/private_connect_setup_tableau_cloud.htm)