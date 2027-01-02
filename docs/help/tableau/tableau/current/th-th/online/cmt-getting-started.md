---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a74ad6d31b6f33bb059139bd425f9001f690a5f15d1bb3000285e23759a8a66e
title: เริ่มใช้งาน Tableau Content Migration Tool
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/cmt-getting-started.md
canonical_url: https://help.tableau.com/current/online/th-th/cmt-getting-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b2b010251977c91036ae00bb6fbeff62d1c491045e8c016597291b87137c744e
description: Get started with the Content Migration Tool, including requirements and compatibility.
products:
  - Tableau Advanced Management
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เริ่มใช้งาน Content Migration Tool ของ Tableau

บทความนี้จะช่วยให้คุณเริ่มใช้งาน Content Migration Tool ของ Tableau โดยมีลิงก์ไปยังบทความอื่นๆ เกี่ยวกับข้อมูลที่จำเป็นต่อการเตรียมตัวก่อนที่จะติดตั้ง Content Migration Tool และขั้นตอนในการออกแบบแผนการย้ายและอัปเกรดการติดตั้งที่มีอยู่

## ก่อนการติดตั้ง

### ข้อกำหนดในการติดตั้ง

Content Migration Tool สามารถติดตั้งได้เฉพาะในระบบปฏิบัติการ Windows เท่านั้น ก่อนติดตั้ง คุณต้องเชื่อมต่อกับไซต์ต้นทางของ Tableau (ไซต์ที่คุณย้ายข้อมูลมา) และไซต์ปลายทาง (ไซต์ที่คุณย้ายข้อมูลไป) จากคอมพิวเตอร์ที่มีการติดตั้ง Content Migration Tool ทั้งไซต์ต้นทางและปลายทางต้องมีใบอนุญาต [Advanced Management](https://help.tableau.com/current/online/th-th/itm_intro.htm) ที่ถูกต้อง หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการติดตั้งและการอัปเกรด Content Migration Tool โปรดดูที่[ติดตั้ง Content Migration Tool ของ Tableau](https://help.tableau.com/current/online/th-th/cmt-install.htm)

### ความเข้ากันได้กับ Tableau Cloud

Content Migration Tool เวอร์ชัน 2022.2.1 และใหม่กว่ารองรับการย้ายเนื้อหาสำหรับการปรับใช้ Tableau Cloud ทั้งหมด เราขอแนะนำให้ติดตั้งเวอร์ชันล่าสุดจากหน้าดาวน์โหลดสำหรับ[การจัดการขั้นสูงของ Tableau](https://www.tableau.com/th-th/support/releases/advanced-management) เพื่อใช้ประโยชน์จากฟีเจอร์และการแก้ไขล่าสุด

### ความเข้ากันได้กับ Tableau Server

Content Migration Tool รองรับการย้ายเนื้อหาสำหรับ Tableau Server เวอร์ชัน 2019.3 และใหม่กว่า

ตารางจะแสดงเวอร์ชันที่เข้ากันได้ของ Tableau Server ตามเวอร์ชันที่ติดตั้งของ Content Migration Tool

| เวอร์ชัน CMT | Tableau Server เวอร์ชัน |
| --- | --- |
| 2025.2x | 2023.3x - 2025.1.x |
| 2025.1x | 2023.3x - 2025.1.x |
| 2024.3x | 2022.3x - 2024.2.x |
| 2024.2x | 2022.3x - 2024.2.x |
| 2024.1x | 2022.1x - 2024.1.x |
| 2023.3.x | 2021.4.x - 2023.3.x |
| 2023.2.x | 2021.3.x - 2023.2.x |
| 2023.1.x | 2021.2.x - 2023.1.x |
| 2022.4.x | 2021.1.x - 2022.4.x |
| 2022.3.x | 2020.4.x - 2022.3.x |
| 2022.2.x | 2020.3.x - 2022.2.x |
| 2022.1.x | 2020.2.x - 2022.1.x |
| 2021.4.x | 2020.1.x - 2021.4.x |
| 2021.3.x | 2019.4.x - 2021.3.x |
| 2021.2.x | 2019.3.x - 2021.2.x |
| 2021.1.x | 2019.3.x - 2021.1.x |
| 2020.4.x | 2019.3.x - 2020.4.x |
| 2020.3.x | 2019.3.x - 2020.3.x |

**หมายเหตุ:** หากคุณมีการปรับใช้ Tableau Server คุณสามารถย้ายเนื้อหาระหว่างโปรเจกต์ได้ในการติดตั้ง Tableau Server และไซต์ Tableau Cloud ไซต์ทั้งสองแห่งต้องมีใบอนุญาต Advanced Management ที่ถูกต้อง

### ความเข้ากันได้กับเนื้อหาของ Tableau

Content Migration Tool รองรับการย้ายเวิร์กบุ๊กและแหล่งข้อมูลที่เผยแพร่ซึ่งบันทึกไว้ใน Tableau เวอร์ชันล่าสุดแปดเวอร์ชัน แม้ว่าคุณจะสามารถย้ายแหล่งข้อมูลที่มีอยู่ได้ แต่เฉพาะแหล่งข้อมูลที่ใช้ประเภทการเชื่อมต่อในตารางด้านล่างเท่านั้นที่สามารถเปลี่ยนแปลงและแก้ไขได้ในระหว่างการย้าย หากต้องการข้อมูลเพิ่มเติม โปรดดู การแปลงแหล่งข้อมูลใน [แผนการย้าย: เวิร์กบุ๊ก](https://help.tableau.com/current/online/th-th/cmt-plan_workbooks.htm)และ[แผนการย้าย: แหล่งข้อมูลที่เผยแพร่](https://help.tableau.com/current/online/th-th/cmt-plan_datasources.htm)

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix</p><p>Actian Vectorwise</p><p>Amazon Athena</p><p>Amazon Aurora</p><p>Amazon EMR</p><p>Amazon Redshift</p><p>Apache Drill</p><p>ฐานข้อมูล Aster</p><p>Box</p><p>Cloudera Hadoop</p><p>ไฟล์ข้อความที่มีตัวคั่น</p><p>EXASOL</p><p>Firebird</p><p>Google Analytics</p><p>Google BigQuery</p><p>Google Cloud SQL</p></td><td><p>Google ไดรฟ์</p><p>HortonWorks Hadoop Hive</p><p>HP Vertica</p><p>IBM DB2</p><p>IBM Netezza</p><p>Map R Hadoop Hive</p><p>Microsoft Access</p><p>Microsoft Analysis Services</p><p>Microsoft Excel</p><p>Microsoft Excel Direct</p><p>Microsoft OneDrive</p><p>Microsoft SQL Server</p><p>MySQL</p><p>OData</p><p>Oracle</p><p>Oracle Essbase</p></td><td><p>Pivotal Greenplum Database</p><p>PostgreSQL</p><p>Progress OpenEdge</p><p>Salesforce</p><p>SAP HANA</p><p>SAP Sybase ASE</p><p>SAP Sybase IQ</p><p>Snowflake</p><p>Spark SQL</p><p>ไฟล์เชิงสถิติ</p><p>การแยกข้อมูล Tableau</p><p>แหล่งข้อมูลที่เผยแพร่ Tableau</p><p>Teradata</p><p>ไฟล์ข้อความ</p><p>ตัวเชื่อมต่อข้อมูลบนเว็บ</p><p>ฐานข้อมูลอื่นๆ (ODBC)</p></td></tr></tbody></table>

## หลังการติดตั้ง

### ข้อจำกัดในการย้ายเนื้อหา

ก่อนที่คุณจะเริ่มต้น ตรวจสอบว่าคุณเข้าใจข้อจำกัดเมื่อย้ายเนื้อหาโดยใช้ Content Migration Tool หากต้องการข้อมูลเพิ่มเติม โปรดดู[ข้อจำกัดในการย้าย](https://help.tableau.com/current/online/th-th/cmt-migration_limitations.htm)

### สร้างแผนการย้าย

Content Migration Tool จะแนะนำเกี่ยวกับการย้ายเนื้อหาในโปรเจกต์ต่างๆ บนไซต์เดียวไปยังไซต์ใหม่บนอินสแตนซ์ Tableau Server เดียวกัน รวมถึงไซต์ที่มีอยู่บนอินสแตนซ์ Tableau Server ที่ต่างกัน แผนที่คุณสร้างสามารถบันทึกและนำมาใช้อีกครั้งสำหรับการย้ายในอนาคตได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู [ภาพรวมของแผนการย้าย](https://help.tableau.com/current/online/th-th/cmt-depl_plan_overview.htm)