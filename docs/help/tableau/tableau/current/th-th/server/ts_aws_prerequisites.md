---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 07bf0d38273ecf485e895e35c1264597517734f9957eb0f37f9199bddb79fccb
title: สิ่งที่คุณต้องมีก่อนเริ่มต้น
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/ts_aws_prerequisites.md
canonical_url: https://help.tableau.com/current/server/th-th/ts_aws_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 8eb1b55748f613c2da091ad88a6e2e5ae09f2cd5a5a849e8d8b5c0a55d91f775
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# สิ่งที่คุณต้องมีก่อนเริ่มต้น

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

ก่อนปรับใช้ Tableau Server บน AWS คุณต้องดำเนินการดังต่อไปนี้:

- บัญชี AWS
- คู่คีย์ Amazon EC2
    
    หากต้องการข้อมูลเพิ่มเติม โปรดดู [คู่คีย์ Amazon EC2 และอินสแตนซ์ Windows](http://docs.aws.amazon.com/AWSEC2/latest/WindowsGuide/ec2-key-pairs.html) ใน_คู่มือผู้ใช้ Amazon EC2 สำหรับอินสแตนซ์ Windows_ ที่เว็บไซต์ AWS
- ใบอนุญาต Tableau Server
    
    - หากต้องการปรับใช้ Tableau Server แบบสแตนด์อโลน คุณต้อง[ติดต่อฝ่ายขาย](https://www.tableau.com/th-th/about/contact#contact_sales)สำหรับคีย์ผลิตภัณฑ์
    - การปรับใช้ที่อิงคลัสเตอร์เป็นหลัก คุณจะต้องใช้การให้สิทธิ์อนุญาตตามผู้ใช้ (ซึ่งครอบคลุมผู้ใช้ที่ได้รับสิทธิ์ทั้งหมดของ Tableau Server) ใบอนุญาตที่อิงคอร์เป็นหลัก (ที่มีคอร์ขั้นต่ำ 16 คอร์) หรือสิทธิ์การใช้งานตามการสมัครใช้งานของ Tableau Server เพื่อรับคีย์ผลิตภัณฑ์ ให้ [ติดต่อฝ่ายขาย](https://www.tableau.com/th-th/about/contact#contact_sales)
    
    หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับตัวเลือกการให้สิทธิ์อนุญาต Tableau Server โปรดดู[ภาพรวมการให้สิทธิ์อนุญาต](https://help.tableau.com/current/server/th-th/license_server_overview.htm)
- (ไม่บังคับ) จัดการโดเมนโดย Amazon Route 53
- (ไม่บังคับ) จัดการใบรับรอง SSL โดย AWS Certificate Manager ในภูมิภาคที่คุณกำลังปรับใช้ Tableau Server
- พื้นที่เก็บข้อมูลบนอินสแตนซ์ Amazon EC2 (แนะนำ SSD สำหรับใช้งานทั่วไป (gp2))
- (ไม่บังคับ) ที่อยู่ Elastic IP หากคุณไม่ได้ใช้ ELB หรือ Amazon Route53