---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0df8ead1c9c8dc1ee07a3500c0690314e93a7de8b59af494cfd83d5428b72dbf
title: แนวทางปฏิบัติที่ดีที่สุดสำหรับการติดตั้ง Tableau Server บน Microsoft Azure
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_azure_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_azure_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 686a106eef966e99a5d19934f3e041bd72ab3461c8b02ac0c663897478a0d498
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แนวทางปฏิบัติที่ดีที่สุดสำหรับการติดตั้ง Tableau Server บน Microsoft Azure

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

แนวทางปฏิบัติที่ดีที่สุดต่อไปนี้ทำให้ประสบการณ์การติดตั้ง Tableau Server ในระบบคลาวด์ดียิ่งขึ้น

- อ่านหมวด[วางแผนการปรับใช้ของคุณ](https://help.tableau.com/current/server-linux/th-th/plan.htm) ของ Tableau Server
- อ่าน [สิ่งที่คุณต้องมีก่อนเริ่มต้น](https://help.tableau.com/current/server-linux/th-th/ts_azure_prerequisites.htm)
- อ่าน [รายการตรวจสอบเพื่อปิดช่องโหว่ด้านความปลอดภัย](https://help.tableau.com/current/server-linux/th-th/security_harden.htm) ของ Tableau Server
- หากคุณเพิ่งเริ่มใช้ระบบคลาวด์ ขอแนะนำให้ใช้ [Azure เวอร์ชันทดลองใช้ฟรี](https://azure.microsoft.com/en-us/free/)เพื่อทำความคุ้นเคยการใช้งานบนระบบคลาวด์ ก่อนที่คุณจะปรับใช้ Tableau Server บน Microsoft Azure
- อ่านและทำความเข้าใจ[โทโพโลยีเครือข่าย](https://docs.microsoft.com/en-us/azure/architecture/reference-architectures/hybrid-networking/)บน Microsoft Azure และวิธีสร้างสถาปัตยกรรม

## การรักษาต้นทุนให้ต่ำ

Microsoft Azure ขอเสนอบริการบนระบบคลาวด์แบบจ่ายตามการใช้งาน ต้นทุนค่าใช้จ่ายจะพิจารณาจากบริการที่คุณเรียกใช้และจำนวนครั้งที่คุณใช้ การผสมผสานกันระหว่างประเภทอินสแตนซ์และขนาดมีต้นทุนที่แตกต่างกัน หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับค่าบริการ โปรดดู[ค่าบริการ Azure](https://azure.microsoft.com/en-au/pricing/calculator/) คุณสามารถประมาณค่าใช้จ่ายรายเดือนทั้งหมดของคุณโดยใช้[เครื่องคำนวณค่าบริการของ Microsoft Azure](https://azure.microsoft.com/en-au/pricing/calculator/) นอกจากนี้ คุณยังสามารถเปรียบเทียบภายในองค์กรกับระบบคลาวด์โดยใช้[เครื่องคำนวณต้นทุนรวมในการเป็นเจ้า (TCO) ของ Microsoft Azure](http://tco.microsoft.com/)

เพื่อช่วยตรวจสอบและควบคุมค่าใช้จ่ายตามการใช้งานอย่างต่อเนื่อง คุณสามารถตั้งค่าการแจ้งเตือนการเรียกเก็บเงินของ Microsoft Azure เมื่อครบกำหนดการชำระค่าบริการรายเดือนล่วงหน้าของ Microsoft Azure หากต้องการข้อมูลเพิ่มเติม โปรดดู[ตั้งค่าการแจ้งเตือนการเรียกเก็บเงินหรือเครดิตสำหรับการสมัครใช้งาน Microsoft Azure ของคุณ](https://docs.microsoft.com/en-us/azure/billing/billing-set-up-alerts)ที่เว็บไซต์ Microsoft Azure