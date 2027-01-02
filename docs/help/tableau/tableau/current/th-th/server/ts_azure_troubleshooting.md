---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 46a6a2266b478c3b01d867e3a6f7283bf6f2289636cfa6a30e3a5005cec0e875
title: การแก้ปัญหา Tableau Server บน Microsoft Azure
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/ts_azure_troubleshooting.md
canonical_url: https://help.tableau.com/current/server/th-th/ts_azure_troubleshooting.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e66572d2827404d0c6dd1cb8f565053d8fca048729dd71239787a2445dd8e754
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# การแก้ปัญหา Tableau Server บน Microsoft Azure

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

หากคุณประสบปัญหากับ Tableau Server บนเครื่องเสมือน (VM) Microsoft Azure หรือการเข้าถึง Tableau Server หลังการติดตั้ง ให้อ่านเคล็ดลับการแก้ปัญหาเหล่านี้

- **ไม่สามารถเชื่อมต่อกับ VM ด้วย RDP**
    
    ปัญหาอย่างน้อยหนึ่งประการอาจทำให้คุณไม่สามารถเชื่อมต่อกับ VM ด้วยการใช้ RDP:
    
    - ตรวจสอบให้แน่ใจว่าคุณใช้ข้อมูลเข้าสู่ระบบที่ถูกต้อง
    - เลือกตัวเลือก **Other User (ผู้ใช้รายอื่น)** แล้วป้อนข้อมูลเข้าสู่ระบบของคุณ
    - โปรดตรวจสอบให้แน่ใจว่าคุณใช้ชื่อผู้ใช้ที่ถูกต้องบน Microsoft Azure VM หรือไม่ ตัวอย่างเช่น หากคุณได้สร้างอินสแตนซ์ที่มีบัญชีผู้ดูแลระบบเป็น **myuser** ให้ป้อน **.\\myuser** เป็นชื่อผู้ใช้ในกล่องโต้ตอบ RDP
- **ไม่สามารถเข้าถึงเซิร์ฟเวอร์ได้จากเบราว์เซอร์ระยะไกล**
    
    ปัญหาอย่างน้อยหนึ่งประการอาจทำให้คุณไม่สามารถเข้าถึงเซิร์ฟเวอร์ได้จากเบราว์เซอร์ระยะไกล
    
    - เข้าสู่ระบบอินสแตนซ์และตรวจสอบให้แน่ใจว่าเซิร์ฟเวอร์ทำงานอยู่
    - ในอินสแตนซ์ ให้เปิดเบราว์เซอร์และเข้าถึงเซิร์ฟเวอร์ในเครื่อง (เช่น ใช้ http://localhost or http://localhost:port โดยที่ port เป็นหมายเลขพอร์ตที่กำหนดค่าให้เซิร์ฟเวอร์เปิดรับคำสั่ง)
    - ในแดชบอร์ด Microsoft Azure โปรดตรวจสอบว่าคุณได้กำหนดค่าปลายทางเพื่ออนุญาตการรับส่งข้อมูล HTTP ไปยังอินสแตนซ์หรือไม่
        
        **หมายเหตุ:** คุณจะไม่สามารถใช้ยูทิลิตี้ ping ของ Windows เพื่อทดสอบความสามารถในการเชื่อมต่อของอินสแตนซ์ได้ ยูทิลิตี้ ping จะรายงานว่าหมดเวลาเสมอเมื่อใช้จากอินเทอร์เน็ตสาธารณะ
- **คุณจะได้รับข้อความแจ้งข้อผิดพลาดดังนี้: Tableau Server ไม่มีใบอนุญาต**
    
    ข้อผิดพลาดนี้จะเกิดขึ้นได้หากคุณปิดการทำงานของอินสแตนซ์โดยไม่ปิดใช้งานใบอนุญาตก่อน หากต้องการข้อมูลเพิ่มเติม โปรดดู[ข้อผิดพลาด "Tableau Server ที่ไม่มีสิทธิ์อนุญาต" หลังจากรีบูตเครื่องเสมือนที่โฮสต์ Tableau Server](https://kb.tableau.com/articles/issue/error-tableau-server-is-unlicensed-after-rebooting-virtual-aws-machine-hosting-tableau-server?lang=th-th)

- **Tableau Server ไม่ได้ใช้คอร์ CPU ทั้งหมด**
    
    อย่างน้อยหนึ่งอาการต่อไปนี้อาจเกิดขึ้นขณะทำงานกับการให้สิทธิ์อนุญาต Tableau Server ที่อิงจากคอร์เป็นหลัก:
    
    - ขณะที่ติดตั้ง Tableau Server ตัวติดตั้งอาจแสดงจำนวนคอร์ที่ต่ำกว่าที่คุณคาดไว้จากการประมวลผลที่ Tableau Server กำลังทำงาน
    - ที่หน้าใบอนุญาตใน Tableau Server จำนวนคอร์ที่ระบุไว้ภายใต้ "ใบอนุญาตที่ใช้งานอยู่" จะต่ำกว่าจำนวนที่คุณคาดไว้
    - เมื่อคุณเรียกใช้ `tsm licenses list` Tableau Server อาจรายงานจำนวนคอร์ที่ต่ำกว่าจำนวนที่คุณคาดไว้
    
    หากต้องการข้อมูลเพิ่มเติม โปรดดู[Tableau Server อาจไม่ระบุคอร์ทั้งหมด](http://kb.tableau.com/articles/issue/not-all-cores-recognized-by-tableau-server?lang=th-th)
- **ประสิทธิภาพการทำงานที่ช้าลงใน Tableau Server ที่ติดตั้งบน Microsoft Azure VM ที่ใช้ Windows**
    
    หลังจากติดตั้ง Tableau Server บนเครื่องเสมือน Windows Azure อาจมีปัญหาด้านประสิทธิภาพการทำงานที่ช้าลงหรือความไม่เสถียรของระบบ
    
    - โปรดตรวจสอบว่าเครื่องเสมือนที่ใช้ Azure ตรงตามข้อกำหนดขั้นต่ำของระบบสำหรับ Tableau Server หรือไม่
    - หากต้องการเพิ่มประสิทธิภาพสูงสุด ควรติดตั้ง Tableau Server บนดิสก์ที่มีเวลาแฝงต่ำ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการกำหนดค่าเครื่องเสมือน Azure ของคุด้วยดิสก์ที่มีเวลาแฝงต่ำ ณโปรดดู[พื้นที่เก็บข้อมูลพรีเมียมประสิทธิภาพสูงและดิสก์ที่มีการจัดการสำหรับ VM](https://docs.microsoft.com/en-us/azure/storage/common/storage-premium-storage) ที่เว็บไซต์ Microsoft Azure