---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c77a271c6d3f0852556a199e3914a432e97d4617200dabc8523ac5d8ce60cee6
title: แนวทางปฏิบัติที่ดีที่สุดสำหรับการติดตั้ง Tableau Server บน Amazon Web Services
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_aws_best_practices.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_aws_best_practices.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c19face92f3d20df68468bab72c673a5feac08e8902931c3c26380320b6c4e90
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# แนวทางปฏิบัติที่ดีที่สุดสำหรับการติดตั้ง Tableau Server บน Amazon Web Services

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
- อ่าน [สิ่งที่คุณต้องมีก่อนเริ่มต้น](https://help.tableau.com/current/server-linux/th-th/ts_aws_prerequisites.htm)
- อ่าน [รายการตรวจสอบเพื่อปิดช่องโหว่ด้านความปลอดภัย](https://help.tableau.com/current/server-linux/th-th/security_harden.htm) ของ Tableau Server
- หากคุณเพิ่งเริ่มใช้ระบบคลาวด์ ขอแนะนำให้ใช้ [AWS เวอร์ชันทดลองใช้ฟรี](https://aws.amazon.com/free/)เพื่อทำความคุ้นเคยการใช้งานบนระบบคลาวด์ ก่อนที่คุณจะปรับใช้ Tableau Server บน AWS
- อ่านและทำความเข้าใจ[โทโพโลยีเครือข่ายบน AWS](http://docs.aws.amazon.com/gettingstarted/latest/awsgsg-intro/gsg-aws-compute-network.html) และวิธีสร้างสถาปัตยกรรม
- ใช้[อินเทอร์เฟซเครือข่ายแบบยืดหยุ่นของ Amazon](https://docs.aws.amazon.com/vpc/latest/userguide/VPC_ElasticNetworkInterfaces.html) เพื่อระบุที่อยู่ MAC แบบคงที่สำหรับอินสแตนซ์ Amazon EC2 ของคุณ

## การรักษาต้นทุนให้ต่ำ

AWS ขอเสนอบริการบนระบบคลาวด์แบบจ่ายตามการใช้งาน ต้นทุนค่าใช้จ่ายจะพิจารณาจากบริการที่คุณเรียกใช้และจำนวนครั้งที่คุณใช้ การผสมผสานกันระหว่างประเภทอินสแตนซ์และขนาดมีต้นทุนที่แตกต่างกัน หากต้องการข้อมูลเพิ่มเติม โปรดดู[ค่าบริการ AWS](https://aws.amazon.com/pricing/) ที่เว็บไซต์ AWS คุณสามารถประมาณค่าใช้จ่ายรายเดือนทั้งหมดของคุณโดยใช้[เครื่องคำนวณค่าบริการรายเดือนอย่างง่ายของ AWS](http://calculator.s3.amazonaws.com/index.html) ที่เว็บไซต์ AWS นอกจากนี้ คุณยังสามารถเปรียบเทียบภายในองค์กรกับระบบคลาวด์โดยใช้[เครื่องคำนวณต้นทุนรวมในการเป็นเจ้า (TCO) ของ AWS](https://aws.amazon.com/tco-calculator/) ที่เว็บไซต์ AWS

เพื่อช่วยตรวจสอบและควบคุมค่าใช้จ่ายตามการใช้งานอย่างต่อเนื่อง คุณสามารถใช้ Amazon CloudWatch เพื่อแจ้งเตือนเมื่อครบกำหนดการชำระค่าบริการรายเดือนล่วงหน้าของ AWS หากต้องการข้อมูลเพิ่มเติม โปรดดู[ตรวจสอบค่าบริการโดยประมาณของคุณโดยใช้ Cloudwatch](http://docs.aws.amazon.com/AmazonCloudWatch/latest/monitoring/gs_monitor_estimated_charges_with_cloudwatch.html) ใน_คู่มือผู้ใช้ Amazon CloudWatch_ ที่เว็บไซต์ AWS