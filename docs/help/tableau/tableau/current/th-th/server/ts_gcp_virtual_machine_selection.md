---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ec0009458ccd70ec67197275bcb65047f1f505deb41b253dd5e97cbc4397bdaf
title: การเลือกประเภทและขนาดเครื่องเสมือน Google Compute Engine
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/ts_gcp_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/th-th/ts_gcp_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: dcd2bd22917795ddac9a76f220be84a8cb0e6ab3efa54bc252a18d8f5f33daf3
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเลือกประเภทและขนาดเครื่องเสมือน Google Compute Engine

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

Google Cloud Platform ขอเสนอประเภทเครื่องเสมือน (VM) Google Compute Engine (GCE) ที่หลากหลายในขนาดต่างๆ การเลือก VM ที่ถูกต้องสำหรับปริมาณงานของคุณเป็นปัจจัยสำคัญเพื่อให้เกิดการปรับใช้ Tableau Server ที่ประสบความสำเร็จ คุณสามารถเลือกได้จากประเภท VM ที่หลากหลาย หากต้องการดูรายการประเภทและขนาด VM ทั้งหมดที่มี โปรดดูหน้า[ประเภทเครื่อง](https://cloud.google.com/compute/docs/machine-types)ที่เว็บไซต์ Google

สิ่งสำคัญคือต้องเลือก VM ที่สามารถเรียกใช้ Tableau Server ได้ VM ต้องเป็นไปตามแนวทางของฮาร์ดแวร์ Tableau Server (ขั้นต่ำ 8 Core และ RAM 128 GB)

สำหรับ Tableau Server 64 บิต ขั้นต่ำต้องใช้ CPU 4 Core (เท่ากับ 8 Google Compute Engine vCPU) และ RAM 64 GB อย่างไรก็ตาม ขอแนะนำให้ใช้ CPU 8 Core (16 Google Compute Engine vCPU) และ RAM 128 GB สำหรับ Google Compute Engine VM การผลิตเดี่ยว

ระบบปฏิบัติการ Windows จะตรวจจับ 16 vCPU เหล่านี้ว่าเป็น 8 คอร์ ดังนั้นจึงไม่มีผลกระทบแง่ลบด้านการให้สิทธิ์อนุญาต

## ประเภทและขนาด VM ทั่วไปสำหรับการพัฒนา ทดสอบ และการผลิต

- n2-standard-16

## ข้อมูลจำเพาะที่แนะนำสำหรับอินสแตนซ์การผลิตเดี่ยว

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>ส่วนประกอบ/ทรัพยากร</th><th colspan="10">Google Cloud Platform</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>16+ vCPU</p></td></tr><tr><td><p>ระบบปฏิบัติการ</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>หมายเหตุ:</strong><em>ไม่ </em>รองรับ Windows Server 2022 สำหรับเวอร์ชันก่อน 2023.3.1 ตั้งแต่เดือนเมษายน 2023 เป็นต้นไป ตัวติดตั้งสำหรับ Tableau Server ทุกเวอร์ชันบน Windows ก่อน 2023.3.1 จะบล็อกการติดตั้งบน Windows 2022</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>หน่วยความจำ</p></td><td colspan="10"><p>128+ GB RAM (4GB RAM ต่อหนึ่ง vCPU)</p></td></tr><tr><td><p>พื้นที่เก็บข้อมูล</p></td><td colspan="10"><p>ไดรฟ์ข้อมูลสองชุด:</p><p>ไดรฟ์ข้อมูล 30-50 GiB สำหรับระบบปฏิบัติการ</p><p>ไดรฟ์ข้อมูล 100 GiB หรือมากกว่าสำหรับ Tableau Server</p></td></tr><tr><td><p>ประเภทพื้นที่เก็บข้อมูล</p></td><td colspan="10"><p>SSD Persistent Disk มากกว่า 200 GB</p><p>หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ SSD Persistent Disk โปรดดู <a href="https://cloud.google.com/compute/docs/disks/">ตัวเลือกพื้นที่เก็บข้อมูล</a>ที่เว็บไซต์ Google Cloud Platform</p></td></tr><tr><td><p>เวลาหน่วงของดิสก์</p></td><td colspan="10"><p>ต่ำกว่าหรือเท่ากับ 20 มิลลิวินาทีตามที่วัดผลโดย <b>Avg (ค่าเฉลี่ย) การโอนย้ายดิสก์/วินาที</b> ของตัวนับประสิทธิภาพใน Windows</p></td></tr></tbody></table>