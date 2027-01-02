---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 350cf0c6630cf7658228c39dcd58e4f69fb3583ae1f48e25f7f52e1f24a26657
title: เกี่ยวกับการย้ายข้อมูลประจำตัว
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/identity_migration.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/identity_migration.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a14c1b0a81d13b88507594dbabb024bff949bd2fa0f72da23935292ba43e7c8f
description: Run the identity migration to move Tableau Server to use the Identity Service.
products:
  - Tableau Server
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เกี่ยวกับการย้ายข้อมูลประจำตัว

Tableau Server จัดเก็บและจัดการข้อมูลประจำตัวโดยใช้ Identity Service โดยเริ่มตั้งแต่เวอร์ชัน 2022.1 การย้ายข้อมูลประจำตัวเป็นข้อกำหนดเบื้องต้นสำหรับการกำหนดค่าและใช้งาน[พูลข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/identity_pools.htm)

> [!WARNING]
> 
> **สำคัญ:** หากคุณไม่ได้วางแผนที่จะใช้ความสามารถของพูลข้อมูลประจำตัว เราขอแนะนำไม่ให้คุณเรียกใช้การย้ายข้อมูลประจำตัว การเรียกใช้การย้ายข้อมูลประจำตัวโดยไม่มีแผนที่จะใช้พูลข้อมูลประจำตัวจะไม่มีประโยชน์ในการปรับใช้ Tableau Server ของคุณ

สำหรับการปรับใช้ที่มีอยู่ หากอัปเกรด Tableau Server เป็นเวอร์ชัน 2022.1 (หรือใหม่กว่า) และกู้คืนข้อมูลสำรองของ Tableau 2021.4 (หรือเก่ากว่า) คุณสามารถเริ่มการย้ายข้อมูลประจำตัวหลังจากการอัปเกรด Tableau Server เสร็จสมบูรณ์เพื่อป้อนข้อมูลบริการข้อมูลประจำตัวใหม่ การย้ายข้อมูลประจำตัวจะเติมตาราง Identity Service เพิ่มเติมสำหรับผู้ใช้ Tableau Server ทั้งหมด ซึ่งจากนั้น จะถูกใช้เพื่อตรวจสอบสิทธิผู้ใช้ผ่าน Identity Service การย้ายข้อมูลจะทำงานในพื้นหลัง และจะไม่แทรกแซงหรือขัดขวางการใช้งาน Tableau Server ของผู้ใช้

ในฐานะผู้ดูแลระบบ คุณสามารถตรวจและจัดการการย้ายข้อมูลได้ รวมถึงการเปลี่ยนแปลงในขณะที่กำลังย้ายข้อมูล หรือแก้ไขข้อขัดแย้งในการย้ายข้อมูลที่อาจเกิดขึ้นใดๆ ผ่านหน้า **การย้ายข้อมูลประจำตัว** ที่มีอยู่จากหน้า “ผู้ใช้ของ Tableau Server” หน้านี้พร้อมใช้งานตลอดระยะเวลาของกระบวนการย้าย

## สรุปขั้นตอนการปรับใช้เดิมที่มีอยู่

สำหรับการปรับใช้ใหม่และที่มีอยู่ คุณต้องกำหนดค่าให้ Tableau Server ใช้ Identity Service หลังจากการย้ายข้อมูลเสร็จสมบูรณ์ เพื่อใช้ประโยชน์จากการปรับปรุงโครงสร้างข้อมูลประจำตัว และกำหนดค่าพูลข้อมูลประจำตัว

> [ขั้นตอนที่ 1: ก่อนที่คุณจะเริ่ม](#step1)
> 
> [ขั้นตอนที่ 2: เปิดใช้งานสคีมาใหม่และความสามารถในการเข้าสู่ระบบ](#step2)
> 
> [ขั้นตอนที่ 3: เริ่มการย้ายข้อมูลประจำตัว](#step3)
> 
> [ขั้นตอนที่ 4: ย้ายข้อมูลประจำตัวให้เสร็จสมบูรณ์](#step4)
> 
> [ขั้นตอนที่ 5: กำหนดค่า Tableau Server เพื่อใช้บริการข้อมูลประจำตัว](#step5)
> 
> [ขั้นตอนที่ 6: เปิดใช้งานพูลข้อมูลประจำตัว](#step6)

### คำสำคัญ

- **Identity Service** - บริการใน Tableau Server 2022.1 (และใหม่กว่า) ซึ่งมีหน้าที่ในการดูแลระบบของข้อมูลประจำตัวผู้ใช้ รวมถึงการตรวจสอบสิทธิและการจัดสรร บริการนี้จะใช้สคิมาของข้อมูลประจำตัว ซึ่งมีการแสดงข้อมูลประจำตัวของผู้ใช้โดยใช้ตาราง Identity Service และตาราง "system\_users" ดั้งเดิม
- **พูลข้อมูลประจำตัว** - เครื่องมือจัดการข้อมูลประจำตัวที่ใช้ข้อมูลการจัดสรรและการตรวจสอบสิทธิ์เพื่อให้ผู้ใช้สามารถเข้าถึง Tableau Server ได้ พูลข้อมูลประจำตัวช่วยให้เวิร์กโฟลว์การจัดการข้อมูลประจำตัวเป็นแบบรวมศูนย์และยืดหยุ่นมากขึ้นซึ่งสร้างขึ้นบนบริการข้อมูลประจำตัวสำหรับการจัดเก็บและจัดการข้อมูลประจำตัวผู้ใช้ใน Tableau Server
- **โหมดที่เก็บข้อมูลประจำตัวดั้งเดิม** - สคิมาข้อมูลประจำตัวแบบจำกัดที่ใช้โดย Tableau Server 2021.4 (และเก่ากว่า) ซึ่งมีการแสกงข้อมูลประจำตัวของผู้ใช้โดยใช้ตาราง "system\_users" ดั้งเดิม
- **การย้ายข้อมูลประจำตัว** - กระบวนการตรวจสอบที่ประเมินข้อมูลประจำตัว Tableau Server เดิมที่มีอยู่ สืบค้นที่เก็บข้อมูลประจำตัวภายนอกอัปสตรีมสำหรับข้อมูลประจำตัวเพิ่มเติม (ตามที่เหมาะสม) และนำเข้าข้อมูลประจำตัวเพิ่มเติมไปยัง Identity Service
- **ที่เก็บข้อมูลประจำตัวภายนอก** - ประเภทที่เก็บข้อมูลประจำตัวภายนอกและอัปสตรีมไปยัง Tableau Server ซึ่งมีการจัดเก็บข้อมูลประจำตัวทั้งหมด และจัดการโดยบริการไดเร็กทอรีภายนอก (Active Directory (AD) หรือ LDAP) หากกำหนดค่าไว้แล้ว Tableau Server จะซิงโครไนซ์กับไดเร็กทอรีภายนอก ดังนั้น จะมีสำนาของข้อมูลประจำตัวอยู่ใน Tableau Server
- **ที่เก็บข้อมูลประจำตัวในเครื่อง** - ประเภทที่เก็บข้อมูลประจำตัวที่ Tableau Server จัดไว้ให้ หากกำหนดค่าไว้แล้ว Tableau Server จะจัดเก็บและจัดการข้อมูลประจำตัวในที่เก็บของ Tableau Server โดยปราศจากไดเร็กทอรีภายนอกที่กำหนดค่าใดๆ สำหรับข้อมูลนี้
- **ผู้ใช้ระบบ** - ผู้ใช้ Tableau Server ผู้ใช้สอดคล้องกับบันทึกที่เข้าสู่ระบบ ("system\_users") ในทั้ง Identity Service (ผ่านตาราง "system\_users\_identities") และโหมดที่เก็บข้อมูลประจำตัวดั้งเดิม บันทึก "system\_users" อาจมีข้อมูลประจำตัวผู้ใช้หลายรายการที่เกี่ยวข้อง และเปิดใช้งานไว้เพื่อเข้าสู่ระบบในหลายไซต์ ลิงก์ที่อยู่ระหว่างบันทึก "system\_users" และไซต์ต่างๆ มีระบุไว้ในตาราง "ผู้ใช้"

### วัตถุประสงค์ของการยัายข้อมูลประจำตัว

เมื่อคุณสร้างข้อมูลสำรอง Tableau Server จะมีข้อมูลประจำตัวบันทึกไว้ในสคีมาข้อมูลประจำตัวซึ่งใช้โดย Tableau Server ในเวอร์ชันที่มีการสร้างข้อมูลสำรอง การย้ายข้อมูลมีความจำเป็นสำหรับการเติมข้อมูลประจำตัวจากสคีมาข้อมูลประจำตัวที่ใช้ในข้อมูลสำรองไปยังสคีมาข้อมูลประจำตัวที่ใช้โดย Identity Service

**สคีมาข้อมูลประจำตัวของ Tableau Server 2021.4 และเก่ากว่า**

![แผนภาพของบริการแอปพลิเคชันที่มีกล่องสองกล่องที่มีป้ายกำกับว่า “system\_users” และ “domains”](/tableau/current/th-th/server-linux/th-th/Img/id_mig_tables_legacy.png)

สคีมาข้อมูลประจำตัวที่ใช้โดยโหมดที่เก็บข้อมูลประจำตัวดั้งเดิม ประกอบด้วยตารางสองตาราง คือ "system\_users" และ "domains"

**สคีมาข้อมูลประจำตัวของ Tableau Server 2022.1 และใหม่กว่า**

![แผนภาพที่แสดงตารางฐานข้อมูลสำหรับบริการระบุตัวตน](/tableau/current/th-th/server-linux/th-th/Img/id_mig_tables.png)

สคีมาข้อมูลประจำตัวที่ใช้โดย Identity Service ประกอบด้วยตาราง "system\_users" ดั้งเดิม และตาราง Identity Service เสริม (\*\_identity\_stores และ \*identities) ซึ่งบันทึกข้อมูลประจำตัวมากกว่า ตารางเพิ่มเติมช่วยลดปัญหาที่อาจมีสาเหตุจากการเปลี่ยนแปลงอัปสตรีมในที่เก็บข้อมูลประจำตัวภายนอก

### สิ่งที่เกิดขึ้นในระหว่างการย้ายข้อมูลประจำตัว

เมื่อมีการย้ายข้อมูลเกี่ยวกับข้อมูลประจำตัวผู้ใช้ มีการเสริมข้อมูลประจำตัวที่จัดเก็บไว้ในตาราง "system\_users" ดั้งเดิมด้วยตาราง Identity Service

ประเภทของตาราง Identity Service ที่ใช้เสริมข้อมูลประจำตัว ขึ้นอยู่กับ Tableau Server ประเภทที่เก็บข้อมูลประจำตัวที่กำหนดค่าไว้ โดยอาจเป็นภายในเครื่อง Active Directory (AD) หรือ Lightweight Directory Access Protocol (LDAP)

- สำหรับที่เก็บข้อมูลประจำตัวประเภท **AD** ตาราง Identity Service จะรับช่วงแอตทริบิวต์ที่ไม่กำกวมหรือแอตทริบิวต์ที่ไม่ได้จัดเก็บไว้ในบันทึกฐานข้อมูลเดียวกันเท่านั้น
    
    ตัวอย่างเช่น sAMAccountNAme และ userPrincipalName (UPN) สามารถจัดเก็บไว้ในบันทึกที่มีชื่อเดียวกันของตาราง "systems\_users" ดั้งเดิม ซึ่งอาจเกิดขึ้นในรูปแบบผลลัพธ์ของชุดกฎที่ซับซ้อน ส่วนใหญ่สามารถตีความการย้ายข้อมูลได้อย่างถูกต้อง และย้ายข้อมูลประจำตัวผู้ใช้ได้สำเร็จ อย่างไรก็ตาม หากการย้ายข้อมูลทำให้เกิดผลลัพธ์ที่คลุมเครือ คุณต้องรับทราบความคลุมเครือด้วยตนเอง หรือแก้ไขข้อขัดแย้งด้วยตนเองโดยใช้หน้าการย้ายข้อมูลประจำตัวโดยเฉพาะ หากต้องการข้อมูลเพิ่มเติม โปรดดู [แก้ไขข้อขัดแย้งเกี่ยวกับการย้ายข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/identity_migration_conflicts.htm)
- สำหรับที่เก็บข้อมูลประจำตัวประเภท **LDAP** จะคล้ายกับที่เก็บข้อมูลประจำตัวประเภท AD คือ ตาราง Identity Service จะรับช่วงแอตทริบิวต์ที่ไม่กำกวมเท่านั้น ส่วนใหญ่สามารถตีความการย้ายข้อมูลได้อย่างถูกต้อง และย้ายข้อมูลประจำตัวผู้ใช้ได้สำเร็จ อย่างไรก็ตาม หากการย้ายข้อมูลทำให้เกิดผลลัพธ์ที่คลุมเครือ คุณต้องรับทราบความคลุมเครือด้วยตนเอง หรือแก้ไขข้อขัดแย้งด้วยตนเองโดยใช้หน้าการย้ายข้อมูลประจำตัวโดยเฉพาะ หากต้องการข้อมูลเพิ่มเติม โปรดดู [แก้ไขข้อขัดแย้งเกี่ยวกับการย้ายข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/identity_migration_conflicts.htm)
- สำหรับที่เก็บข้อมูลประจำตัวประเภท **ภายในเครื่อง** ตาราง Identity Service จะรับช่วงฟิลด์ผู้ใช้และโดเมนโดยตรง หมายความว่า ไม่จำเป็นต้องมีข้อมูลเพิ่มเติมหรือการแก้ไขแบบแมนนวลจากคุณ เมื่อมีการกำหนดค่า Tableau Server สำหรับที่เก็บข้อมูลประจำตัวประเภทนี้ การย้ายข้อมูลประจำตัวผู้ใช้จะมีขึ้นหลังจากกระบวนการกู้คืนข้อมูลสำรองของ Tableau Server

## ทำการย้ายข้อมูลประจำตัว

### ขั้นตอนที่ 1: ก่อนที่คุณจะเริ่ม

ก่อนที่คุณจะเริ่มต้น โปรดระบุเวอร์ชัน Tableau Server และวิธีการอัปเกรดของคุณ (ถ้ามี) ด้านล่างเพื่อกำหนดขั้นตอนต่อไปในการย้ายข้อมูลประจำตัว

<table style="width: 100%;mc-table-style: url('Resources/TableStyles/Basic-Border-Light.css');margin-left: 0;margin-right: auto;" class="TableStyle-Basic-Border" cellspacing="0"><colgroup><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"><col class="TableStyle-Basic-Border-Column-Column1"></colgroup><thead><tr class="TableStyle-Basic-Border-Head-Header1"><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">การอัปเกรดจาก</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">การอัปเกรดเป็น</th><th class="TableStyle-Basic-Border-HeadE-Column1-Header1" style="text-align: center;">วิธีการอัปเกรด</th><th class="TableStyle-Basic-Border-HeadD-Column1-Header1" style="text-align: center;">ขั้นตอนถัดไป</th></tr></thead><tbody><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ไม่ระบุ</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">เวอร์ชัน Tableau Server: 2022.1.0 (และใหม่กว่า), 2022.3.0 (และใหม่กว่า), 2023.1 (และใหม่กว่า) และใหม่กว่า</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">การติดตั้งใหม่</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ไปที่<a href="#step2">ขั้นตอนที่ 2</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">เวอร์ชัน Tableau Server: 2022.1-2022.1.7, 2022.3-2022.3.9 หรือ 2023.1-2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">เวอร์ชัน Tableau Server: 2022.1.8 (และใหม่กว่า), 2022.3.10 (และใหม่กว่า), 2023.1.6 (และใหม่กว่า) และใหม่กว่า</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ไม่ระบุ</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1"><p>คุณได้เปิดใช้งานรูปแบบใหม่สำหรับการเข้าสู่ระบบแล้วหรือไม่ (เช่น <code>wgserver.authentication.legacy_identity_mode.enabled -v false</code>)</p><ul><li><p>หากไม่เป็นเช่นนั้น ให้ไปที่<a href="#step2">ขั้นตอนที่ 2</a></p></li><li><p>หากใช่ ไปที่<a href="#step6">ขั้นตอนที่ 6</a></p></li></ul></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">เวอร์ชัน Tableau Server: 2021.4.x หรือเวอร์ชันก่อนหน้า</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">เวอร์ชัน Tableau Server: 2022.1.8 (และใหม่กว่า), 2022.3.10 (และใหม่กว่า), 2023.1.6 (และใหม่กว่า) และใหม่กว่า</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ไม่ระบุ</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ไปที่<a href="#step2">ขั้นตอนที่ 2</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">เวอร์ชัน Tableau Server: 2021.4.x หรือเวอร์ชันก่อนหน้า</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1" rowspan="3">เวอร์ชัน Tableau Server: 2022.1.0-2022.1.7, 2022.3.0-2022.3.9 หรือ 2023.1.0-2023.1.5</td><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">ในกรณีที่คุณกำลังดำเนินการ <b>อัปเกรดสีฟ้า/สีเขียว</b> หรือ <b>อัปเกรดแบบแมนนวล</b> Tableau Server โดย 1) การติดตั้ง Tableau Server บนแมชชีนใหม่ และจากนั้น 2) <b>การสำรองข้อมูลและการกู้คืน Tableau Server โดยใช้คำสั่ง <a href="https://help.tableau.com/current/server-linux/th-th/cli_maintenance_tsm.htm#tsm">การบำรุงรักษา tsm (สำรองข้อมูลและกู้คืน)</a> </b>คุณจำเป็นต้องดำเนินการตามขั้นตอนเพิ่มเติมบางอย่างในการเริ่มต้นย้ายข้อมูล</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ไปที่<a href="https://help.tableau.com/current/server-linux/th-th/identity_migration_troubleshoot.htm" class="xref">การแก้ปัญหาการย้ายข้อมูลประจำตัว</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyE-Column1-Body1">หากคุณกำลัง<b>อัปเกรดแบบหลายโหนดหรือแบบไซต์เดียว “ในตำแหน่ง”</b> สำหรับ Tableau Server โดยใช้วิธีการที่อธิบายไว้ ณ ที่นี้ คุณจะไม่ต้องทำขั้นตอนเพิ่มเติมใดๆ สำหรับการเริ่มย้ายข้อมูล การย้ายข้อมูลเริ่มต้นขึ้นหลังจากเสร็จสิ้นการอัปเกรด Tableau Server เป็นเวอร์ชัน 2022.1 (หรือใหม่กว่า)</td><td class="TableStyle-Basic-Border-BodyD-Column1-Body1">ไปที่<a href="#step2">ขั้นตอนที่ 2</a></td></tr><tr class="TableStyle-Basic-Border-Body-Body1"><td class="TableStyle-Basic-Border-BodyB-Column1-Body1">หากคุณ <b>อัปเกรดแบบแมนนวล</b> สำหรับ Tableau Server โดย 1) การติดตั้ง Tableau Server บนแมชชีนใหม่ และจากนั้น 2) <b>ส่งออกและนำเข้าข้อมูลการกำหนดค่าและโทโพโลยีโดยใช้คำสั่ง <a href="https://help.tableau.com/current/server-linux/th-th/cli_settings_tsm.htm">การตั้งค่า tsm (ส่งออกและนำเข้า)</a> </b> คุณจะไม่ต้องทำขั้นตอนเพิ่มเติมสำหรับการเริ่มย้ายข้อมูล การย้ายข้อมูลเริ่มต้นขึ้นหลังจากเสร็จสิ้นกระบวนการนำเข้าบนแมชชีน Tableau Server ใหม่</td><td class="TableStyle-Basic-Border-BodyA-Column1-Body1">ไปที่<a href="#step2">ขั้นตอนที่ 2</a></td></tr></tbody></table>

### ขั้นตอนที่ 2: เปิดใช้งานสคีมาใหม่และความสามารถในการเข้าสู่ระบบ

ก่อนที่จะเริ่มการย้ายข้อมูลประจำตัว จะต้องเปิดใช้งานรูปแบบข้อมูลประจำตัวใหม่ด้วยคำสั่ง tsm [คุณสมบัติ NewIdentityMode](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#identity_mode_new) และให้สามารถเข้าสู่ระบบ Tableau Server ต่อไปได้ในขณะที่กระบวนการย้ายข้อมูลประจำตัวกำลังดำเนินการโดย [wgserver.authentication.legacy\_identity\_mode.enabled](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#legacy_identity_mode) หรือคำสั่ง tsm [tsm authentication legacy-identity-mode <คำสั่ง>](https://help.tableau.com/current/server-linux/th-th/cli_authentication_tsm.htm#tsm_identity_mig_legacy)

1. เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลบนโหนดเริ่มต้น (ที่ติดตั้ง TSM) ในคลัสเตอร์
2. เรียกใช้คำสั่งต่อไปนี้:
    
    ```
    tsm configuration set -k features.NewIdentityMode -v true
    ```
3. เรียกใช้คำสั่งต่อไปนี้ขึ้นอยู่กับเวอร์ชันของ Tableau Server ที่คุณกำลังใช้งาน:
    
    - สำหรับ Tableau Server เวอร์ชัน 2022.1.8 (และใหม่กว่า), 2022.3.10 (และใหม่กว่า), 2023.1.6 (และใหม่กว่า) และใหม่กว่า:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v true
        tsm pending-changes apply
        ```
    - สำหรับ Tableau Server เวอร์ชัน 2022.1.0-2022.1.7, 2022.3-2022.3.9 หรือ 2023.1-2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode enable
        tsm pending-changes apply
        ```
    
    **หมายเหตุ:** การเรียกใช้คำสั่งเหล่านี้จะทำให้ Tableau Server รีสตาร์ท

### ขั้นตอนที่ 3: เริ่มการย้ายข้อมูลประจำตัว

**หมายเหตุ:** หากคุณได้อัปเกรดเป็น Tableau Server เวอร์ชัน 2022.1-2022.1.7, 2022.3-2022.3.9 หรือ 2023.1-2023.1.5 การย้ายข้อมูลประจำตัวจะเริ่มต้นตามค่าเริ่มต้น และคุณสามารถข้ามไปที่[ขั้นตอนที่ 4: ย้ายข้อมูลประจำตัวให้เสร็จสมบูรณ์](#step4)

เมื่อต้องการเริ่มต้นการย้ายข้อมูลประจำตัว คุณต้องเปิดใช้งานความสามารถในการย้ายข้อมูลประจำตัวโดยใช้[features.IdentityMigrationBackgroundJob](https://help.tableau.com/current/server-linux/th-th/cli_configuration-set_tsm.htm#identity_migration) สำหรับคำสั่ง tsm

1. เรียกใช้คำสั่งต่อไปนี้:
    
    ```
    tsm configuration set -k features.IdentityMigrationBackgroundJob -v true
    ```

หลังจากที่การย้ายข้อมูลประจำตัวเริ่มต้นขึ้น คุณจะเห็นการแจ้งเตือนใน Tableau Server ที่เชื่อมโยงคุณไปยังหน้า “การย้ายข้อมูลประจำตัว” หน้า “การย้ายข้อมูลประจำตัว” คือที่ที่คุณสามารถตรวจสอบสถานะของการย้ายข้อมูลประจำตัวและความขัดแย้งของข้อมูลประจำตัวที่ต้องแก้ไข

### ขั้นตอนที่ 4: ย้ายข้อมูลประจำตัวให้เสร็จสมบูรณ์

**หมายเหตุ**: ข้ามขั้นตอนนี้สำหรับการติดตั้งใหม่

สำหรับการย้ายข้อมูลประจำตัวให้เสร็จสมบูรณ์ จำเป็นต้องแก้ไขหรือรับทราบข้อขัดแย้งเกี่ยวกับข้อมูลประจำตัวทั้งหมดก่อน คุณจึงจะสามารถเปิดใช้งาน Identity Service สำหรับ Tableau Server ได้

1. เข้าสู่ระบบ Tableau Server ในฐานะผู้ดูแล
2. จากแผงนำทางด้านซ้าย ให้เลือกผู้ใช้ (หรือไซต์ทั้งหมด > ผู้ใช้ Tableau Server หลายไซต์) แล้วคลิกที่หน้าการย้ายข้อมูลประจำตัวเพื่อตรวจสอบว่าการย้ายข้อมูลเริ่มต้นแล้วหรือไม่
    
    คุณสามารถตรวจสอบและจัดการกระบวนการได้โดยใช้หน้าการย้ายข้อมูลประจำตัวเฉพาะที่ใช้ได้จากหน้าของผู้ใช้ใน Tableau Server หากต้องการข้อมูลเพิ่มเติม โปรดดู [จัดการการย้ายข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/identity_migration_manage.htm)
3. แก้ไขหรือรับทราบข้อขัดแย้งของข้อมูลประจำตัวทั้งหมดตามที่อธิบายไว้ใน[แก้ไขข้อขัดแย้งเกี่ยวกับการย้ายข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/identity_migration_conflicts.htm)เพื่อให้แท็บความล้มเหลวทั้งหมดแสดง "0" เหมือนในภาพด้านล่าง
    
    ![สรุปการย้ายข้อมูลประจำตัวแสดงให้เห็นว่าไม่มีความล้มเหลว](/tableau/current/th-th/server-linux/th-th/Img/id_mig_failures_acknowledge.png)
4. ทำตามขั้นตอน_อย่างใดอย่างหนึ่ง_ต่อไปนี้
    
    - ถัดจากหัวเรื่อง "ภาพรวมการย้ายข้อมูล" ให้คลิกลูกศรดรอปดาวน์แล้วเลือกเรียกใช้ตอนนี้ หากต้องการเรียกใช้งานการย้ายข้อมูลประจำตัวตอนนี้
        
        ![เมนูดรอปดาวน์สำหรับการแก้ไขกำหนดการย้ายข้อมูลพร้อมตัวเลือกในการปิดใช้งานหรือเรียกใช้ทันที](/tableau/current/th-th/server-linux/th-th/Img/id_mig_overview_runnow.png)
    - หรือรอให้งานการย้ายข้อมูลทำงานตามเวลาที่กำหนดในครั้งถัดไป
5. หลังจากย้ายข้อมูลเสร็จแล้ว ให้ตรวจสอบว่า “ภาพรวมการย้ายข้อมูล” ในหน้าการย้ายข้อมูลประจำตัวแสดงข้อความเสร็จสมบูรณ์ 100%
    
    ![แถบความคืบหน้าการย้ายข้อมูลประจำตัวบ่งชี้ว่าเสร็จสมบูรณ์ 100%](/tableau/current/th-th/server-linux/th-th/Img/id_mig_complete.png)

### ขั้นตอนที่ 5: กำหนดค่า Tableau Server เพื่อใช้บริการข้อมูลประจำตัว

หลังจากการย้ายข้อมูลประจำตัวเสร็จสมบูรณ์ ให้กำหนดค่า Tableau Server เพื่อใช้บริการข้อมูลประจำตัว

1. เปิดข้อความแจ้งคำสั่งในฐานะผู้ดูแลระบบบนโหนดเริ่มต้น (ที่ติดตั้ง TSM ไว้) ในคลัสเตอร์
2. เรียกใช้คำสั่งต่อไปนี้ตามเวอร์ชันของ Tableau Server ที่คุณกำลังใช้งาน:
    
    - สำหรับ Tableau Server เวอร์ชัน 2022.1.8 (และใหม่กว่า), 2022.3.10 (และใหม่กว่า), 2023.1.6 (และใหม่กว่า) และใหม่กว่า:
        
        ```
        tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled -v false
        ```
    - สำหรับ Tableau Server เวอร์ชัน 2022.1-2022.1.7, 2022.3-2022.3.9 หรือ 2023.1-2023.1.5:
        
        ```
        tsm authentication legacy-identity-mode disable
        ```
    
    **หมายเหตุ:** หลังจากเรียกใช้งานหนึ่งในคำสั่งด้านบนแล้ว ระบบจะลบหน้าการย้ายข้อมูลประจำตัวแบบเฉพาะออกและคุณจะไม่สามารถเข้าถึงหน้านั้นได้อีกต่อไป คุณสามารถเข้าถึงหน้าดังกล่าวได้เฉพาะเมื่อ `tsm configuration set -k wgserver.authentication.legacy_identity_mode.enabled` เป็น `true` หรือ `tsm authentication legacy-identity-mode` เปิดใช้งานอยู่เท่านั้น

หลังจากกำหนดค่า Tableau Server เพื่อใช้บริการข้อมูลประจำตัวแล้ว Tableau Server จะค้นหาข้อมูลประจำตัวของผู้ใช้โดยใช้ตัวระบุในที่เก็บข้อมูลประจำตัวที่กำหนดค่าไว้ เมื่อผู้ใช้เข้าสู่ระบบใน Tableau Server ระบบจะแสดงตัวระบุสากลที่ไม่ซ้ำกัน (UUID) จากตัวระบุ และใช้ในการจับคู่กับข้อมูลประจำตัวของผู้ใช้ที่มีอยู่ใน Tableau Server กระบวนการนี้จะสร้างเซสชันสำหรับผู้ใช้และดำเนินกระบวนการทำงานของการตรวจสอบสิทธิ์จนเสร็จสมบูรณ์

### ขั้นตอนที่ 6: เปิดใช้งานพูลข้อมูลประจำตัว

เมื่อคุณดำเนินการย้ายข้อมูลประจำตัวเสร็จเรียบร้อยแล้วและเปิดใช้งานบริการข้อมูลประจำตัวแล้ว ให้เปิดใช้งานความสามารถของพูลข้อมูลประจำตัวเพื่อเตรียมการกำหนดค่า[พูลข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/identity_migration_manage.htm)

1. เรียกใช้คำสั่งต่อไปนี้:
    
    ```
    tsm configuration set -k features.IdentityPools -v true
    tsm pending-changes apply
    ```

**หมายเหตุ:** การเรียกใช้คำสั่งเหล่านี้จะทำให้ Tableau Server รีสตาร์ท

## บทความอื่นๆ ในส่วนนี้