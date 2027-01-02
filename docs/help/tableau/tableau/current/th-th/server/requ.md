---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c572cfbabd6e4000f16791582db8aca33f1981eaa07a7ebe0fff2614c01286f2
title: ก่อนที่คุณจะติตตั้ง...
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/requ.md
canonical_url: https://help.tableau.com/current/server/th-th/requ.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9f03e8acdf874f16b4f69cc9205429abcf780371afb74788597140aa4a4287b
description: Understand requirements and recommendations before installing Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ก่อนที่คุณจะติตตั้ง...

**หมายเหตุ**: คุณสามารถค้นหาข้อมูลเพิ่มเติมเกี่ยวกับข้อกำหนดทางเทคนิคสำหรับ Tableau Server ได้จากเว็บไซต์ Tableau [ที่นี่](http://www.tableau.com/th-th/products/techspecs#server "ข้อมูลจำเพาะทางเทคนิคของ Tableau Server")

หัวข้อนี้มีข้อกำหนดและคำแนะนำที่คุณต้องพิจารณาก่อนที่จะติดตั้ง Tableau Server ในสภาพแวดล้อมการใช้งานจริง

- หากคุณยังใหม่กับ Tableau Server และต้องการนำไปปรับใช้ในองค์กรของคุณ เราขอแนะนำให้คุณปรับใช้ Tableau Server เป็นเซิร์ฟเวอร์เดียวในสภาพแวดล้อมการทดสอบก่อน วิธีที่ง่ายที่สุดในการติดตั้งเซิร์ฟเวอร์เดียวคือทำตามขั้นตอนใน [การเริ่มทำการติดตั้งอย่างรวดเร็ว](https://help.tableau.com/current/server/th-th/jumpstart.htm)
- หากคุณกำลังปรับใช้ Tableau Server ในคลัสเตอร์แบบกระจาย ให้ตรวจสอบ[ข้อกำหนดแบบกระจาย](https://help.tableau.com/current/server/th-th/distrib_requ.htm) นอกเหนือจากข้อกำหนดและคำแนะนำที่อธิบายไว้ในหัวข้อนี้

## กำลังตรวจสอบแผนการปรับใช้เซิร์ฟเวอร์ของคุณ

ก่อนที่คุณจะตกลงที่จะติดตั้งการปรับใช้ Tableau Server ใหม่ในองค์กรของคุณ โปรดอย่าลืมประเมินตัวเลือกของคุณอย่างรอบคอบ สำหรับองค์กรส่วนใหญ่ Tableau Cloud จะมอบโซลูชันการวิเคราะห์ที่น่าเชื่อถือ มีประสิทธิภาพ และคุ้มค่ากว่าเมื่อเปรียบเทียบกับ Tableau Server ที่โฮสต์ด้วยตัวเอง หากต้องการข้อมูลเกี่ยวกับอายุการใช้งานของ Tableau Cloud สำหรับองค์กรของคุณ โปรดตรวจสอบโพสต์ในบล็อก[ฉันควรย้ายการวิเคราะห์ของฉันไปยังระบบคลาวด์หรือไม่](https://www.tableau.com/th-th/blog/should-i-move-my-analytics-cloud)

ใช้งาน Tableau Server อยู่แล้วและต้องการย้ายไปยัง Tableau Cloud หรือไม่ ดู[คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)

## คำแนะนำด้านฮาร์ดแวร์สำหรับการติดตั้งที่ใช้งานจริง

รายการต่อไปนี้อธิบายคำแนะนำด้านฮาร์ดแวร์_ขั้นต่ำ_สำหรับการใช้งานจริง การติดตั้ง Tableau Server แบบโหนดเดียว

**สำคัญ:** คำแนะนำเหล่านี้เป็นคำแนะนำขั้นต่ำและอาจไม่สะท้อนถึงข้อกำหนดสำหรับการติดตั้งและองค์กรของคุณ ตัวอย่างเช่น มีปัจจัยหลายประการที่อาจส่งผลต่อข้อกำหนดพื้นที่ว่างในดิสก์ รวมถึงคุณจะเผยแพร่การแยกข้อมูล โฟลว์ และจำนวนเวิร์กบุ๊กไปยัง Tableau Server หรือไม่ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับสิ่งที่อาจส่งผลต่อข้อกำหนดพื้นที่ว่างในดิสก์ โปรดดู[ข้อกำหนดพื้นที่ดิสก์](https://help.tableau.com/current/server/th-th/requ_diskspace.htm)

<table class="table--plain"><colgroup><col><col style="width: 214px;"><col><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>ประเภทการติดตั้ง</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>โปรเซสเซอร์</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>พื้นที่ว่างในดิสก์</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3"><p>โหนดเดี่ยว</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><ul><li>64 บิต (x86_64 ชิปเซ็ต)</li><li>ต้องรองรับชุดเริ่มต้น SSE4.2 และ POPCNT</li><li>ไม่รองรับโปรเซสเซอร์ที่อิงตาม ARM</li></ul></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>8 คอร์ (16 vCPU), 2.0 GHz หรือสูงกว่า</p></td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1"><p>เวอร์ชัน 2022.3 และใหม่กว่า:</p><ul><li>128 GB</li></ul><p>เวอร์ชัน 2021.4.0 ถึงเวอร์ชัน 2022.1.x:</p><ul><li>64 GB</li></ul><p>เวอร์ชัน 2021.3.x และก่อนหน้า:</p><ul><li>32 GB</li></ul></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>50 GB</p></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">หากคุณทำการเพิ่ม Tableau Prep Conductor ไปยังการติดตั้ง Tableau Server ของคุณ เราขอแนะนำให้คุณเพิ่มโหนดที่สองและมอบหมายโหนดนี้ให้ใช้งาน Tableau Server Prep Conductor โหนดนี้ควรมี 4 คอร์ (8 vCPU) และ RAM 16 GB เป็นอย่างต่ำ</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" colspan="4">หน่วยความจําสลับที่แนะนํา: การตั้งค่าไฟล์หน้าเริ่มต้นของ Windows </td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>โหนดหลายรายการและการปรับใช้ทั่วทั้งองค์กร</p></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" colspan="4"><p colspan="4">ติดต่อ Tableau เพื่อรับคำแนะนำทางเทคนิค</p><p>โหนดจะต้องตรงกับคำแนะนำฮาร์ดแวร์ขั้นต่ำหรือสูงกว่า ยกเว้นในกรณีต่อไปนี้:</p><ul><li><p>โหนดแบ็กกราวเดอร์โดยเฉพาะที่เรียกใช้งานอินสแตนซ์ของแบ็กกราวเดอร์ได้ถึงสองรายการ ซึ่งสามารถยอมรับได้ถึงที่ 4 คอร์</p></li><li><p>โหนดที่มอบหมายสำหรับ Tableau Prep Conductor โดยเฉพาะ: มี 4 คอร์ (8 vCPU) และ RAM 16 GB เป็นอย่างต่ำ</p></li><li><p>โหนดเฉพาะสำหรับเกตเวย์อิสระ: ขั้นต่ำ 2 คอร์ (4 vCPU), RAM 8 GB และพื้นที่ว่างในดิสก์ 100 GB</p></li></ul></td></tr></tbody></table>

**ข้อสำคัญ:** ไม่สามารถตรวจสอบข้อกำหนดเกี่ยวกับพื้นที่ดิสก์ได้จนกว่าคุณจะเริ่มต้นการทำงานของ TSM

- พื้นที่ว่างในดิสก์จะคำนวณหลังจากแตกกไฟล์โปรแกรมการติดตั้งของ Tableau Server โปรแกรมการติดตั้งจะใช้พื้นที่ว่างประมาณ 1 GB คุณอาจจำเป็นต้องจัดสรรพื้นที่ดิสก์เพิ่มเติมโดยขึ้นอยู่กับปัจจัยต่าง ๆ เช่น คุณต้องการใช้การแยกข้อมูลด้วย
- **ข้อกำหนดด้านพื้นที่เก็บข้อมูลที่เชื่อมต่อกับเครือข่ายสำหรับที่จัดเก็บไฟล์ภายนอก:** หากคุณวางแผนจะกำหนดค่า [Tableau Server ที่ใช้ที่จัดเก็บไฟล์ภายนอก](https://help.tableau.com/current/server/th-th/server_external_filestore_storage.htm) คุณจะต้องประมาณการจำนวนพื้นที่จัดเก็บเพื่อกำหนดให้กับพื้นที่เก็บข้อมูลที่เชื่อมต่อกับเครือข่ายของคุณ
    
    การประมาณขนาดพื้นที่จัดเก็บ: คุณต้องคำนึงถึงปริมาณของพื้นที่จัดเก็บที่จำเป็นสำหรับการเผยแพร่และการรีเฟรชการแยกข้อมูล นอกจากนี้ คุณต้องคำนึงถึงขนาดการสำรองข้อมูลของที่เก็บด้วย เว้นแต่คุณจะเลือกตัวเลือกเพื่อทำการสำรองข้อมูลที่เก็บแยกต่างหากโดยเฉพาะตามที่อธิบายไว้ในหัวข้อ[ตัวเลือกที่ 2: สำรองข้อมูลของที่เก็บแยกต่างหาก](https://help.tableau.com/current/server/th-th/server_external_filestore_storage_backup_restore.htm#backup-repository-separately)
    
    - การแยกข้อมูล:
        - พิจารณาจำนวนของการแยกข้อมูลที่จะเผยแพร่ไปยัง Tableau Server และขนาดของการแยกข้อมูลแต่ละขนาด ทดสอบความต้องการของคุณโดยการเผยแพร่การแยกข้อมูลหลายรายการไปยัง Tableau Server จากนั้นตรวจสอบพื้นที่ดิสก์ที่ใช้ คุณสามารถใช้พื้นที่ดิสก์จำนวนนี้เพื่อช่วยให้คุณทราบจำนวนการแยกข้อมูลที่จะเผยแพร่ไปยัง Tableau Server เมื่อเวลาผ่านไป รวมถึงการแยกข้อมูลที่มีอยู่แต่ละรายการจะเพิ่มขนาดมากขึ้นเพียงใด
        - พิจารณาพื้นที่ที่ไดเรกทอรี temp จำเป็นต้องใช้ในระหว่างการรีเฟรชการแยกข้อมูล ไดเรกทอรี temp ซึ่งเป็นที่จัดเก็บการแยกข้อมูลในระหว่างการรีเฟรช อาจต้องใช้พื้นที่มากถึงสามเท่าของขนาดไฟล์การแยกข้อมูลขั้นสุดท้าย
    - สำรองข้อมูลที่เก็บ:
        - หากต้องการทราบข้อมูลโดยประมาณของข้อมูลในที่เก็บ ให้ตรวจดูขนาดของไดเรกทอรี `<data directory>/pgsql/data/base`
        - หากต้องการขนาดที่แน่นอนของข้อมูลที่เก็บ ให้เปิดไฟล์สำรองและใช้ขนาดของไฟล์ `workgroup.pg_dump`
- จำนวนคอร์จะขึ้นอยู่กับคอร์ "กายภาพ" คอร์กายภาพอาจหมายถึงฮาร์ดแวร์เซิร์ฟเวอร์จริง หรือคอร์ในเครื่องระบบเสมือน (VM) ก็ได้ ทั้งนี้การนับคอร์จะข้ามการไฮเปอร์เธรด
- RAM ที่แสดงคือปริมาณที่แนะนำขั้นต่ำสำหรับการติดตั้งโหนดเดี่ยว การติดตั้งของคุณอาจทำงานได้ดีขึ้นหากมี RAM มากขึ้น โดยขึ้นอยู่กับปัจจัยต่าง ๆ เช่น กิจกรรม จำนวนผู้ใช้ และงานที่ทำอยู่เบื้องหลัง

หากต้องการดูรายการคำแนะนำทั้งหมดและดูข้อกำหนดขั้นต่ำ โปรดดู [ข้อกำหนดและคำแนะนำด้านฮาร์ดแวร์ขั้นต่ำสำหรับ Tableau Server](https://help.tableau.com/current/server/th-th/server_hardware_min.htm) สำหรับข้อกำหนดด้านฮาร์ดแวร์ Tableau ใช้ภายในเพื่อทดสอบความสามารถในการปรับขนาด โปรดดู[คำแนะนำด้านฮาร์ดแวร์สำหรับการติดตั้งที่ใช้งานจริง](https://help.tableau.com/current/server/th-th/server_baseline_config.htm#Hardware)

สำหรับการปรับใช้ระบบคลาวด์สาธารณะบน Amazon Web Services และ Google Cloud Platform นั้น ที่จริงแล้ว “vCPU” ของทั้งคู่เป็นไฮเปอร์เธรด CPU ไม่ใช่คอร์ CPU แบบเต็ม เมื่อปรับขนาดอินสแตนซ์ระบบคลาวด์ คุณจะต้องใช้ vCPU มากเป็นสองเท่าตามข้อกำหนดของคอร์ CPU สำหรับ Tableau Server ที่กำหนด (ต้องใช้ 8 vCPU สำหรับการติดตั้งรุ่นทดลองขั้นต่ำ แนะนำให้ใช้ 16 vCPU สำหรับการติดตั้งโหนดเดียว)

## ข้อกำหนดของระบบปฏิบัติการ

รองรับระบบปฏิบัติการ Microsoft Windows Server 64 บิตต่อไปนี้

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1" style="width: 20%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 65%;"><col class="TableStyle-Basic-Border-Column-Column1" style="width: 15%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1">&nbsp;</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">2021.3.0 - 2023.3.0</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">2023.3.1 - 2026.2.x</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2016</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Windows Server 2019 (x64)</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">Windows Server 2022</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><strong>หมายเหตุ:</strong><em>ไม่ </em>รองรับ Windows Server 2022 สำหรับเวอร์ชันก่อน 2023.3.1 ตั้งแต่เดือนเมษายน 2023 เป็นต้นไป ตัวติดตั้งสำหรับ Tableau Server ทุกเวอร์ชันบน Windows ก่อน 2023.3.1 จะบล็อกการติดตั้งบน Windows 2022</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;"><img src="https://help.tableau.com/current/server/th-th/Img/greencheckmark.png" alt=""></td></tr></tbody></table>

โหนดทั้งหมดในคลัสเตอร์แบบหลายโหนดต้องมีระบบปฏิบัติการประเภทเดียวกันและเป็นเวอร์ชันหลักเดียวกันของระบบปฏิบัติการนั้น ตัวอย่างเช่น โหนดทั้งหมดของ Windows Server 2022

คุณไม่สามารถติดตั้งอินสแตนซ์แบบหลายโหนดของ Tableau Server บนการรวมกันของโหนด Linux และ Windows

## ไดเรกทอรีการติดตั้ง

ตามค่าเริ่มต้น Tableau Server จะติดตั้งบนไดรฟ์ระบบ ไดรฟ์ที่ติดตั้ง Windows คือไดรฟ์ระบบ ส่วนใหญ่ ไดรฟ์ระบบคือไดรฟ์ C:\\ ในกรณีค่าเริ่มต้นนี้ Tableau Server จะติดตั้งลงในไดเรกทอรีต่อไปนี้

- `C:\Program Files\Tableau\Tableau Server\packages`
- `C:\ProgramData\Tableau\Tableau Server`

อย่าระบุลิงก์สัญลักษณ์หรือตำแหน่งไดเรกทอรีข้อมูลบนไดรฟ์ข้อมูลระบบไฟล์เครือข่าย (NFS)

### ตำแหน่งการติดตั้งที่ไม่ใช่ค่าเริ่มต้น

แทนที่จะติดตั้งลงในไดรฟ์ระบบ องค์กรบางแห่งอาจจะติดตั้งแอปพลิเคชันในไดรฟ์แยกต่างหาก ระหว่างการติดตั้ง (หรือโดยการติดตั้งแบบอัตโนมัติ) คุณสามารถระบุตำแหน่งการติดตั้งอื่นได้ หากคุณเลือกไดรฟ์การติดตั้งหรือตำแหน่งโฟลเดอร์อื่นในระหว่างการตั้งค่า ไดเรกทอรีข้อมูลสำหรับ Tableau Server จะติดตั้งในเส้นทางเดียวกัน ซึ่งหมายความว่าหากคุณติดตั้งไปยังตำแหน่งที่ไม่ใช่ค่าเริ่มต้น ระบบจะไม่สร้างเส้นทาง `` `C:\ProgramData\Tableau\Tableau Server` `` ค่าเริ่มต้น

เมื่อคุณติดตั้งไปยังตำแหน่งที่ไม่ใช่ค่าเริ่มต้น คุณต้องคำนึงถึงสิ่งต่อไปนี้

- คุณอาจต้องกำหนดค่าสิทธิ์ของบัญชีบริการ “เรียกใช้เป็น” ด้วยตนเอง หากคุณไม่ได้ใช้บัญชีในเครื่องที่กำหนดไว้ล่วงหน้า NetworkServices เป็นบัญชีบริการ “เรียกใช้เป็น” คุณจะต้องตั้งค่าการอนุญาตสำหรับบัญชีที่คุณจะใช้ คุณต้องตั้งค่าการอนุญาตเหล่านี้หลังจากที่คุณติดตั้ง Tableau Server โปรดดู[ยืนยันสิทธิ์ของโฟลเดอร์](https://help.tableau.com/current/server/th-th/runas_confirm_read_ex.htm)
- ไฟล์บันทึกจัดเก็บใน `<installation path or drive>\data\tabsvc\logs` เส้นทาง `` `C:\ProgramData\Tableau\Tableau Server`\data\tabsvc\logs `` ในการติดตั้งเริ่มต้นจะได้รับการแปลงเป็น `<installation path or drive>\data\tabsvc\logs`
- คุณอาจต้องระบุตำแหน่งเดียวกันเมื่อคุณอัปเกรดเป็น Tableau Server เวอร์ชันใหม่กว่า หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการอัปเกรด โปรดดู [อัปเกรดภาพรวม Tableau Server](https://help.tableau.com/current/server/th-th/upgrade.htm)
    
    **หมายเหตุ:** หากคุณเรียกใช้ Tableau Server บน VM ไม่ว่าจะในเครื่องหรือในระบบคลาวด์ ให้ระวังความยุ่งยากที่อาจเกิดขึ้นจากการให้สิทธิ์อนุญาต ไม่ว่าคุณจะใช้งาน Tableau Server แบบสแตนด์อโลนหรือในคลัสเตอร์ หากคุณเพียงแค่อัปเกรด Tableau Server บน VM คุณไม่จำเป็นต้องดำเนินการใดๆ เพิ่มเติมเกี่ยวกับการให้สิทธิ์อนุญาต หากคุณวางแผนที่จะลอกแบบ VM เพื่อสร้างสภาพแวดล้อมที่ใช้งานจริงหรือสภาพแวดล้อมทดสอบใหม่เพื่ออัปเกรด คุณต้องปิดใช้งานใบอนุญาต Tableau Server ก่อนการลอกแบบ หากคุณไม่ทำเช่นนี้ สภาพแวดล้อมของ VM ใหม่อาจสิ้นสุดลงด้วยใบอนุญาตที่ไม่น่าเชื่อถือ และการพยายามอัปเกรดใดๆ จะล้มเหลว
    
    ในการลอกแบบ VM ตรวจสอบให้แน่ใจว่า Tableau Server ไม่มีใบอนุญาต (ใบอนุญาตทั้งหมดถูกปิดใช้งาน) หลังจากลอกแบบ VM แล้ว ให้เปิดใช้งานใบอนุญาต Tableau บน VM ที่ลอกแบบแล้ว และดำเนินการอัปเกรดต่อ
- เมื่อติดตั้งอินสแตนซ์แบบหลายโหนดของ Tableau Server ตำแหน่งการติดตั้ง (เส้นทาง) จะต้องเหมือนกันในทุกโหนด

## Tableau Prep Conductor

Tableau Prep Conductor เป็นหนึ่งในกระบวนการบน Tableau Server ซึ่งเรียกใช้โฟลว์รันโฟลว์ ตรวจสอบข้อมูลเข้าสู่ระบบการเชื่อมต่อ และส่งการแจ้งเตือนหากโฟลว์ล้มเหลว Tableau Prep Conductor ใช้ประโยชน์จากฟังก์ชันฟังก์ชันการกำหนดเวลาและการติดตามของ Tableau Server เพื่อให้คุณสามารถเรียกใช้โฟลว์โดยอัตโนมัติในการอัปเดตเอาต์พุตโฟลว์แทนการเข้าสู่ระบบ Tableau Prep Builder เพื่อเรียกใช้แต่ละโฟลว์ด้วยตนเองเมื่อข้อมูลของคุณเปลี่ยนแปลง

Tableau Prep Conductor ได้รับการอนุญาตแยกต่างหากและพร้อมใช้งานผ่านใบอนุญาต Data Management หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการให้สิทธิ์อนุญาต Tableau Prep Conductor โปรดดู[สิทธิ์อนุญาต Data Management](https://help.tableau.com/current/server/th-th/dm_license.htm)

เราขอแนะนำให้คุณเปิดใช้งาน Tableau Prep Conductor บนโหนดเฉพาะ หากต้องการข้อมูลเพิ่มเติม:

- หากคุณกำลังติดตั้ง Tableau Server ใหม่ โปรดดู [ขั้นตอนที่ 1 (ติดตั้งใหม่): ติดตั้ง Tableau Server ที่มี Tableau Prep Conductor](https://help.tableau.com/current/server/th-th/prep_conductor_new_install.htm)
- หากคุณกำลังเพิ่ม Tableau Prep Conductor ในการติดตั้ง Tableau Server ที่มีอยู่ โปรดดู [ขั้นตอนที่ 1 (การติดตั้งที่มีอยู่): เปิดใช้งาน Tableau Prep Conductor](https://help.tableau.com/current/server/th-th/prep_conductor_add_to_existing_install.htm)

## ข้อกำหนดเพิ่มเติม

ตรวจสอบให้แน่ใจว่าสภาพแวดล้อมของคุณเป็นไปตามข้อกำหนดเพิ่มเติมต่อไปนี้ด้วย

**ชื่อโฮสต์**

- Tableau Server จะต้องสามารถแก้ไขชื่อโฮสต์เป็นที่อยู่ IP โดยใช้เซิร์ฟเวอร์ชื่อโดเมน (DNS) หรือด้วยไฟล์โฮสต์ในเครื่องคอมพิวเตอร์ที่ใช้ Tableau Server โดยค่าเริ่มต้น ไฟล์โฮสต์จะถูกเก็บไว้ที่ `\Windows\System32\Drivers\etc\hosts`
- ชื่อโฮสต์ของเซิร์ฟเวอร์ต้องไม่เปลี่ยนแปลงหลังจากที่คุณเริ่ม Tableau Services Manager ในระหว่างกระบวนการตั้งค่า ตัวอย่างเช่น สิ่งนี้อาจเกิดขึ้นได้ หากคุณใช้แพ็คเกจ cloud-init เพื่อเริ่มต้นใช้งานเครื่องเสมือน และคุณติดตั้ง Tableau Server บนเครื่องเสมือนนั้น
- Tableau Server ไม่รองรับชื่อโฮสต์ที่มีเครื่องหมายขีดล่าง (\_)

**การตอบสนองอย่างรวดเร็วของ DNS**

เซิร์ฟเวอร์ชื่อโดเมนที่กำหนดค่าสำหรับโหนด Tableau Server ต้องตอบสนองอย่างรวดเร็วและเชื่อถือได้ต่อการค้นหาระเบียน A และ AAAA สำหรับชื่อโฮสต์ที่ใช้ระหว่างการแก้ไขรันไทม์ ซึ่งรวมถึงการส่งคืนการตอบสนองเชิงลบในเวลาที่เหมาะสม (เช่น NXDOMAIN) เมื่อไม่ได้ลงทะเบียนชื่อโฮสต์ การตอบสนองหรือการหมดเวลาของ DNS ที่ล่าช้าอาจทำให้การเชื่อมต่อและการค้นหาล่าช้าไปด้วย

**ที่อยู่ IP คงที่**

คอมพิวเตอร์ที่คุณติดตั้ง Tableau Server จะต้องมีที่อยู่ IPv4 หรือ IPv6 แบบคงที่

หากเปิดใช้งานทั้ง IPv4 และ IPv6 หรือใช้การ์ดเครือข่าย (NIC) หลายตัว อาจส่งผลให้เกิดพฤติกรรมที่ไม่คาดคิดได้ หากต้องการข้อมูลเพิ่มเติม โปรดดูหัวข้อต่อไปนี้

- **สำหรับการปรับใช้ Tableau Server ที่ทำงานบน Windows Server 2019:** การเปลี่ยนแปลงพฤติกรรมการกำหนดค่า IPv6 ของ Windows Server 2019 อาจส่งผลให้ IPv6 มีความสำคัญมากกว่า IPv4 หากต้องการตรวจสอบความสำคัญของ IPv6 โปรดอ่านบทความ [IP ของเซิร์ฟเวอร์ Tableau มีการเปลี่ยนแปลงและบริการ TSM บางส่วนไม่ถูกต้อง](https://help.salesforce.com/s/articleView?id=001474911&type=1)ในฐานความรู้ของ Tableau และอัปเดตการตั้งค่าคอมพิวเตอร์ของคุณ
- **เมื่อใช้ NIC หลายรายการ:** สำหรับการปรับใช้ที่ใช้ NIC หลายรายการ โปรดดู[แก้ไขปัญหาสถานะของกระบวนการที่ไม่สอดคล้องกัน](https://help.tableau.com/current/server/th-th/trouble_inconsistent_process_status.htm)สำหรับแนวทางปฏิบัติที่ดีที่สุด

**ไดรเวอร์ฐานข้อมูล**

ในการเชื่อมต่อกับแหล่งข้อมูลเฉพาะ คอมพิวเตอร์ที่คุณติดตั้ง Tableau Server จะต้องติดตั้งไดรเวอร์ฐานข้อมูลที่ถูกต้อง หากต้องการข้อมูลเพิ่มเติม โปรดดู [ไดรเวอร์ฐานข้อมูล](https://help.tableau.com/current/server/th-th/dbdriver.htm)

**พอร์ตที่ใช้ได้**

TSM และ Tableau Server ต่างต้องมีพอร์ต TCP ที่พร้อมใช้งานเพื่อให้คุณสามารถเข้าถึงได้ TSM มีค่าเริ่มต้นเป็นพอร์ต 8850 และบริการ Tableau Server Gateway มีค่าเริ่มต้นเป็นพอร์ต 80 เราขอแนะนำอย่างยิ่งให้คุณตรวจสอบให้แน่ใจว่าทั้งพอร์ต 8850 และ 80 ไม่ได้กำลังใช้อยู่ในระบบของคุณก่อนที่จะติดตั้ง Tableau Server หากพอร์ตเหล่านั้นไม่พร้อมใช้งาน พอร์ต TSM และเกตเวย์อาจทำการแมปใหม่แบบไดนามิกเป็นหมายเลขพอร์ตอื่น และเวลานี้ไม่มีอินเทอร์เฟซสำหรับแสดงว่าพอร์ตใดถูกทำการแมปใหม่

หากคุณกำลังติดตั้ง Tableau Server บนคอมพิวเตอร์ที่ใช้ IIS ด้วย (ไม่ใช่การปรับใช้ที่แนะนำ) คุณควรแก้ไขหมายเลขพอร์ตเกตเวย์ของ Tableau เพื่อหลีกเลี่ยงความขัดแย้งกับ IIS คุณสามารถระบุหมายเลขพอร์ตเกตเวย์อื่นได้ในระหว่างขั้นตอนการตั้งค่า

โปรดดู[พอร์ตของ Tableau Services Manager](https://help.tableau.com/current/server/th-th/ports.htm)

**การกำหนดค่าไฟร์วอลล์ในเครื่อง**

หากคุณใช้งานไฟร์วอลล์บนคอมพิวเตอร์ที่คุณจะติดตั้ง Tableau Server คุณจะต้องเปิดพอร์ตเริ่มต้นต่อไปนี้สำหรับปริมาณการใช้งาน Tableau Server จำนวนพอร์ตทั้งหมดยกเว้น 443 สามารถเปลี่ยนแปลงได้

<table class="simple-table" style=""><colgroup><col style="width: 10%;"><col style="width: 10%;"><col style="width: 50%;"><col><col></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">พอร์ต</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">TCP/UDP</th><th rowspan="2" style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">ใช้โดย&nbsp;...</th><th colspan="2" class="TableStyle-Basic-Border-HeadD-Column1-Header1">ประเภทการติดตั้ง</th></tr><tr class="TableStyle-Basic-Border-Head-Header1"><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadE-Column1-Header1">ทั้งหมด</th><th style="vertical-align:bottom;" class="TableStyle-Basic-Border-HeadD-Column1-Header1"><p>ความพร้อมใช้งานแบบกระจาย / ความพร้อมใช้งานสูง</p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">80</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">เกตเวย์</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">443</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">SSL เมื่อกำหนดค่า Tableau Server สำหรับ SSL เซิร์ฟเวอร์แอปพลิเคชันจะเปลี่ยนเส้นทางคำขอไปยังพอร์ตนี้ อย่าเปลี่ยนพอร์ตนี้</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8850</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">Tableau Services Manager</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8060</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ฐานข้อมูล PostgreSQL</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8061</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">พอร์ตตรวจสอบยืนยันการสำรองข้อมูล PostgreSQL</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;"><strong>X</strong></td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;">&nbsp;</td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">8000-9000</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ช่วงพอร์ตที่จองไว้ตามค่าเริ่มต้นสำหรับการแมปการประมวลผลของ Tableau แบบไดนามิก</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" style="text-align: center;">&nbsp;</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1" style="text-align: center;"><b>X</b></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">27000-27009</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">TCP</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">ช่วงพอร์ตที่บริการ Tableau Server for License ใช้ ช่วงนี้ต้องเปิดบนโหนดที่ใช้บริการ License และเข้าถึงได้จากโหนดอื่นๆ ตามค่าเริ่มต้น โหนดเริ่มต้นจะเรียกใช้บริการให้สิทธิ์อนุญาต</td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1" style="text-align: center;"><b>X</b></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1" style="text-align: center;">&nbsp;</td></tr></tbody></table>

โปรดดู[พอร์ตของ Tableau Services Manager](https://help.tableau.com/current/server/th-th/ports.htm)

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการกำหนดค่าไฟร์วอลล์ Windows ในเครื่อง โปรดดู เอกสารประกอบผลิตภัณฑ์ของ Microsoft

**ผู้ดูแลระบบในเครื่อง**

บัญชีที่คุณใช้เพื่อเรียกใช้ “การตั้งค่า” จะต้องเป็นสมาชิกของกลุ่ม “ผู้ดูแลระบบในเครื่อง” บนคอมพิวเตอร์ Windows ที่ติดตั้ง Tableau Server

โดยค่าเริ่มต้น คุณต้องใช้บัญชีที่มีสิทธิ์ผู้ดูแลระบบในเครื่องเพื่อเรียกใช้ Tableau Services Manager (TSM) Web UI และเครื่องมือ CLI ทว่าภายหลังจากที่คุณได้ติดตั้ง Tableau Server แล้ว คุณจะสามารถระบุกลุ่ม Windows สำหรับการดูแลระบบ TSM ได้ โปรดดู[กำหนดค่ากลุ่มการดูแลระบบ TSM ที่กำหนดเอง](https://help.tableau.com/current/server/th-th/security_tsm_admin_group.htm)

ให้ใช้ TSM เพื่อกำหนดค่าคอมโพเนนต์ Tableau Server ที่ต้องอาศัยการเข้าถึงระดับ OS เช่น กระบวนการ การตรวจสอบสิทธิ์ ไฟล์บันทึก การให้สิทธิ์อนุญาต และการแจ้งเตือน โปรดดู [การตรวจสอบสิทธิ์ TSM](https://help.tableau.com/current/server/th-th/tsm_overview.htm#Authenti)

การดูแลระบบเฉพาะ Tableau เช่น การนำเข้าผู้ใช้ การสร้างไซต์ การเขียนเว็บ ฯลฯ จะดำเนินการโดยผู้ดูแลระบบ Tableau Server คุณสามารถกำหนดค่าบัญชีการดูแลระบบเหล่านี้โดยกำหนดบทบาทให้กับผู้ใช้หลังจากที่คุณติดตั้ง บัญชีผู้ดูแลระบบ Tableau Server เริ่มต้นถูกสร้างขึ้นโดยเป็นส่วนหนึ่งของกระบวนการติดตั้ง โปรดดู [เพิ่มบัญชีผู้ดุแลระบบ](https://help.tableau.com/current/server/th-th/startup.htm)

**เรียกใช้งานในฐานะบัญชีบริการ**

บัญชีบริการ “เรียกใช้เป็น” สำหรับบริการ Tableau Server ที่จะทำงานภายใต้นั้นมีประโยชน์ หากคุณใช้ “การตรวจสอบสิทธิ์ NT” กับแหล่งข้อมูล หรือหากคุณกำลังวางแผนที่จะทำการเลียนแบบ SQL Server หากต้องการข้อมูลเพิ่มเติม โปรดดู [เรียกใช้งานในฐานะบัญชีบริการ](https://help.tableau.com/current/server/th-th/runas.htm) และ [การเลียนแบบ SQL Server](https://help.tableau.com/current/server/th-th/impers.htm)

ในบางองค์กรจะนำนโยบายกลุ่มหรือโซลูชันการจัดการระบบอื่น ๆ ไปใช้เพื่อกำหนดมาตรฐานของสิทธิ์และบัญชีในเซิร์ฟเวอร์แอปพลิเคชัน หากองค์กรของคุณเรียกใช้โซลูชันประเภทดังกล่าว อย่าลืมกำหนดค่าระบบให้เอื้ออำนวยต่อสิทธิ์โฟลเดอร์ที่จำเป็นต้องใช้ในบัญชีบริการ “เรียกใช้เป็น” โปรดดู[ยืนยันสิทธิ์ของโฟลเดอร์](https://help.tableau.com/current/server/th-th/runas_confirm_read_ex.htm)

**ซอฟต์แวร์ป้องกันไวรัส**

ซอฟต์แวร์ป้องกันไวรัสที่สแกนไดเรกทอรีที่ Tableau Server ใช้อาจขัดขวางการติดตั้งและการใช้งาน Tableau Serve ที่ดำเนินอยู่ ในบางกรณี การขัดขวางนี้อาจทำให้การติดตั้งล้มเหลว เกิดปัญหาการเริ่มต้น Tableau Server หรือกระทบต่อประสิทธิภาพ หากคุณวางแผนจะใช้ซอฟต์แวร์ป้องกันไวรัสในคอมพิวเตอร์ที่ใช้งาน Tableau Server ให้ปฏิบัติตามคำแนะนำใน[บทความฐานความรู้](http://kb.tableau.com/articles/howto/improving-performance-by-using-antivirus-exclusions?lang=th-th)

_ดำเนินการต่อในขั้นตอนต่อไป: [ติดตั้งและกำหนดค่า Tableau Server](https://help.tableau.com/current/server/th-th/install_config_top.htm)_