---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e9abca94422acee1c3312eb2690f4746cd42dfa79373b5871199ef03d677f821
title: ติดตั้ง Tableau Server  บน Google Cloud Platform
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_gcp_welcome.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_gcp_welcome.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3da782d906c80d744d37aac5c08d10c908ac8cafc07fa6902b7a4635ddd2b227
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ติดตั้ง Tableau Server บน Google Cloud Platform

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

เมื่อคุณติดตั้ง Tableau Server บนเครื่องเสมือน (VM) Google Compute Engine (GCE) คุณยังคงมีความสามารถของ Tableau Server ขั้นสูงในสภาพแวดล้อมในเครื่อง การเรียกใช้ Tableau Server บน GCE VM คือตัวเลือกที่ยอดเยี่ยมหากคุณต้องการความยืดหยุ่นในการปรับขึ้นและขยายโดยไม่ต้องซื้อและเสียค่าบำรุงรักษาการรับส่งข้อมูลของเซิร์ฟเวอร์ในราคาแพง ตัวอย่างเช่น คุณสามารถกำหนดค่า Tableau Server ให้มีความพร้อมใช้งานสูงได้ และผสานรวมกับแอปพลิเคชันองค์กรทั่วไปทั้งหมด (เช่น Active Directory) ที่หลายๆ องค์กรใช้งาน

กำลังมองหา Tableau Server สำหรับ Windows อยู่ใช่ไหม ดูที่ [การติดตั้ง Tableau Server ใน Google Cloud Platform](https://help.tableau.com/current/server/th-th/ts_gcp_welcome.htm "เปิดหัวข้อในแท็บเบราว์เซอร์ใหม่")

Tableau Server สามารถใช้ประโยชน์จากบริการของ Google Cloud เนทีฟมากมายดังนี้:

- [Google Persistent Disk](https://cloud.google.com/persistent-disk/): พื้นที่เก็บบล็อกบนระบบคลาวด์สำหรับเครื่องเสมือน (VM)
- [Google Cloud Storage](https://cloud.google.com/storage/): พื้นที่เก็บออบเจ็กต์แบบรวมบนระบบคลาวด์สำหรับการเก็บข้อมูลถาวร
- [Google Cloud Dataflow](https://cloud.google.com/dataflow/): บริการบนระบบคลาวด์สำหรับการประมวลผลข้อมูลแบบสตรีมและแบบกลุ่ม
- [Google Cloud Dataproc](https://cloud.google.com/dataproc/): บริการบนระบบคลาวด์สำหรับการเรียกใช้คลัสเตอร์ Spark และ Hadoop

นอกจากนี้ คุณยังสามารถจัดเก็บข้อมูลที่คุณใช้กับ Tableau Server โดยใช้บริการของ Google Cloud ต่อไปนี้ Tableau มอบ[ตัวเชื่อมต่อ](https://help.tableau.com/current/pro/desktop/th-th/help.htm#exampleconnections_overview.htm)ข้อมูลเนทีฟที่ช่วยให้คุณเชื่อมต่อกับข้อมูลในแหล่งข้อมูล Google ต่อไปนี้:

- [Google Analytics](https://help.tableau.com/current/pro/desktop/th-th/examples_googleanalytics.htm): เครื่องมือวิเคราะห์เว็บไซต์สำหรับติดตามและรายงานปริมาณการใช้เว็บไซต์
- [Google BigQuery](https://help.tableau.com/current/pro/desktop/th-th/examples_googlebigquery.htm): คลังข้อมูลองค์กรที่มีการจัดการสำหรับการวิเคราะห์
- [Google Cloud SQL](https://help.tableau.com/current/pro/desktop/th-th/examples_googlecloudsql.htm): บริการฐานข้อมูล SQL ที่มีการจัดการ
- [Google ชีต](https://help.tableau.com/current/pro/desktop/th-th/examples_googlesheets.htm): สเปรดชีตของ Google Docs

## บทความอื่นๆ ในส่วนนี้