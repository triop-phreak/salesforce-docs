---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2f2bf776f95719b49568c94124fbb6a204705bb05f2f132dd9b1961a2e740962
title: ติดตั้ง Tableau Server บน Microsoft Azure
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_azure_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_azure_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8f874942cc8d236c907fc088c032aff9d1805780baa8057cadb818874bf03190
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ติดตั้ง Tableau Server บน Microsoft Azure

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

เมื่อคุณติดตั้ง Tableau Server บนเครื่องเสมือน (VM) Microsoft Azure คุณยังคงมีความสามารถ Tableau Server ขั้นสูงในสภาพแวดล้อมในเครื่อง การเรียกใช้ Tableau Server บน Microsoft Azure VM คือตัวเลือกที่ยอดเยี่ยมหากคุณต้องการความยืดหยุ่นในการปรับขึ้นและขยายโดยไม่ต้องซื้อและเสียค่าบำรุงรักษาการรับส่งข้อมูลของเซิร์ฟเวอร์ในราคาแพง ตัวอย่างเช่น คุณสามารถกำหนดค่า Tableau Server ให้มีความพร้อมใช้งานสูงได้ และผสานรวมกับแอปพลิเคชันองค์กรทั่วไปทั้งหมด (เช่น Active Directory) ที่หลายๆ องค์กรใช้งาน

กำลังมองหา Tableau Server สำหรับ Windows อยู่ใช่ไหม ดูที่ [การติดตั้ง Tableau Server ใน Microsoft Azure](https://help.tableau.com/current/server/th-th/ts_azure_welcome.htm "เปิดหัวข้อในแท็บเบราว์เซอร์ใหม่")

Tableau Server สามารถใช้ประโยชน์จากบริการของ Azure เนทีฟมากมายดังนี้:

- [Azure SQL Database](https://docs.microsoft.com/en-us/azure/sql-database/): ฐานข้อมูลเชิงสัมพันธ์ในรูปแบบบริการที่ใช้ Microsoft SQL Server Engine
- [Azure Synapse Analytics](https://docs.microsoft.com/en-us/azure/sql-data-warehouse/): (เดิมคือ Azure SQL Data Warehouse) ระบบฐานข้อมูลแบบกระจายบนระบบคลาวด์ที่มีการประมวลผลแบบขนานขนาดใหญ่ (MPP)
- [Apache Spark บน Azure HDInsight](https://docs.microsoft.com/en-us/azure/hdinsight/hdinsight-apache-spark-overview): กรอบงานการประมวลผลแบบขนานโอเพนซอร์สสำหรับแอปพลิเคชันการวิเคราะห์ข้อมูลขนาดใหญ่
- [Azure Active Directory](https://docs.microsoft.com/en-us/azure/active-directory/): ไดเรกทอรีบนระบบคลาวด์และบริการระบบยืนยันตัวตน

นอกจากนี้ คุณยังสามารถจัดเก็บข้อมูลที่คุณใช้กับ Tableau Server โดยใช้ฟีเจอร์ของ Microsoft ต่อไปนี้ Tableau มอบ[ตัวเชื่อมต่อ](https://help.tableau.com/current/pro/desktop/th-th/help.htm#exampleconnections_overview.htm)ข้อมูลเนทีฟที่ช่วยให้คุณเชื่อมต่อกับข้อมูลในแหล่งข้อมูล Microsoft ต่อไปนี้:

- [Azure Synapse Analytics](https://help.tableau.com/current/pro/desktop/th-th/examples_azure_sql_dw.htm): คลังข้อมูลบนระบบคลาวด์สำหรับองค์กร
- [Microsoft Excel](https://help.tableau.com/current/pro/desktop/th-th/examples_excel.htm): สเปรดชีตของ Microsoft Office
- [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/th-th/examples_sqlserver.htm): ระบบจัดการฐานข้อมูลเชิงสัมพันธ์ที่ใช้ภาษาสอบถามเชิงโครงสร้าง (SQL)

## บทความอื่นๆ ในส่วนนี้