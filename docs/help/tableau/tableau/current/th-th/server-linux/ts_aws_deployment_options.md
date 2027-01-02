---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3da6b01ec36a78c2adf21fe5a5346e35ab68c808f16981a0ac7093aafc016a97
title: Tableau Server ในตัวเลือกการปรับใช้ AWS
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_aws_deployment_options.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_aws_deployment_options.htm
source_site: help.tableau.com
content_type: documentation
content_hash: faae4205aa84ab9758ce70709126e2b68568a2c8936afd35e6a358c71027a162
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# Tableau Server ในตัวเลือกการปรับใช้ AWS

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

คุณสามารถปรับใช้ Tableau Server ด้วยตนเองบนอินสแตนซ์ Amazon EC2 ที่คุณเตรียมไว้ ปรับใช้ Tableau Server โดยใช้เทมเพลต AWS CloudFormation ใน Tableau Server บน AWS Quick Start หรือปรับใช้ Tableau Server บน AWS โดยใช้เทมเพลต AWS CloudFormation ใน AWS Marketplace ตารางต่อไปนี้แสดงความแตกต่างของแต่ละตัวเลือก

<table style="max-width: 100%;" class="simple-table"><colgroup><col><col><col><col><col></colgroup><tbody><tr><th>Tableau Server</th><th style="text-align: center;">การปรับใช้ด้วยตนเองสำหรับ AWS</th><th style="text-align: center;">AWS Quick Start</th><th style="text-align: center;">AWS Marketplace</th></tr><tr><td>พร้อมสำหรับการผลิต</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/redx.png" alt="ไอคอน X สีแดง"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/redx.png" alt="ไอคอน X สีแดง"></td></tr><tr><td>อัปเกรดได้</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>ติดตั้งบน Linux</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>ติดตั้งใน Windows</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>การปรับเพิ่มขึ้น</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>การขยายขนาด (เพิ่มโหนด)</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/redx.png" alt="ไอคอน X สีแดง"></td></tr><tr><td>การสนับสนุน Active Directory</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/redx.png" alt="ไอคอน X สีแดง"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/redx.png" alt="ไอคอน X สีแดง"></td></tr><tr><td>ใบอนุญาต BYOL</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr><tr><td>รองรับ Tableau เวอร์ชันล่าสุด</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server-linux/th-th/Img/greencheckmark.png" alt="ไอคอนเครื่องหมายถูกแสดงถึงความสำเร็จ"></td></tr></tbody></table>

ตัวเลือกการปรับใช้แต่ละรายการมีการอธิบายไว้อย่างละเอียดด้านล่าง:

- **ปรับใช้ด้วยตนเองกับอินสแตนซ์ Amazon EC2** – ให้ความยืดหยุ่นและตัวเลือกสูงสุดในการปรับแต่ง Tableau Server ให้เหมาะกับสภาพแวดล้อมของคุณ หากคุณต้องการเปิดใช้ระบบอย่างรวดเร็ว ให้ใช้ Tableau Server บน AWS Quick Start หรือการยื่นเสนอ Tableau Server (BYOL) ใน AWS Marketplace แทน
    
    ขอแนะนำให้ปรับใช้ Tableau Server กับอินสแตนซ์ Amazon EC2 ด้วยตนเองสำหรับสภาพแวดล้อมเพื่อการพัฒนา การทดสอบ และการใช้งานจริงที่เริ่มใช้ได้อย่างง่ายดายแต่อาจต้องปรับขนาดเพิ่มขึ้นหรือขยายขนาดในภายหลัง คุณสามารถอัปเกรด Tableau Server โดยไม่ต้องแทนที่ VM ของคุณได้
    
    หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการปรับใช้ด้วยตนเอง โปรดดู[ปรับใช้ Tableau Server เดียวด้วยตนเองบน AWS](https://help.tableau.com/current/server-linux/th-th/ts_aws_single_server.htm) หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการปรับใช้ในสภาพแวดล้อมแบบกระจาย โปรดดู[ปรับใช้ Tableau Server เองบน AWS ในสภาพแวดล้อมแบบกระจาย](https://help.tableau.com/current/server-linux/th-th/ts_aws_multiple_server.htm)
- **Tableau Server บน AWS Quick Start** – ติดตั้ง Tableau Server บนอินสแตนซ์ Amazon EC2 แบบสแตนด์อโลนหรือบนคลัสเตอร์ของอินสแตนซ์ Amazon EC2 แบบสแตนด์อโลนที่เรียกใช้ Microsoft Windows Server, CentOS หรือเซิร์ฟเวอร์ Ubuntu โดยใช้เทมเพลต AWS CloudFormation กลยุทธ์การปรับใช้นี้ช่วยให้คุณใช้งานจริงได้เร็วขึ้นและจำกัดต้นทุนโดยรวมของคุณ
    
    Tableau Server บน AWS Quick Start เหมาะสำหรับสภาพแวดล้อมเพื่อการพัฒนา การทดสอบ และการใช้งานจริง ซึ่งเริ่มต้นอย่างง่ายแต่อาจต้องปรับเพิ่มขึ้นหรือขยายขนาดในภายหลัง คุณสามารถใช้ใบอนุญาตของคุณเอง (BYOL) หรือ[ติดต่อฝ่ายขาย](https://www.tableau.com/th-th/about/contact#contact_sales)สำหรับคีย์ผลิตภัณฑ์ คุณสามารถอัปเกรด Tableau Server โดยไม่ต้องแทนที่ VM ของคุณได้ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการติดตั้ง Tableau Server โดยใช้ Quick Start โปรดดู [Tableau Server บน AWS Quick Start](https://aws.amazon.com/quickstart/architecture/tableau-server/)
    
    หากต้องการทราบข้อมูลอื่นอย่าง Tableau Server เฉพาะบน AWS Quick Start โปรดดู
    
    - [การปรับการวิเคราะห์บนระบบคลาวด์ให้ทันสมัยบน AWS Quick Start: การวิเคราะห์บนระบบคลาวด์อย่างครบวงจรด้วย Tableau Server](https://aws.amazon.com/quickstart/architecture/informatica-tableau-analytics/)
    - [Tableau Server บน AWS สำหรับ Quick Start ด้านการดูแลสุขภาพ: Tableau Server บน AWS สำหรับปริมาณงาน HIPAA](https://aws.amazon.com/quickstart/architecture/tableau-server-healthcare/)
- **Tableau Server (BYOL) ใน AWS Marketplace** – ติดตั้งมีอินสแตนซ์แบบโหนดเดียวของ Tableau Server (BYOL) บน AWS ด้วยการคลิกเพียงไม่กี่คลิก โซลูชันนี้ใช้สคริปต์ AWS CloudFormation ที่ปรับใช้ Tableau Server ขณะทำงาน เพื่อให้สอดคล้องกับลักษณะการทำงานของ AWS Quick Start ในปัจจุบันและเพื่อให้มั่นใจว่าลูกค้าจะได้รับประสบการณ์แบบเดียวกัน
    
    คุณสามารถ[ติดต่อฝ่ายขาย](https://www.tableau.com/th-th/about/contact#contact_sales)สำหรับคีย์ผลิตภัณฑ์ หรือหลังจาก Tableau Server เปิดใช้งานบนอินสแตนซ์ Amazon EC2 คุณจะสามารถซื้อใบอนุญาต Tableau Server และเปิดใช้งานคีย์ผลิตภัณฑ์ที่เกี่ยวข้องได้ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับ AWS Marketplace โปรดดู [AWS Marketplace](https://aws.amazon.com/marketplace/seller-profile?id=0ef849c5-c2fa-4699-9f67-c47555e148a5) การยื่นเสนอ Tableau Server AWS Marketplace มีข้อจำกัดต่อไปนี้
    
    - ใช้ได้เครื่องเดียว ปรับเพิ่มขึ้น (ปรับแนวตั้ง) ได้เท่านั้น
    - ไม่มี Active Directory การตรวจสอบสิทธิ์ในเครื่องเท่านั้น หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการตรวจสอบสิทธิ์ Active Directory โปรดดู[ปรับใช้ Tableau Server เดียวด้วยตนเองบน AWS](https://help.tableau.com/current/server-linux/th-th/ts_aws_single_server.htm)
    - อาจปรับใช้กับชุดประเภทและขนาดของอินสแตนซ์ Amazon EC2 ที่เหมาะสมที่สุดได้
    - รองรับ Windows และ Linux
    - รองรับ Tableau เวอร์ชันล่าสุด
    - อัปเกรด Tableau Server โดยไม่ต้องเปลี่ยน VM ของคุณ

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับตัวเลือกการให้สิทธิ์อนุญาต Tableau Server โปรดดู[ภาพรวมการให้สิทธิ์อนุญาต](https://help.tableau.com/current/server-linux/th-th/license_server_overview.htm)