---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4fccfccf9eda2bce4c58513bc1518085f97d84f4a1670d52cbfa4a99c379ccdf
title: การเชื่อมต่อส่วนตัวขาออกสำหรับ Teradata Vantage Cloud
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/private_connect_setup_aws_teradata_cloud.md
canonical_url: https://help.tableau.com/current/online/th-th/private_connect_setup_aws_teradata_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1f4500ded2ee2035c204ef845942158ef97d8cce44b94c7b3bd6a139591db525
description: Set up a private connection for Teradata Vantage Cloud in Tableau Cloud.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเชื่อมต่อส่วนตัวขาออกสำหรับ Teradata Vantage Cloud

> [!WARNING]
> 
> ตั้งแต่วันที่ 14 ตุลาคม 2025 Data Cloud ได้รีแบรนด์เป็น Data 360 ในระหว่างการเปลี่ยนแปลงนี้ คุณอาจเห็นการอ้างอิงถึงถึง Data Cloud ในแอปพลิเคชันและเอกสารประกอบของเรา แม้ว่าชื่อจะเป็นชื่อใหม่ แต่ฟังก์ชันการทํางานและเนื้อหายังคงไม่เปลี่ยนแปลง

หัวข้อนี้จะอธิบายข้อมูลการตั้งค่าเฉพาะสำหรับผู้ให้บริการข้อมูล ข้อมูลทั่วไปเกี่ยวกับการตั้งค่าการเชื่อมต่อส่วนตัวจะอยู่ใน[การเชื่อมต่อส่วนตัวขาออก](https://help.tableau.com/current/online/th-th/private_connect_setup_overview.htm) และข้อมูลเกี่ยวกับการตั้งค่าปลายทาง Tableau Cloud จะอยู่ใน[การตั้งค่าการเชื่อมต่อส่วนตัวขาออก: Tableau Cloud](https://help.tableau.com/current/online/th-th/private_connect_setup_tableau_cloud.htm)

## ข้อกำหนดเบื้องต้น

1. คุณสามารถเข้าถึงฐานข้อมูล Teradata Vantage Cloud ได้
2. คุณสามารถติดต่อผู้ดูแล Teradata ได้
3. ไซต์ Tableau Cloud และฐานข้อมูล Teradata Vantage Cloud ของคุณต้องอยู่ในภูมิภาค AWS เดียวกัน สำหรับตารางที่รวมพ็อด Tableau Cloud และภูมิภาคที่เกี่ยวข้อง โปรดดู[ที่อยู่ IP สำหรับ Tableau Cloud](https://help.tableau.com/current/online/th-th/to_keep_data_fresh.htm#ip-addresses-for-tableau-cloud)
4. ผู้ดูแล Teradata Cloud ของคุณได้ดำเนินการตามขั้นตอนจากส่วนต่อไปนี้ของเอกสาร Teradata

- [ตั้งค่า PrivateLink สำหรับ AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS) (หากต้องการเพิ่มหมายเลขบัญชีไปยัง บัญชีที่อยู่ในรายการที่อนุญาตโปรดดู [ข้อมูล Tableau Cloud สำหรับผู้ให้บริการข้อมูล](#Tableau))
- [สร้างปลายทางสำหรับ AWS](https://docs.teradata.com/r/Lake-Getting-Started-with-VantageCloud-Lake/First-Sign-On-by-Organization-Admin-Create-an-Environment/Step-2-Set-the-Environment-Connection-Type/Set-Up-PrivateLink-for-AWS/Create-Endpoints-for-AWS)

## ข้อมูล Tableau Cloud สำหรับผู้ให้บริการข้อมูล

ต้องเพิ่ม IAM ARN เป็นหลักการที่อนุญาตในบริการปลายทางใน AWS: ผู้ดูแล Teradata ของคุณจะต้องมีหมายเลขบัญชีของ Tableau สำหรับภูมิภาค AWS ด้วย

วิธีรับ IAM ARN

1. เข้าสู่ระบบ Tableau Cloud Manager (TCM)
2. ไปที่การตั้งค่า
3. เลือกแท็บการเชื่อมต่อส่วนตัว
4. ขยายส่วนภูมิภาค IAM และ ARN
5. ค้นหาภูมิภาคสำหรับไซต์ Tableau Cloud ของคุณ
6. ในเมนูการดำเนินการ (...) ให้เลือกคัดลอก IAM ARN

หลังจากที่คุณคัดลอก IAM ARN ของ Tableau Cloud แล้ว ให้อนุญาตเป็นรายการหลักที่อนุญาตในบริการปลายทางตามคำแนะนำใน[กำหนดค่าบริการปลายทาง](https://docs.aws.amazon.com/vpc/latest/privatelink/configure-endpoint-service.html#add-remove-permissions)

วิธีรับหมายเลขบัญชี:

1. วาง IAM ARN ในที่ที่คุณสามารถดูได้ทั้งหมด (เช่น โปรแกรมแก้ไขข้อความ)
2. ค้นหาหมายเลขบัญชีใน IAM ARN เป็นสตริงของตัวเลขที่อยู่ตรงกลาง ตัวอย่าง:

- ARN: `arn:aws:iam::012345678910:role/tab-private-connect`
- หมายเลขบัญชี: `012345678910`

ระบุหมายเลขบัญชีให้กับผู้ดูแล Teradata ของคุณ

## ข้อมูลผู้ให้บริการข้อมูลสำหรับ Tableau Cloud

หลังจากที่ผู้ดูแล Teradata Cloud ทำตามขั้นตอนในส่วนข้อกำหนดเบื้องต้นแล้ว ผู้ดูแลจะให้ที่อยู่ปลายทางแก่คุณได้ ใช้ที่อยู่ปลายทางเป็นชื่อบริการปลายทางในกล่องโต้ตอบสร้างการเชื่อมต่อส่วนตัวใน Tableau Cloud