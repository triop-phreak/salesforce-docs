---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 858189e679094f886aa2a3c1eb408bc7c6e2451d2bbc3fc88fb31170632891ca
title: การเชื่อมต่อส่วนตัวขาออกสำหรับ Microsoft SQL
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/private_connect_setup_aws_mssql.md
canonical_url: https://help.tableau.com/current/online/th-th/private_connect_setup_aws_mssql.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff3f36da83dcb9071fa9dac600bd920c67eb54cfa26a27bd2fbdfbb6f275dfe6
description: Set up a private connection for Microsoft SQL in Tableau Cloud.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเชื่อมต่อส่วนตัวขาออกสำหรับ Microsoft SQL

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

หัวข้อนี้จะอธิบายข้อมูลการตั้งค่าเฉพาะสำหรับผู้ให้บริการข้อมูล ข้อมูลทั่วไปเกี่ยวกับการตั้งค่าการเชื่อมต่อส่วนตัวจะอยู่ใน[การเชื่อมต่อส่วนตัวขาออก](https://help.tableau.com/current/online/th-th/private_connect_setup_overview.htm) และข้อมูลเกี่ยวกับการตั้งค่าปลายทาง Tableau Cloud จะอยู่ใน[การตั้งค่าการเชื่อมต่อส่วนตัวขาออก: Tableau Cloud](https://help.tableau.com/current/online/th-th/private_connect_setup_tableau_cloud.htm)

## ข้อกำหนดเบื้องต้น

1. หากฐานข้อมูลของคุณโฮสต์อยู่ใน RDS: [ตั้งค่าสภาพแวดล้อม Amazon RDS ของคุณ](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_SettingUp.html)
2. [สร้างและเชื่อมต่อกับอินสแตนซ์ Microsoft SQL DB](https://docs.aws.amazon.com/AmazonRDS/latest/UserGuide/CHAP_GettingStarted.CreatingConnecting.SQLServer.html)
3. [สร้างตัวจัดสรรภาระงานเครือข่ายให้อยู่หน้าอินสแตนซ์](https://docs.aws.amazon.com/elasticloadbalancing/latest/network/network-load-balancers.html) หากไซต์ Tableau Cloud และอินสแตนซ์ Microsoft SQL ของคุณอยู่คนละภูมิภาค ควรตรวจสอบให้แน่ใจว่าได้ปรับใช้ตัวจัดสรรภาระงานในโซนความพร้อมใช้งานของ AWS หลายแห่ง หากมีการปรับใช้ตัวจัดสรรภาระงานของคุณในโซนความพร้อมใช้งาน AWS หลายโซน ให้เปิดใช้งานการจัดสรรภาระงานข้ามโซน
4. [สร้างบริการปลายทาง VPC สําหรับตัวจัดสรรภาระงานเครือข่าย](https://docs.aws.amazon.com/vpc/latest/privatelink/create-endpoint-service.html) หากไซต์ Tableau Cloud และอินสแตนซ์ Microsoft SQL ของคุณอยู่คนละภูมิภาค ควรตรวจสอบให้แน่ใจว่าภูมิภาคของไซต์ Tableau Cloud อยู่ในแท็บภูมิภาคที่รองรับของบริการปลายทาง

## ข้อมูล Tableau Cloud สำหรับผู้ให้บริการข้อมูล

ต้องเพิ่ม IAM ARN เป็นหลักการที่อนุญาตในบริการปลายทางใน AWS:

วิธีรับ IAM ARN

1. เข้าสู่ระบบ Tableau Cloud Manager (TCM)
2. ไปที่การตั้งค่า
3. เลือกแท็บการเชื่อมต่อส่วนตัว
4. ขยายส่วนภูมิภาค IAM และ ARN
5. ค้นหาภูมิภาคสำหรับไซต์ Tableau Cloud ของคุณ
6. ในเมนูการดำเนินการ (...) ให้เลือกคัดลอก IAM ARN

หลังจากที่คุณคัดลอก IAM ARN ของ Tableau Cloud แล้ว ให้อนุญาตเป็นรายการหลักที่อนุญาตในบริการปลายทางตามคำแนะนำใน[กำหนดค่าบริการปลายทาง](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions)

## ข้อมูลผู้ให้บริการข้อมูลสำหรับ Tableau Cloud

ใช้ AWS Management Console หรือ AWS CLI เพื่อรับชื่อบริการปลายทางที่จำเป็นสำหรับกล่องโต้ตอบสร้างการเชื่อมต่อส่วนตัวของ Tableau Cloud

## วิธีทางเลือก

คุณสามารถใช้บล็อกโพสต์[ปรับปรุงการรักษาความปลอดภัยข้อมูลของ Agentforce ด้วยการเชื่อมต่อส่วนตัวสำหรับ Salesforce Data Cloud และ Amazon Redshift – ส่วนที่ 3](https://aws.amazon.com/blogs/big-data/enhance-agentforce-data-security-with-private-connect-for-salesforce-data-cloud-and-amazon-redshift-part-3/) เพื่อดูข้อมูลเกี่ยวกับการกำหนดค่าการเชื่อมต่อส่วนตัวระหว่าง Redshift และ Salesforce Data Cloud เป็นวิธีทางเลือกแทนขั้นตอนระดับสูงในข้อกำหนดเบื้องต้นและส่วนที่ตามมา ปรับคำแนะนำตามที่อธิบายไว้ด้านล่างเพื่อใช้งาน Microsoft SQL และ Tableau Cloud แทน

จากบล็อกโพสต์ ให้ทำตามคำแนะนำในส่วนเหล่านี้ให้ครบถ้วน

- สร้างกลุ่มความปลอดภัยสำหรับตัวจัดสรรภาระงานเครือข่าย
- สร้างกลุ่มเป้าหมาย
- สร้างตัวจัดสรรภาระงาน

จากนั้นจากส่วน “สร้างบริการปลายทาง” ของบล็อกโพสต์:

- แทนที่จะใช้ขั้นตอนที่ 9-12 ให้ใช้ส่วน[ข้อมูล Tableau Cloud สำหรับผู้ให้บริการข้อมูล](#private-connect-info-for-data-provider)ที่ด้านบนเพื่อรับ IAM ARN
- ในขั้นตอนที่ 14 ให้ใช้ IAM ARN แทน ID หลักเมื่อเพิ่มรายการหลักที่อนุญาตไปยังบริการปลายทาง
- ในขั้นตอนที่ 15 ให้บันทึกชื่อบริการปลายทางไว้
- สำหรับขั้นตอนที่ 17 และใหม่กว่า ให้ตั้งค่าการเชื่อมต่อส่วนตัวใน Tableau Cloud ต่อ[การตั้งค่าการเชื่อมต่อส่วนตัว: Tableau Cloud](https://help.tableau.com/current/online/th-th/private_connect_setup_tableau_cloud.htm)