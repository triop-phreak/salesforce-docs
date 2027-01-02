---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 21796d88dd2c60ab4a508599db9dadc5783e605ab21b27e014c56c981011f092
title: ข้อควรพิจารณาทางเทคนิคสำหรับการย้ายข้อมูลจาก Tableau Server ไปยัง Tableau Cloud
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/migrate_server_to_cloud_overview.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/migrate_server_to_cloud_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c13bfb1fead4efe05fc6dc66ddee845a61697f71cb65fb022f9cca9d78ad779e
description: Understand technical considerations for migrating from Tableau Server to Tableau Cloud.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ข้อควรพิจารณาทางเทคนิคสำหรับการย้ายข้อมูลจาก Tableau Server ไปยัง Tableau Cloud

หัวข้อนี้ครอบคลุมถึงข้อควรพิจารณาทางเทคนิคส่วนใหญ่ที่อาจเกิดขึ้นระหว่างการย้ายข้อมูลจาก Tableau Server ไปยัง Tableau Cloud ซึ่งจัดทำขึ้นสำหรับผู้ดูแลที่จัดการ Tableau Server ในขณะนี้ และผู้ที่กำลังพิจารณาที่จะย้ายไปยัง Tableau Cloud เราขอแนะนำให้คุณตรวจสอบหัวข้อนี้เป็นขั้นตอนหลักในแผนการย้ายของคุณ นอกจากนี้ ให้ทำงานร่วมกับทีมบัญชีของคุณเพื่อทำความเข้าใจว่าการย้ายเหมาะสมกับองค์กรของคุณหรือไม่

หัวข้อนี้สะท้อนถึงความสามารถของผลิตภัณฑ์ใน Tableau Server 2023.3

หากต้องการข้อมูลเพิ่มเติมและเริ่มต้นการย้ายไปยัง Tableau Cloud โปรดไปที่เว็บไซต์[การย้ายของ Tableau Cloud](https://www.tableau.com/th-th/solutions/tableau-migration) บน Tableau.com

## ข้อมูลสรุปทั่วไป

หัวข้อนี้แบ่งออกเป็นสี่ส่วนหลักที่ผู้ดูแล Tableau คุ้นเคย ตารางต่อไปนี้แสดงการเปรียบเทียบฟีเจอร์โดยสรุประหว่าง Tableau Cloud และ Tableau Server สำหรับแต่ละส่วนหลัก หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับฟีเจอร์ดังกล่าว โปรดดูส่วนที่เกี่ยวข้องภายหลังในหัวข้อนี้

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">การรักษาความปลอดภัย การดูแลระบบ และการกำกับดูแล</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>การปฏิบัติตามข้อกำหนด</td><td>ดูพอร์ทัล<a href="https://compliance.salesforce.com/en" target="_blank">การปฏิบัติตามข้อกำหนดของ Salesforce</a> สิทธิ์เข้าถึงเว็บไซต์นี้อาจต้องได้รับสิทธิ์จากผู้จัดการบัญชีของคุณ</td><td>จัดการโดยลูกค้า</td></tr><tr><td>โฮสติ้งและการอัปเกรด</td><td>จัดการโดย Tableau</td><td>จัดการโดยลูกค้า</td></tr><tr><td>การดูแลระบบระดับไซต์</td><td>ค่าเริ่มต้นของไซต์เดียว</td><td>จัดการโดยลูกค้า</td></tr><tr><td>ข้อมูลการวัดและส่งข้อมูลทางไกล</td><td>จำกัด</td><td>จัดการโดยลูกค้า</td></tr><tr><td>ข้อมูลความสามารถในการสังเกต</td><td><a href="https://help.tableau.com/current/online/th-th/adminview_insights.htm" target="_blank">ข้อมูลเชิงลึกของผู้ดูแล</a>พร้อมด้วย<a href="https://help.tableau.com/current/online/th-th/activity_log_overview.htm" target="_blank">บันทึกกิจกรรม</a></td><td>จัดการโดยลูกค้าที่มีสิทธิ์เข้าถึงพื้นที่เก็บและ<a href="https://help.tableau.com/current/server/th-th/activity_log_overview.htm" target="_blank">บันทึกกิจกรรม</a></td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">การเชื่อมต่อข้อมูล</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>ไฟล์</td><td>รองรับ</td><td>รองรับ</td></tr><tr><td>แอปพลิเคชันและฐานข้อมูล</td><td>รองรับโดยมีข้อจำกัดเฉพาะฐานข้อมูล</td><td>รองรับ</td></tr><tr><td>การเชื่อมต่อที่กำหนดเอง</td><td>การรองรับแบบจำกัด</td><td>รองรับ</td></tr><tr><td>แหล่งข้อมูลคิวบ์</td><td>ไม่รองรับ</td><td>รองรับ</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">การจัดการผู้ใช้และการให้สิทธิ์อนุญาต</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>การให้สิทธิ์อนุญาต</td><td><p>ภายใน: ตามบทบาท</p><p>ภายนอก: ตามบทบาทและการใช้งาน</p></td><td><p>ภายใน: ตามบทบาทและแกนประมวลผล</p><p>ภายนอก: ตามบทบาทและแกนประมวลผล</p></td></tr><tr><td>SSO</td><td>รองรับ</td><td>รองรับ</td></tr><tr><td>Active Directory, Kerberos, ไดเรกทอรี LDAP</td><td>ไม่รองรับ</td><td>รองรับ</td></tr><tr><td>การจัดการผู้ใช้และกลุ่มอัตโนมัติ</td><td>Okta, OneLogin, Azure AD และ <a href="https://github.com/tableau/TabProvision" target="_blank">การใช้เครื่องมือที่กำหนดเอง</a></td><td>Active Directory, LDAP</td></tr></tbody></table>

<table style="width: 100%;" class="simple-table"><colgroup><col style="width: 34%;"><col style="width: 33%;"><col style="width: 33%;"></colgroup><tbody><tr><th colspan="3">ความสามารถในการขยายและการผสานรวมระบบภายนอก</th></tr><tr><td>&nbsp;</td><th>Tableau Cloud</th><th>Tableau Server</th></tr><tr><td>การใช้เครื่องมืออัตโนมัติผ่าน API</td><td>รองรับ</td><td>รองรับ</td></tr><tr><td>การผสานรวม R และ Python</td><td>รองรับ</td><td>รองรับ</td></tr><tr><td>การฝัง</td><td>รองรับ</td><td>รองรับ</td></tr><tr><td>การปรับแต่ง</td><td>การรองรับแบบจำกัด</td><td>รองรับ</td></tr></tbody></table>

## การรักษาความปลอดภัย การดูแลระบบ และการกำกับดูแล

### การรักษาความปลอดภัยและการปฏิบัติตามข้อกำหนด

ตรวจสอบว่าการรับรองความปลอดภัยของ Tableau Cloud ตรงตามข้อกำหนดขององค์กรของคุณ Tableau Cloud เป็นไปตามมาตรฐาน ISO 27001/27017/27018 และ SOC 2/3 และปฏิบัติตามข้อกำหนดความเป็นส่วนตัวของข้อมูล เช่น ข้อกำหนดที่ระบุไว้ใน GDPR หากต้องการดูรายการรับรองที่สมบูรณ์และเป็นปัจจุบัน โปรดไปที่พอร์ทัล[การปฏิบัติตามข้อกำหนดของ Salesforce](https://compliance.salesforce.com/en) สิทธิ์เข้าถึงเว็บไซต์นี้อาจต้องได้รับสิทธิ์จากผู้จัดการบัญชีของคุณ

นอกจากนี้ Tableau Cloud และ Salesforce ยังปฏิบัติตามมาตรฐานที่เข้มงวดที่สุดสำหรับความปลอดภัยและความเป็นส่วนตัวของข้อมูลระดับภูมิภาค ข้อมูลลูกค้าจะไม่ออกจากภูมิภาคที่โฮสต์อยู่ Salesforce ใช้โมเดลความรับผิดชอบร่วมกัน สำหรับโมเดลนี้ เราทำงานร่วมกับคุณเพื่อให้แน่ใจว่า Salesforce และองค์กรของคุณใช้การควบคุมความปลอดภัยและการปฏิบัติตามข้อกำหนดที่เหมาะสมทั้งหมด

### โฮสติ้งและการอัปเกรด

Tableau โฮสต์และจัดการ Tableau Cloud สำหรับลูกค้า Tableau Cloud ใช้ Tableau เวอร์ชันล่าสุดอยู่เสมอ การอัปเกรดครั้งใหญ่จะเสร็จสมบูรณ์โดยไม่มีการหยุดทำงานใดๆ การบำรุงรักษาตามปกติ (กิจกรรมต่างๆ เช่น การอัปเกรด การสำรองข้อมูล การปรับแต่งประสิทธิภาพ เป็นต้น) จะดำเนินการเพื่อลดการหยุดทำงานให้เหลือน้อยที่สุด ในกรณีที่จำเป็นต้องหยุดทำงาน การบำรุงรักษาจะเกิดขึ้นระหว่างกรอบเวลาที่มีการสื่อสารล่วงหน้า หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับกำหนดเวลาบำรุงรักษาของ Tableau และวิธีสมัครรับการแจ้งเตือนเกี่ยวกับการบำรุงรักษาจาก Tableau Trust โปรดดู[การบำรุงรักษาระบบ Tableau Cloud](https://help.tableau.com/current/online/th-th/to_maintenance_schedule.htm)

Tableau Cloud ทำงานใน Amazon Web Services คุณสามารถเลือกที่จะปรับใช้ไซต์ของคุณในรีเจี้ยน AWS ใดก็ได้ที่แสดงรายการ[ที่นี่](https://help.tableau.com/current/pro/desktop/th-th/publish_tableau_online_ip_authorization.htm)

Tableau ทำการสำรองข้อมูลสภาพแวดล้อมทุกวันสำหรับการกู้ข้อมูลคืนหลังจากภัยพิบัติ อย่างไรก็ตาม การสำรองข้อมูลเหล่านี้มีจุดประสงค์เพื่อกู้คืนระบบโดยรวม ลูกค้ามีหน้าที่รับผิดชอบในการดูแลรักษาข้อมูลสำรองของไฟล์ใดๆ ที่ตนต้องการกู้คืนหากถูกนำออกหรือลบออกจาก Tableau Cloud

### การดูแลระบบระดับไซต์

ตามค่าเริ่มต้น การปรับใช้ Tableau Cloud จะมีไซต์เดียวสำหรับการปรับใช้ Tableau ให้กับผู้ใช้ของคุณ โมเดลไซต์เดียวช่วยลดความยุ่งยากในการดูแลระบบสำหรับสภาพแวดล้อมในขณะที่ให้สถานการณ์การกำกับดูแลที่ครอบคลุมตามที่แนะนำใน[พิมพ์เขียว](https://help.tableau.com/current/blueprint/th-th/bp_governance_in_tableau.htm#content-governance-in-tableau)

เพื่อให้มั่นใจถึงประสิทธิภาพที่สอดคล้องกันทั่วทั้งแพลตฟอร์ม Tableau Cloud จำกัดไซต์ด้วยการจำกัดความจุของไซต์ ดู[ความจุของไซต์ Tableau Cloud](https://help.tableau.com/current/online/th-th/to_site_capacity.htm) สำหรับรายการประเภทความจุและค่าเผื่อที่เกี่ยวข้อง ข้อจำกัดด้านความจุประกอบด้วยขีดจำกัดสำหรับพื้นที่จัดเก็บข้อมูลโดยรวมและสำหรับทาสก์ที่คุณอาจดำเนินการในไซต์ คุณสามารถประเมินได้ว่ากรณีการใช้งานใดๆ ของคุณจะได้รับผลกระทบจากขีดจำกัดเหล่านี้หรือไม่ โดยเชื่อมต่อกับที่เก็บของ Tableau Server และเปรียบเทียบการใช้งานกับขีดจำกัดความจุของไซต์ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการเชื่อมต่อกับที่เก็บ โปรดดู[รวบรวมข้อมูลด้วยที่เก็บของ Tableau Server](https://help.tableau.com/current/server-linux/th-th/perf_collect_server_repo.htm)

### ข้อมูลความสามารถในการสังเกต

ใน Tableau Cloud คุณไม่สามารถเชื่อมต่อโดยตรงกับฐานข้อมูลที่เก็บของ Tableau Server ได้ ผู้ดูแลไซต์สามารถเข้าถึงโปรเจกต์ที่เรียกว่า “ข้อมูลเชิงลึกของผู้ดูแล” ซึ่งมีแดชบอร์ดและแหล่งข้อมูลความสามารถในการสังเกตที่สร้างไว้ล่วงหน้าแทน ดู[ใช้ข้อมูลเชิงลึกของผู้ดูแลเพื่อสร้างมุมมองที่กำหนดเอง](https://help.tableau.com/current/online/th-th/adminview_insights.htm) ข้อมูลเชิงลึกของผู้ดูแลจะช่วยให้คุณเข้าใจการใช้งาน ประสิทธิภาพ การให้สิทธิ์อนุญาต การจัดการผู้ใช้ และอื่นๆ คุณยังสามารถใช้แหล่งข้อมูลที่ให้มาเพื่อสร้างรายงานที่กำหนดเองหรือใช้ประโยชน์จากแดชบอร์ดแบบด่วนที่สร้างจากข้อมูลนี้ สำหรับตัวอย่าง โปรดดู[แดชบอร์ดแบบด่วนของเวลาโหลดแดชบอร์ด](https://exchange.tableau.com/products/834) การเก็บรักษาข้อมูลตามค่าเริ่มต้นในข้อมูลเชิงลึกของผู้ดูแลคือ 90 วัน ด้วยการจัดการขั้นสูง ระยะเวลาการเก็บรักษาของคุณจะขยายออกไป 365 วันและเข้าถึง[บันทึกกิจกรรม](https://help.tableau.com/current/online/th-th/activity_log_overview.htm)สำหรับข้อมูลความสามารถในการสังเกตที่ละเอียดยิ่งขึ้น

### ประสิทธิภาพการโหลดมุมมอง

ประสิทธิภาพการโหลดมุมมองอาจแตกต่างกันระหว่าง Tableau Cloud และ Tableau Server เนื่องจากความแตกต่างในการกําหนดค่าสภาพแวดล้อมเซิร์ฟเวอร์และความพร้อมใช้งานของทรัพยากร ประสิทธิภาพนี้ได้รับอิทธิพลจากปัจจัยหลายประการ ได้แก่ :

- **การมีหลายกลุ่มผู้ใช้:** Tableau Cloud คือสภาพแวดล้อมที่มีหลายกลุ่มผู้ใช้ซึ่งจะมีการแชร์ทรัพยากรระหว่างไซต์ทั้งหมดบนพ็อด
- **การกําหนดค่าเซิร์ฟเวอร์ที่ปรับให้เหมาะสม:** โครงสร้างพื้นฐานและการกําหนดค่าของ Tableau Server สามารถปรับได้ตามประสิทธิภาพของเนื้อหา ในขณะที่การตั้งค่า Tableau Cloud ส่วนใหญ่จะตั้งค่าไว้ล่วงหน้า
- **ความจุทรัพยากร:** CPU, RAM ที่มีอยู่และความเร็วในการอ่าน/เขียนของพื้นที่จัดเก็บข้อมูลจะมีผลต่อเวลาในการแยกวิเคราะห์ การค้นหา และการแสดงผล
- **ปริมาณการเข้าไปยังมุมมอง:** ปริมาณคําขอจะส่งผลกระทบโดยตรงต่อการใช้ทรัพยากรและภาระงานในกระบวนการที่เกี่ยวข้องกับการโหลดมุมมอง
- **กิจกรรมของผู้ใช้ระดับเดียวกัน:** งานที่ต้องใช้ทรัพยากรมากซึ่งดําเนินการโดยผู้ใช้รายอื่นบนพ็อดเดียวกันอาจส่งผลต่อประสิทธิภาพได้

## การเชื่อมต่อข้อมูล

ตำแหน่งของข้อมูลจะเป็นตัวกำหนดว่าตัวเลือกใดจากสองตัวเลือกการเชื่อมต่อที่คุณใช้กับ Tableau Cloud:

- Tableau Cloud สามารถเชื่อมต่อโดยตรงกับแหล่งข้อมูลบนคลาวด์ตามที่แสดงด้านล่าง สำหรับการเชื่อมต่อโดยตรง ฐานข้อมูลบางแห่งกำหนดให้อนุญาต Tableau Cloud เพื่อเข้าถึงแหล่งข้อมูลเหล่านี้ก่อนที่คุณจะเชื่อมต่อ ดู[อนุญาตการเข้าถึงข้อมูลบนคลาวด์ที่เผยแพร่ไปยัง Tableau Cloud](https://help.tableau.com/current/pro/desktop/th-th/publish_tableau_online_ip_authorization.htm)
    
    ตัวเชื่อมต่อ Tableau Cloud ที่รองรับ
    
    <table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><p>Alibaba AnalyticsDB for MySQL‡</p><p>Alibaba Data Lake Analytics‡</p><p>Amazon Athena‡</p><p>Amazon Aurora for MySQL‡</p><p>Amazon EMR&nbsp;Hadoop Hive</p><p>Amazon Redshift‡</p><p>Apache Drill</p><p>Azure Data Lake Storage Gen2‡</p><p>Azure Synapse Analytics (เข้ากันได้กับ SQL Server)</p><p>Box‡</p><p>Cloudera Hadoop‡</p><p>Databricks‡</p><p>Datorama by Salesforce‡</p><p>Denodo‡</p><p>Dremio by Dremio‡</p></td><td><p>Dropbox*‡</p><p>Esri Connector‡</p><p>Exasol‡</p><p>Google BigQuery*‡</p><p>Google Cloud SQL (เข้ากันได้กับ MySQL)‡§</p><p>Google Drive‡</p><p>Hortonworks Hadoop Hive</p><p>Impala‡</p><p>Kyvos‡</p><p>MariaDB‡</p><p>Microsoft Azure SQL&nbsp;Database‡</p><p>Microsoft Azure Synapse Analytics‡</p><p>Microsoft SQL Server‡</p><p>MongoDB BI&nbsp;Connector‡</p><p>MySQL‡</p></td><td><p>OData‡</p><p>OneDrive*‡</p><p>Oracle‡</p><p>Pivotal Greenplum Database‡</p><p>PostgreSQL‡</p><p>Presto‡</p><p>Qubole Presto‡</p><p>Salesforce‡</p><p>SAP&nbsp;HANA (สำหรับการเชื่อมต่อแบบเสมือนเท่านั้น)‡</p><p>SharePoint Lists‡</p><p>SingleStore (เดิมคือ MemSQL)‡</p><p>Snowflake‡</p><p>Spark SQL‡</p><p>Teradata**‡</p><p>Vertica‡</p></td></tr></tbody></table>
    
    \*หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการใช้มาตรฐาน OAuth 2.0 สำหรับการเชื่อมต่อ Google BigQuery, OneDrive และ Dropbox ในTableau Cloud โปรดดู [การเชื่อมต่อ OAuth](https://help.tableau.com/current/online/th-th/protected_auth.htm)
    
    \*\*ในขณะนี้ การเขียนเว็บ Teradata ไม่รองรับฟังก์ชันการกำหนดช่วงการค้นหา โปรดดูรายละเอียดที่ [Teradata](https://help.tableau.com/current/pro/desktop/th-th/examples_teradata.htm)
    
    ‡รองรับการเชื่อมต่อแบบเสมือนหากคุณมี Data Management ดูรายละเอียดได้ที่[เกี่ยวกับการเชื่อมต่อแบบเสมือนและนโยบายข้อมูล](https://help.tableau.com/current/online/th-th/dm_vconn_overview.htm) ในความช่วยเหลือ Tableau Cloud
    
    §Tableau Cloud ไม่รองรับ SSL โดยใช้ Google Cloud SQL
- สำหรับข้อมูลที่จัดเก็บไว้ในองค์กรหรือในเครือข่ายระบบคลาวด์ส่วนตัว คุณสามารถปรับใช้ Tableau Bridge ได้ หากต้องการทราบรายการตัวเชื่อมต่อทั้งหมดที่ Tableau Bridge รองรับและไม่รองรับ โปรดดู[การเชื่อมต่อกับ Bridge](https://help.tableau.com/current/online/th-th/to_sync_local_data.htm)

หากเวิร์กบุ๊กของคุณมีการแยกแหล่งข้อมูลแบบฝังที่ใช้เวลาในการรีเฟรชมากกว่า 10 นาที เราขอแนะนำให้เผยแพร่แหล่งข้อมูลแต่ละแหล่งแยกกันจากเวิร์กบุ๊ก จากนั้นจึงรีเฟรชทีละรายการ แนวทางนี้ช่วยหลีกเลี่ยงการหมดเวลาสำหรับการค้นหาที่รันเป็นเวลานาน หากต้องการข้อมูลเพิ่มเติม โปรดดู[เพิ่มประสิทธิภาพการรีเฟรช Bridge](https://help.tableau.com/current/online/th-th/to_bridge_eds_Performance.htm) และ[เผยแพร่แหล่งข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/publish_datasources.htm)

### ไฟล์

Tableau Cloud รองรับไฟล์หลายประเภท ไฟล์ที่โฮสต์บนแพลตฟอร์มระบบคลาวด์ เช่น Google ไดรฟ์, Dropbox, Box และ S3 สามารถใช้ตัวเชื่อมต่อโดยตรงของ Tableau Cloud เพื่อรองรับทั้งการเชื่อมต่อแบบเรียลไทม์และแบบแยก Tableau Bridge รองรับการเชื่อมต่อข้อมูลแบบไฟล์สำหรับการแยกข้อมูล แต่ไม่รองรับการเชื่อมต่อแบบเรียลไทม์กับข้อมูลแบบไฟล์

### แอปพลิเคชันและฐานข้อมูล

Tableau Cloud รองรับตัวเชื่อมต่อเดียวกันกับที่ Tableau Server รองรับส่วนใหญ่ แต่มีความแตกต่างบางประการ ฐานข้อมูลบางแห่งกำหนดให้มีการกำหนดค่าเฉพาะเพื่อเปิดใช้งานการเชื่อมต่อ Tableau Cloud โดยตรง ดู[อนุญาตการเชื่อมต่อโดยตรงกับข้อมูลที่โฮสต์บนแพลตฟอร์มระบบคลาวด์](https://help.tableau.com/current/online/th-th/to_connect_live_sql.htm)

Tableau Cloud และ Tableau Bridge ไม่รองรับการตรวจสอบสิทธิ์ฐานข้อมูลโดยใช้ Kerberos

### การเชื่อมต่อที่กำหนดเอง

Tableau Cloud ออกแบบมาเพื่อใช้ตัวเชื่อมต่อฐานข้อมูลเดียวกันสำหรับลูกค้า Tableau Cloud ทุกราย ดังนั้นจึงไม่รองรับโซลูชันการเชื่อมต่อเฉพาะลูกค้า ข้อยกเว้นที่น่าสังเกตสองประการคือ Hyper API และ Tableau Bridge ซึ่งสามารถใช้เพื่อขยายหรือปรับแต่งการเชื่อมต่อของคุณได้ Hyper API สามารถสร้างการแยกข้อมูลที่สามารถเผยแพร่ไปยัง Tableau Cloud ได้ Tableau Bridge สามารถใช้เพื่อขยายตัวเลือกการเชื่อมต่อบางอย่าง เช่น ODBC, JDBC และตัวเชื่อมต่อข้อมูลเว็บ ดู[ความสามารถในการเชื่อมต่อกับ Bridge](https://help.tableau.com/current/online/th-th/to_sync_local_data.htm)

คุณไม่สามารถปรับแต่งการเชื่อมต่อกับ SDK ตัวเชื่อมต่อ (.taco) ใน Tableau Cloud หรือกับ Tableau Bridge ได้

หากคุณใช้การเชื่อมต่อแบบเสมือนเป็นส่วนหนึ่งของบริการจัดการข้อมูล อาจมีความแตกต่างเฉพาะกับตัวเชื่อมต่อที่คุณต้องการ ตรวจสอบว่า Tableau Cloud หรือ Tableau Bridge รองรับสถานการณ์ของคุณ

### แหล่งข้อมูลคิวบ์

Tableau Cloud ไม่รอบรับแหล่งข้อมูลคิวบ์ แต่เราขอแนะนำให้คุณเชื่อมต่อโดยตรงกับฐานข้อมูลพื้นฐานที่มีการสร้างคิวบ์ขึ้น เพื่อเพิ่มความยืดหยุ่นในการวิเคราะห์ของคุณ

### การเตรียมข้อมูล

Tableau Bridge ไม่รองรับการเรียกใช้โฟลว์ของ Tableau Prep ด้วย Prep Conductor ให้ทำตามขั้นตอนในบทความ KB หัวข้อ[วิธีเรียกใช้โฟลว์ของ Tableau Prep Conductor ด้วยข้อมูลภายในองค์กรใน Tableau Cloud](https://kb.tableau.com/articles/howto/how-to-run-tableau-prep-conductor-flows-with-on-premises-data-in-tableau-cloud?lang=th-th) เพื่อเตรียมข้อมูลโดยอัตโนมัติ

## การให้สิทธิ์อนุญาตและการจัดการผู้ใช้

### การให้สิทธิ์อนุญาต

Tableau Cloud รองรับการให้สิทธิ์อนุญาตด้วยแผนการสมัครใช้บริการตามบทบาท เรียนรู้เพิ่มเติมที่หน้า[การกำหนดราคา Tableau](https://www.tableau.com/th-th/pricing/teams-orgs) เพื่อลดทาสก์การจัดการที่สำคัญ Tableau Cloud จะตั้งค่าเริ่มต้นเป็นการให้สิทธิ์อนุญาตผู้ใช้ด้วยการจัดการใบอนุญาตตามข้อมูลเข้าสู่ระบบ ([LBLM](https://help.tableau.com/current/online/th-th/license_lblm.htm)) ไม่รองรับใบอนุญาตแบบถาวรเดิมและการให้สิทธิ์อนุญาตแบบเซิร์ฟเวอร์ที่ทำงานบนแกนประมวลผล

Tableau Cloud ไม่มีผู้ใช้ “ที่มีสิทธิ์จำกัด” อย่างไรก็ตาม สามารถใช้แอปพลิเคชันที่เชื่อมต่อเพื่อจัดเตรียมเนื้อหาสำหรับการใช้งานในวงกว้างภายในองค์กรของคุณได้ ดูการใช้งาน[แอปที่เชื่อมต่อของ Tableau สำหรับการผสานรวมแอปพลิเคชัน](https://help.tableau.com/current/online/th-th/connected_apps.htm)

หากคุณให้สิทธิ์อนุญาต Tableau Cloud สำหรับผู้ใช้ภายนอกองค์กร การให้สิทธิ์อนุญาตตามการใช้งานสำหรับกรณีการใช้งานภายนอกเหล่านั้นจะพร้อมให้ใช้งาน ดู[เพิ่มรายได้และลดต้นทุนด้วยการให้สิทธิ์อนุญาตตามการใช้งานสำหรับการวิเคราะห์แบบฝังของ Tableau](https://www.tableau.com/th-th/blog/usage-based-licensing-scale-embedded-analytics-more-flexibility)

### การลงชื่อเพียงครั้งเดียว

Tableau Cloud รองรับการลงชื่อเพียงครั้งเดียว (SSO) ผ่านทั้ง SAML และ OIDC รองรับการผสานรวมโดยตรงกับ Okta, Azure AD, One Login, Salesforce, PingOne และอื่นๆ

ผู้ใช้ทุกคนที่มีสิทธิ์เข้าถึง Tableau Cloud จำเป็นต้องใช้การตรวจสอบสิทธิ์หลายปัจจัย (MFA) เพื่อตรวจสอบสิทธิ์ใน Tableau Cloud

หากคุณไม่ได้ใช้ผู้ให้บริการ SSO คุณสามารถใช้ประเภทการตรวจสอบสิทธิ์ในตัวของ Tableau Cloud ได้ซึ่งก็คือ TableauID ร่วมกับ MFA คุณยังสามารถสร้างโซลูชันที่กำหนดเองด้วย SAML และหรือใช้[แอปพลิเคชันที่เชื่อมต่อ](https://help.tableau.com/current/online/th-th/connected_apps.htm)สำหรับโซลูชันแบบฝัง

หากต้องการข้อมูลเพิ่มเติม โปรดดูส่วน[การตรวจสอบสิทธิ์](https://help.tableau.com/current/online/th-th/security_auth.htm)ในความช่วยเหลือของ Tableau Cloud

### Active Directory, Kerberos และ LDAP

Tableau Cloud ไม่รองรับการผสานรวมโดยตรงกับ Active Directory อย่างไรก็ตาม คุณสามารถ[กำหนดค่า SAML ด้วย Azure AD](https://help.tableau.com/current/online/th-th/saml_config_azure_ad.htm) เพื่อผสานรวมกับ Tableau Cloud

นอกจากนี้ IdP ส่วนใหญ่ยังมีการผสานรวม Active Directory ซึ่งเพียงพอสำหรับการตรวจสอบสิทธิ์กับ Tableau Cloud ตัวอย่างเช่น ดู[การผสานรวม Active Directory (Okta)](https://help.okta.com/th-th/Content/Topics/Directory/ad-agent-main.htm)

Tableau Cloud ไม่รองรับการตรวจสอบสิทธิ์ Kerberos หรือใช้ LDAP เป็นที่เก็บข้อมูลประจำตัว

### การจัดการผู้ใช้และกลุ่มอัตโนมัติ

Tableau Cloud ใช้ระบบสำหรับการจัดการข้อมูลประจำตัวแบบข้ามโดเมน (SCIM) สำหรับการแลกเปลี่ยนข้อมูลประจำตัวของผู้ใช้โดยอัตโนมัติ มีการกำหนดค่าเฉพาะ IdP หลายรายการใน Tableau Cloud โปรดดู[จัดสรรผู้ใช้โดยอัตโนมัติและการซิงโครไนซ์กลุ่มผ่านผู้ให้บริการข้อมูลเข้าสู่ระบบภายนอก](https://help.tableau.com/current/online/th-th/scim_config_online.htm)

[API ของ Tableau REST](https://help.tableau.com/current/api/rest_api/th-th/REST/rest_api.htm) และ [tabcmd 2.0](https://help.tableau.com/current/online/th-th/tabcmd.htm) รองรับทาสก์ระบบอัตโนมัติของผู้ใช้และกลุ่มจำนวนมาก

Tableau Cloud ไม่รองรับการผสานรวมโดยตรงกับ Active Directory สำหรับการจัดสรรผู้ใช้หรือกลุ่ม

## ความสามารถในการขยายและการผสานรวมระบบภายนอก

### การใช้เครื่องมืออัตโนมัติ

Tableau Cloud รองรับ REST API, Javascript API, Metadata API, Dashboard API, เวิร์กบุ๊ก และการฝังในหน้า HTML สำหรับผู้ใช้ที่ผ่านการตรวจสอบสิทธิ์ ดูข้อมูลเพิ่มเติมได้ที่[เครื่องมือสำหรับนักพัฒนา Tableau](https://www.tableau.com/th-th/developer/tools)

เราขอแนะนำให้คุณตรวจสอบกรณีการใช้งานของคุณก่อนทำการย้ายข้อมูล

มีความแตกต่างบางประการที่ควรทราบเมื่อคุณวางแผนกลยุทธ์การใช้เครื่องมืออัตโนมัติสำหรับ Tableau Cloud:

- Tableau Server รองรับ REST API สำหรับการดูแลระบบระดับเซิร์ฟเวอร์ Tableau Cloud รองรับการดูแลระบบระดับไซต์
- Tableau Server รองรับรายการตัวเชื่อมต่อข้อมูลบนเว็บทั่วโลก Tableau Cloud จำเป็นต้องใช้ Bridge เพื่อเรียกใช้การรีเฟรชการแยกข้อมูลสำหรับตัวเชื่อมต่อข้อมูลบนเว็บ
- Tableau Server รองรับตัวเชื่อมต่อบน Tableau Exchange เท่านั้น

API ที่ Tableau Cloud รองรับได้รับการปรับให้เหมาะสมสำหรับการตรวจสอบสิทธิ์ด้วยโทเค็นการเข้าถึงส่วนบุคคล (PAT) ของ Tableau วางแผนการปรับโครงสร้างการใช้เครื่องมือของคุณใหม่เพื่อใช้การตรวจสอบสิทธิ์ PAT ซึ่งเป็นส่วนหนึ่งของการย้ายไปยัง Tableau Cloud ดู[โทเค็นการเข้าถึงส่วนบุคคล](https://help.tableau.com/current/online/th-th/security_personal_access_tokens.htm)

### ความสามารถในการขยาย

Tableau Cloud รองรับส่วนขยายการวิเคราะห์ด้วยทั้ง R และ Python ดู[กำหนดค่าการเชื่อมต่อกับส่วนขยายการวิเคราะห์](https://help.tableau.com/current/online/th-th/config_r_tabpy.htm) อย่างไรก็ตาม Tableau Bridge ไม่รองรับส่วนขยายการวิเคราะห์ ส่วนขยายเหล่านี้จึงเข้ากันได้กับแหล่งข้อมูลที่ไม่ต้องใช้ Tableau Bridge เท่านั้น

Tableau Cloud ไม่รองรับ [ขั้นตอนสคริปต์ R หรือ Python ในโฟลว์ Prep](https://help.tableau.com/current/prep/th-th/prep_scripts.htm) ซึ่งเขียนหรือเผยแพร่ไปยัง Tableau Cloud

### การฝัง

Tableau Cloud รองรับการฝัง Tableau ลงในแอปพลิเคชันอื่น รองรับ API การฝัง, ตัวเลือก SSO ต่างๆ และ Tableau REST API สำหรับการจัดการผู้ใช้และเนื้อหา

มีความแตกต่างหลักสองประการสำหรับการฝังด้วยระหว่าง Tableau Cloud กับ Tableau Server:

- Tableau Cloud รองรับทั้งรูปแบบการให้สิทธิ์อนุญาตตามบทบาทของการสมัครใช้บริการหรือรูปแบบการให้สิทธิ์อนุญาตตามการใช้งานสำหรับสถานการณ์แบบฝัง
- Tableau Cloud ใช้โมเดลกลุ่มผู้ใช้เดียว เพื่อให้แน่ใจว่ามีการแยกข้อมูล คุณสามารถใช้วิธีการต่างๆ ได้หลายวิธี กลยุทธ์การแยกข้อมูลที่คุณใช้จะได้รับการกำหนดตามความต้องการทางธุรกิจและโซลูชันการฝังของคุณ หัวข้อความช่วยเหลือของ Tableau Cloud ต่อไปนี้ให้ข้อมูลเพิ่มเติม ดังนี้
    - [ใช้โปรเจกต์เพื่อจัดการการเข้าถึงเนื้อหา](https://help.tableau.com/current/online/th-th/projects.htm)
    - [ใช้แอปที่เชื่อมต่อของ Tableau สำหรับการผสานรวมแอปพลิเคชัน](https://help.tableau.com/current/online/th-th/connected_apps.htm)
    - [จัดการการมองเห็นของผู้ใช้ไซต์](https://help.tableau.com/current/online/th-th/user_visibility.htm)
    - [สิทธิ์](https://help.tableau.com/current/online/th-th/permissions.htm)

### การปรับแต่ง

Tableau Cloud ช่วยให้คุณปรับแต่งประสบการณ์ของผู้ใช้ในบางด้าน ได้แก่ ภาษา ตำแหน่งที่ตั้ง โลโก้ที่กำหนดเอง และรูปภาพโปรเจกต์ที่กำหนดเอง ดูปรับแต่งการตั้งค่าไซต์และเนื้อหา

Tableau Cloud ไม่รองรับ URL ที่กำหนดเอง แบบอักษรที่กำหนดเอง หรือแบนเนอร์ต้อนรับที่กำหนดเอง