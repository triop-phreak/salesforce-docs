---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 164582b457fd8da547b3db18e94e13c101f5be322a0f2c0635ca41f1e3dff1c1
title: ปรับใช้ Tableau Server เองบน Microsoft Azure ในสภาพแวดล้อมแบบกระจาย
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/server-linux/ts_azure_multiple_server.md
canonical_url: https://help.tableau.com/current/server-linux/th-th/ts_azure_multiple_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cb101ce53df480f322fb68b528c19532ae27601346b7911d5f856d6babe5a4ef
description: ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# ปรับใช้ Tableau Server เองบน Microsoft Azure ในสภาพแวดล้อมแบบกระจาย

## นี่คือเนื้อหาที่เก็บถาวร

ยังคงรองรับการปรับใช้บนคลาวด์สาธารณะแต่เนื้อหาสำหรับการปรับใช้บนคลาวด์สาธารณะของบุคคลที่สามจะไม่อัปเดตอีกต่อไป

หากต้องการเนื้อหาการปรับใช้ Tableau Server ล่าสุด โปรดดูส่วน[ปรับใช้](https://help.tableau.com/current/server-linux/th-th/install.htm)ในความช่วยเหลือของ Tableau Server

สำหรับลูกค้าที่มีสิทธิ์เข้าถึง เราขอแนะนำ Tableau Cloud หากต้องการข้อมูลเพิ่มเติม โปรดดู:

- [คู่มือการย้ายข้อมูลด้วยตนเองของ Tableau Cloud](https://help.tableau.com/current/guides/migration/th-th/emg_intro.htm)
- [การทดลองใช้ Tableau Cloud สำหรับผู้ดูแลระบบ](https://help.tableau.com/current/server-linux/th-th/install.htm)
- [Tableau Cloud: การเริ่มใช้งานสำหรับผู้ดูแลระบบ](https://www.tableau.com/th-th/learn/get-started/online-admin)

## บทนำ

คุณสามารถเรียกใช้ Tableau Server ในเครื่องระบบเสมือน (VM) สองเครื่องในสภาพแวดล้อมแบบกระจาย หรือที่เรียกว่าคลัสเตอร์ อย่างไรก็ตาม หากต้องการเรียกใช้ Tableau Server ในสภาพแวดล้อมแบบกระจายที่มีความพร้อมใช้งานสูง (HA) คุณต้องเปิดใช้เครื่องเสมือน (VM) ของ Microsoft Azure ประเภทเดียวกันอย่างน้อยสามรายการที่มีความจุเท่ากัน และกำหนดค่าเป็นโหนดผู้ปฏิบัติงาน สถานการณ์นี้จะถือว่าคุณมี VM ของ Microsoft Azure สามรายการโดยที่ติดตั้ง Tableau Server บนอินสแตนซ์แต่ละรายการแล้ว อินสแตนซ์หนึ่งจะถูกกำหนดค่าเป็นโหนดหลัก ส่วนอินสแตนซ์อีกสองรายการจะถูกกำหนดค่าเป็นโหนดเพิ่มเติม

ใช้ขั้นตอนต่อไปนี้เพื่อติดตั้งและปรับใช้ Tableau Server บนคลัสเตอร์ VM ของ Microsoft Azure ทั้งสามรายการในการกำหนดค่าที่มีความพร้อมใช้งานสูงและปรับขนาดได้

## ขั้นตอนที่ 1: สร้างเครือข่ายเสมือน (VNet) ของ Azure

คุณต้องมีเครือข่ายเสมือน (VNet) ของ Azure ที่มีเครือข่ายย่อยส่วนตัวครอบคลุม “โซนความพร้อมใช้งาน” สามโซนอยู่แล้ว หากต้องการข้อมูลเกี่ยวกับวิธีวางแผนและสร้าง VNet ที่มีเครือข่ายย่อยแบบสาธารณะและส่วนตัว โปรดดู[เครือข่ายเสมือน Azure](https://docs.microsoft.com/en-us/azure/virtual-network/virtual-networks-overview), [วางแผนและออกแบบเครือข่ายเสมือน Azure](https://docs.microsoft.com/en-us/azure/virtual-network/virtual-network-vnet-plan-design-arm) และ[สร้างเครือข่ายเสมือนที่มีเครือข่ายย่อยหลายรายการ](https://docs.microsoft.com/en-us/azure/virtual-network/virtual-networks-create-vnet-arm-pportal)ในเว็บไซต์ Microsoft Azure

## (ไม่บังคับ) ขั้นตอนที่ 2: สร้างบริการ Azure Active Directory สำหรับ VNet

ทำตามขั้นตอนใน[เปิดใช้บริการโดเมน Azure Active Directory ด้วยพอร์ทัล Azure](https://docs.microsoft.com/en-us/azure/active-directory-domain-services/active-directory-ds-getting-started) ในเว็บไซต์ Microsoft Azure เพื่อสร้างไดเรกทอรีแบบ Samba ที่มีการจัดการเต็มรูปแบบใน Microsoft Azure เมื่อสร้างไดเรกทอรีใน Microsoft AD บริการ Azure Active Directory จะสร้างเซิร์ฟเวอร์ไดเรกทอรีและเซิร์ฟเวอร์ DNS สองรายการ โดยจะสร้างเซิร์ฟเวอร์ไดเรกทอรีในเครือข่ายย่อยอื่นของเครือข่ายเสมือนเพื่อให้เกิดการทำซ้ำ คุณจะได้สามารถเข้าถึงไดเรกทอรีแม้ว่าจะเกิดข้อผิดพลาด

ใช้เครือข่ายย่อยส่วนตัวใน VNet ของ Azure ในการสร้าง Microsoft AD เพื่อให้คุณสามารถเรียกใช้ Tableau Server ในโซนความพร้อมใช้งานต่างๆ ได้

**หมายเหตุ:** หากต้องการใช้ SSL กับการปรับใช้ ให้ใช้ Microsoft Azure Application Gateway แทน Microsoft Azure Load Balancer

![แผนภาพการปรับใช้หลายโซนสำหรับ Tableau Server ใน Microsoft Azure](/tableau/current/th-th/server-linux/th-th/Img/ts_azure_three_zone_primary_worker.png)

## ขั้นตอนที่ 3: ปรับใช้ VM ของ Azure สามรายการ

ปรับใช้เครื่องเสมือน (VM) ของ Microsoft Azure ทั้งสามรายการใน[โซนความพร้อมใช้งาน](https://docs.microsoft.com/en-us/azure/availability-zones/az-overview#regions-that-support-availability-zones)ทั้งสาม อย่าลืมเลือกภูมิภาคที่รองรับโซนความพร้อมใช้งาน เลือก VM ที่ตรงกับ [ข้อกำหนดของระบบ](https://help.tableau.com/current/server-linux/th-th/ts_azure_virtual_machine_selection.htm)สำหรับ Tableau Server คุณจะใช้โหนดหนึ่งเป็นเซิร์ฟเวอร์เริ่มต้นและโหนดใหม่สองโหนดเป็นเซิร์ฟเวอร์เพิ่มเติม อินสแตนซ์ทั้งหมดควรมีประเภทและความจุเหมือนกัน

หลังจากเปิดใช้ VM ของ Microsoft Azure ให้เชื่อมต่อจากอินสแตนซ์ Remote Desktop Gateway (RDGW) รายการหนึ่งโดยใช้ข้อมูลเข้าสู่ระบบที่คุณถอดรหัสสำหรับบัญชีผู้ดูแลระบบภายใน

## ขั้นตอนที่ 4: ติดตั้งและกำหนดค่า Tableau Server

คุณจะติดตั้ง Tableau Server ในเครื่องระบบเสมือน (VM) ของ Microsoft Azure ที่คุณเรียกใช้ได้ใน [ปรับใช้ Tableau Server เองบน Microsoft Azure ในสภาพแวดล้อมแบบกระจาย](#Step3) และกำหนดค่าอินสแตนซ์ให้เป็นเซิร์ฟเวอร์ตั้งต้น และให้ที่เหลือเป็นเซิร์ฟเวอร์เพิ่มเติม หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการติดตั้งและกำหนดค่า Tableau Server บนเซิร์ฟเวอร์เริ่มต้นและเซิร์ฟเวอร์เพิ่มเติม โปรดดู [ติดตั้งและกำหนดค่าโหนดเพิ่มเติม](https://help.tableau.com/current/server-linux/th-th/install_additional_nodes.htm)

ใช้โฮสต์ Bastion เพื่อจัดการการเข้าถึง VM ภายในเครือข่ายเสมือน หากต้องการข้อมูลเพิ่มเติม โปรดดู [Planning a bastion environment (การวางแผนสภาพแวดล้อม Bastion)](https://docs.microsoft.com/en-us/microsoft-identity-manager/pam/planning-bastion-environment) ที่เว็บไซต์ Microsoft Azure

## ขั้นตอนที่ 5: สร้าง Azure Load Balancer สำหรับคลัสเตอร์ Tableau Server

อ่าน[ภาพรวมของ Azure Load Balancer](https://docs.microsoft.com/en-us/azure/active-directory-domain-services/active-directory-ds-getting-started) ในเว็บไซต์ Microsoft Azure และทำตามขั้นตอนเพื่อเปิดใช้ตัวจัดสรรภาระงานภายในเครือข่ายเสมือน (VNet) ของ Azure

1. สร้างและเรียกใช้งานตัวกระจายโหลดที่เชื่อมต่อกับอินเทอร์เน็ตหรือตัวกระจายโหลดที่เข้าถึงได้จากภายใน:
    
    - หากต้องการเปิดใช้ตัวจัดสรรภาระงานแบบสาธารณะที่เชื่อมต่อกับอินเทอร์เน็ต โปรดทำตามขั้นตอนใน[จัดสรรภาระงาน VM ในโซนความพร้อมใช้งานด้วย Standard Load Balancer โดยใช้พอร์ทัล Azure](https://docs.microsoft.com/en-us/azure/load-balancer/tutorial-load-balancer-standard-public-zone-redundant-portal) ที่เว็บไซต์ Microsoft Azure แล้วเลือกเครือข่ายย่อยสาธารณะสองรายการ อย่าลืมกำหนดค่าตัวจัดสรรภาระงานด้วย SSL ตามที่อธิบายไว้ใน[กำหนดค่าเกตเวย์แอปพลิเคชันสำหรับออฟโหลด SSL โดยใช้พอร์ทัล Azure](https://docs.microsoft.com/en-us/azure/application-gateway/application-gateway-ssl-portal) ในเว็บไซต์ Microsoft Azure
    - หากต้องการเปิดใช้ตัวจัดสรรภาระงานที่เข้าถึงได้ภายใน โปรดทำตามขั้นตอนใน[สร้างตัวจัดสรรภาระงานภายในในพอร์ทัล Azure](https://docs.microsoft.com/en-us/azure/load-balancer/load-balancer-get-started-ilb-arm-portal) ที่เว็บไซต์ Microsoft Azure แล้วเลือกเครือข่ายย่อยส่วนตัวสองรายการ
2. ตรวจสอบว่ากลุ่มความปลอดภัยของคุณได้กำหนดค่าให้อนุญาตการเข้าถึงบนพอร์ต 80 หรือ 443 เท่านั้น โดยจำกัดแหล่งที่มาเป็นโฮสต์หรือช่วงของโฮสต์ซึ่งจะเข้าถึง Tableau Server
3. ระบุเส้นทาง ping เป็น /
4. เลือกอินสแตนซ์ Tableau Server และตรวจสอบให้แน่ใจว่าได้เลือก**เปิดใช้การจัดสรรภาระงานข้ามโซน**เพื่อให้ตัวจัดสรรภาระงานสามารถจัดสรรการเข้าชมในอินสแตนซ์ต่างๆ ในหลายโซนความพร้อมใช้งาน
5. อัปเดต Tableau Server เพื่อใช้ตัวกระจายโหลด หากต้องการข้อมูลเพิ่มเติม โปรดดู[เพิ่มตัวจัดสรรภาระงาน](https://help.tableau.com/current/server-linux/th-th/distrib_lb.htm)+ในความช่วยเหลือ Tableau Server