---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 369ef2501cf9ea97728527e554f3ac0658d1acbae5aae5ce6c7aae937fbd704e
title: ปรับใช้ Tableau Server เองบน Google Cloud Platform ในสภาพแวดล้อมแบบกระจาย
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_gcp_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_gcp_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 127d023ded6ac9ee99cebfd49e621179bc08b3238036f4fd3122276c405990f7
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปรับใช้ Tableau Server เองบน Google Cloud Platform ในสภาพแวดล้อมแบบกระจาย

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

คุณสามารถเรียกใช้ Tableau Server ในเครื่องระบบเสมือน (VM) สองเครื่องในสภาพแวดล้อมแบบกระจาย หรือที่เรียกว่าคลัสเตอร์ อย่างไรก็ตาม หากคุณต้องการเรียกใช้ Tableau Server ในสภาพแวดล้อมแบบกระจายที่พร้อมใช้งานสูง (HA) คุณจะต้องเปิดใช้เครื่องเสมือน (VM) Google Compute Engine (GCE) ประเภทและความจุเดียวกันอย่างน้อยสามเครื่องและกำหนดค่าเป็นโหนดเพิ่มเติม สถานการณ์นี้สมมติว่าคุณมีเครื่องเสมือน Google Compute Engine สามเครื่องที่ติดตั้ง Tableau Server ในแต่ละอินสแตนซ์ อินสแตนซ์หนึ่งจะถูกกำหนดค่าเป็นโหนดตั้งต้น และอีกสองอินสแตนซ์จะกำหนดค่าเป็นโหนดเพิ่มเติม

ทำตามขั้นตอนต่อไปนี้เพื่อติดตั้งและปรับใช้ Tableau Server บนคลัสเตอร์เครื่องเสมือน Google Compute Engine สามเครื่องในการกำหนดค่าที่พร้อมใช้งานสูงและปรับขนาดได้

## ขั้นตอนที่ 1: สร้างระบบคลาวด์ส่วนตัวแบบเสมือน (VPC) ของ Google Cloud Platform

คุณต้องมีระบบคลาวด์ส่วนตัวแบบเสมือน (VPC) ในโหมดกำหนดเองของ Google Cloud Platform ที่มีเครือข่ายย่อยแบบส่วนตัวและแบบสาธารณะในทั้งสามโซนที่แตกต่างกัน หากต้องการข้อมูลเกี่ยวกับวิธีการวางแผนและสร้างเครือข่าย VPC โหมดกำหนดเองด้วยเครือข่ายย่อยที่กำหนดเอง โปรดดู[การใช้เครือข่าย VPC](https://cloud.google.com/vpc/docs/using-vpc) ในเว็บไซต์ Google

![แผนภาพแสดงโซนความพร้อมใช้งานทั้ง 3 โซน](/tableau/current/th-th/server-linux/th-th/Img/ts_gcp_three_zone.png)

## ขั้นตอนที่ 1: สร้างโครงการ Google Cloud Platform ที่ตรงตาม HIPAA

เมื่ออ้างอิงแบบฝึกสอน[การตั้งค่าโครงการ Google Cloud ที่ตรงตาม HIPAA](https://cloud.google.com/solutions/setting-up-a-hipaa-aligned-project) และใช้ชุดเครื่องมือ Cloud Healthcare Data Protection สถาปัตยกรรมนี้จะช่วยคุณในการสร้างโครงสร้างพื้นฐานที่ใช้ Google Cloud ภายในไม่กี่ขั้นตอนโดยใช้การกำหนดค่าเป็นโค้ด แผนภาพต่อไปนี้แสดงวิธีการที่สถาปัตยกรรมสามารถช่วยให้คุณปฏิบัติตามแนวทางปฏิบัติที่ดีที่สุดด้านการรักษาความปลอดภัยและการปฏิบัติตามกฎระเบียบ โดยใช้บล็อกการสร้างที่ใช้ซ้ำได้อย่างสคริปต์การกำหนดค่า Google Cloud Deployment Manager และเทมเพลตการกำหนดค่าที่มีพารามิเตอร์

![แผนภาพแสดงโซนความพร้อมใช้งานทั้ง 3 โซน](/tableau/current/th-th/server-linux/th-th/Img/ts_gcp_three_zone.png)

## ขั้นตอนที่ 2: ปรับใช้เครื่องเสมือน Google Compute Engine สามเครื่อง

ปรับใช้เครื่องเสมือน (VM) Google Compute Engine ประเภทและความจุเดียวกันสามเครื่องในเครือข่ายย่อยส่วนตัว โดยมี VM อยู่ในแต่ละโซนของตัวเอง เลือก VM ที่ตรงกับ[ข้อกำหนดของระบบ](https://help.tableau.com/current/server-linux/th-th/ts_gcp_virtual_machine_selection.htm)สำหรับ Tableau Server คุณจะต้องติดตั้ง Tableau Server ในเครื่องเสมือน Google Compute Engine แต่ละเครื่องและใช้หนึ่งโหนดเป็นเซิร์ฟเวอร์เริ่มต้น และใช้อีกสองโหนดที่เหลือเป็นเซิร์ฟเวอร์เพิ่มเติม

หากต้องการดูข้อมูลเพิ่มเติมเกี่ยวกับการติดตั้ง Tableau Server ในสภาพแวดล้อม Linux แบบกระจาย โปรดดู [การติดตั้ง Tableau Server แบบกระจายและมีความพร้อมใช้งานสูง](https://help.tableau.com/current/server-linux/th-th/distrib_ha.htm) และ [ติดตั้งและกำหนดค่าโหนดเพิ่มเติม](https://help.tableau.com/current/server-linux/th-th/install_additional_nodes.htm)

![แผนผังสถาปัตยกรรมที่มี 3 โซนหลัก](/tableau/current/th-th/server-linux/th-th/Img/ts_gcp_three_zone_primary_worker.png)

## ขั้นตอนที่ 3: สร้างตัวจัดสรรภาระงาน Google Cloud Platform สำหรับคลัสเตอร์ Tableau Server

อ่าน[การตั้งค่าตัวจัดสรรภาระงาน](https://cloud.google.com/iap/docs/load-balancer-howto)ในเว็บไซต์ Google และทำตามขั้นตอนเพื่อเปิดใช้ตัวจัดสรรภาระงานภายในระบบคลาวด์ส่วนตัวแบบเสมือน (VPC) ของแพลตฟอร์ม Google Cloud Platform

1. สร้างและเรียกใช้งานตัวกระจายโหลดที่เชื่อมต่อกับอินเทอร์เน็ตหรือตัวกระจายโหลดที่เข้าถึงได้จากภายใน:
    
    - หากต้องการเปิดใช้ตัวจัดสรรภาระงานสาธารณะที่เชื่อมต่อกับอินเทอร์เน็ต ให้ทำตามขั้นตอนใน[การตั้งค่าการกระจายภาระงาน HTTP(S)](https://cloud.google.com/compute/docs/load-balancing/http/) ในเว็บไซต์ Google แล้วเลือกเครือข่ายย่อยสาธารณะสองรายการ ตรวจสอบว่าคุณกำหนดค่าตัวจัดสรรภาระงานด้วย SSL ตามที่อธิบายไว้ใน[ใบรับรอง SSL](https://cloud.google.com/compute/docs/load-balancing/http/ssl-certificates) ในเว็บไซต์ Google
    - หากต้องการเปิดใช้ตัวจัดสรรภาระงานที่เข้าถึงได้ภายใน ให้ทำตามขั้นตอนใน[การตั้งค่าการกระจายภาระงานภายใน](https://cloud.google.com/compute/docs/load-balancing/internal/)ที่เว็บไซต์ Google แล้วเลือกเครือข่ายย่อยส่วนตัวสองรายการ
2. ตรวจสอบว่ากฎไฟร์วอลล์เครือข่าย VPC ของคุณกำหนดค่าให้อนุญาตการเข้าถึงบนพอร์ต 80 หรือ 443 เท่านั้น โดยจำกัดแหล่งที่มาเป็นโฮสต์หรือช่วงโฮสต์ที่จะเข้าถึง Tableau Server หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับกฎไฟร์วอลล์ โปรดดู [ภาพรวมของกฎไฟร์วอลล์](https://cloud.google.com/vpc/docs/firewalls)ในเว็บไซต์ Google
3. ระบุเส้นทาง ping เป็น /
4. เลือกอินสแตนซ์ Tableau Server และทำตามคำแนะนำใน[การสร้างการจัดสรรภาระงานข้ามภูมิภาค](https://cloud.google.com/compute/docs/load-balancing/http/cross-region-example)ในเว็บไซต์ Google เพื่อให้ตัวจัดสรรภาระงานสามารถสร้างสมดุลปริมาณการใช้งานในอินสแตนซ์ในหลายโซน
5. อัปเดต Tableau Server เพื่อใช้ตัวกระจายโหลด หากต้องการข้อมูลเพิ่มเติม โปรดดู[เพิ่มตัวจัดสรรภาระงาน](https://help.tableau.com/current/server-linux/th-th/distrib_lb.htm)+ในความช่วยเหลือ Tableau Server