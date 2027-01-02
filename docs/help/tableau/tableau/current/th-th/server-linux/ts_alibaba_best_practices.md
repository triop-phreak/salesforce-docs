---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 28d20d5999fd404f4f869289d90f9884b46e2e60dc6f5fbce2ff1951c06d8bec
title: แนวทางปฏิบัติที่ดีที่สุดสำหรับการติดตั้ง Tableau Server บน Alibaba Cloud
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_alibaba_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_alibaba_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 420c49074f9748b1afff9785dc5762ac20c05b268ac216cebb1aff49a4c0c2a1
description: This feature is retired.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แนวทางปฏิบัติที่ดีที่สุดสำหรับการติดตั้ง Tableau Server บน Alibaba Cloud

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
- อ่าน Tableau Server บน[ข้อกำหนดเบื้องต้นของ Alibaba Cloud](https://help.tableau.com/current/server-linux/th-th/ts_alibaba_prerequisites.htm)
- อ่าน [รายการตรวจสอบเพื่อปิดช่องโหว่ด้านความปลอดภัย](https://help.tableau.com/current/server-linux/th-th/security_harden.htm) ของ Tableau Server
- หากคุณเพิ่งเริ่มใช้ระบบคลาวด์ ขอแนะนำให้ใช้ [Alibaba Cloud เวอร์ชันทดลองใช้ฟรี](https://www.alibabacloud.com/campaign/free-trial)เพื่อทำความคุ้นเคยการใช้งานบนระบบคลาวด์ ก่อนที่คุณจะปรับใช้ Tableau Server บน Alibaba Cloud
- อ่านและทำความเข้าใจ[โทโพโลยีเครือข่าย](https://www.alibabacloud.com/help/doc-detail/34217.htm)บน Alibaba Cloud และวิธีสร้างสถาปัตยกรรม

## การรักษาต้นทุนให้ต่ำ

Alibaba Cloud ขอเสนอบริการบนระบบคลาวด์แบบจ่ายตามการใช้งาน ต้นทุนค่าใช้จ่ายจะพิจารณาจากบริการที่คุณเรียกใช้และจำนวนครั้งที่คุณใช้ การผสมผสานกันระหว่างประเภทอินสแตนซ์และขนาดมีต้นทุนที่แตกต่างกัน หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับค่าบริการ โปรดดู [ค่าบริการ Alibaba Cloud](https://www.alibabacloud.com/pricing) คุณสามารถประมาณค่าใช้จ่ายรายเดือนทั้งหมดของคุณโดยใช้[เครื่องคำนวณค่าบริการของ Alibaba Cloud](https://www.alibabacloud.com/pricing-calculator#/)

เพื่อช่วยตรวจสอบและควบคุมค่าใช้จ่ายตามการใช้งานอย่างต่อเนื่อง คุณสามารถตั้งค่าการแจ้งเตือนการเรียกเก็บเงินของ Alibaba Cloud ผ่านทางอีเมลเมื่อครบกำหนดการชำระค่าบริการรายเดือนล่วงหน้าของ Alibaba Cloud:

1. บนคอนโซลของ Alibaba Cloud ให้คลิกการจัดการการเรียกเก็บเงิน
2. ในหน้าภาพรวมบัญชี ถัดจากการแจ้งเตือนค่าบริการรายเดือน ให้คลิกการตั้งค่า
3. ในกล่องโต้ตอบการแจ้งเตือนค่าบริการรายเดือน ให้เปิดการแจ้งเตือนค่าบริการรายเดือน และป้อนกำหนดชำระค่าบริการ จากนั้นระบุอีเมลที่ต้องการรับการแจ้งเตือนเมื่อครบกำหนดการชำระค่าบริการตามที่คุณกำหนด
4. คลิกบันทึก

หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีติดตามค่าใช้จ่ายของคุณ โปรดดู [วิธีดูการใช้จ่ายอินสแตนซ์](https://www.alibabacloud.com/help/doc-detail/106929.htm)ที่เว็บไซต์ Alibaba