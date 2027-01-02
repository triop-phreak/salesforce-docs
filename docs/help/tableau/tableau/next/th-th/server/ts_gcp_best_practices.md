---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7fa94cc12409b874f2a232916da840c5f3d325c1c45011a0d85139cdd758bdb1
title: แนวทางปฏิบัติที่ดีที่สุดสำหรับการติดตั้ง Tableau Server บน Google Cloud Platform
collection: tableau
version: next
locale: th-th
portal_url: https://docs.salesforce.com/tableau/next/th-th/server/ts_gcp_best_practices.md
canonical_url: https://help.tableau.com/v0.0/server/th-th/ts_gcp_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: fdf98ceea2075e5365ca92eaca2f7a72095f6ca943cc658d171e63f31382f7ff
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แนวทางปฏิบัติที่ดีที่สุดสำหรับการติดตั้ง Tableau Server บน Google Cloud Platform

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

แนวทางปฏิบัติที่ดีที่สุดต่อไปนี้ทำให้ประสบการณ์การติดตั้ง Tableau Server ในระบบคลาวด์ดียิ่งขึ้น

- อ่านหมวด[วางแผนการปรับใช้ของคุณ](https://help.tableau.com/v0.0/server/th-th/plan.htm) ของ Tableau Server
- อ่าน Tableau Server บน[ข้อกำหนดเบื้องต้นของ Google Cloud Platform](https://help.tableau.com/v0.0/server/th-th/ts_gcp_prerequisites.htm)
- อ่าน [รายการตรวจสอบเพื่อปิดช่องโหว่ด้านความปลอดภัย](https://help.tableau.com/v0.0/server/th-th/security_harden.htm) ของ Tableau Server
- หากคุณเพิ่งเริ่มใช้ระบบคลาวด์ ขอแนะนำให้ใช้ [Google Cloud Platform เวอร์ชันทดลองใช้ฟรี](https://cloud.google.com/free/)เพื่อทำความคุ้นเคยการใช้งานบนระบบคลาวด์ ก่อนที่คุณจะปรับใช้ Tableau Server บน Alibaba Cloud
- อ่าน[แนวทางปฏิบัติที่ดีที่สุดสำหรับองค์กร](https://cloud.google.com/docs/enterprise/best-practices-for-enterprise-organizations)ของ Google Cloud Platform
- อ่านและทำความเข้าใจ[โทโพโลยีเครือข่าย](https://cloud.google.com/vpc/docs/vpc)บน Google Cloud Platform และวิธีสร้างสถาปัตยกรรม

## การรักษาต้นทุนให้ต่ำ

Google Cloud Platform ขอเสนอบริการบนระบบคลาวด์แบบจ่ายตามการใช้งาน ต้นทุนค่าใช้จ่ายจะพิจารณาจากบริการที่คุณเรียกใช้และจำนวนครั้งที่คุณใช้ การผสมผสานกันระหว่างประเภทอินสแตนซ์และขนาดมีต้นทุนที่แตกต่างกัน หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับค่าบริการ โปรดดู[ค่าบริการ Google Cloud Platform](https://cloud.google.com/pricing/) คุณสามารถประมาณค่าใช้จ่ายรายเดือนทั้งหมดของคุณโดยใช้[เครื่องคำนวณค่าบริการของ Google Cloud Platform](https://cloud.google.com/products/calculator/) นอกจากนี้ คุณยังสามารถเปรียบเทียบภายในองค์กรกับระบบคลาวด์โดยใช้[เครื่องคำนวณ TCO ของ Google Cloud Platform](https://cloud.google.com/pricing?authuser=0&hl=fi#calculators)

เพื่อช่วยตรวจสอบและควบคุมค่าใช้จ่ายตามการใช้งานอย่างต่อเนื่อง คุณสามารถตั้งค่าการแจ้งเตือนการเรียกเก็บเงินของ Google Cloud Platformเมื่อครบกำหนดการชำระค่าบริการรายเดือนล่วงหน้าของ Google Cloud Platform หากต้องการข้อมูลเพิ่มเติม โปรดดู[ตั้งค่างบประมาณและการแจ้งเตือน](https://support.google.com/cloud/answer/6293540?visit_id=0-636416330629139015-862362861&rd=1)ที่เว็บไซต์ Google