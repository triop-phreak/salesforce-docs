---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c779c1c179d1f44c9b6bfc377e330181df6c435f0ee24456000929f040aaaf95
title: การเลือกประเภทและขนาดอินสแตนซ์ ECS ของ Alibaba
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/ts_alibaba_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/th-th/ts_alibaba_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 731be30ed5646397216228a90a261e503ade81ec20701161ee46b3e95aaa48ce
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเลือกประเภทและขนาดอินสแตนซ์ ECS ของ Alibaba

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

Alibaba Cloud มีอินสแตนซ์หลายประเภทและหลายขนาด การเลือกอินสแตนซ์ที่ถูกต้องสำหรับปริมาณงานของคุณเป็นปัจจัยสำคัญเพื่อให้เกิดการปรับใช้ Tableau Server ที่ประสบความสำเร็จ คุณสามารถเลือกได้จากประเภทอินสแตนซ์ที่หลากหลาย หากต้องการดูรายการประเภทและขนาดอินสแตนซ์ทั้งหมดที่มี โปรดดู[กลุ่มประเภทอินสแตนซ์](https://www.alibabacloud.com/help/doc-detail/25378.htm)ที่เว็บไซต์ Alibaba

สิ่งสำคัญคือต้องเลือกอินสแตนซ์ที่สามารถเรียกใช้ Tableau Server ได้ อินสแตนซ์ต้องเป็นไปตามแนวทางของฮาร์ดแวร์ Tableau Server (ขั้นต่ำ 8 Core และ RAM 128 GB)

สำหรับ Tableau Server 64 บิต ขั้นต่ำต้องใช้ CPU 4 Core (เท่ากับ 8 vCPU บนอินสแตนซ์บริการประมวลผลแบบยืดหยุ่น (ECS) ของ Alibaba Cloud) และ RAM 64 GB อย่างไรก็ตาม ขอแนะนำให้ใช้ CPU 8 Core (16 vCPU บนอินสแตนซ์ ECS) และ RAM 128 GB สำหรับอินสแตนซ์ ECS การผลิตเดี่ยว

ระบบปฏิบัติการ Windows จะตรวจจับ 16 vCPU เหล่านี้ว่าเป็น 8 Core ดังนั้นจึงไม่มีผลกระทบแง่ลบด้านการให้สิทธิ์อนุญาต

## ประเภทและขนาดอินสแตนซ์ทั่วไปสำหรับการพัฒนา ทดสอบ และการผลิต

- ecs.c5.4xlarge
- ecs.g5.4xlarge
- ecs.r5.4xlarge

**หมายเหตุ:** อินสแตนซ์บางประเภทอาจไม่พร้อมใช้งานในทุกภูมิภาค

## ข้อมูลจำเพาะที่แนะนำสำหรับอินสแตนซ์การผลิตเดี่ยว

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>ส่วนประกอบ/ทรัพยากร</th><th colspan="10">Alibaba Cloud</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>ระบบปฏิบัติการ</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>หมายเหตุ:</strong><em>ไม่ </em>รองรับ Windows Server 2022 สำหรับเวอร์ชันก่อน 2023.3.1 ตั้งแต่เดือนเมษายน 2023 เป็นต้นไป ตัวติดตั้งสำหรับ Tableau Server ทุกเวอร์ชันบน Windows ก่อน 2023.3.1 จะบล็อกการติดตั้งบน Windows 2022</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>หน่วยความจำ</p></td><td colspan="10"><p>128+ GB RAM (4GB RAM ต่อหนึ่ง vCPU)</p></td></tr><tr><td><p>พื้นที่เก็บข้อมูล</p></td><td colspan="10"><p>ไดรฟ์ข้อมูลสองชุด:</p><p>ไดรฟ์ข้อมูล 30-50 GiB สำหรับระบบปฏิบัติการ</p><p>ไดรฟ์ข้อมูล 100 GiB หรือมากกว่าสำหรับ Tableau Server</p></td></tr><tr><td><p>ประเภทพื้นที่เก็บข้อมูล</p></td><td colspan="10"><p>ดิสก์ระบบคลาวด์ SSD</p><p>หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับดิสก์ระบบคลาวด์ SSD โปรดดู<a href="https://www.alibabacloud.com/help/doc-detail/25383.htm" target="_blank">ดิสก์ระบบคลาวด์และพื้นที่เก็บข้อมูลบล็อกที่ใช้ร่วมกัน</a>ที่เว็บไซต์ Alibaba</p></td></tr><tr><td><p>เวลาหน่วงของดิสก์</p></td><td colspan="10"><p>ต่ำกว่าหรือเท่ากับ 20 มิลลิวินาทีตามที่วัดผลโดย <b>Avg (ค่าเฉลี่ย) การโอนย้ายดิสก์/วินาที</b> ของตัวนับประสิทธิภาพใน Windows</p><p>หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับเวลาแฝงของดิสก์ใน Alibaba Cloud และความสัมพันธ์กับ IOPS โปรดดู<a href="https://www.alibabacloud.com/help/doc-detail/25382.htm" target="_blank">พารามิเตอร์พื้นที่เก็บข้อมูลและการทดสอบประสิทธิภาพ</a>ที่เว็บไซต์ Alibaba</p></td></tr></tbody></table>