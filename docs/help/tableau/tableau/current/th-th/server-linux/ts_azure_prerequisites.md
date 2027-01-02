---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 506dfd85906791adb3405ba0ca6f2980de5fc4e086f2c9403a857d27f23dba4b
title: สิ่งที่คุณต้องมีก่อนเริ่มต้น
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_azure_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_azure_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d389966998dbb5a3d2c7f311d90214eca7d7dea41cd10aa41fa485bde8e30bd
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สิ่งที่คุณต้องมีก่อนเริ่มต้น

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

ก่อนปรับใช้ Tableau Server บน Microsoft Azure คุณต้องดำเนินการดังต่อไปนี้:

- การสมัครใช้งาน Microsoft Azure หากคุณยังไม่ได้สมัครใช้งาน คุณสามารถลงทะเบียนเพื่อทดลองใช้งานฟรีบนเว็บไซต์ [Microsoft Azure เวอร์ชันทดลองใช้ฟรี](https://azure.microsoft.com/en-us/pricing/free-trial/)
- ใบอนุญาต Tableau Server
    
    - หากต้องการปรับใช้ Tableau Server แบบสแตนด์อโลน คุณต้อง[ติดต่อฝ่ายขาย](https://www.tableau.com/th-th/about/contact#contact_sales)สำหรับคีย์ผลิตภัณฑ์
    - การปรับใช้ที่อิงคลัสเตอร์เป็นหลัก คุณจะต้องใช้การให้สิทธิ์อนุญาตตามผู้ใช้ (ซึ่งครอบคลุมผู้ใช้ที่ได้รับสิทธิ์ทั้งหมดของ Tableau Server) ใบอนุญาตที่อิงคอร์เป็นหลัก (ที่มีคอร์ขั้นต่ำ 16 คอร์) หรือสิทธิ์การใช้งานตามการสมัครใช้งานของ Tableau Server เพื่อรับคีย์ผลิตภัณฑ์ ให้ [ติดต่อฝ่ายขาย](https://www.tableau.com/th-th/about/contact#contact_sales)
    
    หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับตัวเลือกการให้สิทธิ์อนุญาต Tableau Server โปรดดู[ภาพรวมการให้สิทธิ์อนุญาต](https://help.tableau.com/current/server-linux/th-th/license_server_overview.htm)
- ไคลเอ็นต์ Secure Shell (SSH) หรือไคลเอ็นต์ Remote Desktop Protocol (RDP) ที่ติดตั้งบนคอมพิวเตอร์ของคุณ หากคุณทำการเชื่อมต่อจากคอมพิวเตอร์ที่ใช้ Microsoft Windows คุณจะต้องติดตั้งไคลเอ็นต์ SSH เช่น [PuTTY](http://www.putty.org/) หรือไคลเอ็นต์ Remote Desktop Protocol (RDP) เช่น [xrdp](http://www.xrdp.org/) เพื่อเชื่อมต่อกับ Azure VM ของคุณที่ใช้ Linux หากต้องการข้อมูลเพิ่มเติม โปรดดู [ติดตั้งและกำหนดค่า Remote Desktop เพื่อเชื่อมต่อกับ Linux VM ใน Azure](https://docs.microsoft.com/en-us/azure/virtual-machines/linux/use-remote-desktop) ที่เว็บไซต์ Microsoft Azure
- ตัวติดตั้ง Tableau Server คุณสามารถดาวน์โหลดตัวติดตั้งจากหน้า[ดาวน์โหลด Tableau Server เวอร์ชันทดลองใช้](http://www.tableau.com/th-th/products/server/download)