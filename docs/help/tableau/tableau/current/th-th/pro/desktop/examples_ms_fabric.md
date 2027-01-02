---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b31ad6ab5aed81854c2083ea129047be102309cf78a7d525c2ddd0ac7d82188d
title: Microsoft Fabric
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/pro/desktop/examples_ms_fabric.md
canonical_url: https://help.tableau.com/current/pro/desktop/th-th/examples_ms_fabric.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 66141c56c8a5304f74bc0ae6f7fc6850893e101548fbdbeba9988a8e5b296048
description: Connect Tableau to Microsoft Fabric using the Azure SQL Database connector or Power BI.
products:
  - Tableau Desktop
  - Tableau Prep
  - Tableau Cloud
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Microsoft Fabric

บทความนี้อธิบายวิธีเชื่อมต่อ Tableau กับ Microsoft Fabric

## เชื่อมต่อโดยใช้ปลายทาง MSFT Fabric Warehouse หรือ Lakehouse SQL (แนะนำ)

Tableau สามารถเชื่อมต่อในระบบกับปลายทาง Microsoft Fabric Warehouse หรือ Lakehouse SQL โดยใช้ตัวเชื่อมต่อ[ฐานข้อมูล Azure SQL](https://help.tableau.com/current/pro/desktop/th-th/examples_azure_sql_database.htm) ของ Tableau นี่คือการกำหนดค่าที่แนะนำเนื่องจากจะมอบประสบการณ์ผู้ใช้ที่น่าเชื่อถือและมีประสิทธิภาพมากที่สุด

**หมายเหตุ:** หากต้องการข้อมูลเกี่ยวกับการเชื่อมต่อแบบจำลองเชิงความหมายของ Power BI โปรดดู[ทำการเชื่อมต่อ Power BI](#make_cx_powerBI) ด้านล่าง

### ก่อนที่คุณจะเริ่มต้น

ก่อนจะเชื่อมต่อกับ Microsoft Fabric โปรดตรวจสอบว่าคุณมีสิ่งต่อไปนี้

- บัญชี Entra ID ที่ถูกต้องพร้อมสิทธิ์การกำหนดค่าการตรวจสอบสิทธิ์ผู้ใช้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[กำหนดค่า Azure AD สำหรับ OAuth และการตรวจสอบสิทธิ์แบบทันสมัย](https://help.tableau.com/current/server/th-th/config_oauth_azure_ad.htm)ในความช่วยเหลือของ Tableau Server
    
    - **หมายเหตุ:** [ไม่รองรับ](https://learn.microsoft.com/th-th/fabric/data-warehouse/connectivity#considerations-and-limitations)การตรวจสอบสิทธิ์ SQL สำหรับปลายทาง Microsoft Fabric SQL
- ความจุ Microsoft Fabric ที่มี[สิทธิ์ที่จำเป็น](https://learn.microsoft.com/th-th/fabric/data-warehouse/share-warehouse-manage-permissions#manage-permissions)ในการเข้าถึงพื้นที่ทำงาน Fabric และแชร์ชุดข้อมูลที่เกี่ยวข้อง
- พื้นที่ทำงาน Microsoft Fabric ที่มีปลายทาง Lakehouse หรือ Warehouse SQL
- ตรวจสอบให้แน่ใจว่าคุณได้[ให้สิทธิ์การเข้าถึง](https://learn.microsoft.com/th-th/fabric/data-warehouse/share-warehouse-manage-permissions)ปลายทาง SQL แล้ว
- ติดตั้ง[ไดรเวอร์ฐานข้อมูล Azure SQL](https://www.tableau.com/th-th/support/drivers "ลิงก์ไปที่หน้าดาวน์โหลดไดรเวอร์") ของ Tableau และอ่านเอกสาร[ฐานข้อมูล Azure SQL](https://help.tableau.com/current/pro/desktop/th-th/examples_azure_sql_database.htm) แล้ว

### ทำการเชื่อมต่อ Microsoft Fabric

1. เปิด Tableau และเลือก**ฐานข้อมูล Azure SQL** ในส่วน**เชื่อมต่อ**
2. บนแท็บทั่วไปของกล่องโต้ตอบการเชื่อมต่อ ให้ป้อนข้อมูลต่อไปนี้
    1. เซิร์ฟเวอร์: คัดลอก[สตริงการเชื่อมต่อ SQL](https://learn.microsoft.com/th-th/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) จากปลายทาง Fabric SQL
    2. **ฐานข้อมูล (ไม่บังคับ)**: ชื่อ Fabric Warehouse ของคุณ
    3. เลือกวิธีการตรวจสอบสิทธิ์ดังต่อไปนี้  
        หากต้องการข้อมูลเพิ่มเติม โปรดดู[วิธีการตรวจสอบสิทธิ์](https://help.tableau.com/current/pro/desktop/th-th/examples_azure_sql_database.htm#azure-auth-method)
    4. คลิกเข้าสู่ระบบ

Tableau จะแสดงตารางที่พร้อมใช้งาน คุณสามารถเริ่มต้นการวิเคราะห์ได้ด้วยวิธีเดียวกันกับการเชื่อมต่อกับการเชื่อมต่อที่ใช้ SQL

## ทำการเชื่อมต่อ Power BI

คุณยังสามารถเชื่อมต่อ Tableau กับแบบจำลองเชิงความหมายของ Power BI โดยใช้ตัวเชื่อมต่อ [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/th-th/examples_msas.htm) ที่มีอยู่ของ Tableau อย่างไรก็ตาม ไม่แนะนำให้ใช้ตัวเชื่อมต่อนี้สำหรับสถานการณ์การใช้งานจริง และ Tableau ไม่รองรับ

**หมายเหตุ:** แบบจำลองเชิงความหมายของ Power BI ซึ่งเดิมเรียกว่าชุดข้อมูล Power BI สร้างขึ้นบนแบบจำลองตาราง SQL Server Analysis Services (SSAS) และแสดงการเชื่อมต่อผ่านปลายทาง XMLA เนื่องจากลักษณะที่เป็นกรรมสิทธิ์ของ SSAS แบบตาราง และความไม่เข้ากันของโปรโตคอล XMLA กับ SQL จึงมีข้อจำกัดและเราไม่แนะนำวิธีนี้

### ก่อนที่คุณจะเริ่มต้น

ก่อนเชื่อมต่อกับ Fabric Semantic Models โปรดตรวจสอบให้แน่ใจว่าคุณมีสิ่งต่อไปนี้

- บัญชี Entra ID ที่ถูกต้องพร้อมสิทธิ์การกำหนดค่าการตรวจสอบสิทธิ์ผู้ใช้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[กำหนดค่า Azure AD สำหรับ OAuth และการตรวจสอบสิทธิ์แบบทันสมัย](https://help.tableau.com/current/server/th-th/config_oauth_azure_ad.htm)ในความช่วยเหลือของ Tableau Server
- บัญชี Entra ID ที่ถูกต้องพร้อมสิทธิ์การกำหนดค่าการตรวจสอบสิทธิ์ผู้ใช้ หากต้องการข้อมูลเพิ่มเติม โปรดดู[กำหนดค่า Azure AD สำหรับ OAuth](https://learn.microsoft.com/th-th/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string)ในความช่วยเหลือของ Tableau Server
- ใบอนุญาต Microsoft Power BI Pro ที่มีเนื้อหาที่เผยแพร่ไปยังความจุ Microsoft Fabric
- กำหนดค่า[ปลายทาง XMLA](https://learn.microsoft.com/th-th/power-bi/enterprise/service-premium-connect-tools#enable-xmla-read-write) บนพื้นที่ทำงาน Fabric
- ดาวน์โหลดไดรเวอร์ที่จำเป็น ดูข้อมูล[ที่นี่](https://learn.microsoft.com/th-th/analysis-services/client-libraries?view=asallproducts-allversions)สำหรับไลบรารีไคลเอ็นต์ของ Microsoft และสำหรับรายละเอียดเกี่ยวกับการกำหนดค่าตัวเชื่อมต่อ โปรดดู [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/th-th/examples_msas.htm)

### วิธีการเชื่อมต่อกับ Power BI

1. คัดลอก URL จากสตริงการเชื่อมต่อปลายทาง XMLA ของพื้นที่ทำงาน Fabric
2. เปิด Tableau Desktop
3. ในแผงเชื่อมต่อ ให้เลือกตัวเชื่อมต่อ **Microsoft Analysis Services**
4. ป้อนข้อมูลต่อไปนี้
    
    1. เซิร์ฟเวอร์: คัดลอก[สตริงการเชื่อมต่อ SQL](https://learn.microsoft.com/th-th/fabric/data-warehouse/connectivity#retrieve-the-sql-connection-string) จากปลายทาง Fabric SQL
    2. การตรวจสอบสิทธิ์: เลือกวิธีการตรวจสอบสิทธิ์ของคุณ  
        **หมายเหตุ:** Tableau รองรับเฉพาะการตรวจสอบสิทธิ์ Windows และชื่อผู้ใช้/รหัสผ่านเท่านั้น
5. เลือกฐานข้อมูล (ชุดข้อมูล) และคิวบ์ของคุณ
    
    **หมายเหตุ:** คุณอาจประสบปัญหาในการแก้ไขสคีมาและข้อจำกัดด้านฟังก์ชันการทำงานต่างๆ ปัญหานี้เกิดจากช่องโหว่ด้านความเข้ากันได้ระหว่าง Tableau กับกลไกแบบจำลองเชิงความหมาย Power BI ดูข้อมูลเพิ่มเติมใน[แหล่งข้อมูลคิวบ์](https://help.tableau.com/current/pro/desktop/th-th/cubes.htm)

## ข้อมูลที่เกี่ยวข้อง

- [ฐานข้อมูล Azure SQL](https://help.tableau.com/current/pro/desktop/th-th/examples_azure_sql_database.htm)
- [Microsoft Analysis Services](https://help.tableau.com/current/pro/desktop/th-th/examples_msas.htm)
- [การเชื่อมต่อ Warehouse ใน MSFT Fabric](https://learn.microsoft.com/th-th/fabric/data-warehouse/connectivity) (Microsoft)
- [ปลายทาง XMLA ใน Power BI](https://learn.microsoft.com/th-th/power-bi/connect-data/service-xmla-endpoint-connect-ssms) (Microsoft)

## ดูเพิ่มเติม

- [ตั้งค่าแหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/datasource_prepare.htm) เพิ่มข้อมูลเพิ่มเติมลงในแหล่งข้อมูลนี้หรือเตรียมข้อมูลของคุณก่อนที่คุณจะวิเคราะห์
- [สร้างแผนภูมิและวิเคราะห์ข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/design_and_analyze.htm) – เริ่มการวิเคราะห์ข้อมูลของคุณ