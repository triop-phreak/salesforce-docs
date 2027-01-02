---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f64a920e84fdeb5d01d80eeaf6882a817eb5acb4cc216b78c99bb5fc39d6e63f
title: การเลือกประเภทและขนาดเครื่องระบบเสมือนของ Microsoft Azure
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/ts_azure_virtual_machine_selection.md
canonical_url: https://help.tableau.com/current/server/th-th/ts_azure_virtual_machine_selection.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 787e51803f2cc4ab1b0c0cc817a51d6ced7ee73473b48f567e511badac59f42a
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การเลือกประเภทและขนาดเครื่องระบบเสมือนของ Microsoft Azure

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

Microsoft Azure มีอิมเมจ VM หลายประเภทในขนาดที่แตกต่างกัน การเลือกอิมเมจ VM ที่เหมาะสมสำหรับเวิร์กโหลดของคุณถือเป็นปัจจัยสำคัญสำหรับการปรับใช้ Tableau Server ให้ประสบความสำเร็จ คุณสามารถเลือกอิมเมจ Microsoft Azure VM ได้หลากหลาย หากต้องการข้อมูลรายการประเภทและขนาดของอิมเมจ VM ทั้งหมดที่มีอยู่ ให้ดูที่[ซีรีส์เครื่องระบบเสมือน](https://azure.microsoft.com/en-us/pricing/details/virtual-machines/series/)ที่เว็บไซต์ Microsoft Azure

สิ่งสำคัญคือต้องเลือกอิมเมจที่สามารถเรียกใช้ Tableau Server ได้ อิมเมจ VM ต้องเป็นไปตาม[แนวทางฮาร์ดแวร์](http://www.tableau.com/th-th/products/techspecs#server)ของ Tableau Server (ต้องมีอย่างน้อย 8 คอร์และ RAM ขนาด 128 GB) เราขอแนะนำให้คุณเลือกอินสแตนซ์ที่รองรับ[ที่เก็บข้อมูลพรีเมียม](https://docs.microsoft.com/en-us/azure/storage/common/storage-premium-storage)ของ Azure

อย่างน้อยที่สุด Tableau Server 64 บิตต้องใช้ CPU 4 คอร์ (เทียบเท่ากับ Azure vCPU 8 ตัว) และ RAM ขนาด 64 GB อย่างไรก็ตาม ขอแนะนำให้ใช้คอร์ CPU ทั้งหมด 8 คอร์ (Azure vCPU 16 ตัว) และ RAM ขนาด 128GB สำหรับ Microsoft Azure VM เวอร์ชันที่ใช้งานจริงเพียงรายการเดียว

## ประเภทและขนาด VM ทั่วไปสำหรับการพัฒนา ทดสอบ และการผลิต

- ซีรีส์ D – D13, D14, D16
- ซีรีส์ DS – DS13, DS14

**หมายเหตุ:** เราขอแนะนำให้คุณใช้ VM ซีรีส์ DS กับ “ที่เก็บข้อมูลพรีเมียม” ซึ่งถือว่าดีที่สุดสำหรับฐานข้อมูลและแอปพลิเคชันประสิทธิภาพสูงอื่นๆ โดยทั่วไปแล้ว อินสแตนซ์ D16s\_v3 หรือ DS13\_V2 ถือเป็นตัวเลือกที่ดี สำหรับวัตถุประสงค์ด้านหลักฐานพิสูจน์แนวคิด คุณอาจพบเครื่องระบบเสมือนที่ยอมรับได้เพียง 4 คอร์เท่านั้น (เช่น DS13\_V2)

ใช้ดิสก์ 2 หรือ 3 ดิสก์ในการกำหนดค่า RAID 0 เพื่อให้ได้รับการดำเนินการอินพุต/เอาต์พุตต่อวินาที (IOPS) ที่เพียงพอบนโวลุ่มเดียวเพื่อให้มีปริมาณงานของดิสก์สูง ดิสก์ 2 ดิสก์ที่แยกเป็นโวลุ่มเดียวมีประสิทธิภาพที่ดีเพียงพอสำหรับโหนดเพิ่มเติมที่ไม่ได้โฮสต์ที่เก็บ หากคุณกำลังใช้งาน Tableau Server บนคอมพิวเตอร์เครื่องเดียว ให้ใช้ไดรฟ์สามตัวที่แยกเป็นโวลุ่มเดียว (RAID 0) เพื่อเพิ่มประสิทธิภาพของดิสก์ เนื่องจากจะมีการดำเนินงานกับดิสก์บนคอมพิวเตอร์เครื่องนั้นมากขึ้น

## ข้อมูลจำเพาะที่แนะนำสำหรับอินสแตนซ์การผลิตเดี่ยว

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><tbody><tr><th>ส่วนประกอบ/ทรัพยากร</th><th colspan="10">Microsoft Azure</th></tr><tr><td><p>CPU</p></td><td colspan="10"><p>vCPU 16 คอร์</p></td></tr><tr><td><p>ระบบปฏิบัติการ</p></td><td colspan="10"> <div><table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>หมายเหตุ:</strong><em>ไม่ </em>รองรับ Windows Server 2022 สำหรับเวอร์ชันก่อน 2023.3.1 ตั้งแต่เดือนเมษายน 2023 เป็นต้นไป ตัวติดตั้งสำหรับ Tableau Server ทุกเวอร์ชันบน Windows ก่อน 2023.3.1 จะบล็อกการติดตั้งบน Windows 2022</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr></tbody></table></div></td></tr><tr><td><p>หน่วยความจำ</p></td><td colspan="10"><p>128+ GB RAM (4GB RAM ต่อหนึ่ง vCPU)</p></td></tr><tr><td><p>พื้นที่เก็บข้อมูล</p></td><td colspan="10"><p>ไดรฟ์ข้อมูลสองชุด:</p><p>ไดรฟ์ข้อมูล 30-50 GiB สำหรับระบบปฏิบัติการ</p><p>ไดรฟ์ข้อมูล 100 GiB หรือมากกว่าสำหรับ Tableau Server</p></td></tr><tr><td><p>ประเภทพื้นที่เก็บข้อมูล</p></td><td colspan="10"><p>ที่เก็บข้อมูลพรีเมียม P20 (512GB)++</p><p>หากต้องการข้อมูลเพิ่มเติม โปรดดู<a href="https://docs.microsoft.com/en-us/azure/storage/common/storage-premium-storage" target="_blank">ที่เก็บข้อมูลพรีเมียมที่มีประสิทธิภาพสูงและดิสก์ที่มีการจัดการสำหรับ VM</a> ที่เว็บไซต์ Microsoft Azure</p></td></tr><tr><td><p>เวลาหน่วงของดิสก์</p></td><td colspan="10"><p>ต่ำกว่าหรือเท่ากับ 20 มิลลิวินาทีตามที่วัดผลโดย <b>Avg (ค่าเฉลี่ย) การโอนย้ายดิสก์/วินาที</b> ของตัวนับประสิทธิภาพใน Windows</p></td></tr></tbody></table>