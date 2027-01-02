---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 33402f8e7d14b3edee313f478d83cfff5b4fd954ddba2dedc41aa7fa2604961a
title: Tableau Server บนตัวเลือกการปรับใช้ Google Cloud Platform
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_gcp_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_gcp_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3fbc62b5faff014dc29ce2d6a8317de3998541dfa014edacc4deabbbcc0c6cab
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Tableau Server บนตัวเลือกการปรับใช้ Google Cloud Platform

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

คุณสามารถปรับใช้ Tableau Server บนเครื่องเสมือน (VM) Google Compute Engine (GCE) การปรับใช้ Tableau Server บน GCE รองรับรายการต่อไปนี้:

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">การปรับใช้ Google Compute Engine VM ด้วยตนเอง</th></tr><tr><td>พร้อมสำหรับการผลิต</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>อัปเกรด Tableau โดยไม่ต้องแทนที่ VM</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>ติดตั้งบน Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>ติดตั้งใน Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>การปรับเพิ่มขึ้น</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>การขยายขนาด (เพิ่มโหนด)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>การสนับสนุน Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>ใบอนุญาต BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr></tbody></table>

ตัวเลือกการปรับใช้ด้วยตนเองมีการอธิบายไว้อย่างละเอียดด้านล่าง:

- **ปรับใช้ Google Compute Engine VM ด้วยตนเอง** - มอบความยืดหยุ่นสุงสุดและตัวเลือกมากมายในการปรับแต่ง Tableau Server ให้เข้ากับสภาพแวดล้อมของคุณ
    
    ขอแนะนำให้ปรับใช้ Tableau Server ด้วยตนเองบน Google Compute Engine VM สำหรับสภาพแวดล้อมการพัฒนา การทดสอบ และการผลิตที่ใช้งานง่าย แต่อาจต้องปรับขนาดในภายหลัง
    
    หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการปรับใช้ด้วยตนเอง โปรดดู[ปรับใช้ Tableau Server เดี่ยวบน Google Cloud Platform ด้วยตนเอง](https://help.tableau.com/current/server-linux/th-th/ts_gcp_single_server.htm) หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการปรับใช้ในสภาพแวดล้อมแบบกระจาย โปรดดู[ปรับใช้ Tableau Server บน Google Cloud Platform ด้วยตนเองในสภาพแวดล้อมแบบกระจาย](https://help.tableau.com/current/server-linux/th-th/ts_gcp_multiple_server.htm)

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับตัวเลือกการให้สิทธิ์อนุญาต Tableau Server โปรดดู[ภาพรวมการให้สิทธิ์อนุญาต](https://help.tableau.com/current/server-linux/th-th/license_server_overview.htm)