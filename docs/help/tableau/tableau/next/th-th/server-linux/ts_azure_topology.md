---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 80c0462a197798323ca379abe8bcdbe19587b75c4571cda4f1c702f15847a5a6
title: Tableau Server บนโทโพโลยีของ Microsoft Azure
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server-linux/ts_azure_topology.md
canonical_url: https://help.tableau.com/v0.0/server-linux/th-th/ts_azure_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 817bc117d21647060e54bbfd7ef0dcc9e1ebe4253b3013547cf71d58c3ea1070
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Tableau Server บนโทโพโลยีของ Microsoft Azure

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

เมื่อปรับใช้ Tableau Server บน Microsoft Azure คุณสามารถเลือกระดับและความลึกของการผสานรวมระหว่าง Tableau Desktop และ Tableau Server บนเครื่องเสมือน (VM) Microsoft Azure ของคุณ คุณสามารถใช้ Tableau Desktop และความสามารถการใช้งานเพื่อแยกข้อมูลจากแหล่งข้อมูลของคุณให้เป็นตัวเชื่อมโยงระหว่างข้อมูลของคุณกับ Tableau Server โดยขึ้นอยู่กับความต้องการของคุณ หรือถ้าคุณมีข้อมูลจำนวนมากใน Microsoft Azure อยู่แล้ว คุณอาจเลือกใช้ประโยชน์จากบริการของ Microsoft Azure อย่างเต็มรูปแบบร่วมกับ Tableau Server แทน แผนภูมิต่อไปนี้แสดงการผสานรวมแหล่งข้อมูลระหว่าง Tableau Desktop กับ Tableau Server

![แผนภาพแสดงกระบวนการแปลงข้อมูลจากข้อมูลดิบไปสู่การเข้าถึงของผู้ใช้ผ่าน Tableau Desktop และเครื่องเสมือนบนคลาวด์](/tableau/next/th-th/server-linux/th-th/Img/tableau_cloud_topology.png)

ในแผนภาพต่อไปนี้ ข้อมูลทั้งหมดของคุณโฮสต์บน Microsoft Azure คุณสามารถวิเคราะห์ทั้งข้อมูลที่มีโครงสร้างและไม่มีโครงสร้างได้ด้วยวิธีที่ปลอดภัยและปรับขนาดได้ คุณสามารถใช้ข้อมูลที่อยู่ใน Microsoft Azure เท่านั้น แต่ไม่สามารถจัดการกับข้อมูลที่อยู่นอก Microsoft Azure หรือทั้งสองอย่างรวมกัน ความยืดหยุ่นเช่นนี้จะเพิ่มความสามารถขององค์กรคุณในการรองรับการย้ายข้อมูลระบบในองค์กรไปยังคลาวด์ได้เป็นอย่างมาก เนื่องจากมีการรองรับประเภทข้อมูลทั้งสองอย่างเท่าเทียมกัน

![แผนภาพแสดงกระบวนการรวบรวมข้อมูล จัดเก็บ วิเคราะห์ และแสดงภาพข้อมูลด้วยข้อมูลจาก Azure](/tableau/next/th-th/server-linux/th-th/Img/tableau_azure_data_sources.png)