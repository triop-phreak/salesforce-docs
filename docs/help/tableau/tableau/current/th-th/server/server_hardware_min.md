---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bf3a469dcfbdb8e26b9eec0161f4f8c5f389d359f2ea9bd3822f1e426ee0668c
title: ข้อกำหนดและคำแนะนำด้านฮาร์ดแวร์ขั้นต่ำสำหรับ Tableau Server
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/server_hardware_min.md
canonical_url: https://help.tableau.com/current/server/th-th/server_hardware_min.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c23c7de7a709d7f526fe8fe4c7f4ead482e41ffe7a956a540f818e1787ffeae5
description: Minimum hardware requirements and recommendations for Tableau Server.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ข้อกำหนดและคำแนะนำด้านฮาร์ดแวร์ขั้นต่ำสำหรับ Tableau Server

ข้อกำหนดขั้นต่ำและคำแนะนำด้านฮาร์ดแวร์ต่อไปนี้จะใช้กับคอมพิวเตอร์ทุกเครื่องที่ใช้งาน Tableau Server รวมถึงฮาร์ดแวร์จริงและระบบเครื่องเสมือน (VM):

- **ข้อกำหนดขั้นต่ำสำหรับการติดตั้ง**จะแสดงถึงฮาร์ดแวร์ขั้นต่ำที่คอมพิวเตอร์ของคุณต้องมีเพื่อติดตั้ง Tableau Server เราขอแนะนำให้คุณใช้ Tableau Server บนเซิร์ฟเวอร์โดยใช้ค่าเหล่านี้ แม้ว่าจะเป็นเพียงการทดสอบก็ตาม คุณอาจพบว่ามีประสิทธิภาพต่ำและประสบการณ์ที่ไม่เหมือนจริง ทั้งนี้ขึ้นอยู่กับฟีเจอร์ที่คุณได้รับสิทธิ์อนุญาตและกำลังใช้งาน ในบางกรณี Tableau Server อาจไม่เริ่มทำงานหากไม่มีหน่วยความจำอย่างน้อย 20GB
    
    สำหรับการทดสอบการสร้างต้นแบบและการทดสอบหลักฐานพิสูจน์แนวคิด (PoC) เราขอแนะนำให้คุณใช้ Tableau Cloud ซึ่งจะทำให้คุณมีโอกาสได้สัมผัสกับ Tableau Server บนฮาร์ดแวร์ที่มีขนาดเหมาะสม
- **คำแนะนำขั้นต่ำสำหรับสภาพแวดล้อมการใช้งานจริง** จะสูงกว่าข้อกำหนดขั้นต่ำในการติดตั้ง และแสดงถึงการกำหนดค่าฮาร์ดแวร์ขั้นต่ำที่คุณควรใช้สำหรับการติดตั้งบนโหนดที่ใช้งานจริงส่วนใหญ่ หากคอมพิวเตอร์ของคุณตรงตามข้อกำหนดการติดตั้งขั้นต่ำแต่ไม่ตรงตามคำแนะนำเหล่านี้ โปรแกรมติดตั้งจะเตือนคุณ แต่คุณสามารถดำเนินการติดตั้งต่อไปได้ สำหรับบางโหนดที่ใช้เฉพาะกับงานและกระบวนการเฉพาะทาง เช่น แบ็กกราวเดอร์หรือ Prep คุณอาจใช้เซิร์ฟเวอร์ที่ไม่ตรงตามคำแนะนำนี้ได้
    
    ข้อแนะนำขั้นต่ำที่ระบุไว้ในที่นี้มีวัตถุประสงค์เพื่อเป็นแนวทางทั่วไป อย่างไรก็ตาม ข้อแนะนำสำหรับสภาพแวดล้อมของคุณอาจแตกต่างกันไป หากต้องการข้อมูลเพิ่มเติม โปรดดู [ส่วนข้อแนะนำด้านฮาร์ดแวร์ขั้นต่ำ](https://help.tableau.com/current/server/th-th/server_baseline_config.htm#hardware-recommendations) ของหัวข้อ[การกำหนดค่าพื้นฐานที่แนะนำ](https://help.tableau.com/current/server/th-th/server_baseline_config.htm)

นอกจากนี้ คุณไม่ควรติดตั้ง Tableau Server บนเครื่องคอมพิวเตอร์หรือบนอินสแตนซ์ VM ที่ใช้งานแอปพลิเคชันซึ่งต้องใช้ทรัพยากรสูง เช่น ฐานข้อมูลหรือเซิร์ฟเวอร์แอปพลิเคชัน หรือบนอินสแตนซ์ VM ที่ใช้ทรัพยากรที่ใช้ร่วมกัน

**หมายเหตุ**: หากคุณติดตั้ง Tableau Server บนคอมพิวเตอร์ที่ตรงตามข้อกำหนดขั้นต่ำ แต่มีคอร์ไม่ถึง 8 คอร์และมีหน่วยความจำไม่ถึง 16 GB จำนวนเริ่มต้นของกระบวนการทั้งหมดที่ติดตั้งจะลดลงเหลือหนึ่งในแต่ละกระบวนการตามการออกแบบ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับกระบวนการ โปรดดู [ขีดจำกัดกระบวนการของเซิร์ฟเวอร์](https://help.tableau.com/current/server/th-th/distrib_process.htm)

กำลังมองหา Tableau Server สำหรับ Linux ใช่ไหม ดูที่[ข้อกำหนดและคำแนะนำด้านฮาร์ดแวร์ขั้นต่ำสำหรับ Tableau Server](https://help.tableau.com/current/server-linux/th-th/server_hardware_min.htm "เปิดหัวข้อในแท็บเบราว์เซอร์ใหม่")

## ข้อกำหนดฮาร์ดแวร์ขั้นต่ำในการติดตั้ง

เราขอแนะนำเป็นอย่างยิ่งให้ทำการทดสอบหลักฐานพิสูจน์แนวคิด (PoC) หรือสร้างต้นแบบโดยใช้ Tableau Cloud ซึ่งจะรับประกันว่าคุณจะใช้งานระบบโดยมีทรัพยากรเพียงพอ

คอมพิวเตอร์ที่คุณกำลังติดตั้งหรืออัปเกรด Tableau Server ต้องเป็นไปตามข้อกำหนดฮาร์ดแวร์ขั้นต่ำในการติดตั้ง หากโปรแกรมการตั้งค่าพบว่าคอมพิวเตอร์ของคุณไม่ตรงตามข้อกำหนดต่อไปนี้ คุณจะไม่สามารถติดตั้ง Tableau Server ได้ การมีคอมพิวเตอร์ตรงตามข้อกำหนดเหล่านี้ไม่ได้รับประกันว่าคุณจะได้รับประสบการณ์ที่ดีในการทดสอบ Tableau Server

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีที่โปรแกรมการตั้งค่าระบุฮาร์ดแวร์ โปรดดู [การระบุฮาร์ดแวร์คอมพิวเตอร์](#Determin)

**ข้อกำหนดฮาร์ดแวร์ขั้นต่ำ**

ข้อกำหนดขั้นต่ำเหล่านี้มีไว้สำหรับการติดตั้ง Tableau Server แต่ไม่รับประกันการทดสอบหรือการใช้งานที่ประสบความสำเร็จ หากต้องการคำแนะนำด้านฮาร์ดแวร์ขั้นต่ำสำหรับสภาพแวดล้อมการใช้งานจริง โปรดดู[คำแนะนำด้านฮาร์ดแวร์ขั้นต่ำในสภาพแวดล้อมการใช้งานจริง](#MinRecs).

<table class="table--plain"><colgroup><col style="width: 20%;"><col style="width: 8%;"><col style="width: 10%;"><col style="width: 6%;"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><em>โปรเซสเซอร์</em></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>CPU</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>RAM</i></p></th><th style="text-align: left;" class="TableStyle-Basic-Border-HeadE-Column1-Header1"><p><i>พื้นที่ว่างในดิสก์</i></p></th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td><ul><li>64 บิต ( x64 ชิปเซ็ต)</li><li>ต้องรองรับชุดเริ่มต้น SSE4.2 และ POPCNT</li><li>ไม่รองรับโปรเซสเซอร์ที่อิงตาม ARM</li></ul></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>4 คอร์ (8 vCPUs)</p></td><td class="TableStyle-Basic-Border-BodyB-Column1-Body1"><p>เวอร์ชัน 2022.3 และใหม่กว่า:</p><ul><li>64 GB - โหนดเริ่มต้น</li><li>16 GB - โหนดเพิ่มเติม</li></ul><p>เวอร์ชัน 2022.1 และก่อนหน้า:</p><ul><li>16 GB - ทุกโหนด</li></ul></td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1"><p>15 GB</p></td></tr></tbody></table>

- พื้นที่ว่างในดิสก์จะคำนวณหลังจากแตกกไฟล์โปรแกรมการติดตั้งของ Tableau Server โปรแกรมการติดตั้งจะใช้พื้นที่ว่างประมาณ 1 GB คุณอาจจำเป็นต้องจัดสรรพื้นที่ดิสก์เพิ่มเติมโดยขึ้นอยู่กับปัจจัยต่าง ๆ เช่น คุณต้องการใช้การแยกข้อมูลด้วย
- จำนวนคอร์จะขึ้นอยู่กับคอร์ "กายภาพ" คอร์กายภาพอาจหมายถึงฮาร์ดแวร์เซิร์ฟเวอร์จริง หรือคอร์ในเครื่องระบบเสมือน (VM) ก็ได้ ทั้งนี้การนับคอร์จะข้ามการไฮเปอร์เธรด

## คำแนะนำด้านฮาร์ดแวร์ขั้นต่ำในสภาพแวดล้อมการใช้งานจริง

สำหรับการใช้งานในสภาพแวดล้อมจริง ในหลายกรณีคอมพิวเตอร์ที่คุณติดตั้งหรืออัปเกรด Tableau Server ควรตรงตามหรือเกินคำแนะนำด้านฮาร์ดแวร์ขั้นต่ำ คำแนะนำเหล่านี้เป็นคำแนะนำทั่วไป ความต้องการของระบบที่แท้จริงสำหรับการติดตั้ง Tableau Server อาจแตกต่างกันไปตามปัจจัยหลายประการ รวมถึงจำนวนผู้ใช้ จำนวนและขนาดของการแยกข้อมูล ตลอดจนฟีเจอร์ที่คุณได้รับสิทธิ์อนุญาต หากโปรแกรมการตั้งค่าพบว่าคอมพิวเตอร์ของคุณไม่ตรงตามคำแนะนำต่อไปนี้ คุณจะได้รับคำเตือน แต่คุณสามารถดำเนินการกระบวนการติดตั้งต่อไปได้ หากต้องการข้อมูลเพิ่มเติม โปรดดู [คำแนะนำด้านฮาร์ดแวร์สำหรับการติดตั้งที่ใช้งานจริง](https://help.tableau.com/current/server/th-th/server_baseline_config.htm#Hardware)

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

หากต้องการดูรายการคำแนะนำทั้งหมดและดูข้อกำหนดขั้นต่ำ โปรดดู [ข้อกำหนดและคำแนะนำด้านฮาร์ดแวร์ขั้นต่ำสำหรับ Tableau Server](#) สำหรับข้อกำหนดด้านฮาร์ดแวร์ Tableau ใช้ภายในเพื่อทดสอบความสามารถในการปรับขนาด โปรดดู[คำแนะนำด้านฮาร์ดแวร์สำหรับการติดตั้งที่ใช้งานจริง](https://help.tableau.com/current/server/th-th/server_baseline_config.htm#Hardware)

หากต้องการคำแนะนำด้านฮาร์ดแวร์ของ Tableau Server ในคลาวด์ ให้ดูข้อมูลต่อไปนี้:

- [การเลือกประเภทและขนาดอินสแตนซ์ AWS](https://help.tableau.com/current/server/th-th/ts_aws_virtual_machine_selection.htm)
- [การเลือกประเภทและขนาดเครื่องเสมือน Google Compute Engine](https://help.tableau.com/current/server/th-th/ts_gcp_virtual_machine_selection.htm)
- [การเลือกประเภทและขนาดเครื่องระบบเสมือนของ Microsoft Azure](https://help.tableau.com/current/server/th-th/ts_azure_virtual_machine_selection.htm)

## การระบุฮาร์ดแวร์คอมพิวเตอร์

หากต้องการระบุว่าคอมพิวเตอร์เครื่องหนึ่งมีคอร์กายภาพเท่าใด โปรแกรมการตั้งค่า Tableau Server จะค้นหาในระบบปฏิบัติการ วิธีการดูข้อมูลฮาร์ดแวร์ที่โปรแกรมการติดตั้งตรวจพบในคอมพิวเตอร์ของคุณ ให้เปิดไฟล์ `app-install.log` ในโฟลเดอร์ต่อไปนี้บนคอมพิวเตอร์ที่คุณกำลังจะติดตั้ง Tableau Server:

<install directory>\\ProgramData\\Tableau\\Tableau Server\\logs\\app-install.log

ในไฟล์ `app-install.log` ให้มองหาบรรทัดที่คล้ายกับต่อไปนี้ บรรทัดเหล่านี้จะให้ข้อมูลเกี่ยวกับคอร์กายภาพที่โปรแกรมการตั้งค่าตรวจพบ และจะใช้เพื่อกำหนดจำนวนคอร์ที่ใช้สำหรับการให้สิทธิ์ใช้งาน ตลอดจนจำนวนหน่วยความจำของระบบที่ตรวจพบ

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System processor count = 8

2020-11-24 17:40:43.842 +0000 main : DEBUG com.tableausoftware.tabadmin.configuration.builder.BootstrapConfigurationBuilder - System memory = 64383MB

### ระบุจำนวนคอร์บนคอมพิวเตอร์ของคุณด้วยตนเอง

**หมายเหตุ:** ขั้นตอนนี้จะแทนที่กระบวนการที่เก่ากว่าในการกําหนดจํานวนคอร์โดยใช้ WMIC ซึ่ง Microsoft เลิกใช้งานแล้ว

หากต้องการระบุด้วยตนเองว่าเซิร์ฟเวอร์ของคุณมีคอร์แบบกายภาพจำนวนเท่าใด คุณสามารถใช้ Powershell ได้ ซึ่งมีประโยชน์หากคุณไม่ทราบว่าคอมพิวเตอร์ของคุณเป็นไปตามข้อกำหนดฮาร์ดแวร์ขั้นต่ำสำหรับการติดตั้ง Tableau Server หรือไม่

1. เปิด Powershell
2. ป้อนคําสั่งต่อไปนี้ ซึ่งจะแสดงรายการตัวประมวลผลเชิงตรรกะ รวมถึงคอร์แบบกายภาพ:
    
    Get-CimInstance -ClassName Win32\_Processor | Select-Object DeviceID, NumberOfCores, NumberOfLogicalProcessors
    
    ![หน้าต่างข้อความแจ้งคำสั่งจะแสดง ID อุปกรณ์และจำนวนคอร์สำหรับ CPU ของคอมพิวเตอร์](/tableau/current/th-th/server/th-th/Img/server_hardware_cores-powershell.jpg)
    
    ในตัวอย่างข้างต้น เซิร์ฟเวอร์มีคอร์แบบกายภาพทั้งหมด 18 คอร์ ส่งผลให้มีคอร์เชิงตรรกะ 36 คอร์