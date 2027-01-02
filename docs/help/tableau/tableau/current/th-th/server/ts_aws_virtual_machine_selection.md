---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 74483753d51301bc43d4cd8f00e4c231bb6741bb66e66363aa410711d3b158c2
title: การเลือกประเภทและขนาดอินสแตนซ์ AWS
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/ts_aws_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/th-th/ts_aws_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7af72acc4c1f9cf73b5fdcf47d5d5c426589d0b6c64da81ace39e2b0dcae530a
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเลือกประเภทและขนาดอินสแตนซ์ AWS

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

การเลือกอินสแตนซ์ที่ถูกต้องสำหรับปริมาณงานของคุณเป็นปัจจัยสำคัญเพื่อให้เกิดการปรับใช้ Tableau Server ที่ประสบความสำเร็จ คุณสามารถเลือกได้จากประเภทอินสแตนซ์ Amazon EC2 ที่หลากหลาย หากต้องการดูรายการประเภทและขนาดอินสแตนซ์ทั้งหมดที่มี โปรดดู[ประเภทอินสแตนซ์ Amazon EC2](https://aws.amazon.com/ec2/instance-types/)ที่เว็บไซต์ AWS

สำหรับ Tableau Server 64 บิต ขั้นต่ำต้องใช้ CPU 4 Core (เท่ากับ 8 AWS vCPU) และ RAM 64 GB อย่างไรก็ตาม ขอแนะนำให้ใช้ CPU 8 Core (16 AWS vCPU) และ RAM 128 GB สำหรับอินสแตนซ์ Amazon EC2 การผลิตเดี่ยว

AWS vCPU เป็นไฮเปอร์เธรดเดียวของ Intel Xeon Core แบบสองเธรดสำหรับอินสแตนซ์ M5, M4, C5, C4, R4 และ R4 วิธีคิดง่ายๆ เกี่ยวกับเรื่องนี้คือ AWS vCPU เท่ากับครึ่งหนึ่งของ Physical Core ดังนั้น เมื่อเลือกขนาดอินสแตนซ์ Amazon EC2 คุณควรเพิ่มจำนวน Core ที่คุณซื้อหรือต้องการปรับใช้เป็นสองเท่า ตัวอย่าง: คุณได้ซื้อ 8 Core License สำหรับ Tableau Server (หรือจำเป็นต้องรองรับผู้ใช้ที่ใช้งานอยู่ให้เพียงพอตามที่ 8 Core รับประกัน) คุณควรเลือกประเภทอินสแตนซ์ Amazon EC2 ที่มี 16 vCPU หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับจำนวน vCPU ที่เท่ากับ Physical Core โปรดดู [Physical Core ตามประเภทอินสแตนซ์ Amazon EC2 และ RDS DB](https://aws.amazon.com/ec2/physicalcores/)ที่เว็บไซต์ AWS

ระบบปฏิบัติการ Windows จะตรวจจับ 16 vCPU เหล่านี้ว่าเป็น 8 คอร์ ดังนั้นจึงไม่มีผลกระทบแง่ลบด้านการให้สิทธิ์อนุญาต

## ประเภทและขนาดอินสแตนซ์ทั่วไปสำหรับการพัฒนา ทดสอบ และการผลิต

- C5.4xlarge (เหมาะสำหรับสภาพแวดล้อมการพัฒนาเท่านั้น)
- m5.4xlarge (เหมาะสำหรับสภาพแวดล้อมการพัฒนาหรือการทดสอบเท่านั้น)
- r5.4xlarge (เหมาะสำหรับสภาพแวดล้อมการพัฒนา การทดสอบ หรือการผลิต)

**หมายเหตุ:** ไม่รองรับการติดตั้ง Tableau Server บนอินสแตนซ์ Amazon EC2 T2

หากต้องการเปรียบเทียบประสิทธิภาพของประเภทอินสแตนซ์ Amazon EC2 ต่างๆ ที่ทดสอบกับ Tableau Server มาแล้ว โปรดดู [Tableau ที่ความเร็วของ EC2](https://www.tableau.com/th-th/learn/whitepapers/tableau-speed-of-aws-ec2)

### ข้อมูลจำเพาะที่แนะนำสำหรับอินสแตนซ์การผลิตเดี่ยว

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>ส่วนประกอบ/ทรัพยากร</th><th colspan="10">Amazon Web Services</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>ระบบปฏิบัติการ</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>หมายเหตุ:</strong><em>ไม่ </em>รองรับ Windows Server 2022 สำหรับเวอร์ชันก่อน 2023.3.1 ตั้งแต่เดือนเมษายน 2023 เป็นต้นไป ตัวติดตั้งสำหรับ Tableau Server ทุกเวอร์ชันบน Windows ก่อน 2023.3.1 จะบล็อกการติดตั้งบน Windows 2022</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>หน่วยความจำ</p></td><td colspan="10"><p>128+ GB RAM (4GB RAM ต่อหนึ่ง vCPU)</p></td></tr><tr><td><p>พื้นที่เก็บข้อมูล</p></td><td colspan="10"><p>ไดรฟ์ข้อมูลสองชุด:</p><p>ไดรฟ์ข้อมูล 30-50 GiB สำหรับระบบปฏิบัติการ</p><p>ไดรฟ์ข้อมูล 100 GiB หรือมากกว่าสำหรับ Tableau Server</p></td></tr><tr><td><p>ประเภทพื้นที่เก็บข้อมูล</p></td><td colspan="10"><p>แนะนำ EBS (SSD (gp2) หรือ IOPS ที่จัดสรรไว้)</p></td></tr><tr><td><p>เวลาหน่วงของดิสก์</p></td><td colspan="10"><p>ต่ำกว่าหรือเท่ากับ 20 มิลลิวินาทีตามที่วัดผลโดย <b>Avg (ค่าเฉลี่ย) การโอนย้ายดิสก์/วินาที</b> ของตัวนับประสิทธิภาพใน Windows</p></td></tr></tbody></table>