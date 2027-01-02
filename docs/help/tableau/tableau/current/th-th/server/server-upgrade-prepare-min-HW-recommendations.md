---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 734c729f0589cbfe92719f526864af5dd75acb495fee0f0ee9e9dcbfbe9183d3
title: อัปเกรดเซิร์ฟเวอร์ - ข้อแนะนำด้านฮาร์ดแวร์ขั้นต่ำ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/server-upgrade-prepare-min-HW-recommendations.md
canonical_url: https://help.tableau.com/current/server/th-th/server-upgrade-prepare-min-HW-recommendations.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ba834d7a7cf83aa7f97d481457a246d71cc13c90129c2e921dbe8b619b506ad3
description: Review minimum hardware recommendations before a Tableau Server upgrade.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# อัปเกรดเซิร์ฟเวอร์ - ข้อแนะนำด้านฮาร์ดแวร์ขั้นต่ำ

สำหรับการใช้งานในสภาพแวดล้อมจริง คอมพิวเตอร์ที่คุณอัปเกรด Tableau Server ควรตรงตามหรือเกินข้อแนะนำด้านฮาร์ดแวร์ขั้นต่ำ คำแนะนำเหล่านี้เป็นคำแนะนำทั่วไป ความต้องการของระบบที่แท้จริงสำหรับการติดตั้ง Tableau Server อาจแตกต่างกันไปตามปัจจัยหลายประการ รวมถึงจำนวนผู้ใช้ จำนวนและขนาดของการแยกข้อมูล หากโปรแกรมการตั้งค่าพบว่าคอมพิวเตอร์ของคุณไม่ตรงตามคำแนะนำต่อไปนี้ คุณจะได้รับคำเตือน แต่คุณสามารถดำเนินการกระบวนการตั้งค่าต่อไปได้ ข้อแนะนำขั้นต่ำที่ระบุไว้ในที่นี้มีวัตถุประสงค์เพื่อเป็นแนวทางทั่วไป อย่างไรก็ตาม ข้อแนะนำสำหรับสภาพแวดล้อมของคุณอาจแตกต่างกันไป หากต้องการข้อมูลเพิ่มเติม โปรดดู [ส่วนข้อแนะนำด้านฮาร์ดแวร์ขั้นต่ำ](https://help.tableau.com/current/server/th-th/server_baseline_config.htm#hardware-recommendations) ของหัวข้อ[การกำหนดค่าพื้นฐานที่แนะนำ](https://help.tableau.com/current/server/th-th/server_baseline_config.htm)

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

หากต้องการคำแนะนำด้านฮาร์ดแวร์ของ Tableau Server ในคลาวด์ ให้ดูข้อมูลต่อไปนี้:

- [การเลือกประเภทและขนาดอินสแตนซ์ AWS](https://help.tableau.com/current/server/th-th/ts_aws_virtual_machine_selection.htm)
- [การเลือกประเภทและขนาดเครื่องเสมือน Google Compute Engine](https://help.tableau.com/current/server/th-th/ts_gcp_virtual_machine_selection.htm)
- [การเลือกประเภทและขนาดเครื่องระบบเสมือนของ Microsoft Azure](https://help.tableau.com/current/server/th-th/ts_azure_virtual_machine_selection.htm)

## การระบุฮาร์ดแวร์คอมพิวเตอร์

หากต้องการระบุว่าคอมพิวเตอร์เครื่องหนึ่งมีคอร์กายภาพเท่าใด โปรแกรมการตั้งค่า Tableau Server จะค้นหาในระบบปฏิบัติการ วิธีการดูข้อมูลฮาร์ดแวร์ที่โปรแกรมการติดตั้งตรวจพบในคอมพิวเตอร์ของคุณ ให้เปิดไฟล์ `tabadmin.log` ในโฟลเดอร์ต่อไปนี้บนคอมพิวเตอร์ที่คุณกำลังจะติดตั้ง Tableau Server:

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\tabadmin.log

ในไฟล์ `tabadmin.log` ให้มองหาบรรทัดที่คล้ายกับต่อไปนี้ บรรทัดเหล่านี้จะให้ข้อมูลเกี่ยวกับคอร์กายภาพและคอร์ตรรกะที่โปรแกรมการตั้งค่าตรวจพบ และจะใช้เพื่อกำหนดจำนวนคอร์ที่ใช้สำหรับการให้สิทธิ์ใช้งาน

2015-04-09 14:22:29.533 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Running hardware check

2015-04-09 14:22:29.713 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Detected 12 cores and 34281857024 bytes of memory

2015-04-09 14:22:29.716 -0700\_DEBUG\_10.36.2.32:<machine name>\_:\_pid=21488\_0x2cd83560\_\_user=\_\_request=\_\_ Hardware meets recommended specifications. Default values will be used.

### ระบุจำนวนคอร์บนคอมพิวเตอร์ของคุณด้วยตนเอง

**หมายเหตุ:** ขั้นตอนนี้จะแทนที่กระบวนการที่เก่ากว่าในการกําหนดจํานวนคอร์โดยใช้ WMIC ซึ่ง Microsoft เลิกใช้งานแล้ว

หากต้องการระบุด้วยตนเองว่าเซิร์ฟเวอร์ของคุณมีคอร์แบบกายภาพจำนวนเท่าใด คุณสามารถใช้ Powershell ได้ ซึ่งมีประโยชน์หากคุณไม่ทราบว่าคอมพิวเตอร์ของคุณเป็นไปตามข้อกำหนดฮาร์ดแวร์ขั้นต่ำสำหรับการติดตั้ง Tableau Server หรือไม่

1. เปิด Powershell
2. ป้อนคําสั่งต่อไปนี้ ซึ่งจะแสดงรายการตัวประมวลผลเชิงตรรกะ รวมถึงคอร์แบบกายภาพ:
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![หน้าต่างข้อความแจ้งคำสั่งจะแสดง ID อุปกรณ์และจำนวนคอร์สำหรับ CPU ของคอมพิวเตอร์](/tableau/current/th-th/server/th-th/Img/server_hardware_cores-powershell.jpg)
    
    ในตัวอย่างข้างต้น เซิร์ฟเวอร์มีคอร์แบบกายภาพทั้งหมด 18 คอร์ ส่งผลให้มีคอร์เชิงตรรกะ 36 คอร์

ดำเนินการต่อไปที่[อัปเกรดเซิร์ฟเวอร์ - ตรวจดูว่ามีอะไรเปลี่ยนแปลง](https://help.tableau.com/current/server/th-th/server-upgrade-prepare-whats-changed.htm)