---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: daf7447bc9746c8edadf7a2aa4a000e3d4c39f5594feca4f5cb9bc498b33cc01
title: กำหนดค่า Azure AD สำหรับ OAuth และการตรวจสอบสิทธิ์แบบทันสมัย
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/config_oauth_azure_ad.md
canonical_url: https://help.tableau.com/current/server/th-th/config_oauth_azure_ad.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 720d8d53e7fdf2a5e915907b4b9d50b41f665dfce73913fa94b09030b6ca48bd
description: Configure Azure AD OAuth and modern authentication for Azure and Microsoft connectors in Tableau Server.
products:
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# กำหนดค่า Azure AD สำหรับ OAuth และการตรวจสอบสิทธิ์แบบทันสมัย

ตัวเชื่อมต่อ Azure Synapse, Azure SQL Database, Azure Databricks, Azure Data Lake Gen2, OneDrive และ SharePoint Online และ SharePoint Lists (JDBC) รองรับการตรวจสอบสิทธิ์ผ่าน Azure AD โดยการกำหนดค่าไคลเอ็นต์ OAuth สำหรับ Tableau Server

**หมายเหตุ:** ไม่รองรับโทเค็นการรีเฟรชแบบใช้ครั้งเดียว (บางครั้งเรียกว่าโทเค็นการรีเฟรชแบบหมุนเวียนหรือการหมุนเวียนโทเค็นการรีเฟรช) สำหรับการเชื่อมต่อ OAuth ของ Azure/Entra ID กับ Tableau ในขณะนี้ มีการวางแผนที่จะรองรับโทเค็นเหล่านี้สำหรับการเปิดตัวในอนาคต

**หมายเหตุ**: การรองรับ OAuth สำหรับ Azure AD จะรองรับกับ [Microsoft SQLServer driver 17.3](https://docs.microsoft.com/th-th/sql/connect/odbc/using-azure-active-directory?view=sql-server-ver15) และใหม่กว่าเท่านั้น

## ขั้นตอนที่ 1: ลงทะเบียนไคลเอ็นต์ OAuth สำหรับ Azure

ทำตามขั้นตอนด้านล่างเพื่อลงทะเบียนและกำหนดค่าแอปพลิเคชัน OAuth สำหรับ Azure ภายใต้ผู้เช่า Azure เฉพาะ

1. เข้าสู่ระบบ[พอร์ทัล Microsoft Azure](https://portal.azure.com/)
2. หากคุณมีสิทธิ์เข้าถึงผู้เช่าหลายราย เลือกผู้เช่าที่คุณต้องการลงทะเบียนแอปพลิเคชัน
3. ค้นหาและเลือก **Azure Active Directory**
4. ภายใต้**จัดการ** เลือก**การลงทะเบียนแอป** จากนั้นเลือก**การลงทะเบียนใหม่**
5. ป้อน “Tableau Server OAuth” หรือค่าที่คล้ายกันเป็น**ชื่อ**
6. ภายใต้ฟิลด์**ประเภทบัญชีที่รองรับ**ในหน้าการลงทะเบียนแอป ให้เลือกผู้ที่สามารถใช้แอปพลิเคชันนี้ได้

**หมายเหตุ**: หากคุณต้องการใช้ ID ไคลเอ็นต์และค่าข้อมูลลับไคลเอ็นต์ของแอปพลิเคชันของคุณสำหรับบัญชีภายใต้กลุ่มผู้ใช้อื่น เลือกตัวเลือกที่สอง (หลายกลุ่มผู้ใช้)

8. ภายใต้ฟิลด์**เปลี่ยนเส้นทาง URI** (ไม่บังคับ) ให้เลือก**เว็บ** จากนั้นป้อนที่อยู่อินเทอร์เน็ตของเซิร์ฟเวอร์ของคุณซึ่งต่อท้ายด้วยสตริง `/auth/add_oauth_token`

ตัวอย่าง: `https://your_server_url.com/auth/add_oauth_token`

10. เลือก**ลงทะเบียน** หลังจากการลงทะเบียนเสร็จสิ้น พอร์ทัล Azure จะแสดงแผงภาพรวมของการลงทะเบียนแอป ซึ่งรวมถึง ID แอปพลิเคชัน (ไคลเอ็นต์) เรียกอีกอย่างว่า _ID ไคลเอ็นต์_ ค่านี้จะระบุแอปพลิเคชันของคุณในแพลตฟอร์มข้อมูลประจำตัวของ Microsoft โดยไม่ซ้ำกัน
11. คัดลอกค่า โดยจะใช้เป็นฟิลด์ `[your_client_id]` ในขั้นตอนต่อไปนี้
12. เลือก**ใบรับรองและข้อมูลลับ**บนแถบด้านซ้าย จากนั้นเลือก**ข้อมูลลับใหม่ของไคลเอ็นต์**
13. เพิ่มคำอธิบายของไคลเอ็นต์
14. เลือก**อายุตลอดการใช้งานข้อมูลลับของไคลเอ็นต์**
15. เลือก**เพิ่ม** แล้วคัดลอกค่าข้อมูลลับ ค่าข้อมูลลับจะถูกใช้เป็น `[your_client_secret_value]` ในขั้นตอนต่อไปนี้
16. เลือก**สิทธิ์ API** บนแถบด้านซ้าย
17. เลือก**เพิ่มสิทธิ์**
18. เลือก Microsoft Graph
19. เลือกสิทธิ์ที่ได้รับมอบ
20. ภายใต้เลือกสิทธิ์ ให้เลือกสิทธิ์ OpenId ทั้งหมด (email, offline\_access, openid และ profile)
21. เลือกเพิ่มสิทธิ์
22. เพิ่มสิทธิ์เพิ่มเติม ทำตามขั้นตอนด้านล่างสำหรับตัวเชื่อมต่อที่คุณเปิดใช้งาน:
    - ฐานข้อมูล Azure SQL
        1. คลิกเพิ่มสิทธิ์
        2. เลือก API ของฉัน
        3. คลิกฐานข้อมูล Azure SQL จากนั้นเลือกสิทธิ์ที่ได้รับมอบ
        4. เลือก user\_impersonation แล้วคลิกเพิ่มสิทธิ์
    - OneDrive และ SharePoint Online
    
    1. คลิกเพิ่มสิทธิ์
    2. เลือก Microsoft Graph
    3. คลิกสิทธิ์ที่ได้รับมอบ
    4. ภายใต้เลือกสิทธิ์ ในช่องค้นหาตัวกรอง ให้ป้อนแล้วเพิ่มสิทธิ์ต่อไปนี้
    
    - Files.Read.All
    - Sites.Read.All
    - User.Read
    
    - รายการ SharePoint (JDBC)
    
    1. คลิกเพิ่มสิทธิ์
    2. เลือก Microsoft Graph
    3. คลิกสิทธิ์ที่ได้รับมอบ
    4. ภายใต้เลือกสิทธิ์ ในช่องค้นหาตัวกรอง ให้ป้อนแล้วเพิ่มสิทธิ์ User.Read
    5. คลิกเพิ่มสิทธิ์อีกครั้ง
    6. เลือก SharePoint
    7. คลิกสิทธิ์ที่ได้รับมอบ
    8. ขยายส่วน AllSites จากนั้นเลือกและเพิ่มสิทธิ์ AllSites.Manage

## ขั้นตอนที่ 2: กำหนดค่า Tableau Server สำหรับ Azure

การกำหนดค่า Tableau Server ต้องเรียกใช้คำสั่ง Tableau Server Manager (TSM) Azure Data Lake Storage Gen2 ต้องเรียกใช้ชุดคำสั่งที่แตกต่างจากคำสั่งทั่วไปที่เรียกใช้สำหรับ Azure Synapse, ฐานข้อมูล Azure SQL หรือ Databricks

### กำหนดค่าไคลเอ็นต์ OAuth เริ่มต้นสำหรับ Azure Data Lake Storage Gen2

ในการกำหนดค่า Tableau Server สำหรับ Data Lake Storage Gen2 คุณต้องมีพารามิเตอร์การกำหนดค่าต่อไปนี้:

- **ID ไคลเอ็นต์ Azure OAuth:** ID ไคลเอ็นต์สร้างขึ้นจากขั้นตอนในขั้นตอนที่ 1 คัดลอกค่านี้สำหรับ `[your_client_id]` ในคำสั่ง tsm รายการแรก
- **ค่าข้อมูลลับไคลเอ็นต์ Azure Oauth:** ค่าข้อมูลลับไคลเอ็นต์สร้างขึ้นจากขั้นตอนในขั้นตอนที่ 1 คัดลอกค่านี้สำหรับ `[your_client_secret_value]` ในคำสั่ง tsm รายการที่สอง
- **URL ของ Tableau Server:** ป้อน URL ของ Tableau Server ของคุณ เช่น `https://myco.com` คัดลอกค่านี้สำหรับ `[your_server_url]` ในคำสั่ง tsm รายการที่สาม

เรียกใช้คำสั่ง tsm ต่อไปนี้เพื่อกำหนดค่า OAuth ของ Tableau Server สำหรับ Azure Data Lake Storage Gen2:

- `tsm configuration set -k oauth.azuredatalake_storage_gen2.client_id -v [your_client_id] --force-keys`
- `tsm configuration set -k oauth.azuredatalake_storage_gen2.client_secret -v [your_client_secret_value] --force-keys`
- `tsm configuration set -k oauth.azuredatalake_storage_gen2.redirect_uri -v [your_server_url]/auth/add_oauth_token --force-keys`
- `tsm pending-changes apply`

### กำหนดค่าไคลเอ็นต์เริ่มต้นสำหรับ Azure Synapse, ฐานข้อมูล Azure SQL หรือ Databricks

ในการกำหนดค่า Tableau Server คุณต้องมีพารามิเตอร์การกำหนดค่าต่อไปนี้:

- **ID ไคลเอ็นต์ Azure OAuth:** สร้างขึ้นจากขั้นตอนในขั้นตอนที่ 1 คัดลอกค่านี้สำหรับ `[your_client_id]` ในคำสั่ง tsm
- **ค่าข้อมูลลับ Azure OAuthClient:** สร้างขึ้นจากขั้นตอนในขั้นตอนที่ 1 คัดลอกค่านี้สำหรับ `[your_client_secret_value]` ในคำสั่ง tsm รายการที่สอง
- **URL ของ Tableau Server:** นี่คือ URL ของ Tableau Server เช่น `https://myco.com`
- **ID การกำหนดค่า:** ค่าสำหรับพารามิเตอร์ `oauth.config.id` ในคำสั่ง tsm ต่อไปนี้ ค่าที่ถูกต้อง:
    - Azure Synapse: `azure_sql_dw`
    - ฐานข้อมูล Azure SQL: `azure_sqldb`
    - Databricks: `databricks`

เรียกใช้คำสั่ง tsm ต่อไปนี้เพื่อกำหนดค่า Azure AD สำหรับ Azure Synapse, ฐานข้อมูล Azure SQL หรือ Databricks ตัวอย่างเช่น ในการตั้งค่า Azure Synapse:

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

### กำหนดค่าไคลเอ็นต์ OAuth เริ่มต้นสำหรับ OneDrive และ SharePoint Online

ในการกำหนดค่า Tableau Server สำหรับ OneDrive and SharePoint Online คุณต้องมีพารามิเตอร์การกำหนดค่าต่อไปนี้:

- **ID ไคลเอ็นต์ Azure OAuth**: ID ไคลเอ็นต์สร้างขึ้นจากขั้นตอนในขั้นตอนที่ 1 คัดลอกค่านี้สำหรับ \[ID\_ไคลเอ็นต์\_ของคุณ\] ในคำสั่ง command รายการแรก
- **ค่าข้อมูลลับไคลเอ็นต์ Azure Oauth**: ค่าข้อมูลลับไคลเอ็นต์สร้างขึ้นจากขั้นตอนในขั้นตอนที่ 1 คัดลอกค่านี้สำหรับ \[your\_client\_secret\_value\] ในคำสั่ง tsm รายการที่สอง
- **URL ของ Tableau Server:** นี่คือ URL ของ Tableau Server เช่น `https://myco.com` คัดลอกค่านี้สำหรับ \[URL\_เซิร์ฟเวอร์\_ของคุณ\] ในคำสั่ง command รายการที่สาม

เรียกใช้คำสั่ง tsm ต่อไปนี้เพื่อกำหนดค่า OAuth ของ Tableau Server สำหรับ OneDrive และ SharePoint Online:

- `tsm configuration set -k oauth.onedrive_and_sharepoint_online.client_id -v [your_client_id] --force-keys`
- `tsm configuration set -k oauth.onedrive_and_sharepoint_online.client_secret -v [your_client_secret_value] --force-keys`
- `tsm configuration set -k oauth.onedrive_and_sharepoint_online.redirect_uri -v [your_server_url]/auth/add_oauth_token --force-keys`
- `tsm pending-changes apply`

### กำหนดค่าไคลเอ็นต์ OAuth เริ่มต้นสำหรับรายการ Sharepoint (JDBC)

หากต้องการกำหนดค่า Tableau Server สำหรับรายการ Sharepoint (JDBC) คุณต้องมีพารามิเตอร์การกำหนดค่าต่อไปนี้:

- **ID ไคลเอ็นต์ Azure OAuth**: ID ไคลเอ็นต์สร้างขึ้นจากขั้นตอนในขั้นตอนที่ 1 คัดลอกค่านี้สำหรับ \[ID\_ไคลเอ็นต์\_ของคุณ\] ในคำสั่ง command รายการแรก
- **ค่าข้อมูลลับไคลเอ็นต์ Azure Oauth**: ค่าข้อมูลลับไคลเอ็นต์สร้างขึ้นจากขั้นตอนในขั้นตอนที่ 1 คัดลอกค่านี้สำหรับ \[your\_client\_secret\_value\] ในคำสั่ง tsm รายการแรก
- **URL ของ Tableau Server:** นี่คือ URL ของ Tableau Server เช่น `https://myco.com` คัดลอกค่านี้สำหรับ \[your\_server\_url\] ในคำสั่ง tsm รายการแรก

เรียกใช้คำสั่ง tsm ต่อไปนี้เพื่อกำหนดค่า Tableau Server OAuth สำหรับรายการ Sharepoint (JDBC):

- `tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"cdata_sharepoint\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`
- `tsm pending-changes apply`

### กำหนดค่าไคลเอ็นต์ OAuth เริ่มต้นสำหรับ OneDrive (เลิกใช้งานแล้ว)

หากต้องการกำหนดค่า Tableau Server สำหรับ OneDrive (เลิกใช้งานแล้ว) คุณต้องมีพารามิเตอร์การกำหนดค่าต่อไปนี้:

- **ID ไคลเอ็นต์ Azure OAuth**: ID ไคลเอ็นต์สร้างขึ้นจากขั้นตอนในขั้นตอนที่ 1 คัดลอกค่านี้สำหรับ \[ID\_ไคลเอ็นต์\_ของคุณ\] ในคำสั่ง command รายการแรก
- **ค่าข้อมูลลับไคลเอ็นต์ Azure Oauth:** ค่าข้อมูลลับไคลเอ็นต์สร้างขึ้นจากขั้นตอนในขั้นตอนที่ 1 คัดลอกค่านี้สำหรับ \[your\_client\_secret\_value\] ในคำสั่ง tsm รายการที่สอง
- **URL ของ Tableau Server:** นี่คือ URL ของ Tableau Server เช่น `https://myco.com` คัดลอกค่านี้สำหรับ \[URL\_เซิร์ฟเวอร์\_ของคุณ\] ในคำสั่ง command รายการที่สาม

วิธีในการเรียกใช้คำสั่ง tsm ต่อไปนี้เพื่อกำหนดค่า Tableau Server OAuth สำหรับ OneDrive (เลิกใช้งานแล้ว):

- `tsm configuration set -k oauth.onedrive.client_id -v [your_client_id] --force-keys`
- `tsm configuration set -k oauth.onedrive.client_secret -v [your_client_secret_value] --force-keys`
- `tsm configuration set -k oauth.onedrive.redirect_uri -v [your_server_url]/auth/add_oauth_token --force-keys`
- `tsm pending-changes apply`

### สถานการณ์การรีสตาร์ทเซิร์ฟเวอร์

หลังจากที่คุณกำหนดค่าไคลเอ็นต์ OAuth เริ่มต้น สถานการณ์ต่อไปนี้อาจเกิดขึ้นได้

- ข้อความแจ้งการรีสตาร์ทจะปรากฏขึ้นหากการเปลี่ยนแปลงที่รอดำเนินการจำเป็นต้องรีสตาร์ทเซิร์ฟเวอร์
- คุณสามารถระงับข้อความแจ้งได้โดยใช้ตัวเลือก `--ignore-prompt` แต่การดำเนินการนี้จะไม่หยุดการรีสตาร์ท
- หากการเปลี่ยนแปลงไม่จำเป็นต้องใช้การรีสตาร์ท ระบบจะปรับใช้การเปลี่ยนแปลงนั้นโดยไม่มีข้อความแจ้ง หากต้องการข้อมูลเพิ่มเติม โปรดดู [tsm pending-changes apply](https://help.tableau.com/current/server/th-th/cli_pending-changes.htm#pending-changes-apply)

### การตั้งค่าตัวเชื่อมต่อหลายตัว

หากมีตัวเชื่อมต่อหลายตัวที่จะตั้งค่า คุณต้องรวมตัวเชื่อมต่อทั้งหมดไว้ในคำสั่งเดียว ตัวอย่าง:

`tsm configuration set -k oauth.config.clients -v "[{\"oauth.config.id\":\"azure_sql_dw\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"azure_sqldb\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}, {\"oauth.config.id\":\"databricks\", \"oauth.config.client_id\":\"[your_client_id]\", \"oauth.config.client_secret\":\"[your_client_secret_value]\", \"oauth.config.redirect_uri\":\"[your_server_url]/auth/add_oauth_token\"}]" --force-keys`

`tsm pending-changes apply`

## กำหนดค่า OAuth แบบกำหนดเองสำหรับไซต์

คุณสามารถกำหนดค่าไคลเอ็นต์ Azure Data Lake Storage Gen2, Azure Synapse, Azure SQL Database, Databricks OAuth, OneDrive และ Sharepoint online และรายการ Sharepoint (JDBC) สำหรับไซต์ได้

โปรดพิจารณาการกำหนดค่าไคลเอ็นต์ OAuth แบบกำหนดเองให้เป็น 1) เขียนทับไคลเอนต์ OAuth หากกำหนดค่าให้กับเซิร์ฟเวอร์ หรือ 2) เปิดใช้งานการสนับสนุนเพื่อการเชื่อมต่อกับข้อมูลที่จำเป็นต้องมีไคลเอ็นต์ OAuth ที่ไม่ซ้ำกันอย่างปลอดภัย

เมื่อกำหนดค่าไคลเอนต์ OAuth แล้วนั้น การกำหนดค่าระดับไซต์จะมีความสำคัญเหนือการกำหนดค่าฝั่งเซิร์ฟเวอร์ใดๆ และข้อมูลเข้าสู่ระบบ OAuth ใหม่ทั้งหมดที่สร้างจะใช้ไคลเอ็นต์ OAuth ตามค่าเริ่มต้น ไม่จำเป็นต้องรีสตาร์ท Tableau Server เพื่อให้การกำหนดค่าทำงาน

**สำคัญ:** ข้อมูลเข้าสู่ระบบ OAuth ที่มีอยู่ที่สร้างก่อนที่จะกำหนดค่าไคลเอ็นต์ OAuth นั้นจะใช้ได้ชั่วคราว แต่ทั้งผู้ดูแลระบบเซิร์ฟเวอร์และผู้ใช้จะต้องอัปเดตข้อมูลเข้าสู่ระบบที่บันทึกไว้เพื่อไม่ให้เกิดการเข้าถึงข้อมูลที่ถูกรบกวน

### 1: เตรียม ID ไคลเอ็นต์ของ OAuth, ค่าข้อมูลลับของไคลเอ็นต์ และ URL การเปลี่ยนเส้นทาง

ก่อนที่คุณจะสามารถกำหนดค่าไคลเอ็นต์ OAuth แบบกำหนดเองได้ คุณจะต้องมีข้อมูลที่ระบุตามด้านล่างนี้ หลังจากที่คุณเตรียมข้อมูลเหล่านี้แล้ว คุณสามารถลงทะเบียนไคลเอ็นต์ OAuth แบบกำหนดเองสำหรับไซต์ได้

- **ID ไคลเอ็นต์ OAuth และค่าข้อมูลลับของไคลเอ็นต์:** ก่อนอื่น ให้ลงทะเบียนไคลเอ็นต์ OAuth กับผู้ให้ข้อมูล (ตัวเชื่อมต่อ) เพื่อรับ ID ไคลเอ็นต์และค่าข้อมูลลับที่สร้างสำหรับ Tableau Server
- **URL เปลี่ยนเส้นทาง** โปรดตรวจสอบ URL เปลี่ยนเส้นทางที่ถูกต้อง คุณจะต้องใช้สิ่งนี้ระหว่างกระบวนการลงทะเบียนใน**ขั้นตอนที่ 2** ด้านล่าง
    
    https://<your\_server\_name>.com/auth/add\_oauth\_token
    
    ตัวอย่างเช่น https://example.com/auth/add\_oauth\_token

### 2: ลงทะเบียน ID ไคลเอ็นต์ของ OAuth และข้อมูลลับของไคลเอ็นต์

ปฏิบัติตามขั้นตอนที่อธิบายด้านล่างเพื่อลงทะเบียนไคลเอ็นต์ OAuth ไปยังไซต์

1. ลงชื่อเข้าใช้ Tableau Server ของคุณโดยใช้ข้อมูลเข้าสู่ระบบในฐานะผู้ดูแลและไปยังหน้าการตั้งค่า
2. ภายใต้ "รีจิสทรีไคลเอ็นต์ OAuth" ให้คลิกปุ่ม เพิ่มไคลเอ็นต์ OAuth
3. ป้อนข้อมูลที่จำเป็น รวมถึงข้อมูลจาก **ขั้นตอนที่ 1** ด้านบน:
    
    1. สำหรับประเภทการเชื่อมต่อ ให้เลือกตัวเชื่อมต่อที่มีไคลเอ็นต์ OAuth แบบกำหนดเองที่คุณต้องการกำหนดค่า
    2. URL อินสแตนซ์ OAuth จำเป็นต้องมีหากมีการลงทะเบียนไคลเอ็นต์ OAuth หลายรายการ หากไม่เช่นนั้นก็เป็นทางเลือก
    3. สำหรับ ID ไคลเอ็นต์ ข้อมูลลับของไคลเอ็นต์ และ URL การเปลี่ยนเส้นทาง ให้ป้อนข้อมูลที่คุณเตรียมไว้ใน **ขั้นตอนที่ 1** ด้านบน
    4. คลิกปุ่ม เพิ่มไคลเอ็นต์ OAuth เพื่อทำขั้นตอนการลงทะเบียนให้เสร็จสิ้น
    
    ![แบบฟอร์มสำหรับสร้างไคลเอ็นต์ OAuth ซึ่งรวมถึงฟิลด์สำหรับประเภทการเชื่อมต่อ, URL อินสแตนซ์ OAuth, ID ไคลเอ็นต์, ความลับไคลเอ็นต์ และ URL การเปลี่ยนเส้นทาง](/tableau/current/th-th/server/th-th/Img/oauth_custom.png)
4. (ไม่บังคับ) ดำเนินการขั้นตอนที่ 3 อีกครั้งสำหรับตัวเชื่อมต่อที่รองรับทั้งหมด
5. คลิกปุ่ม บันทึก ที่ด้านล่างหรือด้านบนของหน้าการตั้งค่าเพื่อบันทึกการเปลี่ยนแปลง

### 3: ยืนยันความถูกต้องและอัปเดตข้อมูลเข้าสู่ระบบที่บันทึกไว้

เพื่อให้แน่ใจว่าจะเป็นการเข้าถึงข้อมูลที่ไม่ถูกรบกวน คุณ (และผู้ใช้ไซต์ของคุณ) จะต้องลบข้อมูลเข้าสู่ระบบที่บันทึกไว้ก่อนหน้าและเพิ่มข้อมูลเข้ามาอีกครั้งเพื่อใช้ไคลเอ็นต์ OAuth แบบกำหนดเองสำหรับไซต์

1. ไปยังหน้าการตั้งค่าบัญชีของฉัน
2. ภายใต้ข้อมูลเข้าสู่ระบบที่บันทึกไว้สำหรับแหล่งข้อมูล ให้ทำดังต่อไปนี้:
    
    1. คลิก ลบ ถัดจากข้อมูลเข้าสู่ระบบที่บันทึกไว้สำหรับตัวเชื่อมต่อที่มีไคลเอ็นต์ OAuth ที่กำหนดเองซึ่งคุณกำหนดค่าไว้ใน **ขั้นตอนที่ 2** ด้านบน
    2. ถัดจากชื่อของตัวเชื่อมต่อ ให้คลิกเพิ่ม และไปตามการแจ้งเตือนไปยัง 1) เชื่อมต่อกับไคลเอ็นต์ OAuth แบบกำหนดเองที่กำหนดค่าไว้ใน**ขั้นตอนที่ 2** ด้านบนและ 2) บ้นทึกข้อมูลเข้าสู่ระบบล่าสุด

### 4: แจ้งเตือนผู้ใช้เพื่ออัปเดตข้อมูลเข้าสู่ระบบที่บันทึกไว้

โปรดแน่ใจว่าคุณได้แจ้งให้ผู้ใช้ไซต์ของคุณอัปเดตข้อมูลเข้าสู่ระบบที่บันทึกไว้สำหรับตัวเชื่อมต่อที่มีไคลเอ็นต์ OAuth ที่กำหนดเองซึ่งคุณกำหนดค่าไว้ใน **ขั้นตอนที่ 2** ด้านบน ผู้ใช้ไซต์สามารถใช้ขั้นตอนที่อธิบายไว้ใน[อัปเดตข้อมูลเข้าสู่ระบบที่บันทึกไว้](https://help.tableau.com/current/server/th-th/manage_stored_credentials.htm#oauth_update_credentials)เพื่ออัปเดตข้อมูลเข้าสู่ระบบที่บันทึกไว้

## พร็อกซีแบบส่งต่อสำหรับการตรวจสอบสิทธิ์ OAuth

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการตั้งค่าพร็อกซีแบบส่งต่อด้วยการตรวจสอบสิทธิ์ OAuth สำหรับ Tableau Server (Windows เท่านั้น) โปรดดู[กำหนดค่าพร็อกซีแบบส่งต่อสำหรับการตรวจสอบสิทธิ์ OAuth](https://help.tableau.com/current/pro/desktop/th-th/config_proxy_oauth.htm#server) ในความช่วยเหลือของ Tableau