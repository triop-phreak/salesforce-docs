---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3acdb5b5e3a8c7d236dcbc85fae5d27f78403c737d7ad222b3ff90e88976a4e6
title: Data Connect สำหรับข้อมูลเครือข่ายส่วนตัว
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/data_connect_intro.md
canonical_url: https://help.tableau.com/current/online/th-th/data_connect_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 04bff35d80c973c0520e54ec2c997de1a6390f02b67da7989e14266f5ec39b78
description: Introduction to Data Connect for accessing private-network data, now being retired.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Data Connect สำหรับข้อมูลเครือข่ายส่วนตัว

ตั้งแต่เดือนกันยายน 2025 เป็นต้นไป Tableau Data Connect จะไม่พร้อมใช้งานสําหรับการปรับใช้ใหม่อีกต่อไป เราขอแนะนําให้ลูกค้าปัจจุบันย้ายการปรับใช้ Data Connect ไปยัง[การเชื่อมต่อส่วนตัว](https://help.tableau.com/current/online/th-th/private_connect_migrate_from_bridge.htm)หรือ [Tableau Bridge](https://help.tableau.com/current/online/th-th/data_fresh_sync_section.htm) Data Connect จะเลิกใช้งานในอนาคต

Data Connect เป็นบริการสมัครใช้บริการแบบชำระเงินสำหรับลูกค้า Tableau Cloud Enterprise และ Tableau+ หลังจากที่คุณซื้อ Data Connect แล้ว ผู้ดูแลไซต์จะสามารถกำหนดค่าบริการในหน้าการตั้งค่าของ Tableau Cloud ได้

Tableau Bridge มีวิธีการเข้าถึงข้อมูลเครือข่ายส่วนตัวที่ป้องกันด้วยไฟร์วอลล์ขององค์กร หรือล็อกไว้ภายในคลาวด์ส่วนตัวแบบเสมือน หลังจากสร้างการเชื่อมต่อกับ Tableau Cloud แล้ว Bridge จะค้นหาข้อมูลในเครื่องของคุณเมื่อได้รับคำขอ และส่งผลลัพธ์ส่วนตัวกลับไปที่ Tableau Cloud

Data Connect ให้การเข้าถึงข้อมูลเครือข่ายส่วนตัวเหมือนกับ Tableau Bridge แต่จะมอบโซลูชันที่ได้รับการจัดการ ตรวจสอบ และปรับปรุงประสิทธิภาพจากระยะไกลเพื่อการเชื่อมต่อกับข้อมูลในองค์กรของคุณ

![คอมโพเนนต์ต่างๆ ของสภาพแวดล้อม Data Connect และความรับผิดชอบในการจัดการคอมโพเนนต์เหล่านั้น](/tableau/current/th-th/online/th-th/Img/data_connect-security_656x447.png)

Data Connect ทำงานในรูปแบบความรับผิดชอบร่วมกัน ภายใต้การทำงานในรูปแบบนี้ คุณจะจัดหาทรัพยากรประมวลผล ซึ่งประกอบด้วยคลัสเตอร์ Kubernetes สำหรับ Data Connect ที่โฮสต์ในสภาพแวดล้อมของคุณ และ Tableau จะมีหน้าที่รับผิดชอบบริหารจัดการคลัสเตอร์ Tableau ช่วยลดค่าใช้จ่ายในการดูแลระบบโดยบริหารจัดการ ตรวจสอบ และบำรุงรักษาคลัสเตอร์ Kubernetes จากระยะไกล ความสามารถในการดำเนินการแก้ไขเพื่อให้มีความพร้อมใช้งานอย่างต่อเนื่องนี้ทำให้ Tableau ไม่ต้องตรวจสอบการรับส่งข้อมูลและสถานะการเชื่อมต่อ นอกจากนี้ เพื่อลดเวลาแฝงและลดความแออัดของเครือข่าย Data Connect จะช่วยให้คุณกำหนดศูนย์ข้อมูล รวมถึงตำแหน่ง Edge และสภาพแวดล้อมที่ตรงกับความต้องการด้านประสิทธิภาพของคุณมากที่สุด

## บทความอื่นๆ ในส่วนนี้