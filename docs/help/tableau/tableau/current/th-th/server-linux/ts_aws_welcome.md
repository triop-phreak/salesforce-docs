---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d27c4629b31af360fb3ffd3279a975e8d3aefa72be08988e3e592b222118aa2e
title: ติดตั้ง Tableau Server บน Amazon Web Services
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_aws_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_aws_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2e13e5ea7d8b1ea632f125316544646857a4c37551e675de2da6972e84a49a1
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ติดตั้ง Tableau Server บน Amazon Web Services

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

เมื่อคุณติดตั้ง Tableau Server บนเครื่องเสมือน (VM) Amazon Web Services (AWS) คุณยังคงมีความสามารถของ Tableau Server ขั้นสูงในสภาพแวดล้อมในเครื่อง การเรียกใช้ Tableau Server บน AWS VM คือตัวเลือกที่ยอดเยี่ยมหากคุณต้องการความยืดหยุ่นในการปรับขึ้นและขยายโดยไม่ต้องซื้อและเสียค่าบำรุงรักษาการรับส่งข้อมูลของเซิร์ฟเวอร์ในราคาแพง ตัวอย่างเช่น คุณสามารถกำหนดค่า Tableau Server ให้มีความพร้อมใช้งานสูงได้ และผสานรวมกับแอปพลิเคชันองค์กรทั่วไปทั้งหมด (เช่น Active Directory) ที่หลายๆ องค์กรใช้งาน

กำลังมองหา Tableau Server สำหรับ Windows อยู่ใช่ไหม ดูที่ [การติดตั้ง Tableau Server ใน Amazon Web Services](https://help.tableau.com/current/server/th-th/ts_aws_welcome.htm "เปิดหัวข้อในแท็บเบราว์เซอร์ใหม่")

Tableau Server สามารถใช้ประโยชน์จากบริการของ AWS เนทีฟมากมายดังนี้:

- [Amazon CloudWatch](https://aws.amazon.com/cloudwatch): ตรวจสอบส่วนประกอบของโซลูชันบน AWS ของคุณ
- [Amazon Route53](https://aws.amazon.com/route53): บริการเว็บ DNS สำหรับเชื่อมต่อคำขอของผู้ใช้กับโครงสร้างพื้นฐานของ AWS ของคุณ
- [AWS Certificate Manager](https://aws.amazon.com/certificate-manager): ช่วยคุณปรับใช้ใบรับรอง SSL และ TLS สำหรับใช้กับ AWS
- [AWS CloudFormation](https://aws.amazon.com/cloudformation): ช่วยคุณสร้างและจัดการทรัพยากร AWS ที่เกี่ยวข้องในลักษณะที่ควบคุมโดยใช้เทมเพลตที่กำหนดไว้ล่วงหน้า
- [Elastic Load Balancing](https://aws.amazon.com/elasticloadbalancing): คุณสามารถใช้ Elastic Load Balancing เพื่อกระจายคำขอ Tableauไปยังหลายเกตเวย์ Tableau

นอกจากนี้ คุณยังสามารถจัดเก็บข้อมูลที่คุณใช้กับ Tableau Server โดยใช้ฟีเจอร์ของ AWS ต่อไปนี้: Tableau มอบ[ตัวเชื่อมต่อ](https://help.tableau.com/current/pro/desktop/th-th/help.htm#exampleconnections_overview.htm)ข้อมูลเนทีฟที่ช่วยให้คุณเชื่อมต่อกับข้อมูลในแหล่งข้อมูล AWS ต่อไปนี้:

- [Amazon Athena](https://help.tableau.com/current/pro/desktop/th-th/examples_amazonathena.htm): บริการค้นหาแบบโต้ตอบที่คุณสามารถใช้เพื่อวิเคราะห์ข้อมูลใน Amazon S3 โดยใช้ SQL
- [Amazon Aurora สำหรับ MySQL](https://help.tableau.com/current/pro/desktop/th-th/examples_amazonaurora.htm): ฐานข้อมูลที่เข้ากันได้กับ MySQL ประสิทธิภาพสูง
- [Amazon EMR Hadoop Hive](https://help.tableau.com/current/pro/desktop/th-th/examples_amazonemr.htm): กรอบงาน Hadoop ที่มีการจัดการสำหรับการประมวลผลข้อมูลจำนวนมาก
- [Amazon Redshift](https://help.tableau.com/current/pro/desktop/th-th/examples_amazonredshift.htm): โซลูชันคลังข้อมูลสำหรับการจัดเก็บและการทำเหมืองข้อมูลจำนวนมาก
- Amazon Relational Database Service (Amazon RDS): โซลูชันฐานข้อมูลเชิงสัมพันธ์รองรับ [Amazon Aurora สำหรับ MySQL](https://help.tableau.com/current/pro/desktop/th-th/examples_amazonaurora.htm), [PostgreSQL](https://help.tableau.com/current/pro/desktop/th-th/examples_postgresql.htm), [MySQL](https://help.tableau.com/current/pro/desktop/th-th/examples_mysql.htm), [MariaDB](https://help.tableau.com/current/pro/desktop/th-th/examples_mariadb.htm), [Oracle](https://help.tableau.com/current/pro/desktop/th-th/examples_oracle.htm) และ [Microsoft SQL Server](https://help.tableau.com/current/pro/desktop/th-th/examples_sqlserver.htm)
- Amazon Simple Storage Service (Amazon S3): โซลูชันการจัดเก็บข้อมูลบนระบบคลาวด์

## บทความอื่นๆ ในส่วนนี้