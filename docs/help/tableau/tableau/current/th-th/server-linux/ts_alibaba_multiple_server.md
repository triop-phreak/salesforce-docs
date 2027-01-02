---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3e73bc18b3181d7ab3661fa3378708746b350e8964768e3ca2334da7d5afefb
title: ปรับใช้ Tableau Server เองบน Alibaba Cloud ในสภาพแวดล้อมแบบกระจาย
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_alibaba_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_alibaba_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1e64f64f0059a477d5ae94c8c4a47412bf03b614deefb09e7b85dfc3373c99f7
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปรับใช้ Tableau Server เองบน Alibaba Cloud ในสภาพแวดล้อมแบบกระจาย

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

คุณสามารถเรียกใช้ Tableau Server ในเครื่องระบบเสมือน (VM) สองเครื่องในสภาพแวดล้อมแบบกระจาย หรือที่เรียกว่าคลัสเตอร์ อย่างไรก็ตาม หากคุณต้องการเรียกใช้ Tableau Server ในสภาพแวดล้อมแบบกระจายที่มีความพร้อมใช้งานสูง (HA) คุณจำเป็นต้องเปิดใช้อินสแตนซ์ Alibaba Cloud Elastic Compute Service (ECS) ที่มีประเภทและความจุเดียวกันตั้งแต่ 3 รายการขึ้นไป และกำหนดค่ารายการเหล่านั้นให้เป็นโหนดเพิ่มเติม ในสถานการณ์นี้จะสมมติว่าคุณมีอินสแตนซ์ ECS 3 รายการที่ติดตั้ง Tableau Server ไว้ในแต่ละอินสแตนซ์ อินสแตนซ์หนึ่งจะถูกกำหนดค่าเป็นโหนดตั้งต้น และอีกสองอินสแตนซ์จะกำหนดค่าเป็นโหนดเพิ่มเติม

ใช้ขั้นตอนต่อไปนี้เพื่อติดตั้งและปรับใช้ Tableau Server บนคลัสเตอร์ของ ECS ทั้ง 3 สามอินสแตนซ์ในการกำหนดค่าที่มีความพร้อมใช้งานสูงและที่สามารถปรับขนาดได้

## ขั้นตอนที่ 1: สร้าง Alibaba Virtual Private Cloud (VPC)

คุณต้องมี Alibaba Virtual Private Cloud (VPC) ซึ่งมีเครือข่ายย่อยส่วนตัวและสาธารณะใน 3 โซนที่แตกต่างกัน หากต้องการข้อมูลเกี่ยวกับวิธีการวางแผนและสร้างเครือข่าย VPC ที่มีเครือข่ายย่อยแบบกำหนดเอง โปรดดู[แผนและการออกแบบ VPC](https://www.alibabacloud.com/help/doc-detail/54095.htm) ที่เว็บไซต์ Alibaba

![สถาปัตยกรรมหลายโซนพร้อมด้วยซับเน็ตสาธารณะและส่วนตัวในแต่ละโซน](/tableau/current/th-th/server-linux/th-th/Img/ts_alibaba_three_zone.png)

## ขั้นตอนที่ 2: ปรับใช้อินสแตนซ์ ECS 3 รายการ

ปรับใช้อินสแตนซ์ ECS 3 รายการที่มีประเภทและความจุเดียวกันในเครือข่ายย่อยส่วนตัว และกระจายโหนดระหว่างโซนที่พร้อมใช้งาน เลือกอินสแตนซ์ที่ตรงตาม[ข้อกำหนดของระบบ](https://help.tableau.com/current/server-linux/th-th/ts_alibaba_virtual_machine_selection.htm)สำหรับ Tableau Server คุณจะได้ทำการติดตั้ง Tableau Server ในแต่ละอินสแตนซ์ ECS และใช้หนึ่งโหนดเป็นเซิร์ฟเวอร์เริ่มต้น และอีกสองโหนดเป็นเซิร์ฟเวอร์เพิ่มเติม

หากต้องการดูข้อมูลเพิ่มเติมเกี่ยวกับการติดตั้ง Tableau Server ในสภาพแวดล้อม Linux แบบกระจาย โปรดดู [การติดตั้ง Tableau Server แบบกระจายและมีความพร้อมใช้งานสูง](https://help.tableau.com/current/server-linux/th-th/distrib_ha.htm) และ [ติดตั้งและกำหนดค่าโหนดเพิ่มเติม](https://help.tableau.com/current/server-linux/th-th/install_additional_nodes.htm)

![แผนภาพเครือข่ายที่แสดงให้เห็นสถาปัตยกรรมการปรับใช้สำหรับ Tableau Server บน Alibaba Cloud](/tableau/current/th-th/server-linux/th-th/Img/ts_alibaba_three_zone_primary_worker.png)

## ขั้นตอนที่ 3: สร้างตัวกระจายโหลดของ Alibaba Server สำหรับคลัสเตอร์ Tableau Server

อ่าน[การปรับใช้ความพร้อมใช้งานสูงโดยใช้ตัวกระจายโหลดของเซิร์ฟเวอร์](https://www.alibabacloud.com/help/doc-detail/59331.html)ที่เว็บไซต์ Alibaba และทำตามขั้นตอนเหล่านั้นเพื่อเปิดใช้ตัวกระจายโหลดภายใน Alibaba Virtual Private Cloud (VPC) ของคุณ

1. สร้างและเปิดใช้ตัวกระจายโหลดที่เชื่อมต่อกับอินเทอร์เน็ตสาธารณะ ทำตามขั้นตอนใน[การปรับใช้ความพร้อมใช้งานสูงโดยใช้ตัวกระจายโหลดของเซิร์ฟเวอร์](https://www.alibabacloud.com/help/doc-detail/59331.htm)ที่เว็บไซต์ Alibaba
2. โปรดตรวจสอบให้แน่ใจว่ากลุ่มความปลอดภัย ECS ของคุณได้รับการกำหนดค่าให้อนุญาตการเข้าถึงบนพอร์ต 80 หรือ 443 เท่านั้น โดยมีแหล่งที่มาที่จำกัดเฉพาะโฮสต์หรือช่วงของโฮสต์ที่จะเข้าถึง Tableau Server เท่านั้น หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับกลุ่มความปลอดภัย ECS โปรดดู [กรณีการกำหนดค่ากลุ่มความปลอดภัย ECS](https://www.alibabacloud.com/help/doc-detail/65408.html) ที่เว็บไซต์ Alibaba
3. ระบุเส้นทาง ping เป็น /
4. เลือกอินสแตนซ์ Tableau Server และปฏิบัติตามคำแนะนำใน[การบรรลุผลในการกระจายโหลดข้ามภูมิภาคผ่าน Global Traffic Manager](https://www.alibabacloud.com/help/doc-detail/85980.html) ที่เว็บไซต์ Alibaba เพื่อให้ตัวกระจายโหลดสามารถปรับสมดุลการรับส่งข้อมูลข้ามอินสแตนซ์ในหลายโซนได้
5. อัปเดต Tableau Server เพื่อใช้ตัวกระจายโหลด หากต้องการข้อมูลเพิ่มเติม โปรดดู[เพิ่มตัวจัดสรรภาระงาน](https://help.tableau.com/current/server-linux/th-th/distrib_lb.htm)+ในความช่วยเหลือ Tableau Server