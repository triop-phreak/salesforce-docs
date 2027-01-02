---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27b4e9f929127efd9c33088f55d51c5a8bb9503afce32e1f1ebef15fdbbb1935
title: ปรับใช้ Tableau Server เดียวบน Google Cloud Platform
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_gcp_single_server.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_gcp_single_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e95ef6a07770c26138d7034d8638c5313a5cd34f1d21441eed6b4d696fc337a
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปรับใช้ Tableau Server เดียวบน Google Cloud Platform

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

คุณสามารถติดตั้งและเรียกใช้ Tableau Server บนเครื่องระบบเสมือน (VM) ของ Google Compute Engine (GCE) ได้ ทำสิ่งต่างๆ ต่อไปนี้เพื่อติดตั้งและกำหนดค่า Tableau Server บน VM ของ Google Compute Engine

## ขั้นตอนที่ 1: ตั้งค่า VM ของ Google Compute Engine

สร้างเครื่องระบบเสมือน (VM) ของ Google Compute Engine ในตำแหน่งที่คุณจะติดตั้ง Tableau Server

1. เข้าสู่ระบบ [Google Cloud Platform Console](https://console.cloud.google.com/) (https://console.cloud.google.com/)
2. หากคุณยังไม่ได้ดำเนินการ ให้สร้างโปรเจกต์ใหม่และตั้งค่าการเรียกเก็บเงิน หากต้องการข้อมูลเพิ่มเติม โปรดดู [การสร้างและการจัดการโปรเจกต์](https://cloud.google.com/resource-manager/docs/creating-managing-projects) ในเว็บไซต์ของ Google
3. ในแดชบอร์ดของ Google Cloud Platform ที่หน้าต่างการนำทางด้านใต้ **Compute (ประมวลผล)** ให้คลิก **Compute Engine (เอนจินการประมวลผล)**
4. ที่กล่องโต้ตอบ **Compute Engine VM instances (อินสแตนซ์ VM ของเอนจินการประมวลผล)** ให้คลิก **Create (สร้าง)**
5. ที่หน้า **Create an instance (สร้างอินสแตนซ์)** ให้ระบุคุณสมบัติของอินสแตนซ์ดังนี้:
    
    1. **Name (ชื่อ):** ป้อนชื่อสำหรับเครื่องระบบเสมือน (VM) ของคุณ
    2. **Zone (โซน):** เพื่อช่วยลดเวลาหน่วง ให้เลือกโซนที่อยู่ใกล้กับแหล่งข้อมูลและผู้ใช้ของคุณมากที่สุด
    3. **Machine type (ประเภทเครื่อง):** เลือก VM ที่ตรงกับ [ข้อกำหนดของระบบ](https://help.tableau.com/current/server-linux/th-th/ts_gcp_virtual_machine_selection.htm) สำหรับ Tableau Server เช่น เลือกประเภทเครื่อง **n1-standard-16** แล้วคลิก **Customize (ปรับแต่ง)** จากนั้นเพิ่มหน่วยความจำเป็น **64 GB**
    4. **Container (คอนเทนเนอร์):** หากเลือกใช้ ให้ยกเลิกการเลือกกล่อง **Deploy a container image to this VM instance (ปรับใช้รูปภาพคอนเทนเนอร์มาที่อินสแตนซ์ VM นี้)** (ค่าเริ่มต้น)
    5. **ดิสก์สำหรับเริ่มต้นระบบ:** คลิก “**เปลี่ยน**” แล้วเลือกการแจกจ่าย Linux รายการใดรายการหนึ่งที่รองรับ เช่น **Ubuntu 16.04 LTS** ที่มีดิสก์ถาวร SSD ขนาด 128 GB แล้วคลิก “**เลือก**”
    6. **Identity and API access (ตัวตนและการเข้าถึง API):** ใช้การตั้งค่าที่เป็นค่าเริ่มต้น
    7. **Firewall (ไฟร์วอลล์):** เลือก **Allow HTTP traffic (อนุญาตการเข้าชมแบบ HTTP)** และ **Allow HTTPS (อนุญาต HTTPS)**
6. เมื่อคุณเสร็จสิ้นการตั้งค่าแล้ว ให้ตรวจทานตัวเลือกของคุณแล้วคลิก **Create (สร้าง)**

## ขั้นตอนที่ 2: เชื่อมต่อกับ VM ของ Google Compute Engine ของคุณ

หลังจากสร้างเครื่องระบบเสมือน (VM) ของ Google Compute Engine (GCE) แล้ว คุณต้องเชื่อมต่อกับเครื่องและเตรียมเครื่องให้พร้อมสำหรับการติดตั้ง Tableau Server

1. ในคอนโซล **Compute Engine (เอนจินการประมวลผล)** ให้คลิก **VM instances (อินสแตนซ์ VM)**
2. ในรายการอินสแตนซ์ VM ให้เลือกอินสแตนซ์ของคุณ
3. ในคอลัมน์ “**เชื่อมต่อ**” ให้คลิกเมนูป็อปอัป **SSH** จากนั้นคลิก “**เปิดในหน้าต่างเบราว์เซอร์**”

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีการเชื่อมต่อกับ VM ของ Google Compute Engine โปรดดู [การเชื่อมต่อกับอินสแตนซ์](https://cloud.google.com/compute/docs/instances/connecting-to-instance)ที่เว็บไซต์ Google

## ขั้นตอนที่ 3: ติดตั้ง Tableau Server บน VM ของ Google Compute Engine ของคุณ

การติดตั้ง Tableau Server บนเครื่องระบบเสมือน (VM) ของ Google Compute Engine (GCE) จะคล้ายกับการติดตั้งบนเซิร์ฟเวอร์อื่นๆ

1. คัดลอกโปรแกรมการติดตั้ง Tableau Server ไปยัง VM ของคุณด้วยการทำหนึ่งในสิ่งต่อไปนี้:
    
    - **ดาวน์โหลดตัวติดตั้งโดยตรง** เมื่อลงชื่อเข้าสู่ระบบ VM ให้เปิดเบราว์เซอร์ แล้วเรียกดู [หน้าดาวน์โหลด Tableau Server](http://www.tableau.com/th-th/products/server/download/linux) จากนั้นดาวน์โหลด Tableau Server เวอร์ชัน 64 บิต
    - **คัดลอกตัวติดตั้งไปยัง VM** หากคุณมีสำเนาของตัวติดตั้ง Tableau Server ในคอมพิวเตอร์ของคุณอยู่แล้ว ให้คัดลอกไปยัง VM สร้างโฟลเดอร์ใน VM ตรงที่คุณต้องการเก็บตัวติดตั้ง จากคอมพิวเตอร์ของคุณ ให้อัปโหลดไฟล์ตัวติดตั้ง Tableau Server (เช่น tableau-server-2020-2-3.x86\_64.rpm) ไปยัง VM หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีคัดลอกไฟล์ไปยัง VM ของ Google Compute Engine โปรดดู [การถ่ายโอนไฟล์ไปยังอินสแตนซ์](https://cloud.google.com/compute/docs/instances/transfer-files)ที่เว็บไซต์ Google
2. เรียกใช้ตัวติดตั้ง Tableau Server ใน VM เพื่อเริ่มต้นกระบวนการติดตั้งของเซิร์ฟเวอร์ กระบวนการติดตั้งจะทำงานในลักษณะเดียวกันกับเซิร์ฟเวอร์อื่นใดก็ตาม หากต้องการข้อมูลเพิ่มเติม โปรดดู[ติดตั้งและกำหนดค่า Tableau Server](https://help.tableau.com/current/server-linux/th-th/install_config_top.htm)

## ขั้นตอนที่ 4: เข้าถึง Tableau Server จากเบราว์เซอร์ระยะไกล

โปรดตรวจสอบให้แน่ใจว่าผู้ที่เข้าถึงเครื่องระบบเสมือน (VM) ของ Google Compute Platform ที่คุณได้ติดตั้ง Tableau Server ไว้จะมีเพียงผู้ใช้ที่ได้รับอนุญาตเท่านั้น

1. ในคอนโซล Google Compute Platform ในส่วน **Compute** ให้คลิก **Compute Engine** แล้วคลิก**อินสแตนซ์ VM** ค้นหาที่อยู่ IP ภายนอกที่เชื่อมโยงกับ VM
2. บนคอมพิวเตอร์อีกเครื่อง (ไม่ใช่บน VM) ให้เปิดเบราว์เซอร์
3. ในเบราว์เซอร์ ให้พิมพ์ที่อยู่ IP ภายนอกของ Tableau Server ที่คุณติดตั้งบน VM ตัวอย่างเช่น `http://13.64.47.61`
    
    **หมายเหตุ:** IP ภายนอกเป็นที่อยู่ชั่วคราว โดยจะปล่อยออกมาเมื่อคุณหยุดอินสแตนซ์และกำหนด IP ภายนอกใหม่เมื่อรีสตาร์ท หากคุณหยุดอินสแตนซ์ของคุณ คุณอาจต้องเรียกที่อยู่ IP ภายนอกใหม่เพื่อเข้าถึงเซิร์ฟเวอร์ โดยใช้เบราว์เซอร์ของคุณ GCP จะให้ที่อยู่ IP แบบคงที่และถาวร คราวนี้ URL จะแก้ไขได้อย่างถูกต้อง และคุณจะถึงหน้าเข้าสู่ระบบสำหรับอินสแตนซ์ Tableau Server ของคุณ
4. เข้าสู่ระบบด้วยการใช้ข้อมูลเข้าสู่ระบบสำหรับผู้ใช้ที่เป็นผู้ดูแลระบบที่คุณสร้างไว้ในตอนท้ายของกระบวนการติดตั้ง เมื่อคุณเข้าสู่ระบบ คุณจะเห็นหน้าเนื้อหา Tableau Server

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการควบคุมการเข้าถึง Tableau Server ของคุณ โปรดดู วิธีกำหนดค่า[ที่เก็บข้อมูลประจำตัว](https://help.tableau.com/current/server-linux/th-th/plan_identity_store.htm)

## ขั้นตอนที่ 5: เผยแพร่ข้อมูลไปยัง Tableau Server บน VM ของ Google Compute Engine ของคุณ

หลังจากที่คุณตั้งค่า Tableau Server บนเครื่องระบบเสมือน (VM) ของ Google Compute Engine (GCE) แล้ว ผู้ใช้ที่ได้รับอนุญาตในองค์กรของคุณจะสามารถเผยแพร่เวิร์กบุ๊กและแหล่งข้อมูลไปยังเซิร์ฟเวอร์ได้ กระบวนการนี้ทำงานในลักษณะเดียวกับที่จะเกิดขึ้นหากติดตั้ง Tableau Server ในองค์กร เว้นแต่ผู้ใช้จะต้องเข้าสู่ระบบเซิร์ฟเวอร์ที่ทำงานบน VM

ก่อนที่คุณจะอนุญาตให้ผู้ใช้เผยแพร่ ตรวจสอบว่าได้สร้างผู้ใช้แต่ละคนให้มีบทบาทผู้เผยแพร่ไซต์ใน Tableau Server และผู้ใช้มีสิทธิ์ของผู้เผยแพร่ หากต้องการข้อมูลเพิ่มเติม โปรดดู [เพิ่มผู้ใช้ไปยัง Tableau Server](https://help.tableau.com/current/server-linux/th-th/users_add.htm)

หากต้องการเผยแพร่เวิร์กบุ๊กและแหล่งข้อมูลไปยัง Tableau Server ผู้ใช้จะต้องเข้าสู่ระบบเซิร์ฟเวอร์ด้วยที่อยู่ IP ของเซิร์ฟเวอร์คลาวด์ด้วยการใช้ข้อมูลเข้าสู่ระบบที่มอบหมายไว้ หากต้องการข้อมูลเพิ่มเติม โปรดดู [วิธีการเผยแพร่เวิร์กบุ๊กไปยัง Tableau Server](https://help.tableau.com/current/pro/desktop/th-th/help.htm)

## ขั้นตอนที่ 6: จัดการใบอนุญาต Tableau Server

คุณไม่จำเป็นต้องจัดการใบอนุญาต Tableau Server หากคุณปิดเครื่องระบบเสมือน (VM) ของ Google Compute Engine (GCE) โดยใช้คอนโซล Google Cloud Platform หรือจากภายใน VM เมื่อคุณ[หยุด VM ของ Google Compute Engine](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance) ที่มีดิสก์ SSD ถาวรโดยใช้คอนโซล GCP Compute Engine แล้ว VM [จะไม่เรียกเก็บค่าบริการ](https://cloud.google.com/compute/docs/instances/stopping-or-deleting-an-instance) แต่จะยังคงมีค่าใช้จ่ายสำหรับทรัพยากรที่แนบมากับ VM

การลบ VM จะยกเลิกการจัดสรรทรัพยากรทั้งหมด รวมถึงพื้นที่เก็บข้อมูลภายนอกด้วย คุณสามารถลบ VM ของคุณได้เมื่อไม่ต้องการอีกต่อไป ปิดใช้งานใบอนุญาต Tableau Server ของคุณเสมอก่อนที่จะปิดและลบ VM

ก่อนที่จะลบ VM ของคุณ ให้ทำสิ่งต่อไปนี้:

1. ลงชื่อเข้าใช้ VM ของคุณ
2. สร้างการสำรองข้อมูลของ Tableau Server แล้วคัดลอกไฟล์ `.tsbak` ไปยังตำแหน่งอื่น เช่น [Google Cloud Storage](https://cloud.google.com/compute/docs/instances/transfer-files) ที่จะเข้าถึงได้หลังจากที่ VM ไม่พร้อมใช้งานอีกต่อไป หากต้องการข้อมูลเพิ่มเติม โปรดดู[ดำเนินการสำรองข้อมูลและกู้คืน Tableau Server อย่างเต็มรูปแบบ](https://help.tableau.com/current/server-linux/th-th/backup_restore.htm)
3. ใช้คำสั่ง [tsm licenses deactivate](https://help.tableau.com/current/server-linux/th-th/cli_licenses_tsm.htm#TSMDeactivate) เพื่อปิดใช้งานคีย์ผลิตภัณฑ์ Tableau Server ของคุณ ตอนนี้คุณก็สามารถปิดทำงานและลบ VM ของคุณได้แล้ว