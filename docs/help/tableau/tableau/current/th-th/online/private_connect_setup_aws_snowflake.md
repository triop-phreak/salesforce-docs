---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4ba24ef1c08c050f4175ccf94c03e9776a2f75af6ea566ab01a65c0382fabd07
title: การเชื่อมต่อส่วนตัวขาออกสําหรับ Snowflake
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/private_connect_setup_aws_snowflake.md
canonical_url: https://help.tableau.com/current/online/th-th/private_connect_setup_aws_snowflake.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2549a353ba3fa246569ce7aef03e73347caf34097eac7e52020aaae438e1a40
description: Set up a private connection for Snowflake in Tableau Cloud.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเชื่อมต่อส่วนตัวขาออกสําหรับ Snowflake

หัวข้อนี้จะอธิบายข้อมูลการตั้งค่าเฉพาะสำหรับผู้ให้บริการข้อมูล ข้อมูลทั่วไปเกี่ยวกับการตั้งค่าการเชื่อมต่อส่วนตัวจะอยู่ใน[การเชื่อมต่อส่วนตัวขาออก](https://help.tableau.com/current/online/th-th/private_connect_setup_overview.htm) และข้อมูลเกี่ยวกับการตั้งค่าปลายทาง Tableau Cloud จะอยู่ใน[การตั้งค่าการเชื่อมต่อส่วนตัวขาออก: Tableau Cloud](https://help.tableau.com/current/online/th-th/private_connect_setup_tableau_cloud.htm)

## ข้อกำหนดเบื้องต้น

- รุ่น Snowflake ของคุณคือ Business Critical Edition
- บัญชี Snowflake ของคุณมีคลังสินค้าอย่างน้อยหนึ่งรายการ
- หากคุณใช้ OAuth ให้ใช้ผู้ให้บริการ OAuth ภายนอกแทน Snowflake OAuth หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการใช้ผู้ให้บริการ OAuth ภายนอกกับ Snowflake โปรดดู [OAuth ภายนอกสำหรับ Snowflake](Https://help.tableau.com/current/pro/desktop/th-th/snowflake_oauth_idp.htm)
- ไม่จําเป็นแต่สะดวก: คุณสามารถเข้าถึงผู้ใช้ผู้ดูแลบัญชี Snowflake เพื่อเรียกใช้[ฟังก์ชัน Snowflake SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) หากไม่มี คุณสามารถรับข้อมูลจากฝ่ายสนับสนุนของ Snowflake ได้เมื่อจําเป็น

## ข้อมูล Tableau Cloud สำหรับผู้ให้บริการข้อมูล

ฝ่ายสนับสนุน Snowflake ต้องใช้ IAM ARN เพื่อเปิดใช้งาน PrivateLink

วิธีรับ IAM ARN

1. เข้าสู่ระบบ Tableau Cloud Manager (TCM)
2. ไปที่การตั้งค่า
3. เลือกแท็บการเชื่อมต่อส่วนตัว
4. ขยายส่วนภูมิภาค IAM และ ARN
5. ค้นหาภูมิภาคสำหรับไซต์ Tableau Cloud ของคุณ
6. ในเมนูการดำเนินการ (...) ให้เลือกคัดลอก IAM ARN

หลังจากที่คุณมี IAM ARN แล้ว ให้เปิดกรณีสนับสนุน Snowflake ขอให้เปิดใช้งาน PrivateLink และให้ข้อมูล IAM ARN เพื่ออนุญาตการเชื่อมต่อ

## ข้อมูลผู้ให้บริการข้อมูลสำหรับ Tableau Cloud

ในฐานะผู้ดูแลระบบบัญชี Snowflake ให้เรียกใช้[ฟังก์ชัน SYSTEM$GET\_PRIVATELINK\_CONFIG](https://docs.snowflake.com/en/sql-reference/functions/system_get_privatelink_config) และรับค่าเหล่านี้จากเอาต์พุต ดังนี้

- privatelink-vpce-id
- privatelink-account-url

หากคุณไม่มีสิทธิ์เข้าถึงบัญชีผู้ดูแลบัญชี Snowflake ให้ใช้กรณีสนับสนุนของ Snowflake และขอค่าของ **privatelink-vpce-id** และ **privatelink-account-url**

หลังจากที่มีค่าแล้ว ให้ป้อนลงในกล่องโต้ตอบสร้างการเชื่อมต่อส่วนตัวของ Tableau Cloud ดังนี้

- ป้อนค่าของ **privatelink-vpce-id** ในฟิลด์ชื่อบริการปลายทาง
- ป้อนค่าของ **privatelink-account-url** ในฟิลด์ที่อยู่ที่กําหนดเอง