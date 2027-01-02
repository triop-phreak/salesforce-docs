---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 553cb474ab89d48926f0756038ceaeebd453fa6495502c557ae446c84533fb55
title: Tableau Server บนโทโพโลยีของ Google Cloud Platform
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_gcp_topology.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_gcp_topology.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 091b6db110711c54534300502f779b7a47ef4b1345476810eadbef7566c836c0
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Tableau Server บนโทโพโลยีของ Google Cloud Platform

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

เมื่อปรับใช้ Tableau Server บน Google Cloud Platform คุณสามารถเลือกระดับและความลึกของการผสานรวมระหว่าง Tableau Desktop และ Tableau Server บนเครื่องเสมือน (VM) Google Compute Engine (GCE) ของคุณ คุณสามารถใช้ Tableau Desktop และความสามารถการใช้งานเพื่อแยกข้อมูลจากแหล่งข้อมูลของคุณให้เป็นตัวเชื่อมโยงระหว่างข้อมูลของคุณกับ Tableau Server โดยขึ้นอยู่กับความต้องการของคุณ หรือถ้าคุณมีข้อมูลจำนวนมากใน Google Cloud Platform อยู่แล้ว คุณอาจเลือกใช้ประโยชน์จากบริการของ Google Cloud Platform อย่างเต็มรูปแบบร่วมกับ Tableau Server แทน แผนภูมิต่อไปนี้แสดงการผสานรวมแหล่งข้อมูลระหว่าง Tableau Desktop กับ Tableau Server

![แผนภาพแสดงกระบวนการแปลงข้อมูลจากข้อมูลดิบไปสู่การเข้าถึงของผู้ใช้ผ่าน Tableau Desktop และเครื่องเสมือนบนคลาวด์](/tableau/current/th-th/server-linux/th-th/Img/tableau_cloud_topology.png)

ในแผนภาพต่อไปนี้ ข้อมูลทั้งหมดของคุณโฮสต์บน Google Cloud Platform คุณสามารถวิเคราะห์ทั้งข้อมูลที่มีโครงสร้างและไม่มีโครงสร้างได้ด้วยวิธีที่ปลอดภัยและปรับขนาดได้ คุณสามารถใช้ข้อมูลที่อยู่ใน Google Cloud Platform เท่านั้น แต่ไม่สามารถจัดการกับข้อมูลที่อยู่นอก Google Cloud Platform หรือทั้งสองอย่างรวมกัน ความยืดหยุ่นเช่นนี้จะเพิ่มความสามารถขององค์กรคุณในการรองรับการย้ายข้อมูลระบบในองค์กรไปยังคลาวด์ได้เป็นอย่างมาก เนื่องจากมีการรองรับประเภทข้อมูลทั้งสองอย่างเท่าเทียมกัน

![แผนภาพแสดงกระบวนการรวบรวมข้อมูล จัดเก็บ วิเคราะห์ และแสดงภาพด้วยข้อมูลจาก Google](/tableau/current/th-th/server-linux/th-th/Img/tableau_google_data_sources.png)