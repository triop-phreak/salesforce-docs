---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4b07ecc4aff7c529c23342fcf0df35f767b2f6bdfb0c21a0ec0ed5c687480356
title: สิ่งที่คุณต้องมีก่อนเริ่มต้น
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server/ts_alibaba_prerequisites.md
canonical_url: https://help.tableau.com/current/server/th-th/ts_alibaba_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e51c0420fa8c410345f488cd158430582d2fc44e9f7127f588f858ac3a5cba66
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

สิ่งที่จำเป็นเมื่อทำงานกับ Tableau Server ใน Alibaba Cloud มีดังนี้:

- บัญชี Alibaba Cloud หากคุณยังไม่มี [ให้สมัครบัญชีใหม่](https://account.alibabacloud.com/register/intl_register.htm)
- ใบอนุญาต Tableau Server
    
    - หากต้องการปรับใช้ Tableau Server แบบสแตนด์อโลน คุณต้อง[ติดต่อฝ่ายขาย](https://www.tableau.com/th-th/about/contact#contact_sales)สำหรับคีย์ผลิตภัณฑ์
    - การปรับใช้ที่อิงคลัสเตอร์เป็นหลัก คุณจะต้องใช้การให้สิทธิ์อนุญาตตามผู้ใช้ (ซึ่งครอบคลุมผู้ใช้ที่ได้รับสิทธิ์ทั้งหมดของ Tableau Server) ใบอนุญาตที่อิงคอร์เป็นหลัก (ที่มีคอร์ขั้นต่ำ 16 คอร์) หรือสิทธิ์การใช้งานตามการสมัครใช้งานของ Tableau Server เพื่อรับคีย์ผลิตภัณฑ์ ให้ [ติดต่อฝ่ายขาย](https://www.tableau.com/th-th/about/contact#contact_sales)
    
    หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับตัวเลือกการให้สิทธิ์อนุญาต Tableau Server โปรดดู[ภาพรวมการให้สิทธิ์อนุญาต](https://help.tableau.com/current/server/th-th/license_server_overview.htm)