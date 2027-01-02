---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 48f6e519da7053f9f4bf9f1b73d5a303660cb56f402a6264fa2ed3f6882618aa
title: โฮสต์เซิร์ฟเวอร์ Tableau ด้วยตนเองในบริการคลาวด์สาธารณะ
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_tableau_server_cloud_overview.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_tableau_server_cloud_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d0eb3cbf16a2b039bb5a7589b79a2d76c968adcbf105686ef3aa6b73e3225774
description: This topic is archived.
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# โฮสต์เซิร์ฟเวอร์ Tableau ด้วยตนเองในบริการคลาวด์สาธารณะ

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

แม้ว่าคุณจะไม่มีโครงสร้างพื้นฐานและฮาร์ดแวร์เซิร์ฟเวอร์ของคุณเอง คุณยังคงสามารถปรับใช้การติดตั้ง Tableau Server ระดับองค์กรในระบบคลาวด์ได้ การสร้างโซลูชันที่ใช้ระบบคลาวด์เป็นหลักมีประโยชน์สูงกว่าการติดตั้งในองค์กร ตัวอย่างเช่น โดยปกติแล้วต้นทุนรวมในการเป็นเจ้าของของการสร้างโซลูชัน Tableau Server มักต่ำกว่าโซลูชันแบบติดตั้งในองค์กรที่คล้ายกันเป็นอย่างมาก เนื่องจากคุณไม่ต้องซื้อฮาร์ดแวร์ราคาแพงเหล่านั้นทั้งหมด นอกจากนี้ ระบบคลาวด์ยังมอบเวลาทำงาน ความน่าเชื่อถือ และความทนทานต่อข้อผิดพลาดที่ดียิ่งขึ้น โดยเฉพาะอย่างยิ่งหากคุณปรับใช้โซลูชันในภูมิภาคต่างๆ และโซนที่พร้อมใช้งาน

กำลังมองหา Tableau Server สำหรับ Windows อยู่ใช่ไหม ดู[โฮสต์เซิร์ฟเวอร์ Tableau ด้วยตนเองในบริการคลาวด์สาธารณะ](https://help.tableau.com/current/server/th-th/ts_tableau_server_cloud_overview.htm "เปิดหัวข้อในแท็บเบราว์เซอร์ใหม่").

คุณสามารถสร้างและปรับขนาดสภาพแวดล้อม Tableau ของคุณในสภาพแวดล้อมระบบคลาวด์ต่อไปนี้:

- **Amazon Web Services** - คุณจะติดตั้งและจัดการ Tableau Server ได้ในAmazon Web Services (AWS) หากต้องการข้อมูลเพิ่มเติม โปรดดู [ติดตั้ง Tableau Server บน Amazon Web Services](https://help.tableau.com/current/server-linux/th-th/ts_aws_welcome.htm)
- **Google Cloud Platform** - คุณติดตั้งและจัดการ Tableau Server ได้ใน Google Cloud Platform หากต้องการข้อมูลเพิ่มเติม โปรดดู [ติดตั้ง Tableau Server บน Google Cloud Platform](https://help.tableau.com/current/server-linux/th-th/ts_gcp_welcome.htm)
- **Microsoft Azure** - คุณจะติดตั้งและจัดการ Tableau Server ได้ใน Microsoft Azure หากต้องการข้อมูลเพิ่มเติม โปรดดู [ติดตั้ง Tableau Server บน Microsoft Azure](https://help.tableau.com/current/server-linux/th-th/ts_azure_welcome.htm)

- **Alibaba Cloud** - คุณจะติดตั้งและจัดการ Tableau Server ได้ใน Alibaba Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู [ติดตั้ง Tableau Server บน Alibaba Cloud](https://help.tableau.com/current/server-linux/th-th/ts_alibaba_welcome.htm)

## บทความอื่นๆ ในส่วนนี้