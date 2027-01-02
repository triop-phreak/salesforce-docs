---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9bbecbfec22e1dbde2b15e5faeb1e62a8c6b80145ec09d13ad7b2af8a6737880
title: "Creator: เชื่อมต่อกับข้อมูลบนเว็บ"
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/public/desktop/creator_connect.md
canonical_url: https://help.tableau.com/current/public/desktop/th-th/creator_connect.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8fdb35e52acde1ece3154830df9b4af48b17d35003fef99010f788369bc3badd
description: As a Creator, connect to published data sources and files on the web in Tableau Cloud or Server.
products:
  - Tableau Cloud
  - Tableau Desktop
  - Tableau Server
  - Tableau Public
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Creator: เชื่อมต่อกับข้อมูลบนเว็บ

ก่อนที่จะสามารถสร้างเวิร์กบุ๊กและสร้างมุมมองบนเว็บเพื่อวิเคราะห์ข้อมูลบนเว็บของคุณได้ คุณต้องเชื่อมต่อกับข้อมูลของคุณเสียก่อน Tableau รองรับการเชื่อมต่อกับแหล่งข้อมูลบนเว็บที่เผยแพร่ผ่าน Tableau Desktop หรือเชื่อมต่อกับข้อมูลโดยตรงผ่าน Tableau Cloud, Tableau Server หรือ Tableau Public

ตั้งแต่เวอร์ชัน 2019.3 เป็นต้นไป Tableau Catalog จะสามารถใช้งานโดยเป็นส่วนหนึ่งของ Data Management ที่ให้บริการสำหรับ Tableau Server และ Tableau Cloud เมื่อ Tableau Catalog เปิดใช้งานในสภาพแวดล้อมของคุณ นอกเหนือจากการเข้าถึงและเชื่อมต่อกับข้อมูลจาก “สำรวจ” แล้ว คุณยังสามารถเข้าถึงและเชื่อมต่อกับข้อมูลอื่นๆ ได้อีกหลากหลายประเภท เช่น ฐานข้อมูลและตารางต่างๆ จาก Tableau Catalog หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ Tableau Catalog โปรดดู “เกี่ยวกับ Tableau Catalog” ในความช่วยเหลือ [Tableau Server](https://help.tableau.com/current/server/th-th/dm_catalog_overview.htm) หรือ [Tableau Cloud](https://help.tableau.com/current/online/th-th/dm_catalog_overview.htm) นับจากเวอร์ชัน 2021.4 Data Management จะมีการเชื่อมต่อแบบเสมือน ซึ่งเป็นจุดเชื่อมต่อส่วนกลางไปยังข้อมูล หากต้องการข้อมูลเพิ่มเติม โปรดดู "เกี่ยวกับการเชื่อมต่อแบบเสมือนและนโยบายข้อมูล" ในวิธีใช้ [Tableau Server](https://help.tableau.com/current/server/th-th/dm_vconn_overview.htm) หรือ [Tableau Cloud](https://help.tableau.com/current/online/th-th/dm_vconn_overview.htm)

## เปิดหน้าเชื่อมต่อกับข้อมูล

บนเว็บ ให้คุณใช้หน้าเชื่อมต่อกับข้อมูลเพื่อเข้าถึงข้อมูลที่จะเชื่อมต่อด้วย หลังจากที่เข้าสู่ระบบ Tableau Server หรือ Tableau Cloud แล้ว คุณจะสามารถเปิดหน้านี้ได้สองวิธี ดังนี้:

- หน้าแรก \> ใหม่ > เวิร์กบุ๊ก
- สำรวจ > ใหม่ > เวิร์กบุ๊ก

หากคุณอยู่ที่ Tableau Public คุณจะสามารถเปิดหน้านี้ได้จากโปรไฟล์ผู้เขียนของคุณ ดังนี้:

- โปรไฟล์ของฉัน \> สร้างการแสดงเป็นภาพ

กล่องโต้ตอบเชื่อมต่อกับข้อมูลจะแสดงรายการเนื้อหาแบบผสมที่เลื่อนได้ซึ่งได้รับความนิยม หากคุณมีใบอนุญาต Data Management คุณสามารถเชื่อมต่อกับข้อมูลด้วยการเชื่อมต่อแบบเสมือนได้ และหากคุณมี Data Management เมื่อเปิดใช้งาน Tableau Catalog คุณยังสามารถเชื่อมต่อกับเนื้อหาภายนอก เช่น ฐานข้อมูล ไฟล์ และตาราง

ช่องค้นหาที่ปรับเปลี่ยนจะแสดงรายการคำแนะนำที่อัปเดตเมื่อคุณป้อนข้อความ กรองผลลัพธ์ตามประเภทของข้อมูล สถานะการรับรอง หรือตัวกรองอื่นๆ ที่ขึ้นอยู่กับประเภทของข้อมูลที่เลือก ตัวอย่างเช่น ข้อมูลบางประเภทอาจอนุญาตให้คุณกรองตามแท็ก ประเภทการเชื่อมต่อ คำเตือนด้านคุณภาพข้อมูล หรือเกณฑ์อื่นๆ กล่องโต้ตอบเวอร์ชันเก่ามีลักษณะและทำงานแตกต่างออกไปเล็กน้อย แต่ฟังก์ชันโดยรวมจะคล้ายกัน

![เชื่อมต่อกับข้อมูลบน Tableau Cloud ที่มีตัวเลือกในการเชื่อมต่อกับแหล่งข้อมูล การเชื่อมต่อแบบเสมือน ฐานข้อมูลและไฟล์ หรือตาราง](/tableau/current/th-th/public/desktop/th-th/Img/connect_to_data.png)

ที่หน้าเชื่อมต่อกับข้อมูล แท็บที่คุณเห็นจะขึ้นอยู่กับผลิตภัณฑ์ที่คุณมี

บน Tableau Server ให้เลือกจากแท็บต่อไปนี้เพื่อเชื่อมต่อกับข้อมูล: บนไซต์นี้ ไฟล์ และตัวเชื่อมต่อ

### เชื่อมต่อกับข้อมูลบนไซต์นี้

1. เลือกบนไซต์นี้เพื่อเรียกดูหรือค้นหาแหล่งข้อมูลที่เผยแพร่
2. เลือกฐานข้อมูลใต้ชื่อ แล้วคลิกปุ่มเชื่อมต่อ

**หมายเหตุ:** นอกเหนือจากการเชื่อมต่อกับแหล่งข้อมูลแล้ว เมื่อคุณมี Data Management คุณจะสามารถใช้ บนไซต์นี้ เชื่อมต่อกับข้อมูลได้โดยใช้การเชื่อมต่อแบบเสมือน เมื่อเปิดใช้งาน Tableau Catalog คุณยังสามารถเชื่อมต่อกับฐานข้อมูล ไฟล์ และตารางได้

### เชื่อมต่อกับไฟล์

Tableau รองรับการอัปโหลด Excel, แหล่งข้อมูลแบบข้อความ (.xlsx, .csv, .tsv) และรูปแบบไฟล์เชิงพื้นที่ที่ต้องใช้เพียงไฟล์เดียว (.kml, .geojson, .topojson, .json และ Esri Shapefiles กับฐานข้อมูลภูมิศาสตร์ไฟล์ Esri ที่บรรจุแพ็คเกจรวมกันใน .zip หนึ่ง) โดยตรงในเบราว์เซอร์ของคุณ ในแท็บไฟล์ ของแผงข้อมูลเชื่อมต่อกับข้อมูล ให้เชื่อมต่อกับไฟล์ด้วยการลากและวางลงในฟิลด์ หรือคลิกอัปโหลดจากคอมพิวเตอร์ ขนาดไฟล์สูงสุดที่คุณสามารถอัปโหลดได้คือ 1 GB

### ใช้ตัวเชื่อมต่อ

จากแท็บตัวเชื่อมต่อ คุณสามารถเชื่อมต่อกับข้อมูลที่อยู่ในฐานข้อมูลบนคลาวด์หรือบนเซิร์ฟเวอร์ในองค์กรของคุณได้ คุณต้องระบุข้อมูลการเชื่อมต่อสำหรับการเชื่อมต่อข้อมูลแต่ละรายการที่คุณเชื่อมต่อไว้ ตัวอย่างเช่น สำหรับการเชื่อมต่อข้อมูลส่วนใหญ่ คุณต้องระบุชื่อเซิร์ฟเวอร์และข้อมูลการเข้าสู่ระบบของคุณ

[ตัวเชื่อมต่อที่รองรับ](https://help.tableau.com/current/pro/desktop/th-th/exampleconnections_overview.htm)มีข้อมูลเกี่ยวกับวิธีเชื่อมต่อ Tableau เข้ากับตัวเชื่อมต่อแต่ละประเภทเหล่านี้เพื่อตั้งค่าแหล่งข้อมูลของคุณ หากตัวเชื่อมต่อที่คุณต้องการไม่ปรากฏในแท็บ “ตัวเชื่อมต่อ” คุณสามารถเชื่อมต่อกับข้อมูลผ่าน Tableau Desktop และเผยแพร่แหล่งข้อมูลของคุณไปยัง Tableau Cloud หรือ Tableau Server สำหรับการเขียนเว็บได้ เรียนรู้เพิ่มเติมเกี่ยวกับวิธีการ [เผยแพร่แหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/publish_datasources.htm) ใน Tableau Desktop

เมื่อ Tableau เชื่อมต่อกับข้อมูลของคุณสำเร็จแล้ว หน้าแหล่งข้อมูลจะเปิดขึ้นเพื่อให้คุณเตรียมข้อมูลสำหรับการวิเคราะห์และเริ่มสร้างมุมมองของคุณ หากต้องการเรียนรู้เพิ่มเติม โปรดดู [Creators: เตรียมข้อมูลบนเว็บ](https://help.tableau.com/current/pro/desktop/th-th/creator_data_prep.htm)

#### ตัวเชื่อมต่อ Tableau Server

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Actian Matrix*</p><p>Alibaba AnalyticDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Alibaba MaxCompute‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive</p><p>Amazon Redshift‡</p><p>Apache Drill</p><p>Aster Database*</p><p>Azure Data Lake Storage Gen2‡</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p><p>Dropbox‡</p><p>Esri Connector‡</p><p>Exasol‡</p></td><td><p>Google BigQuery**‡</p><p>Google BigQuery JDBC**‡</p><p>Google Cloud SQL‡</p><p>Google Drive‡</p><p>Impala‡</p><p>Kognito*</p><p>Kyvos‡</p><p>Hortonworks Hadoop Hive</p><p>IBM BigInsights</p><p>IBM DB2‡</p><p>IBM PDA (Netezza)*</p><p>Kyvos‡</p><p>MariaDB‡</p><p>MarkLogic*</p><p>Microsoft Azure SQL Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MonetDB*</p><p>MongoDB&nbsp;BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Progress OpenEdge*</p><p>Presto‡</p><p>Qubole Presto‡</p><p>SAP&nbsp;HANA (สำหรับการเชื่อมต่อแบบเสมือนเท่านั้น)‡</p><p>SAP Sybase ASE*</p><p>SAP Sybase IQ*</p><p>Salesforce‡</p><p>SharePoint Lists‡</p><p>SingleStore (เดิมคือ MemSQL)‡</p><p>Snowflake‡</p><p>Spark&nbsp;SQL‡</p><p>Teradata***‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*ไม่พร้อมใช้งานบนเซิร์ฟเวอร์ Linux

\*\*Google BigQuery ต้องใช้ OAuth เมื่อสร้างแหล่งข้อมูลจากเว็บ ดูข้อมูลเพิ่มเติมเกี่ยวกับวิธีที่ผู้ดูแลเซิร์ฟเวอร์สามารถใช้เพื่อ[ตั้งค่า OAuth สำหรับ Google](https://help.tableau.com/current/server/th-th/config_oauth_google.htm)

\*\*\*ในขณะนี้ การเขียนเว็บ Teradata ไม่รองรับฟังก์ชันการกำหนดช่วงการค้นหา โปรดดูรายละเอียดที่ [Teradata](https://help.tableau.com/current/pro/desktop/th-th/examples_teradata.htm)

‡รองรับการเชื่อมต่อแบบเสมือนหากคุณมี Data Management ดูรายละเอียดได้ที่[เกี่ยวกับการเชื่อมต่อแบบเสมือนและนโยบายข้อมูล](https://help.tableau.com/current/server/th-th/dm_vconn_overview.htm) ในความช่วยเหลือ Tableau Server

#### Tableau Catalog ตัวเชื่อมต่อที่รองรับ

Tableau Catalog รองรับการดำเนินการเชื่อมต่อกับเซตย่อยของตัวเชื่อมต่อข้อมูลที่ Tableau Server รองรับ หากแหล่งข้อมูล ฐานข้อมูล ไฟล์ หรือตารางใดๆ เป็นสีเทา แสดงว่าคุณไม่สามารถเชื่อมต่อจาก Tableau Server ได้ แต่คุณสามารถเชื่อมต่อจากแผงเชื่อมต่อ Tableau Desktop ได้ หากคุณมีสิทธิ์การเชื่อมต่อ

บน Tableau Cloud ให้เลือกจากแท็บต่อไปนี้เพื่อเชื่อมต่อกับข้อมูล: บนไซต์นี้ ไฟล์ ตัวเชื่อมต่อ และ Dashboard Starter

### เชื่อมต่อกับข้อมูลบนไซต์นี้

1. เลือกบนไซต์นี้เพื่อเรียกดูหรือค้นหาแหล่งข้อมูลที่เผยแพร่
2. เลือกฐานข้อมูลใต้ชื่อ แล้วคลิกปุ่มเชื่อมต่อ

**หมายเหตุ:** นอกเหนือจากการเชื่อมต่อกับแหล่งข้อมูลแล้ว เมื่อคุณมี Data Management คุณจะสามารถใช้ บนไซต์นี้ เชื่อมต่อกับข้อมูลได้โดยใช้การเชื่อมต่อแบบเสมือน เมื่อเปิดใช้งาน Tableau Catalog คุณยังสามารถเชื่อมต่อกับฐานข้อมูล ไฟล์ และตารางได้

### เชื่อมต่อกับไฟล์

Tableau รองรับการอัปโหลด Excel หรือแหล่งข้อมูลแบบข้อความ (.xlsx, .csv, .tsv) โดยตรงในเบราว์เซอร์ของคุณ ในแท็บไฟล์ของแผงข้อมูล “เชื่อมต่อกับข้อมูล” ให้เชื่อมต่อกับไฟล์ด้วยการลากและวางลงในฟิลด์ หรือคลิกอัปโหลดจากคอมพิวเตอร์ ขนาดไฟล์สูงสุดที่คุณสามารถอัปโหลดได้คือ 1 GB

### ใช้ตัวเชื่อมต่อ

จากแท็บตัวเชื่อมต่อ คุณสามารถเชื่อมต่อกับข้อมูลที่อยู่ในฐานข้อมูลบนคลาวด์หรือบนเซิร์ฟเวอร์ในองค์กรของคุณได้ คุณต้องระบุข้อมูลการเชื่อมต่อสำหรับการเชื่อมต่อข้อมูลแต่ละรายการที่คุณเชื่อมต่อไว้ ตัวอย่างเช่น สำหรับการเชื่อมต่อข้อมูลส่วนใหญ่ คุณต้องระบุชื่อเซิร์ฟเวอร์และข้อมูลการเข้าสู่ระบบของคุณ

[ตัวเชื่อมต่อที่รองรับ](https://help.tableau.com/current/pro/desktop/th-th/exampleconnections_overview.htm) มีข้อมูลเกี่ยวกับวิธีการเชื่อมต่อ Tableau กับข้อมูลของคุณโดยใช้ตัวเชื่อมต่อ หากตัวเชื่อมต่อที่คุณต้องการไม่ปรากฏในแท็บ “ตัวเชื่อมต่อ” คุณสามารถเชื่อมต่อกับข้อมูลผ่าน Tableau Desktop และเผยแพร่แหล่งข้อมูลของคุณไปยัง Tableau Cloud หรือ Tableau Server สำหรับการเขียนเว็บได้ เรียนรู้เพิ่มเติมเกี่ยวกับวิธีการ [เผยแพร่แหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/publish_datasources.htm) ใน Tableau Desktop

**หมายเหตุ**: หากคุณไม่สามารถเชื่อมต่อกับข้อมูลของคุณจาก Tableau Cloud ได้ ให้ตรวจสอบดูว่าฐานข้อมูลสามารถเข้าถึงได้ในแบบสาธารณะหรือไม่ Tableau Cloud สามารถเชื่อมต่อได้เฉพาะกับข้อมูลที่เข้าถึงได้จากอินเทร์เน็ตสาธารณะ หากข้อมูลของคุณอยู่ในเครือข่ายส่วนตัว คุณจะเชื่อมต่อได้ด้วยการใช้ Tableau Bridge ดูข้อมูลเพิ่มเติมได้ที่ [ผู้เผยแพร่: ใช้ Tableau Bridge เพื่อรักษาข้อมูล Tableau Cloud ให้เป็นปัจจุบัน](https://help.tableau.com/current/online/th-th/qs_refresh_local_data.htm)

#### ตัวเชื่อมต่อ Tableau Cloud

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive</p><p>Amazon Redshift‡</p><p>Apache Drill</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics (เข้ากันได้กับ SQL Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri Connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (เข้ากันได้กับ MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA (สำหรับการเชื่อมต่อแบบเสมือนเท่านั้น)‡</p><p>SharePoint Lists‡</p><p>SingleStore (เดิมคือ MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการใช้มาตรฐาน OAuth 2.0 สำหรับการเชื่อมต่อ Google BigQuery, OneDrive และ Dropbox ในTableau Cloud โปรดดู [การเชื่อมต่อ OAuth](https://help.tableau.com/current/online/th-th/protected_auth.htm)

\*\*ในขณะนี้ การเขียนเว็บ Teradata ไม่รองรับฟังก์ชันการกำหนดช่วงการค้นหา โปรดดูรายละเอียดที่ [Teradata](https://help.tableau.com/current/pro/desktop/th-th/examples_teradata.htm)

‡รองรับการเชื่อมต่อแบบเสมือนหากคุณมี Data Management ดูรายละเอียดได้ที่[เกี่ยวกับการเชื่อมต่อแบบเสมือนและนโยบายข้อมูล](https://help.tableau.com/current/online/th-th/dm_vconn_overview.htm) ในความช่วยเหลือ Tableau Cloud

§Tableau Cloud ไม่รองรับ SSL โดยใช้ Google Cloud SQL

#### ตัวเชื่อมต่อที่รองรับ Tableau Catalog

Tableau Catalog รองรับการดำเนินการเชื่อมต่อกับเซตย่อยของตัวเชื่อมต่อข้อมูลที่ Tableau Cloud รองรับ หากแหล่งข้อมูล ฐานข้อมูล ไฟล์ หรือตารางใดๆ เป็นสีเทา แสดงว่าคุณไม่สามารถเชื่อมต่อจาก Tableau Cloud ได้ แต่คุณสามารถเชื่อมต่อจากแผงเชื่อมต่อ Tableau Desktop ได้ หากคุณมีสิทธิ์การเชื่อมต่อ

### ใช้ Dashboard Starter

บน Tableau Cloud คุณสามารถเขียนและวิเคราะห์ข้อมูลจาก LinkedIn Sales Navigator, Oracle Eloqua, Salesforce, ServiceNow ITSM และ QuickBooks Online ได้โดยใช้ Dashboard Starter บนแท็บ Dashboard Starter จากรายชื่อการออกแบบที่สร้างไว้ล่วงหน้า เลือกตัวเลือกหนึ่ง แล้วคลิกใช้แดชบอร์ด ดูรายละเอียดได้ที่[Dashboard Starter สำหรับแหล่งข้อมูลบนคลาวด์](https://help.tableau.com/current/pro/desktop/th-th/starters.htm)

### การเขียนเว็บด้วย Tableau Bridge

เมื่อเขียนมุมมองข้อมูลหรือทํางานโดยตรงบนเว็บภายใน Tableau Cloud Tableau Bridge จะให้การสนับสนุนการค้นหาเต็มรูปแบบสําหรับฐานข้อมูลและสภาพแวดล้อมข้อมูลบนคลาวด์ที่หลากหลาย:

- **ตัวเชื่อมต่อที่มีชื่อ**: คุณสามารถสร้างการเชื่อมต่อข้อมูลใหม่ล่าสุดได้โดยตรงในระหว่างเซสชันการเขียนเว็บสําหรับตัวเชื่อมต่อที่มีชื่อที่รองรับซึ่งจะแสดงในแผงการเชื่อมต่อ Tableau Cloud
- **ตัวเชื่อมต่อที่ไม่มีชื่อ/ทั่วไป**: การเขียนเว็บเข้ากันได้อย่างสมบูรณ์กับตัวเชื่อมต่อฐานข้อมูลที่ไม่มีชื่อบางตัวเมื่อแก้ไขเนื้อหาที่ชี้ไปยังสถาปัตยกรรม Bridge ที่ใช้งานได้และมีการสนับสนุนจาก Bridge อยู่แล้ว ซึ่งรวมถึง:
    
    - ตัวเลือกแก้ไขแหล่งข้อมูลอาจไม่พร้อมใช้งานสำหรับตัวเชื่อมต่อที่ไม่ระบุชื่อทั้งหมด
    - การแก้ไขแหล่งข้อมูลแบบฝังภายในเวิร์กบุ๊กระบบคลาวด์ที่มีอยู่และใช้งานได้

Tableau ไม่รองรับการแก้ไขแหล่งข้อมูลที่เผยแพร่ผ่านการเขียนเว็บในทุกสถานการณ์ ข้อจำกัดมีดังนี้

- ตัวเลือก**แก้ไขแหล่งข้อมูล**อาจไม่พร้อมใช้งานสำหรับแหล่งข้อมูลที่เผยแพร่ซึ่งใช้ตัวเชื่อมต่อแบบไม่ระบุชื่อ (ทั่วไป) ปุ่มจะปรากฏเป็นสีเทา
- ขณะนี้ยังไม่รองรับการแก้ไขแหล่งข้อมูลที่เผยแพร่แบบสดซึ่งมีการเชื่อมต่อหลายรายการไปยังแหล่งข้อมูล Bridge และจะส่งผลให้เกิดข้อผิดพลาด

หากต้องการข้อมูลเพิ่มเติม โปรดดู[ความสามารถในการเชื่อมต่อกับ Bridge](https://help.tableau.com/current/online/th-th/to_sync_local_data.htm)

เลือกจากแท็บต่อไปนี้เพื่อเชื่อมต่อกับข้อมูล: บน Tableau Public, ไฟล์ และตัวเชื่อมต่อ

### เชื่อมต่อกับข้อมูลใน Tableau Public

1. เลือกบน Tableau Public เพื่อเรียกดูหรือค้นหาแหล่งข้อมูลที่เผยแพร่
2. บนแหล่งข้อมูล ให้คลิกที่ปุ่มเชื่อมต่อ

### เชื่อมต่อกับไฟล์

Tableau รองรับการอัปโหลด Excel หรือแหล่งข้อมูลแบบข้อความ (.xlsx, .csv, .tsv) โดยตรงในเบราว์เซอร์ของคุณ ในแท็บไฟล์ของแผงข้อมูล “เชื่อมต่อกับข้อมูล” ให้เชื่อมต่อกับไฟล์ด้วยการลากและวางลงในฟิลด์ หรือคลิกอัปโหลดจากคอมพิวเตอร์ ขนาดไฟล์สูงสุดที่คุณสามารถอัปโหลดได้คือ 1 GB

หากคุณไม่มีชุดข้อมูล แนะนำให้ดู[ชุดข้อมูลตัวอย่าง](https://public.tableau.com/th-th/s/resources?qt-overview_resources=1#qt-overview_resources)บนเว็บไซต์ Tableau Public

### ใช้ตัวเชื่อมต่อ

จากแท็บตัวเชื่อมต่อ คุณสามารถเชื่อมต่อกับข้อมูลที่อยู่ในฐานข้อมูลบนคลาวด์ได้ คุณต้องระบุข้อมูลการเชื่อมต่อสำหรับการเชื่อมต่อข้อมูลแต่ละรายการที่คุณเชื่อมต่อไว้ ตัวอย่างเช่น สำหรับการเชื่อมต่อข้อมูลส่วนใหญ่ คุณต้องระบุข้อมูลการเข้าสู่ระบบของคุณ

[ตัวเชื่อมต่อที่รองรับ](https://help.tableau.com/current/pro/desktop/th-th/exampleconnections_overview.htm) มีข้อมูลเกี่ยวกับวิธีการเชื่อมต่อ Tableau กับข้อมูลของคุณโดยใช้ตัวเชื่อมต่อ หากตัวเชื่อมต่อที่คุณต้องการไม่ปรากฏในแท็บ “ตัวเชื่อมต่อ” คุณสามารถเชื่อมต่อกับข้อมูลผ่าน Tableau Desktop และสร้างการแยกข้อมูลได้

**หมายเหตุ**: หากคุณไม่สามารถเชื่อมต่อกับข้อมูลของคุณจาก Tableau Public ได้ ให้ตรวจสอบดูว่าฐานข้อมูลสามารถเข้าถึงได้ในแบบสาธารณะหรือไม่ Tableau Public สามารถเชื่อมต่อได้เฉพาะกับข้อมูลที่เข้าถึงได้จากอินเทร์เน็ตสาธารณะ

#### ตัวเชื่อมต่อ Tableau Public

<table style="width: 100%;"><colgroup><col></colgroup><tbody><tr><td><p>Google ไดรฟ์</p><p>OData</p></td></tr></tbody></table>

## หลังจากที่เชื่อมต่อแล้ว

เมื่อ Tableau เชื่อมต่อกับข้อมูลของคุณแล้ว หน้าแหล่งข้อมูลจะเปิดขึ้นเพื่อให้คุณเตรียมข้อมูลสำหรับการวิเคราะห์และเริ่มสร้างมุมมองของคุณ หากต้องการเรียนรู้เพิ่มเติม โปรดดู [Creators: เตรียมข้อมูลบนเว็บ](https://help.tableau.com/current/pro/desktop/th-th/creator_data_prep.htm)

## รักษาข้อมูลให้เป็นปัจจุบันเสมอในการเขียนเว็บ

**อัปเดตไฟล์ที่อัปโหลดไว้ใน Tableau Cloud หรือ Tableau Server**: หากคุณอัปโหลดไฟล์หนึ่ง (Excel หรือข้อความ) ด้วยตัวคุณเองเพื่อใช้ในการเขียนเว็บ Tableau จะไม่สามารถรีเฟรชไฟล์ดังกล่าวแบบอัตโนมัติได้ หากต้องการอัปเดตข้อมูลของคุณ ให้เลือก “แก้ไขการเชื่อมต่อ” เพื่ออัปโหลดเวอร์ชันใหม่ของไฟล์ดังกล่าว

ใน Tableau Public ให้ไปที่การแสดงเป็นภาพของคุณ แล้วคลิกขอการอัปเดต นอกจากนี้ คุณสามารถรักษาข้อมูลของคุณให้เป็นปัจจุบันเสมอได้ด้วยการเลือก “ซิงค์ข้อมูลอยู่เสมอ” ใน Tableau Desktop Public Edition

**อัปเดตแหล่งข้อมูลที่เผยแพร่แบบไฟล์ใน Tableau Cloud**: หากคุณมีแหล่งข้อมูลที่เผยแพร่อยู่ใน Tableau Cloud (เผยแพร่ผ่าน Tableau Desktop) ที่ใช้ข้อมูลแบบไฟล์ คุณสามารถรักษาข้อมูลนั้นให้เป็นปัจจุบันเสมอได้โดยใช้ Tableau Bridge หากต้องการข้อมูลเพิ่มเติม โปรดดู [ขยายตัวเลือกความใหม่ของข้อมูลโดยใช้ Tableau Bridge](https://help.tableau.com/current/online/th-th/to_sync_local_data.htm)

ไม่รองรับการแก้ไขแหล่งข้อมูลที่เผยแพร่ผ่านการเขียนเว็บในทุกสถานการณ์ ข้อจำกัดมีดังนี้

- ตัวเลือกแก้ไขแหล่งข้อมูลไม่พร้อมใช้งานสำหรับแหล่งข้อมูลที่เผยแพร่ซึ่งใช้ตัวเชื่อมต่อแบบไม่ระบุชื่อ (ทั่วไป) ปุ่มอาจปรากฏเป็นสีเทา
- การแก้ไข PDS แบบสด ไม่ว่าจะสร้างผ่านการเขียนเว็บหรือเผยแพร่จาก Tableau Desktop ก็อาจส่งผลให้เกิดข้อผิดพลาดในการเชื่อมต่อ Tableau Cloud อาจพยายามเชื่อมต่อโดยตรงกับฐานข้อมูลแทนการกำหนดเส้นทางผ่าน Bridge ซึ่งจะทำให้คำขอล้มเหลว
- ขณะนี้ยังไม่รองรับการแก้ไข PDS แบบสดที่มีการเชื่อมต่อหลายรายการไปยังแหล่งข้อมูล Bridge และจะส่งผลให้เกิดข้อผิดพลาด

การทำความเข้าใจข้อผิดพลาดในการเขียนเว็บด้วย Bridge

ข้อความแสดงข้อผิดพลาดที่แสดงขึ้นในการเขียนเว็บที่ล้มเหลวอาจไม่บ่งบอกถึงปัญหาที่เกี่ยวข้องกับ Bridge อย่างชัดเจน สถานการณ์ทั่วไปและความหมาย:

- ข้อผิดพลาดการหมดเวลาของเครือข่ายหรือการเข้าสู่ระบบ (เช่น “เกิดข้อผิดพลาดเกี่ยวกับเครือข่ายหรืออินสแตนซ์เฉพาะ” หรือ “การเข้าสู่ระบบหมดอายุ”) สามารถบ่งชี้ว่า Tableau Cloud กลับไปใช้การดำเนินการเชื่อมต่อโดยตรงแทนการกำหนดเส้นทางผ่าน Bridge ตรวจสอบว่าไคลเอ็นต์ Bridge ของคุณเชื่อมต่อและได้รับการกำหนดให้กับพูลที่ถูกต้อง
- ข้อผิดพลาด NO\_POOLED\_AGENTS\_ASSIGNED\_NAMED\_POOL บ่งชี้ว่าไม่มีการกำหนดเอเจนต์ Bridge ให้กับพูลที่มีชื่อซึ่งกำหนดค่าไว้สำหรับไซต์ของคุณ กำหนดไคลเอ็นต์ Bridge ที่ใช้งานอยู่เพื่อแก้ไขปัญหานี้
- หากปุ่ม “แก้ไขแหล่งข้อมูล” เป็นสีเทา แสดงว่าแหล่งข้อมูลใช้ตัวเชื่อมต่อที่ไม่มีชื่อซึ่งปัจจุบันไม่รองรับการแก้ไขผ่านการเขียนเว็บ