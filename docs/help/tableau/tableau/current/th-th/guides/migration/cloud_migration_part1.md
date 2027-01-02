---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1b189df8b0c88ff9eff09ae8e71d68352c031e72fedf7b733fdf19f9b53f6ea6
title: วางแผนการย้ายข้อมูลของคุณ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/guides/migration/cloud_migration_part1.md
canonical_url: https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part1.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6124cc43f73e1c11f060ff8c6e7f5e9f7cf21366fd6dc4a6559ebf840a9f33ab
description: คุณอยู่ในคู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud คู่มือนี้อธิบายวิธีการย้ายการปรับใช้ Tableau Server ด้วยตนเองโดยมีผู้ใช้น้อยกว่า 100 คนไปยัง Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# วางแผนการย้ายข้อมูลของคุณ

คุณอยู่ใน[คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm) คู่มือนี้อธิบายวิธีการย้ายการปรับใช้ Tableau Server ด้วยตนเองโดยมีผู้ใช้น้อยกว่า 100 คนไปยัง Tableau Cloud

หัวข้อนี้จะแนะนำคุณเกี่ยวกับงานการวางแผนที่สำคัญสองรายการที่คุณควรทำให้เสร็จก่อนย้ายข้อมูล ซึ่งได้แก่ กลยุทธ์การเชื่อมต่อข้อมูลและการสร้างกลไกการตรวจสอบสิทธิ์ของคุณ คุณสามารถดูรายการสรุปความแตกต่างของฟีเจอร์ได้ในหัวข้อความช่วยเหลือของ Tableau Server _ข้อควรพิจารณาทางเทคนิคสำหรับการย้ายจาก Tableau Server ไปยัง Tableau Cloud_ ([Windows](https://help.tableau.com/current/server/th-th/migrate_server_to_cloud_overview.htm) | [Linux](https://help.tableau.com/current/server-linux/th-th/migrate_server_to_cloud_overview.htm)) เรียกใช้[การประเมินความพร้อมทางเทคนิคของการย้ายข้อมูลของ Tableau Cloud](https://exchange.tableau.com/products/921) เพื่อทำความเข้าใจว่ามีกรณีการใช้งานใดบ้างที่อาจจำเป็นต้องปรับเปลี่ยนก่อนที่จะย้ายไปยัง Tableau Cloud

## เรียนรู้เกี่ยวกับ Tableau Cloud

หากคุณเป็นผู้ใช้ใหม่สำหรับ Tableau Cloud เราขอแนะนำให้คุณเรียนรู้เพิ่มเติมเกี่ยวกับแพลตฟอร์มด้วยการลงชื่อสมัคร[หลักสูตรแบบเรียนรู้ด้วยตนเอง](https://www.tableau.com/th-th/learn/training/elearning)ทางออนไลน์ หลักสูตรเหล่านี้สามารถใช้เป็นข้อมูลเบื้องต้นเกี่ยวกับ Tableau Cloud และจะให้บริบทแก่คุณเมื่อคุณวางแผนย้ายข้อมูล

หากคุณคุ้นเคยกับการดูแลระบบ Tableau Server ในปัจจุบัน คุณจะพบว่าทาสก์จำนวนมากส่วนใหญ่ของคุณเหมือนกันใน Tableau Cloud ด้วยการย้ายไปที่ Tableau Cloud ทาสก์ที่เกี่ยวข้องกับการปรับใช้และการจัดการซอฟต์แวร์จะได้รับการจัดการโดย Tableau เป็นบริการที่มีการจัดการ คุณสามารถให้เราทำการอัปเกรดได้ ไปที่โพสต์บล็อก[ฉันควรย้ายการวิเคราะห์ของฉันไปยัง Tableau Cloud หรือไม่](https://www.tableau.com/th-th/blog/should-i-move-my-analytics-cloud)สำหรับรายละเอียดเพิ่มเติม ด้วย Tableau Cloud คุณจะสามารถมุ่งเน้นกับประสิทธิภาพการทำงานได้มากขึ้นเพื่อให้แน่ใจว่าได้รับการเชื่อมต่อข้อมูลที่ราบรื่น โดยจัดเตรียมแนวทางปฏิบัติที่ดีที่สุดให้กับผู้ใช้และพัฒนาชุมชนการวิเคราะห์ หากต้องการรายละเอียดเพิ่มเติมเกี่ยวกับการจัดการไซต์ Tableau Cloud รวมถึงแหล่งข้อมูลมากมายเพื่อให้คุณเริ่มต้นใช้งานในฐานะผู้ดูแล โปรดไปที่หน้า[ผู้ดูแลไซต์ Tableau Cloud](https://www.tableau.com/th-th/learn/get-started/online-admin)

## การวางแผนกลยุทธ์ข้อมูลของคุณสำหรับ Tableau Cloud

Tableau Cloud สามารถเชื่อมต่อกับแหล่งข้อมูลต่างๆ แต่คุณจำเป็นต้องพัฒนาแผนการเชื่อมต่อข้อมูลก่อนที่จะเริ่มทำการย้ายข้อมูล ในส่วนนี้ เราจะแนะนำคุณเกี่ยวกับวิธีที่ดีที่สุดในการดำเนินการเช่นนั้น และเราจะอธิบายสองวิธีการที่ Tableau Cloud เชื่อมต่อกับข้อมูล

เป้าหมาย ณ จุดนี้คือการตรวจสอบว่าคุณมีคุณสมบัติตรงตามข้อกำหนดด้านข้อมูลปัจจุบันของคุณหลังจากที่คุณย้ายข้อมูลไปยัง Tableau Cloud

### การจัดระเบียบระบบ: คุณยังต้องการใช้เนื้อหาอยู่หรือไม่

ก่อนที่คุณจะเริ่มประเมินข้อมูลประเภทต่างๆ และวิธีการย้ายแหล่งข้อมูล เวิร์กบุ๊ก และโปรเจกต์ทั้งหมดไปยัง Tableau Cloud เราขอแนะนำให้คุณใช้การย้ายข้อมูลนี้เป็นโอกาสในการจัดระเบียบระบบ องค์กรส่วนใหญ่ที่ใช้งาน Tableau Server เป็นเวลามากกว่าหนึ่งปีหรือสองปีจะรวบรวมเนื้อหาเก่าบางส่วน ทั้งเวิร์กบุ๊ก แหล่งข้อมูล โปรเจกต์ และโฟลว์ เราขอแนะนำให้ทำตามขั้นตอนเหล่านี้ก่อนที่จะย้ายข้อมูล:

- คุณสามารถใช้มุมมองผู้ดูแล_เนื้อหาเก่า_ ([Windows](https://help.tableau.com/current/server/th-th/adminview-stale-content.htm) | [Linux](https://help.tableau.com/current/server-linux/th-th/adminview-stale-content.htm)) ใน Tableau Server เพื่อระบุเนื้อหาที่ไม่ได้ใช้งานแล้ว โดยปกติแล้ว การย้ายเนื้อหาเก่าที่จัดเก็บไว้ไปยัง Tableau Cloud นั้นไม่สมเหตุสมผล ให้ปล่อยทิ้งไว้!
- เช่นเดียวกับองค์กรส่วนใหญ่ที่ใช้งาน Tableau Server มาระยะหนึ่ง ลำดับชั้นของเนื้อหาและโครงสร้างสิทธิ์อาจ "พัฒนา" ไปเองและอาจไม่ค่อยเป็นระบบระเบียบ ขณะที่คุณวางแผนย้ายข้อมูล ให้พัฒนากลยุทธ์ที่จะเพิ่มประสิทธิภาพให้กับโปรเจกต์ กลุ่ม และโครงสร้างสิทธิ์ในไซต์ Tableau Cloud ใหม่ของคุณ
- หากคุณเป็นลูกค้าของ Tableau Data Management ให้ใช้เครื่องมือเพื่อจัดการการล้าง การรวม และการประมวลผลข้อมูลสำหรับการย้ายที่รอดำเนินการ

### เพิ่มประสิทธิภาพของแดชบอร์ด

เมื่อพูดถึงประสิทธิภาพ กฎเกณฑ์ที่ดีก็คือหากแดชบอร์ดของคุณทำงานช้าบน Tableau Server แดชบอร์ดของคุณก็อาจทำงานช้าบน Tableau Cloud ด้วยเช่นกัน ก่อนที่คุณจะทำการโยกย้าย ให้แก้ไขปัญหาด้านประสิทธิภาพของแดชบอร์ดโดยใช้ขั้นตอนใน[เพิ่มประสิทธิภาพของเวิร์กบุ๊ก](https://help.tableau.com/current/pro/desktop/th-th/performance_tips.htm) การปรับเปลี่ยนก่อนการย้ายจะช่วยให้คุณได้รับประสิทธิภาพที่ดียิ่งขึ้นบน Tableau Cloud

### สร้างรายการและสร้างกลยุทธ์แหล่งข้อมูล

หลังจากที่ล้างข้อมูลเนื้อหาที่มีอยู่แล้ว ก็ถึงเวลารวบรวมแหล่งข้อมูลของคุณ เป้าหมายในการดำเนินการครั้งนี้คือการกำหนดวิธีที่คุณจะสนับสนุนผู้ใช้ในองค์กรของคุณด้วยแหล่งข้อมูลที่ผู้ใช้กำลังใช้อยู่

สำหรับแต่ละแหล่งข้อมูล:

- ตรวจสอบกับตารางตัวเชื่อมต่อ Tableau Cloud ในส่วนต่อไปนี้ หากรองรับ คุณจะมีเส้นทางตรงไปข้างหน้า หากไม่มีในตาราง
- ตรวจสอบกับ[การเชื่อมต่อกับ Bridge](https://help.tableau.com/current/online/th-th/to_sync_local_data.htm) เพื่อตรวจสอบว่า Tableau Bridge รองรับประเภทข้อมูลของคุณหรือไม่
- หากแหล่งข้อมูลเป็นไฟล์แบบคงที่ Tableau Cloud รองรับการอัปโหลดแหล่งข้อมูลจาก Excel หรือแบบข้อความ (.xlsx, .csv, .tsv) โดยตรงจากเบราว์เซอร์หรือ Tableau Desktop ขนาดไฟล์สูงสุดที่คุณสามารถอัปโหลดได้คือ 1 GB ผู้ใช้ของคุณมีแนวโน้มที่จะเชื่อมต่อกับไฟล์ประเภทนี้ในไดเรกทอรีทั่วไปที่ใช้ร่วมกันมากขึ้น ในกรณีนี้ คุณสามารถอัปโหลดไฟล์เหล่านี้ไปยังพื้นที่คลาวด์สาธารณะ เช่น Google ไดรฟ์, Dropbox หรือ OneDrive เป็นต้น หรือใช้ Bridge ก็ได้ คุณ (หรือผู้ใช้ของคุณ) สามารถกำหนดค่า Tableau Cloud เพื่อเชื่อมต่อกับพื้นที่เหล่านี้สำหรับการเชื่อมต่อข้อมูลแบบสด
- เรียกใช้[การประเมินความพร้อมทางเทคนิคของการย้ายข้อมูลของ Tableau Cloud](https://exchange.tableau.com/products/921) เพื่อทำความเข้าใจว่ามีกรณีการใช้งานใดบ้างที่อาจจำเป็นต้องปรับเปลี่ยนก่อนที่จะย้ายไปยัง Tableau Cloud

#### ตัวเชื่อมต่อ Tableau Cloud ที่รองรับ

รองรับตัวเชื่อมต่อต่อไปนี้ใน Tableau Cloud

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive</p><p>Amazon Redshift‡</p><p>Apache Drill</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics (เข้ากันได้กับ SQL Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri Connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (เข้ากันได้กับ MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA (สำหรับการเชื่อมต่อแบบเสมือนเท่านั้น)‡</p><p>SharePoint Lists‡</p><p>SingleStore (เดิมคือ MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>

\*หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการใช้มาตรฐาน OAuth 2.0 สำหรับการเชื่อมต่อ Google BigQuery, OneDrive และ Dropbox ในTableau Cloud โปรดดู [การเชื่อมต่อ OAuth](https://help.tableau.com/current/online/th-th/protected_auth.htm)

\*\*ในขณะนี้ การเขียนเว็บ Teradata ไม่รองรับฟังก์ชันการกำหนดช่วงการค้นหา โปรดดูรายละเอียดที่ [Teradata](https://help.tableau.com/current/pro/desktop/th-th/examples_teradata.htm)

‡รองรับการเชื่อมต่อแบบเสมือนหากคุณมี Data Management ดูรายละเอียดได้ที่[เกี่ยวกับการเชื่อมต่อแบบเสมือนและนโยบายข้อมูล](https://help.tableau.com/current/online/th-th/dm_vconn_overview.htm) ในความช่วยเหลือ Tableau Cloud

§Tableau Cloud ไม่รองรับ SSL โดยใช้ Google Cloud SQL

## บัญชีผู้ใช้และการตรวจสอบสิทธิ์

ขั้นตอนที่สองในการวางแผนที่จำเป็นคือการระบุกลไกการตรวจสอบสิทธิ์ที่คุณต้องการใช้สำหรับผู้ใช้ Tableau Cloud

บัญชีผู้ใช้เริ่มต้นบน Tableau Cloud เรียกว่า TableauID TableauID กำหนดให้มีการตรวจสอบสิทธิ์หลายปัจจัย (MFA) เพื่อให้แน่ใจว่าสามารถเข้าถึง Tableau Cloud ได้อย่างปลอดภัย โปรดดู[เกี่ยวกับการตรวจสอบสิทธิ์หลายปัจจัยและ Tableau Cloud](https://help.tableau.com/current/online/th-th/security_auth.htm#mfa_requirement) ในเอกสาร Tableau Cloud

หากองค์กรของคุณใช้ผู้ให้บริการข้อมูลประจำตัว (IdP) เพื่อเปิดใช้งานการตรวจสอบสิทธิ์ คุณอาจใช้ผู้ให้บริการดังกล่าวสำหรับ Tableau Cloud ได้ เรารองรับการตรวจสอบสิทธิ์ของ Salesforce และ Google OpenID ภายในระบบ คุณยังสามารถกำหนดค่า SAML สำหรับ Azure, Okta, OneLogin, AD FS, PingOne หรือ IdP ใดๆ ที่รองรับการตรวจสอบสิทธิ์ SAML 2.0 มาตรฐานได้ด้วย

ก่อนดำเนินการต่อ โปรดตรวจสอบตัวเลือก[การตรวจสอบสิทธิ์](https://help.tableau.com/current/online/th-th/security_auth.htm)ของ Tableau Cloud เพื่อพัฒนาแผน

หากองค์กรของคุณจัดการข้อมูลประจำตัวด้วย Azure AD, Okta หรือ OneLogin คุณจะสามารถจัดสรรผู้ใช้และกลุ่มใน Tableau Cloud ได้โดยอัตโนมัติ โปรดดู[จัดสรรผู้ใช้โดยอัตโนมัติและการซิงโครไนซ์กลุ่มผ่านผู้ให้บริการข้อมูลเข้าสู่ระบบภายนอก](https://help.tableau.com/current/online/th-th/scim_config_online.htm)

## เวิร์กโฟลว์การย้ายข้อมูล

คู่มือนี้จัดทำขึ้นตามกระบวนการทีละขั้นตอนสำหรับการย้ายข้อมูลไปยัง Tableau Cloud:

1. **คุณอยู่ที่นี่**: วางแผนการย้ายข้อมูลของคุณ
2. [สร้างและกำหนดค่าไซต์ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part2.htm)
3. [ย้ายการเชื่อมต่อแบบเสมือน](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part2-5.htm)
4. [ย้ายแหล่งข้อมูล เวิร์กบุ๊ก และโฟลว์ของ Prep ไปยัง Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part3.htm)
5. [สร้างกำหนดเวลารีเฟรชใหม่สำหรับ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part4.htm)
6. [กำหนดค่าสิทธิ์และการเข้าถึงเนื้อหาสำหรับผู้ใช้ที่ถูกย้าย](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part5.htm)
7. [เพิ่มผู้ใช้ที่เหลือไปยัง Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part6.htm)
8. [รายการตรวจสอบการย้ายผู้ใช้ปลายทาง](https://help.tableau.com/current/guides/migration/th-th/cloud_migration_part7.htm)