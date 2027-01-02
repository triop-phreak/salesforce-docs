---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b8e12054a8f3982c0781097b491d0b496375de80f5f92be1b70cacce26db6218
title: การแก้ปัญหา Tableau Server บน Google Cloud Platform
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_gcp_troubleshooting.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_gcp_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 565e34c300311020e8ccfb7b60421b1d020200e88d936c41d108332422f50dd2
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การแก้ปัญหา Tableau Server บน Google Cloud Platform

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

หากคุณประสบปัญหากับ Tableau Server บนเครื่องเสมือน (VM) Google Compute Engine (GCE) หรือการเข้าถึง Tableau Server หลังการติดตั้ง ให้อ่านเคล็ดลับการแก้ปัญหาเหล่านี้

- **ไม่สามารถเข้าถึงเซิร์ฟเวอร์ได้จากเบราว์เซอร์ระยะไกล**
    
    ปัญหาอย่างน้อยหนึ่งประการอาจทำให้คุณไม่สามารถเข้าถึงเซิร์ฟเวอร์ได้จากเบราว์เซอร์ระยะไกล
    
    - เข้าสู่ระบบอินสแตนซ์และตรวจสอบให้แน่ใจว่าเซิร์ฟเวอร์ทำงานอยู่
    - ในคอนโซล GCP Compute Engine โปรดตรวจสอบว่าคุณได้กำหนดค่าปลายทางเพื่ออนุญาตการรับส่งข้อมูล HTTP ไปยังอินสแตนซ์หรือไม่
- **คุณจะได้รับข้อความแจ้งข้อผิดพลาดดังนี้: Tableau Server ไม่มีใบอนุญาต**
    
    ข้อผิดพลาดนี้จะเกิดขึ้นได้หากคุณปิดการทำงานของอินสแตนซ์โดยไม่ปิดใช้งานใบอนุญาตก่อน ติดต่อ [ฝ่ายสนับสนุน Tableau](http://www.tableau.com/th-th/support/request)
- **Tableau Server ไม่ได้ใช้คอร์ CPU ทั้งหมด**
    
    อย่างน้อยหนึ่งอาการต่อไปนี้อาจเกิดขึ้นขณะทำงานกับการให้สิทธิ์อนุญาต Tableau Server ที่อิงจากคอร์เป็นหลัก:
    
    - ขณะที่ติดตั้ง Tableau Server ตัวติดตั้งอาจแสดงจำนวนคอร์ที่ต่ำกว่าที่คุณคาดไว้จากการประมวลผลที่ Tableau Server กำลังทำงาน
    - ที่หน้าใบอนุญาตใน Tableau Server จำนวนคอร์ที่ระบุไว้ภายใต้ "ใบอนุญาตที่ใช้งานอยู่" จะต่ำกว่าจำนวนที่คุณคาดไว้
    - เมื่อคุณเรียกใช้ `tsm licenses list` Tableau Server อาจรายงานจำนวนคอร์ที่ต่ำกว่าจำนวนที่คุณคาดไว้
    
    หากต้องการข้อมูลเพิ่มเติม โปรดดู[Tableau Server อาจไม่ระบุคอร์ทั้งหมด](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=th-th)