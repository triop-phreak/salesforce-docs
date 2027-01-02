---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9148416eae6ce9cabecf16d7503852965557352a96a537718c8a84e694e73f71
title: สิ่งที่คุณต้องมีก่อนเริ่มต้น
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_alibaba_prerequisites.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_alibaba_prerequisites.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 28d4b0808b927d1463e8732229ce759401e7379c7b2cde97caf191099fa7a646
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

สิ่งที่จำเป็นเมื่อทำงานกับ Tableau Server ใน Alibaba Cloud มีดังนี้:

- บัญชี Alibaba Cloud หากคุณยังไม่มี [ให้สมัครบัญชีใหม่](https://account.alibabacloud.com/register/intl_register.htm)
- ใบอนุญาต Tableau Server
    
    - หากต้องการปรับใช้ Tableau Server แบบสแตนด์อโลน คุณต้อง[ติดต่อฝ่ายขาย](https://www.tableau.com/th-th/about/contact#contact_sales)สำหรับคีย์ผลิตภัณฑ์
    - การปรับใช้ที่อิงคลัสเตอร์เป็นหลัก คุณจะต้องใช้การให้สิทธิ์อนุญาตตามผู้ใช้ (ซึ่งครอบคลุมผู้ใช้ที่ได้รับสิทธิ์ทั้งหมดของ Tableau Server) ใบอนุญาตที่อิงคอร์เป็นหลัก (ที่มีคอร์ขั้นต่ำ 16 คอร์) หรือสิทธิ์การใช้งานตามการสมัครใช้งานของ Tableau Server เพื่อรับคีย์ผลิตภัณฑ์ ให้ [ติดต่อฝ่ายขาย](https://www.tableau.com/th-th/about/contact#contact_sales)
    
    หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับตัวเลือกการให้สิทธิ์อนุญาต Tableau Server โปรดดู[ภาพรวมการให้สิทธิ์อนุญาต](https://help.tableau.com/current/server-linux/th-th/license_server_overview.htm)