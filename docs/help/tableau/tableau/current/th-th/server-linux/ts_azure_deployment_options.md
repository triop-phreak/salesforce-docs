---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2085e3e24b09c612f6d1dbfea59e230f8056a541a11c04bde265e20875b6d8cb
title: Tableau Server ในตัวเลือกการปรับใช้ Microsoft Azure
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_azure_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_azure_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 607e2bc3a4a1b8a3732047114b99840524604c29e7f28c1330ac088845459e4a
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Tableau Server ในตัวเลือกการปรับใช้ Microsoft Azure

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

คุณสามารถปรับใช้ Tableau Server บน Microsoft Azure ได้โดยการปรับใช้ด้วยตนเอง โดยใช้ Azure Quick Start เพื่อปรับใช้บน VM เดียวที่ใช้งาน Linux หรือผ่านการปรับใช้ที่กำหนดค่าไว้ล่วงหน้าบน Azure Marketplace VM ตารางต่อไปนี้แสดงความแตกต่างของแต่ละตัวเลือก

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">การปรับใช้ด้วยตนเองของ Azure VM</th><th style="text-align: center;">Azure Quick Start</th><th style="text-align: center;">Azure Marketplace VM</th></tr><tr><td>พร้อมสำหรับการผลิต</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/redx.png" alt="ไอคอน X สีแดง"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/redx.png" alt="ไอคอน X สีแดง"></td></tr><tr><td>อัปเกรด Tableau โดยไม่ต้องแทนที่ VM</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/redx.png" alt="ไอคอน X สีแดง"></td></tr><tr><td>ติดตั้งบน Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/redx.png" alt="ไอคอน X สีแดง"></td></tr><tr><td>ติดตั้งใน Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/redx.png" alt="ไอคอน X สีแดง"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>การปรับเพิ่มขึ้น</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>การขยายขนาด (เพิ่มโหนด)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/redx.png" alt="ไอคอน X สีแดง"></td></tr><tr><td>การสนับสนุน Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/redx.png" alt="ไอคอน X สีแดง"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>ใบอนุญาต BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr></tbody></table>

ตัวเลือกการปรับใช้แต่ละรายการมีการอธิบายไว้อย่างละเอียดด้านล่าง:

- **ปรับใช้ด้วยตนเองไปยัง Azure VM** - มอบความยืดหยุ่นและตัวเลือกสูงสุดในการปรับแต่ง Tableau Server ให้เข้ากับสภาพแวดล้อมของคุณ หากคุณกำลังเปิดตัวระบบที่จะทำงานในช่วงเวลาสั้นๆ (เช่น เพื่อวัตถุประสงค์ในการทดสอบหรือการประเมินผล) ให้คุณใช้ Tableau Server บน Azure Marketplace VM แทน
    
    แนะนำให้ปรับใช้ Tableau Server ด้วยตนเองกับ Azure VM สำหรับสภาพแวดล้อมการพัฒนา การทดสอบ และการใช้งานจริงที่เริ่มต้นแบบธรรมดาแต่อาจจำเป็นต้องมีการปรับขนาดในภายหลัง
    
    หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการปรับใช้ด้วยตนเอง โปรดดู[ปรับใช้ Tableau Server เดียวบน Microsoft Azure](https://help.tableau.com/current/server-linux/th-th/ts_azure_single_server.htm) หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการปรับใช้ในสภาพแวดล้อมแบบกระจาย โปรดดู[ปรับใช้ Tableau Server ด้วยตนเองบน Microsoft Azure ในสภาพแวดล้อมแบบกระจาย](https://help.tableau.com/current/server-linux/th-th/ts_azure_multiple_server.htm)
- **Tableau Server บน Azure Quick Start** – ติดตั้ง Tableau Server โดยใช้เทมเพลต Azure Resource Manager บน Azure VM แบบสแตนด์อะโลนที่ใช้งาน CentOS, Redhat Enterprise Linux (RHEL) หรือ Ubuntu Server พร้อมองค์ประกอบโครงสร้างพื้นฐานที่จำเป็นทั้งหมด กลยุทธ์การปรับใช้นี้ช่วยให้คุณใช้งานจริงได้เร็วขึ้นและจำกัดต้นทุนโดยรวมของคุณ
    
    แนะนำให้ใช้ Tableau Server บน Azure Quick Start สำหรับสภาพแวดล้อมการพัฒนา การทดสอบ และการใช้งานจริงที่เริ่มต้นแบบธรรมดาแต่อาจจำเป็นต้องมีการปรับเพิ่มขึ้นและการปรับขยายออกในภายหลัง คุณสามารถใช้ใบอนุญาตของคุณเอง (BYOL) หรือ[ติดต่อฝ่ายขาย](https://www.tableau.com/th-th/about/contact#contact_sales)สำหรับคีย์ผลิตภัณฑ์ คุณสามารถอัปเกรด Tableau Server โดยไม่ต้องแทนที่ VM ของคุณได้ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการติดตั้ง Tableau Server โดยใช้ Quick Start โปรดดู[Tableau Server Linux โหนดเดียว](https://azure.microsoft.com/en-us/resources/templates/tableau-server-single-node/)ที่เว็บไซต์ Microsoft
- **Azure Marketplace VM** – จากอิมเมจเซิร์ฟเวอร์ที่กำหนดค่าไว้ล่วงหน้า หนึ่งในวิธีที่รวดเร็วที่สุดในการทำให้ Tableau Server ทำงานบน Microsoft Azure คือการใช้งานผ่าน Azure Marketplace ตัวเลือกนี้จะติดตั้ง Tableau Server บน Azure VM ที่ใช้งาน Windows Tableau Server ใน Azure Marketplace มีพร้อมให้บริการผ่านแบบจำลองใบอนุญาตของคุณเอง (BYOL) เท่านั้น หลังจากที่ Tableau Server ทำงานบน Azure VM แล้ว คุณจะสามารถซื้อใบอนุญาต Tableau Server และเปิดใช้งานคีย์ผลิตภัณฑ์ที่เกี่ยวข้องได้ แนะนำให้ใช้ VM ของ Tableau Server Azure Marketplace สำหรับสภาพแวดล้อมการทดสอบอย่างรวดเร็วและหลักฐานพิสูจน์แนวคิดเท่านั้น
    
    วิธีการติดตั้ง Azure Marketplace VM
    
    1. ไปที่ Azure Portal Marketplace และค้นหา “Tableau Server”
    2. เลือก Tableau Server และ “สร้าง” อิมเมจ
    3. ป้อนข้อมูลการสมัครใช้งานของคุณและเลือกกลุ่มทรัพยากรและตำแหน่งในการปรับใช้
    4. เลือกขนาดเครื่องระบบเสมือนของคุณ
    5. กำหนดค่าฟีเจอร์เสริมต่างๆ เช่น ประเภทดิสก์ บัญชีที่เก็บข้อมูล เครือข่ายย่อย ฯลฯ
    6. ตรวจสอบการกำหนดค่าเซิร์ฟเวอร์ของคุณ
    7. ปรับใช้ Tableau Server ของคุณ

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับตัวเลือกการให้สิทธิ์อนุญาต Tableau Server โปรดดู[ภาพรวมการให้สิทธิ์อนุญาต](https://help.tableau.com/current/server-linux/th-th/license_server_overview.htm)