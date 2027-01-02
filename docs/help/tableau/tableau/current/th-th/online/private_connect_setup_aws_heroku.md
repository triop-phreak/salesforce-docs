---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 275821cfcac784117a733726bd6f4aab8694e4436dab75f1b8575332c3cc1109
title: การเชื่อมต่อส่วนตัวขาออกสำหรับ Heroku Postgres
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/private_connect_setup_aws_heroku.md
canonical_url: https://help.tableau.com/current/online/th-th/private_connect_setup_aws_heroku.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 617c48cd630df669f93d6ed6b3b9cd6c395c557f61007ade73f123c71832001e
description: Set up a private connection for Heroku Postgres in Tableau Cloud.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเชื่อมต่อส่วนตัวขาออกสำหรับ Heroku Postgres

หัวข้อนี้จะอธิบายข้อมูลการตั้งค่าเฉพาะสำหรับผู้ให้บริการข้อมูล ข้อมูลทั่วไปเกี่ยวกับการตั้งค่าการเชื่อมต่อส่วนตัวจะอยู่ใน[การเชื่อมต่อส่วนตัวขาออก](https://help.tableau.com/current/online/th-th/private_connect_setup_overview.htm) และข้อมูลเกี่ยวกับการตั้งค่าปลายทาง Tableau Cloud จะอยู่ใน[การตั้งค่าการเชื่อมต่อส่วนตัวขาออก: Tableau Cloud](https://help.tableau.com/current/online/th-th/private_connect_setup_tableau_cloud.htm)

หมายเหตุ: ไม่มีตัวเชื่อมต่อการเขียนเว็บเฉพาะสำหรับ Heroku Postgres หากต้องการเชื่อมต่อกับ Heroku Postgres ผู้ใช้ปลายทางจะใช้ที่อยู่การเชื่อมต่อจากการเชื่อมต่อส่วนตัวที่มีตัวเชื่อมต่อ Postgres มาตรฐาน

## ข้อกำหนดเบื้องต้น

1. แอป Heroku ที่ทำงานในพื้นที่ส่วนตัวหรือพื้นที่ส่วนตัวที่มีการป้องกันพร้อมฐานข้อมูล Heroku Postgres ที่แนบมา
2. ไซต์ Tableau Cloud และฐานข้อมูล Heroku Postgres ต้องอยู่ในภูมิภาค AWS เดียวกัน สำหรับตารางที่รวมพ็อด Tableau Cloud และภูมิภาคที่เกี่ยวข้อง โปรดดู[ที่อยู่ IP สำหรับ Tableau Cloud](https://help.tableau.com/current/online/th-th/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)
3. จัดสรรปลายทาง Heroku Postgres แล้ว ดูขั้นตอนที่ 1-3 ของการ [จัดเตรียมปลายทาง Heroku Postgres](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#provisioning-the-heroku-endpoint)

## ข้อมูล Tableau Cloud สำหรับผู้ให้บริการข้อมูล

วิธีการรับหมายเลขบัญชีที่จำเป็นในการจัดสรรปลายทาง Heroku Postgres:

1. เข้าสู่ระบบ Tableau Cloud Manager (TCM)
2. ไปที่การตั้งค่า
3. เลือกแท็บการเชื่อมต่อส่วนตัว
4. ขยายส่วนภูมิภาค IAM และ ARN
5. ค้นหาภูมิภาคสำหรับไซต์ Tableau Cloud ของคุณ
6. จากคอลัมน์ IAM ARN ให้คัดลอก_เฉพาะ_ หมายเลขบัญชีและข้อมูลทรัพยากรใน ARN ตัวอย่างเช่น หาก ARN ที่สมบูรณ์คือ `arn:aws:iam::012345678910:role/tab-private-connect`ให้คัดลอก `012345678910:role/tab-private-connect`

## ข้อมูลผู้ให้บริการข้อมูลสำหรับ Tableau Cloud

ดู [ขั้นตอนที่ 4: ขอรับชื่อบริการปลายทางของคุณ](https://devcenter.heroku.com/articles/heroku-postgres-via-privatelink#step-4-obtain-your-endpoint-s-service-name) (ในหัวข้อความช่วยเหลือ “การเชื่อมต่อกับ Heroku Postgres ในพื้นที่ส่วนตัวหรือพื้นที่มีการป้องกันผ่าน PrivateLink”) ของ Heroku เพื่อรับชื่อบริการปลายทางที่จำเป็นสำหรับกล่องโต้ตอบ Tableau Cloud สร้างการเชื่อมต่อส่วนตัว