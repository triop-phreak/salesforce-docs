---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0d694da0877713ea1ac54293e239ab0a6df373a1d662f75cfc1a239ff9808dc
title: เผยแพร่ด้วย Data Connect
collection: tableau
version: current
locale: th-th
portal_url: https://docs.salesforce.com/tableau/current/th-th/online/data_connect_publish.md
canonical_url: https://help.tableau.com/current/online/th-th/data_connect_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a515783f5a2ec59cd096ca9fd3ebf310fab365ce01d5170296ce5dc19105c4cf
description: Publish and query private data with Data Connect, including query error troubleshooting.
products:
  - Tableau Cloud
---
[ข้ามไปยังเนื้อหาหลัก](#main-content)

# เผยแพร่ด้วย Data Connect

ตั้งแต่เดือนกันยายน 2025 เป็นต้นไป Tableau Data Connect จะไม่พร้อมใช้งานสําหรับการปรับใช้ใหม่อีกต่อไป เราขอแนะนําให้ลูกค้าปัจจุบันย้ายการปรับใช้ Data Connect ไปยัง[การเชื่อมต่อส่วนตัว](https://help.tableau.com/current/online/th-th/private_connect_migrate_from_bridge.htm)หรือ [Tableau Bridge](https://help.tableau.com/current/online/th-th/data_fresh_sync_section.htm) Data Connect จะเลิกใช้งานในอนาคต

Data Connect เป็นผลิตภัณฑ์ที่จัดการโดยผู้ดูแลไซต์ แต่สามารถให้บริการค้นหาแก่ผู้ใช้ทั้งหมดในไซต์ Tableau Cloud ได้ Creator ที่เผยแพร่เนื้อหาจะต้องคำนึงถึงสิ่งต่างๆ สองสามประการเมื่อเชื่อมต่อกับข้อมูลเครือข่ายส่วนตัวโดยใช้ Data Connect รายการเหล่านั้นมีรายละเอียดอยู่ด้านล่างนี้ Explorer และ Viewer จะใช้ Data Connect แต่ส่วนใหญ่จะไม่ทราบว่ามีการใช้งานอยู่หรือไม่

## การเชื่อมต่อฐานข้อมูล

Data Connect จะปรับใช้ไคลเอ็นต์ Bridge ซึ่งให้บริการค้นหาฐานข้อมูล ไคลเอ็นต์ Bridge ที่ใช้ใน Data Connect เป็นการปรับใช้ Tableau Bridge แต่ละรายการบน Linux สำหรับคอนเทนเนอร์ ดังนั้น Data Connect จึงรองรับตัวเชื่อมต่อฐานข้อมูลและรูปแบบการตรวจสอบสิทธิ์ฐานข้อมูลทั้งหมดที่ Tableau Bridge บน Linux สำหรับคอนเทนเนอร์รองรับ หากต้องการข้อมูลเพิ่มเติม โปรดดู[ความสามารถในการเชื่อมต่อกับ Bridge](https://help.tableau.com/current/online/th-th/to_sync_local_data.htm)

Data Connect รองรับทั้งแหล่งข้อมูลสดและแหล่งข้อมูลการแยก

Data Connect รองรับเฉพาะไดรเวอร์ฐานข้อมูลที่สร้างสำหรับ Linux เท่านั้น จะต้องรวมไดรเวอร์ไว้ในอิมเมจฐานที่ผู้ดูแลไซต์กำหนดค่าในระหว่างการตั้งค่า Data Connect

## การใช้ Data Connect เพื่อค้นหาข้อมูลส่วนตัว

Creator ที่ต้องการเชื่อมต่อกับข้อมูลเครือข่ายส่วนตัวด้วย Data Connect ต้อง[ปฏิบัติตามกระบวนการเดียวกันในการเชื่อมต่อกับข้อมูล](https://help.tableau.com/current/pro/desktop/th-th/basicconnectoverview.htm)ด้วย Tableau Desktop และเผยแพร่ไปยัง Tableau Cloud มีขั้นตอนเพิ่มเติมสองขั้นตอนที่จำเป็นในการเก็บข้อมูลให้สดใหม่ด้วย Data Connect

- เมื่อตั้งค่า Data Connect ผู้ดูแลฃไซต์จะสร้างพูล พูลจะกำหนดโดเมนฐานข้อมูลที่จะใช้ Data Connect การค้นหาไปยังโดเมนฐานข้อมูลนั้นจะส่งไปยังไคลเอ็นต์ Bridge สำหรับ Data Connect
- (เฉพาะแหล่งข้อมูลที่เผยแพร่เท่านั้น) เจ้าของแหล่งข้อมูลต้องดำเนินการเพิ่มเติมหนึ่งครั้งสำหรับแหล่งข้อมูลแต่ละแหล่งหลังจากเผยแพร่ไปยัง Tableau Cloud เพื่อใช้ Data Connect

หลังจากเผยแพร่แหล่งข้อมูลแล้ว คุณสามารถหมุนเวียนข้อมูลเข้าสู่ระบบของแหล่งข้อมูลนั้นและอัปเดตด้านอื่น ๆ ของข้อมูลการเชื่อมต่อได้ ดู[อัปเดตข้อมูลการเชื่อมต่อ Bridge](https://help.tableau.com/current/online/th-th/to_sync_client_settings.htm)

- **การใช้แหล่งข้อมูลแบบฝัง**: Data Connect รองรับการค้นหาแหล่งข้อมูลแบบฝัง การใช้แหล่งข้อมูลที่เผยแพร่เพื่อปรับขนาดแหล่งข้อมูลแบบรวมศูนย์นั้นมีข้อดีหลายประการ หากต้องการข้อมูลเพิ่มเติม โปรดดู[การใช้แหล่งข้อมูลแบบฝัง](https://help.tableau.com/current/online/th-th/to_bridge_eds.htm)
- **การตั้งค่ากำหนดเวลารีเฟรช**: Data Connect ช่วยให้คุณกำหนดเวลารีเฟรชหรือแยกข้อมูลได้เป็นประจำ ดู[ตั้งค่ากำหนดเวลารีเฟรชเครือข่ายส่วนตัว](https://help.tableau.com/current/online/th-th/to_sync_schedule.htm)
- **การจัดการการแจ้งเตือนทางอีเมล**: หากผู้ดูแลไซต์ของคุณเปิดใช้งานไว้ คุณจะได้รับการแจ้งเตือนทางอีเมลเกี่ยวกับความล้มเหลวในการรีเฟรชสำหรับแหล่งข้อมูลทั้งหมดที่คุณเป็นเจ้าของ เมื่อการรีเฟรชแหล่งข้อมูลของคุณได้รับการจัดการโดย Data Connect ประเภทของการแจ้งเตือนที่คุณได้รับ เมื่อคุณรับการแจ้งเตือน และการแจ้งเตือนที่คุณกำหนดค่าได้จะแตกต่างจากการแจ้งเตือนของ Tableau Cloud ดู[จัดการการแจ้งเตือนทางอีเมลสำหรับ Bridge](https://help.tableau.com/current/online/th-th/to_bridge_eds.htm)

## การแก้ปัญหาข้อผิดพลาดจากการค้นหาแต่ละรายการ

งานแต่ละรายการได้รับการจัดการโดยไคลเอ็นต์ Bridge สำหรับ Data Connect เพื่อระบุสาเหตุเบื้องต้น ขั้นตอนการแก้ปัญหาที่จำเป็นจะขึ้นอยู่กับสถานการณ์ของผู้ใช้

ผู้ดูแลไซต์สามารถเข้าถึงข้อมูลเกี่ยวกับงานรีเฟรชทั้งหมดที่ให้บริการโดย Data Connect หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับการเข้าถึงข้อมูลนี้ โปรดดู[การเฝ้าติดตามประสิทธิภาพการค้นหาของ Data Connect](https://help.tableau.com/current/online/th-th/data_connect_admin.htm#Monitori)

แหล่งข้อมูลประสิทธิภาพงานสำหรับข้อมูลเชิงลึกของผู้ดูแลมีประโยชน์อย่างยิ่งในการระบุว่าปัญหาเกิดขึ้นบ่อยครั้งในฐานข้อมูลเดียวกันหรือบน Data Connect Agent เดียวกันหรือไม่

ในกรณีที่โหนดทำงานผิดปกติ ไคลเอ็นต์ Bridge และการค้นหาที่ดำเนินการอาจล้มเหลวได้ หากต้องการแก้ปัญหาประสิทธิภาพของโหนด โปรดดู[การแก้ปัญหาการเริ่มต้นบริการและประสิทธิภาพ](https://help.tableau.com/current/online/th-th/data_connect_admin.htm#Troubles)

### ข้อผิดพลาดในการค้นหาแบบเรียลไทม์

ข้อผิดพลาดในการค้นหาแบบเรียลไทม์เกิดขึ้นเมื่อผู้ใช้เปิดแดชบอร์ดที่มีแหล่งข้อมูลสดที่กำหนดค่าให้ใช้ Data Connect ข้อผิดพลาดเหล่านี้บ่งชี้ว่ามีปัญหาเกิดขึ้นกับการเชื่อมต่อกับฐานข้อมูล สำหรับขั้นตอนการแก้ปัญหาทั่วไป โปรดดู[ระบุสาเหตุของปัญหาการค้นหาแบบสด](https://help.tableau.com/current/online/th-th/to_bridge_troubleshoot.htm#livequery)

### การรีเฟรชการแยกข้อมูลไม่สำเร็จ

เจ้าของแหล่งข้อมูลจะได้รับการแจ้งเตือนทางอีเมลหากการรีเฟรชการแยกข้อมูลไม่สำเร็จ การแจ้งเตือนทางอีเมลเหล่านี้จะมีข้อความแสดงข้อผิดพลาดซึ่งสามารถรองรับการแก้ปัญหาได้ หากต้องการข้อมูลเพิ่มเติมเกี่ยวกับวิธีที่เจ้าของแหล่งข้อมูลสามารถแก้ปัญหางานของตนได้ โปรดดู[ระบุสาเหตุของปัญหาการรีเฟรชตามกำหนดเวลา](https://help.tableau.com/current/online/th-th/to_bridge_troubleshoot.htm#refresh)